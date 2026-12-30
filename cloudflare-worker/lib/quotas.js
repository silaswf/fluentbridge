/**
 * @file cloudflare-worker/lib/quotas.js
 * @description Gerenciamento de cotas diárias persistentes (Durable Object SQLite `QuotaCoordinator` com fallback R2), agregação multi-dia (getDailyQuotasSnapshot), rate limit distribuído, auditoria de rate limit em memória e telemetria leve de latência por rota.
 * @exports DAILY_QUOTA_LIMITS, recordRouteLatency, getRouteLatencyStats, recordRateLimitBlock, getRateLimitAuditSnapshot, checkDistributedRateLimit, checkPersistentDailyQuota, hasAzureTtsDailyQuota, consumeAzureTtsDailyChars, getDailyQuotasSnapshot, getQuotaSummaryKey
 */
import { dispatchOperationalAlert } from './alerting.js';

async function callQuotaCoordinator(env, shardName, path, method = 'POST', body = null) {
  const ns = env?.QUOTA_COORDINATOR;
  if (!ns || typeof ns.idFromName !== 'function' || typeof ns.get !== 'function') {
    return null;
  }
  const stub = ns.get(ns.idFromName(shardName));
  const init = {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  };
  const res = await stub.fetch(new Request(`https://quota-coordinator.internal${path}`, init));
  if (!res.ok) {
    throw new Error(`QuotaCoordinator ${path} HTTP ${res.status}`);
  }
  return res.json();
}

export async function checkDistributedRateLimit(env, request, routeKey, maxPerMinute, userId = null) {
  if (!env?.QUOTA_COORDINATOR) return null;
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  const rawId = (userId ? `u_${userId}` : `ip_${ip}`).replace(/[^a-zA-Z0-9._-]/g, '_');
  const bucketKey = `${routeKey}:${rawId}`;
  try {
    const res = await callQuotaCoordinator(env, `rl:${routeKey}`, '/ratelimit/consume', 'POST', {
      bucketKey,
      maxPerMinute,
      windowMs: 60_000,
    });
    if (!res) return null;
    return {
      allowed: Boolean(res.allowed),
      remaining: Number(res.remaining ?? 0),
      retryAfterSec: Number(res.retryAfterSec ?? 60),
    };
  } catch {
    return null;
  }
}

export function getQuotaSummaryKey(day) {
  return `quotas/summary/${day}.json`;
}

export const DAILY_QUOTA_LIMITS = {
  tts: { limit: 2000, label: 'Síntese TTS Geral', endpoint: '/api/tts' },
  stt: { limit: 200, label: 'Transcrição Whisper STT', endpoint: '/api/stt' },
  gemini: { limit: 250, label: 'Tutor IA & Corretor Gemini', endpoint: '/api/gemini-tutor' },
  translate: { limit: 300, label: 'Tradutor Bidirecional', endpoint: '/api/translate' },
  youtube: { limit: 100, label: 'YouTube Study Lab', endpoint: '/api/youtube-study' },
  moderate: { limit: 120, label: 'Moderação IA Fórum', endpoint: '/api/moderate' },
  azureTts: { limit: 15000, label: 'Azure AI Speech F0 (chars/dia)', endpoint: '/api/tts' },
  adminPasswordReset: { limit: 100, label: 'Redefinição de Senha Admin', endpoint: '/api/admin/users/reset-password' },
};

const MAX_LATENCY_SAMPLES = 200;
const routeLatencySamples = new Map();
const rateLimitBlocks = new Map();

export function recordRateLimitBlock(routeKey) {
  if (!routeKey) return;
  const existing = rateLimitBlocks.get(routeKey);
  rateLimitBlocks.set(routeKey, {
    blockedCount: (existing?.blockedCount || 0) + 1,
    lastBlockedAt: new Date().toISOString(),
  });
}

export function getRateLimitAuditSnapshot() {
  const routes = {};
  let totalBlocked = 0;
  for (const [key, entry] of rateLimitBlocks.entries()) {
    routes[key] = { ...entry };
    totalBlocked += entry.blockedCount;
  }
  return { totalBlocked, routes };
}

export function recordRouteLatency(routeKey, durationMs) {
  if (!routeKey || typeof durationMs !== 'number' || !Number.isFinite(durationMs)) return;
  const safeMs = Math.max(0, Math.round(durationMs));
  let samples = routeLatencySamples.get(routeKey);
  if (!samples) {
    samples = [];
    routeLatencySamples.set(routeKey, samples);
  }
  samples.push(safeMs);
  if (samples.length > MAX_LATENCY_SAMPLES) {
    samples.shift();
  }
}

export function getRouteLatencyStats(routeKey) {
  const samples = routeLatencySamples.get(routeKey);
  if (!samples || samples.length === 0) {
    return { avgMs: 0, p95Ms: 0, samples: 0 };
  }
  const sum = samples.reduce((acc, v) => acc + v, 0);
  const avgMs = Math.round(sum / samples.length);
  const sorted = [...samples].sort((a, b) => a - b);
  const p95Idx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
  return {
    avgMs,
    p95Ms: sorted[p95Idx],
    samples: samples.length,
  };
}

export async function checkPersistentDailyQuota(env, request, routeKey, dailyLimit, userId = null) {
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  const day = new Date().toISOString().slice(0, 10);
  const rawId = (userId ? `u_${userId}` : `ip_${ip}`).replace(/[^a-zA-Z0-9._-]/g, '_');
  if (env?.QUOTA_COORDINATOR) {
    try {
      const doRes = await callQuotaCoordinator(env, `quota:${day}:${routeKey}`, '/quota/consume', 'POST', {
        day,
        routeKey,
        actorId: rawId,
        dailyLimit,
        delta: 1,
      });
      if (doRes && typeof doRes.allowed === 'boolean') {
        return { allowed: doRes.allowed, remaining: Math.max(0, Number(doRes.remaining ?? 0)) };
      }
    } catch {
      // Fallback transparentemente para R2 caso DO esteja temporariamente indisponível
    }
  }
  if (!env.MEDIA_BUCKET) return { allowed: true, remaining: dailyLimit };
  const quotaKey = `quotas/${day}/${routeKey}/${rawId}.json`;
  try {
    let count = 0;
    const existing = await env.MEDIA_BUCKET.get(quotaKey);
    if (existing) {
      const parsed = await existing.json();
      count = Number(parsed?.count || 0);
    }
    if (count >= dailyLimit) {
      return { allowed: false, remaining: 0 };
    }
    await env.MEDIA_BUCKET.put(
      quotaKey,
      JSON.stringify({ count: count + 1, updatedAt: new Date().toISOString() }),
      { httpMetadata: { contentType: 'application/json' } },
    );
    await bumpDailySummary(env.MEDIA_BUCKET, day, routeKey, 1, count === 0);
    return { allowed: true, remaining: Math.max(0, dailyLimit - (count + 1)) };
  } catch (err) {
    void dispatchOperationalAlert(env, {
      key: `quota_r2:${routeKey}`,
      severity: 'warning',
      route: routeKey,
      message: `Falha R2 ao atualizar cota ${routeKey}: ${err instanceof Error ? err.message : String(err)}`,
    });
    return { allowed: true, remaining: dailyLimit };
  }
}

export async function hasAzureTtsDailyQuota(env, charCount, dailyLimit = 15000) {
  const safeChars = Math.max(0, Math.round(Number(charCount) || 0));
  const day = new Date().toISOString().slice(0, 10);
  if (env?.QUOTA_COORDINATOR) {
    try {
      const doRes = await callQuotaCoordinator(env, `quota:${day}:azureTts`, '/quota/check', 'POST', {
        day,
        routeKey: 'azureTts',
        actorId: 'global',
        dailyLimit,
        delta: safeChars,
      });
      if (doRes && typeof doRes.allowed === 'boolean') {
        return { allowed: doRes.allowed, remaining: Math.max(0, Number(doRes.remaining ?? 0)) };
      }
    } catch {
      // Fallback R2
    }
  }
  if (!env?.MEDIA_BUCKET) {
    return { allowed: safeChars <= dailyLimit, remaining: Math.max(0, dailyLimit - safeChars) };
  }
  const quotaKey = `quotas/${day}/azureTts/global.json`;
  try {
    let count = 0;
    const existing = await env.MEDIA_BUCKET.get(quotaKey);
    if (existing) {
      const parsed = await existing.json();
      count = Number(parsed?.count || 0);
    }
    if (count + safeChars > dailyLimit) {
      return { allowed: false, remaining: Math.max(0, dailyLimit - count) };
    }
    return { allowed: true, remaining: Math.max(0, dailyLimit - (count + safeChars)) };
  } catch {
    return { allowed: true, remaining: dailyLimit };
  }
}

export async function consumeAzureTtsDailyChars(env, charCount, dailyLimit = 15000) {
  const safeChars = Math.max(0, Math.round(Number(charCount) || 0));
  const day = new Date().toISOString().slice(0, 10);
  if (env?.QUOTA_COORDINATOR) {
    try {
      const doRes = await callQuotaCoordinator(env, `quota:${day}:azureTts`, '/quota/consume', 'POST', {
        day,
        routeKey: 'azureTts',
        actorId: 'global',
        dailyLimit,
        delta: safeChars,
      });
      if (doRes && typeof doRes.allowed === 'boolean') {
        return { allowed: doRes.allowed, remaining: Math.max(0, Number(doRes.remaining ?? 0)) };
      }
    } catch {
      // Fallback R2
    }
  }
  if (!env?.MEDIA_BUCKET) {
    return { allowed: safeChars <= dailyLimit, remaining: Math.max(0, dailyLimit - safeChars) };
  }
  const quotaKey = `quotas/${day}/azureTts/global.json`;
  try {
    let count = 0;
    const existing = await env.MEDIA_BUCKET.get(quotaKey);
    if (existing) {
      const parsed = await existing.json();
      count = Number(parsed?.count || 0);
    }
    if (count + safeChars > dailyLimit) {
      return { allowed: false, remaining: Math.max(0, dailyLimit - count) };
    }
    await env.MEDIA_BUCKET.put(
      quotaKey,
      JSON.stringify({ count: count + safeChars, updatedAt: new Date().toISOString() }),
      { httpMetadata: { contentType: 'application/json' } },
    );
    return { allowed: true, remaining: Math.max(0, dailyLimit - (count + safeChars)) };
  } catch {
    return { allowed: true, remaining: dailyLimit };
  }
}

async function bumpDailySummary(bucket, day, routeKey, delta, isNewActor) {
  const key = getQuotaSummaryKey(day);
  try {
    let summary = { date: day, routes: {}, updatedAt: new Date().toISOString() };
    const existing = await bucket.get(key);
    if (existing) {
      const parsed = await existing.json();
      if (parsed && typeof parsed === 'object' && parsed.routes) {
        summary = parsed;
      }
    }
    const prev = summary.routes[routeKey] || { total: 0, actors: 0 };
    summary.routes[routeKey] = {
      total: Number(prev.total || 0) + delta,
      actors: Number(prev.actors || 0) + (isNewActor ? 1 : 0),
    };
    summary.updatedAt = new Date().toISOString();
    await bucket.put(key, JSON.stringify(summary), {
      httpMetadata: { contentType: 'application/json' },
    });
  } catch {
    // Non-fatal rollup write; primary actor counter already recorded
  }
}

async function sumRouteDayQuota(bucket, day, routeKey, env = null) {
  if (env?.QUOTA_COORDINATOR) {
    try {
      const doRes = await callQuotaCoordinator(
        env,
        `quota:${day}:${routeKey}`,
        `/quota/summary?day=${encodeURIComponent(day)}&routeKey=${encodeURIComponent(routeKey)}`,
        'GET',
      );
      if (doRes && typeof doRes.total === 'number') {
        return { total: doRes.total, actors: Number(doRes.actors || 0) };
      }
    } catch {
      // Fallback to R2 summary
    }
  }
  try {
    const summaryObj = await bucket.get(getQuotaSummaryKey(day));
    if (summaryObj) {
      const summary = await summaryObj.json();
      const entry = summary?.routes?.[routeKey];
      if (entry && typeof entry.total === 'number') {
        return { total: entry.total, actors: Number(entry.actors || 0) };
      }
    }
  } catch {
    // Fallback to prefix listing if summary key missing/unreadable
  }
  let total = 0;
  let actors = 0;
  try {
    const listed = await bucket.list({ prefix: `quotas/${day}/${routeKey}/`, limit: 100 });
    const objs = listed?.objects || [];
    actors = objs.length;
    const counts = await Promise.all(
      objs.map(async (obj) => {
        try {
          const item = await bucket.get(obj.key);
          if (!item) return 0;
          const parsed = await item.json();
          return Number(parsed?.count || 0);
        } catch {
          return 0;
        }
      }),
    );
    for (const c of counts) total += c;
  } catch {
    // Keep 0 on R2 read error
  }
  return { total, actors };
}

export async function getDailyQuotasSnapshot(env, days = 7) {
  const safeDays = Math.min(14, Math.max(1, Number(days) || 7));
  const now = Date.now();
  const dateList = Array.from({ length: safeDays }, (_, i) =>
    new Date(now - i * 86400000).toISOString().slice(0, 10),
  );
  const today = dateList[0];

  if (!env.MEDIA_BUCKET && !env.QUOTA_COORDINATOR) {
    return {
      ok: true,
      date: today,
      days: safeDays,
      r2Connected: false,
      routes: Object.entries(DAILY_QUOTA_LIMITS).map(([key, meta]) => ({
        key,
        label: meta.label,
        endpoint: meta.endpoint,
        usedToday: 0,
        limitPerActor: meta.limit,
        activeActorsToday: 0,
        sevenDayTotal: 0,
        latencyMs: getRouteLatencyStats(key),
      })),
      generatedAt: new Date().toISOString(),
    };
  }

  const routes = await Promise.all(
    Object.entries(DAILY_QUOTA_LIMITS).map(async ([key, meta]) => {
      const perDay = await Promise.all(
        dateList.map((d) => sumRouteDayQuota(env.MEDIA_BUCKET, d, key, env)),
      );
      const todayStat = perDay[0] || { total: 0, actors: 0 };
      const sevenDayTotal = perDay.reduce((acc, item) => acc + item.total, 0);
      return {
        key,
        label: meta.label,
        endpoint: meta.endpoint,
        usedToday: todayStat.total,
        limitPerActor: meta.limit,
        activeActorsToday: todayStat.actors,
        sevenDayTotal,
        latencyMs: getRouteLatencyStats(key),
      };
    }),
  );

  return {
    ok: true,
    date: today,
    days: safeDays,
    r2Connected: true,
    routes,
    generatedAt: new Date().toISOString(),
  };
}
