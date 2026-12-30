/**
 * @file cloudflare-worker/worker.js
 * @description Ponto de entrada do Cloudflare Worker (Edge API v22.8.0): roteia /api/health, /api/tts, /api/stt, /api/gemini-tutor, /api/translate, /api/youtube-study, /api/news, /api/media/*, /api/billing/*, /api/google-meet/*, /api/telemetry, /api/rum, /api/voice-session e /api/admin/* com X-Correlation-Id distribuído, CORS allowlist dinâmica, alertas operacionais sanitizados, rate limit, auditoria de bloqueios, verificação JWT estrita, RBAC administrativo e telemetria.
 * @exports default
 */
export { QuotaCoordinator } from './lib/quotaDurableObject.js';

import { requireAdminAuth, requireAuthenticated, verifySupabaseJwt } from './lib/auth.js';
import { dispatchOperationalAlert } from './lib/alerting.js';
import { applyCorsHeaders, buildCorsHeaders, jsonResponse, resolveAllowedOrigin } from './lib/http.js';
import { checkPersistentDailyQuota, recordRateLimitBlock, recordRouteLatency } from './lib/quotas.js';
import {
  boundedTelemetryString,
  sanitizeTelemetryRoute,
  sanitizeTelemetryText,
} from './lib/telemetrySanitize.js';
import { WORKER_VERSION } from './lib/version.js';
import { handleAdminPasswordResetRequest } from './routes/adminAuth.js';
import { handleAdminQuotasRequest } from './routes/adminQuotas.js';
import { handleBillingRequest } from './routes/billing.js';
import { handleCertificatesRequest } from './routes/certificates.js';
import { handleGeminiTutorRequest } from './routes/gemini.js';
import { handleGoogleMeetRequest, reencryptStoredOAuthRecords } from './routes/googleMeet.js';
import { handleLtiRequest } from './routes/lti.js';
import { handleMediaRequest } from './routes/media.js';
import { handleModerateRequest } from './routes/moderate.js';
import { handleNewsRequest, refreshDailyNewsInR2 } from './routes/news.js';
import { handlePitrBackupRequest, runScheduledPitrBackup } from './routes/pitrBackup.js';
import { dispatchDueLiveReminders, handlePushRequest } from './routes/push.js';
import { handleSttRequest } from './routes/stt.js';
import { handleTranslateRequest } from './routes/translate.js';
import { handleTtsRequest } from './routes/tts.js';
import { handleYouTubeStudyRequest } from './routes/youtubeStudy.js';

/**
 * Fail-closed do proxy Gemini: JWT Supabase é exigido por padrão.
 * Sem REQUIRE_SUPABASE_JWT configurado (ou com qualquer valor diferente do
 * opt-out explícito abaixo), requisição sem JWT válido recebe 401 — a ausência
 * da env nunca abre o proxy. Opt-out deliberado (ex.: desenvolvimento local):
 * REQUIRE_SUPABASE_JWT=false. Mesmo no opt-out, systemInstruction e
 * generationConfig arbitrários de cliente não autenticado são removidos antes
 * do upstream (ver stripUnauthenticatedGeminiFields).
 */
export function isSupabaseJwtRequired(env) {
  return String(env?.REQUIRE_SUPABASE_JWT ?? '').trim().toLowerCase() !== 'false';
}

/**
 * Remove campos de controle do modelo enviados por cliente NÃO autenticado.
 * Retorna o corpo original quando nada precisa ser removido.
 */
export function stripUnauthenticatedGeminiFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return body;
  if (!('systemInstruction' in body) && !('generationConfig' in body)) return body;
  const { systemInstruction: _systemInstruction, generationConfig: _generationConfig, ...rest } = body;
  return rest;
}

async function sanitizeUnauthenticatedGeminiRequest(request) {
  let body;
  try {
    body = await request.clone().json();
  } catch {
    return request; // JSON inválido: o handler responde 400 sem chamar o upstream.
  }
  const sanitized = stripUnauthenticatedGeminiFields(body);
  if (sanitized === body) return request;
  const headers = new Headers(request.headers);
  headers.delete('content-length');
  return new Request(request.url, {
    method: request.method,
    headers,
    body: JSON.stringify(sanitized),
  });
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const rateLimitBuckets = new Map();
const memoryTelemetryLogs = [];
const memoryRumSamples = [];
const RUM_KEY = 'telemetry/rum.json';
const RUM_METRIC_NAMES = ['LCP', 'CLS', 'INP', 'FCP', 'TTFB'];

function computePercentile(sortedValues, p) {
  if (!sortedValues.length) return null;
  const idx = Math.min(
    sortedValues.length - 1,
    Math.max(0, Math.ceil((p / 100) * sortedValues.length) - 1),
  );
  return sortedValues[idx];
}

function summarizeRumSamples(samples) {
  const metrics = {};
  for (const name of RUM_METRIC_NAMES) {
    const values = samples
      .map((s) => s?.metrics?.[name])
      .filter((v) => typeof v === 'number' && Number.isFinite(v) && v >= 0)
      .sort((a, b) => a - b);
    metrics[name] = {
      p50: computePercentile(values, 50),
      p75: computePercentile(values, 75),
      count: values.length,
    };
  }
  return metrics;
}

function withCorrelationId(response, correlationId) {
  const headers = new Headers(response.headers);
  headers.set('X-Correlation-Id', correlationId);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function checkRateLimit(request, routeKey, maxPerMinute, userId = null) {
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';
  const now = Date.now();
  const bucketKey = userId ? `${routeKey}:user:${userId}` : `${routeKey}:ip:${ip}`;
  if (rateLimitBuckets.size > 500) {
    for (const [k, v] of rateLimitBuckets.entries()) {
      if (v.resetAt <= now) rateLimitBuckets.delete(k);
    }
  }
  const existing = rateLimitBuckets.get(bucketKey);
  if (!existing || existing.resetAt <= now) {
    rateLimitBuckets.set(bucketKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: maxPerMinute - 1, resetSec: 60 };
  }
  existing.count += 1;
  const resetSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  if (existing.count > maxPerMinute) {
    return { allowed: false, remaining: 0, resetSec };
  }
  return {
    allowed: true,
    remaining: Math.max(0, maxPerMinute - existing.count),
    resetSec,
  };
}

async function withLatencyMetric(routeKey, fn) {
  const startedAt = Date.now();
  try {
    return await fn();
  } finally {
    recordRouteLatency(routeKey, Date.now() - startedAt);
  }
}

async function handleTelemetryRequest(request, env) {
  const TELEMETRY_KEY = 'telemetry/errors.json';
  if (request.method === 'GET') {
    const adminCheck = await requireAdminAuth(request, env, verifySupabaseJwt);
    if (!adminCheck.ok) return adminCheck.response;
    let logs = [...memoryTelemetryLogs];
    if (env.MEDIA_BUCKET) {
      try {
        const obj = await env.MEDIA_BUCKET.get(TELEMETRY_KEY);
        if (obj) {
          const parsed = await obj.json();
          if (Array.isArray(parsed)) logs = parsed;
        }
      } catch {
        // Ignore R2 read error
      }
    }
    return jsonResponse({ ok: true, logs });
  }

  if (request.method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400);
    }
    if (body.message !== undefined && typeof body.message !== 'string') return jsonResponse({ error: 'Invalid message' }, 400);
    if (body.stack !== undefined && typeof body.stack !== 'string') return jsonResponse({ error: 'Invalid stack' }, 400);
    if (body.route !== undefined && typeof body.route !== 'string') return jsonResponse({ error: 'Invalid route' }, 400);
    if (body.version !== undefined && typeof body.version !== 'string') return jsonResponse({ error: 'Invalid version' }, 400);
    if (body.platform !== undefined && typeof body.platform !== 'string') return jsonResponse({ error: 'Invalid platform' }, 400);

    const entry = {
      id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      message: sanitizeTelemetryText(boundedTelemetryString(body.message, 'Unknown error', 600), 300),
      stack: sanitizeTelemetryText(boundedTelemetryString(body.stack, '', 1600), 800),
      route: sanitizeTelemetryRoute(boundedTelemetryString(body.route, '/', 480), 120),
      version: sanitizeTelemetryText(boundedTelemetryString(body.version, 'unknown', 32), 32),
      platform: sanitizeTelemetryText(boundedTelemetryString(body.platform, 'web', 32), 32),
      timestamp: new Date().toISOString(),
    };
    memoryTelemetryLogs.unshift(entry);
    if (memoryTelemetryLogs.length > 100) memoryTelemetryLogs.length = 100;

    if (env.MEDIA_BUCKET) {
      try {
        let existing = [];
        const prev = await env.MEDIA_BUCKET.get(TELEMETRY_KEY);
        if (prev) {
          const parsed = await prev.json().catch(() => []);
          if (Array.isArray(parsed)) existing = parsed;
        }
        const next = [entry, ...existing].slice(0, 100);
        await env.MEDIA_BUCKET.put(TELEMETRY_KEY, JSON.stringify(next), {
          httpMetadata: { contentType: 'application/json' },
        });
        const dayKey = `telemetry/daily-${entry.timestamp.slice(0, 10)}.json`;
        await env.MEDIA_BUCKET.put(dayKey, JSON.stringify(next.slice(0, 50)), {
          httpMetadata: { contentType: 'application/json' },
        });
      } catch {
        // Keep memory fallback
      }
    }
    return jsonResponse({ ok: true, id: entry.id });
  }

  return jsonResponse({ error: 'Method not allowed' }, 405);
}

async function handleRumRequest(request, env, correlationId) {
  if (request.method === 'GET') {
    const adminCheck = await requireAdminAuth(request, env, verifySupabaseJwt);
    if (!adminCheck.ok) return adminCheck.response;
    let samples = [...memoryRumSamples];
    if (env.MEDIA_BUCKET) {
      try {
        const obj = await env.MEDIA_BUCKET.get(RUM_KEY);
        if (obj) {
          const parsed = await obj.json();
          if (Array.isArray(parsed)) samples = parsed;
        }
      } catch {
        // Keep memory fallback
      }
    }
    return jsonResponse({
      ok: true,
      count: samples.length,
      metrics: summarizeRumSamples(samples),
      updatedAt: samples[0]?.timestamp || null,
    });
  }

  if (request.method === 'POST') {
    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }
    if (body.route !== undefined && typeof body.route !== 'string') return jsonResponse({ ok: false, error: 'Invalid route' }, 400);
    if (body.correlationId !== undefined && typeof body.correlationId !== 'string') {
      return jsonResponse({ ok: false, error: 'Invalid correlationId' }, 400);
    }
    if (
      body.metrics !== undefined &&
      (body.metrics === null || typeof body.metrics !== 'object' || Array.isArray(body.metrics))
    ) {
      return jsonResponse({ ok: false, error: 'Invalid metrics' }, 400);
    }

    const rawMetrics =
      body && typeof body.metrics === 'object' && body.metrics !== null
        ? body.metrics
        : body;
    const normalizedMetrics = {};
    for (const name of RUM_METRIC_NAMES) {
      const candidate = rawMetrics?.[name] ?? rawMetrics?.[name.toLowerCase()];
      if (typeof candidate === 'number' && Number.isFinite(candidate) && candidate >= 0) {
        normalizedMetrics[name] = name === 'CLS' ? Number(candidate.toFixed(4)) : Math.round(candidate);
      }
    }

    const safeCorrelationId = String(body.correlationId || correlationId).replace(/[^a-zA-Z0-9_.:-]/g, '').slice(0, 64);
    const sample = {
      id: `rum-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      correlationId: safeCorrelationId || crypto.randomUUID(),
      route: sanitizeTelemetryRoute(boundedTelemetryString(body.route, '/', 480), 120),
      metrics: normalizedMetrics,
      timestamp: new Date().toISOString(),
    };

    memoryRumSamples.unshift(sample);
    if (memoryRumSamples.length > 200) memoryRumSamples.length = 200;

    let totalCount = memoryRumSamples.length;
    if (env.MEDIA_BUCKET) {
      try {
        let existing = [];
        const prev = await env.MEDIA_BUCKET.get(RUM_KEY);
        if (prev) {
          const parsed = await prev.json().catch(() => []);
          if (Array.isArray(parsed)) existing = parsed;
        }
        const next = [sample, ...existing].slice(0, 200);
        totalCount = next.length;
        await env.MEDIA_BUCKET.put(RUM_KEY, JSON.stringify(next), {
          httpMetadata: { contentType: 'application/json' },
        });
      } catch {
        // Keep memory fallback
      }
    }

    return jsonResponse({ ok: true, id: sample.id, count: totalCount });
  }

  return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
}

async function handleVoiceSessionRequest(request) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  let body = {};
  try {
    const rawText = await request.text();
    if (rawText.trim()) body = JSON.parse(rawText);
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }
  if (
    body.mode !== undefined &&
    (typeof body.mode !== 'string' || body.mode.length > 64 || !/^[a-zA-Z0-9_-]+$/.test(body.mode))
  ) {
    return jsonResponse({ ok: false, error: 'Invalid mode' }, 400);
  }

  return jsonResponse({
    ok: true,
    sessionId: crypto.randomUUID(),
    transport: 'streaming_duplex',
    bargeInThresholdMs: 150,
    sttModel: '@cf/openai/whisper',
    ttsEndpoint: '/api/tts',
    sseEndpoint: '/api/gemini-tutor?stream=1',
    serverTime: new Date().toISOString(),
  });
}

async function routeRequest(request, env, ctx, correlationId) {
  if (request.method === 'OPTIONS') {
    const corsCheck = resolveAllowedOrigin(request, env);
    if (!corsCheck.allowed) {
      return new Response(JSON.stringify({ ok: false, error: 'Origin not allowed', reason: 'cors_forbidden' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json; charset=utf-8', Vary: 'Origin' },
      });
    }
    return new Response(null, { status: 204, headers: buildCorsHeaders(request, env) });
  }

  const url = new URL(request.url);
  const path = url.pathname;

  if (path === '/' || path === '/health' || path === '/api/health') {
    return jsonResponse({
      ok: true,
      service: 'fluentbridge-api',
      version: WORKER_VERSION,
      accentCount: 65,
      supportedLanguages: ['en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt'],
      endpoints: ['/api/health', '/api/tts', '/api/stt', '/api/gemini-tutor', '/api/translate', '/api/youtube-study', '/api/news', '/api/media/list', '/api/media/*', '/api/billing/plans', '/api/billing/checkout', '/api/billing/webhook', '/api/google-meet/status', '/api/google-meet/auth-url', '/api/google-meet/callback', '/api/google-meet/disconnect', '/api/google-meet/create-event', '/api/google-meet/update-event', '/api/google-meet/delete-event', '/api/google-meet/webhook', '/api/lti/jwks', '/api/lti/launch', '/api/lti/grade-passback', '/api/certificates/register', '/api/certificates/verify', '/api/moderate', '/api/push/vapid-public-key', '/api/push/subscribe', '/api/push/send', '/api/admin/pitr/list', '/api/admin/pitr/snapshot', '/api/admin/pitr/verify', '/api/admin/pitr/reencrypt', '/api/admin/oauth/reencrypt', '/api/admin/users/reset-password', '/api/telemetry', '/api/rum', '/api/voice-session', '/api/admin/quotas'],
      billingEnabled: env.BILLING_ENABLED === 'true',
      rateLimits: {
        ttsPerMin: 120,
        sttPerMin: 60,
        geminiTutorPerMin: 60,
        translatePerMin: 40,
        youtubePerMin: 20,
        dailyQuotas: { tts: 2000, stt: 200, geminiTutor: 250, translate: 300, youtube: 100, azureTtsChars: 15000, adminPasswordReset: 100 },
      },
      hasAiBinding: Boolean(env.AI),
      hasGeminiSecret: Boolean(env.GEMINI_API_KEY),
      hasAzureSpeech: Boolean(env.AZURE_SPEECH_KEY && env.AZURE_SPEECH_REGION),
      hasSupabaseServiceRole: Boolean(env.SUPABASE_SERVICE_ROLE_KEY),
      hasAlertWebhook: Boolean(env.ALERT_WEBHOOK_URL),
      hasR2Bucket: Boolean(env.MEDIA_BUCKET),
      quotaBackend: env?.QUOTA_COORDINATOR ? 'durable_object_sqlite' : 'r2',
      jwtMode: isSupabaseJwtRequired(env) ? 'strict' : 'hybrid',
      geminiJwtRequired: isSupabaseJwtRequired(env),
    });
  }

    if (path === '/api/tts') {
      let auth;
      try {
        auth = await verifySupabaseJwt(request, env);
      } catch {
        auth = { authenticated: false, userId: null, reason: 'auth_upstream_unavailable' };
      }
      if (!auth.authenticated) {
        return jsonResponse(
          {
            ok: false,
            error: 'Authentication required',
            reason: 'auth_required',
            authReason: auth.reason || 'auth_required',
          },
          401,
        );
      }
      const rl = checkRateLimit(
        request,
        'tts',
        auth.authenticated ? 120 : 30,
        auth.authenticated ? auth.userId : null,
      );
      if (!rl.allowed) {
        recordRateLimitBlock('tts');
        return jsonResponse(
          { ok: false, error: 'Rate limit exceeded for /api/tts', retryAfterSec: rl.resetSec },
          429,
          { 'Retry-After': String(rl.resetSec), 'X-RateLimit-Remaining': '0', 'X-RateLimit-Reset': String(rl.resetSec) },
        );
      }
      if (env.MEDIA_BUCKET) {
        const dq = await checkPersistentDailyQuota(env, request, 'tts', 2000, auth.userId);
        if (!dq.allowed) {
          return jsonResponse({ ok: false, error: 'Daily TTS quota exceeded' }, 429, { 'Retry-After': '60' });
        }
      }
      return withLatencyMetric('tts', () => handleTtsRequest(request, env, ctx));
    }

    if (path === '/api/stt') {
      const auth = await verifySupabaseJwt(request, env);
      if (isSupabaseJwtRequired(env) && !auth.authenticated) {
        return jsonResponse(
          {
            ok: false,
            error: 'Authentication required',
            reason: 'auth_required',
            authReason: auth.reason || 'auth_required',
          },
          401,
        );
      }
      const rl = checkRateLimit(request, 'stt', auth.authenticated ? 60 : 30, auth.userId);
      if (!rl.allowed) {
        recordRateLimitBlock('stt');
        return jsonResponse(
          { ok: false, error: 'Rate limit exceeded for /api/stt', retryAfterSec: rl.resetSec },
          429,
          { 'Retry-After': String(rl.resetSec), 'X-RateLimit-Remaining': '0', 'X-RateLimit-Reset': String(rl.resetSec) },
        );
      }
      const dq = await checkPersistentDailyQuota(env, request, 'stt', 200, auth.userId);
      if (!dq.allowed) {
        return jsonResponse({ ok: false, error: 'Daily STT quota exceeded' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('stt', () => handleSttRequest(request, env));
    }

    if (path === '/api/gemini-tutor') {
      const auth = await verifySupabaseJwt(request, env);
      // Fail-closed: sem REQUIRE_SUPABASE_JWT, JWT é exigido; só o opt-out
      // explícito REQUIRE_SUPABASE_JWT=false permite cliente não autenticado.
      if (isSupabaseJwtRequired(env) && !auth.authenticated) {
        return jsonResponse(
          {
            ok: false,
            error: 'Authentication required',
            reason: 'auth_required',
            authReason: auth.reason || 'auth_required',
          },
          401,
        );
      }
      const rl = checkRateLimit(request, 'gemini', auth.authenticated ? 60 : 30, auth.userId);
      if (!rl.allowed) {
        recordRateLimitBlock('gemini');
        return jsonResponse(
          { ok: false, error: 'Rate limit exceeded for /api/gemini-tutor', retryAfterSec: rl.resetSec },
          429,
          { 'Retry-After': String(rl.resetSec), 'X-RateLimit-Remaining': '0', 'X-RateLimit-Reset': String(rl.resetSec) },
        );
      }
      const dq = await checkPersistentDailyQuota(env, request, 'gemini', 250, auth.userId);
      if (!dq.allowed) {
        return jsonResponse({ ok: false, error: 'Daily AI Tutor quota exceeded' }, 429, { 'Retry-After': '60' });
      }
      // No opt-out explícito, cliente sem auth nunca injeta systemInstruction
      // nem generationConfig arbitrários no upstream.
      const geminiRequest = auth.authenticated
        ? request
        : await sanitizeUnauthenticatedGeminiRequest(request);
      return withLatencyMetric('gemini', () => handleGeminiTutorRequest(geminiRequest, env));
    }

    if (path === '/api/translate') {
      const auth = await verifySupabaseJwt(request, env);
      if (isSupabaseJwtRequired(env) && !auth.authenticated) {
        return jsonResponse(
          {
            ok: false,
            error: 'Authentication required',
            reason: 'auth_required',
            authReason: auth.reason || 'auth_required',
          },
          401,
        );
      }
      const rl = checkRateLimit(request, 'translate', 40, auth.userId);
      if (!rl.allowed) {
        recordRateLimitBlock('translate');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/translate' }, 429, { 'Retry-After': '60' });
      }
      const dq = await checkPersistentDailyQuota(env, request, 'translate', 300, auth.userId);
      if (!dq.allowed) {
        return jsonResponse({ ok: false, error: 'Daily translator quota exceeded' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('translate', () => handleTranslateRequest(request, env));
    }

    if (path === '/api/youtube-study') {
      const auth = await verifySupabaseJwt(request, env);
      if (isSupabaseJwtRequired(env) && !auth.authenticated) {
        return jsonResponse(
          {
            ok: false,
            error: 'Authentication required',
            reason: 'auth_required',
            authReason: auth.reason || 'auth_required',
          },
          401,
        );
      }
      const rl = checkRateLimit(request, 'youtube', 20, auth.userId);
      if (!rl.allowed) {
        recordRateLimitBlock('youtube');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/youtube-study' }, 429, { 'Retry-After': '60' });
      }
      const dq = await checkPersistentDailyQuota(env, request, 'youtube', 100, auth.userId);
      if (!dq.allowed) {
        return jsonResponse({ ok: false, error: 'Daily YouTube study quota exceeded' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('youtube', () => handleYouTubeStudyRequest(request, env));
    }

    if (path === '/api/news' || path === '/api/news/refresh') {
      let allowOnDemandGeneration = false;
      if (path === '/api/news/refresh') {
        const adminCheck = await requireAdminAuth(request, env, verifySupabaseJwt);
        if (!adminCheck.ok) return adminCheck.response;
        allowOnDemandGeneration = true;
      } else {
        const authHeader = request.headers.get('Authorization') || '';
        if (authHeader.startsWith('Bearer ')) {
          const auth = await verifySupabaseJwt(request, env);
          allowOnDemandGeneration = Boolean(auth?.authenticated);
        }
      }
      const rl = checkRateLimit(request, 'news', 30);
      if (!rl.allowed) {
        recordRateLimitBlock('news');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/news' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('news', () =>
        handleNewsRequest(request, env, path, { allowOnDemandGeneration }),
      );
    }

    if (path.startsWith('/api/media/')) {
      if (path === '/api/media/list') {
        const rl = checkRateLimit(request, 'media-list', 60);
        if (!rl.allowed) {
          recordRateLimitBlock('media-list');
          return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/media/list' }, 429, { 'Retry-After': '60' });
        }
      }
      if (path === '/api/media/upload') {
        const rl = checkRateLimit(request, 'media-upload', 30);
        if (!rl.allowed) {
          recordRateLimitBlock('media-upload');
          return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/media/upload' }, 429, { 'Retry-After': '60' });
        }
      }
      return handleMediaRequest(request, env, path, { verifySupabaseJwt });
    }

    if (path.startsWith('/api/billing/')) {
      const limit = path === '/api/billing/webhook' ? 60 : 30;
      const rl = checkRateLimit(request, 'billing', limit);
      if (!rl.allowed) {
        recordRateLimitBlock('billing');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/billing/*' }, 429, { 'Retry-After': '60' });
      }
      return handleBillingRequest(request, env, path, { verifySupabaseJwt });
    }

    if (path.startsWith('/api/google-meet/')) {
      // O callback OAuth é uma navegação do Google (nunca pode ser bloqueado por limite de IP,
      // senão a sessão não é persistida) e redes móveis (CGNAT) compartilham IPs.
      const isOAuthCallback = path === '/api/google-meet/callback';
      const rl = isOAuthCallback
        ? { allowed: true }
        : checkRateLimit(request, 'google-meet', 120);
      if (!rl.allowed) {
        recordRateLimitBlock('google-meet');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/google-meet/*' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('google-meet', () => handleGoogleMeetRequest(request, env, path, { verifySupabaseJwt }));
    }

    if (path.startsWith('/api/lti/')) {
      const rl = checkRateLimit(request, 'lti', 40);
      if (!rl.allowed) {
        recordRateLimitBlock('lti');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/lti/*' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('lti', () => handleLtiRequest(request, env));
    }

    if (path.startsWith('/api/certificates/')) {
      const rl = checkRateLimit(request, 'certificates', 60);
      if (!rl.allowed) {
        recordRateLimitBlock('certificates');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/certificates/*' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('certificates', () =>
        handleCertificatesRequest(request, env, { verifySupabaseJwt }),
      );
    }

    if (path === '/api/moderate') {
      const authCheck = await requireAuthenticated(request, env, verifySupabaseJwt);
      if (!authCheck.ok) return authCheck.response;
      const rl = checkRateLimit(request, 'moderate', 30, authCheck.auth.userId);
      if (!rl.allowed) {
        recordRateLimitBlock('moderate');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/moderate' }, 429, { 'Retry-After': '60' });
      }
      const dq = await checkPersistentDailyQuota(env, request, 'moderate', 120, authCheck.auth.userId);
      if (!dq.allowed) {
        return jsonResponse({ ok: false, error: 'Daily moderation quota exceeded' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('moderate', () => handleModerateRequest(request, env));
    }

    if (path.startsWith('/api/push/')) {
      const rl = checkRateLimit(request, 'push', 40);
      if (!rl.allowed) {
        recordRateLimitBlock('push');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/push/*' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('push', () => handlePushRequest(request, env, { verifySupabaseJwt }));
    }

    if (path.startsWith('/api/admin/pitr/')) {
      const rl = checkRateLimit(request, 'admin-pitr', 20);
      if (!rl.allowed) {
        recordRateLimitBlock('admin-pitr');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/admin/pitr/*' }, 429, { 'Retry-After': '60' });
      }
      return handlePitrBackupRequest(request, env, { verifySupabaseJwt });
    }

    if (path === '/api/admin/oauth/reencrypt') {
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
      }
      const rl = checkRateLimit(request, 'admin-oauth-reencrypt', 10);
      if (!rl.allowed) {
        recordRateLimitBlock('admin-oauth-reencrypt');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/admin/oauth/reencrypt' }, 429, { 'Retry-After': '60' });
      }
      const adminCheck = await requireAdminAuth(request, env, verifySupabaseJwt);
      if (!adminCheck.ok) return adminCheck.response;
      const body = await request.json().catch(() => ({}));
      const result = await reencryptStoredOAuthRecords(env, body || {});
      return jsonResponse(result, result.status || 200);
    }

    if (path === '/api/admin/users/reset-password') {
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
      }
      const adminCheck = await requireAdminAuth(request, env, verifySupabaseJwt);
      if (!adminCheck.ok) return adminCheck.response;
      const rl = checkRateLimit(request, 'admin-password-reset', 15, adminCheck.auth.userId);
      if (!rl.allowed) {
        recordRateLimitBlock('admin-password-reset');
        return jsonResponse(
          { ok: false, error: 'Rate limit exceeded for /api/admin/users/reset-password', retryAfterSec: rl.resetSec },
          429,
          { 'Retry-After': String(rl.resetSec), 'X-RateLimit-Remaining': '0', 'X-RateLimit-Reset': String(rl.resetSec) },
        );
      }
      const dq = await checkPersistentDailyQuota(env, request, 'adminPasswordReset', 100, adminCheck.auth.userId);
      if (!dq.allowed) {
        recordRateLimitBlock('adminPasswordReset');
        void dispatchOperationalAlert(env, {
          key: 'quota:adminPasswordReset',
          severity: 'warning',
          route: '/api/admin/users/reset-password',
          message: 'Daily admin password reset quota exceeded',
        });
        return jsonResponse({ ok: false, error: 'Daily admin password reset quota exceeded' }, 429, { 'Retry-After': '60' });
      }
      return withLatencyMetric('adminPasswordReset', () =>
        handleAdminPasswordResetRequest(request, env, { auth: adminCheck.auth, verifySupabaseJwt }),
      );
    }

    if (path === '/api/admin/quotas') {
      const rl = checkRateLimit(request, 'admin-quotas', 30);
      if (!rl.allowed) {
        recordRateLimitBlock('admin-quotas');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/admin/quotas' }, 429, { 'Retry-After': '60' });
      }
      return handleAdminQuotasRequest(request, env, { verifySupabaseJwt });
    }

    if (path === '/api/telemetry') {
      const rl = checkRateLimit(request, 'telemetry', 20);
      if (!rl.allowed) {
        recordRateLimitBlock('telemetry');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/telemetry' }, 429, { 'Retry-After': '60' });
      }
      return handleTelemetryRequest(request, env);
    }

    if (path === '/api/rum') {
      const rl = checkRateLimit(request, 'rum', 60);
      if (!rl.allowed) {
        recordRateLimitBlock('rum');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/rum' }, 429, { 'Retry-After': '60' });
      }
      return handleRumRequest(request, env, correlationId);
    }

    if (path === '/api/voice-session') {
      const authCheck = await requireAuthenticated(request, env, verifySupabaseJwt);
      if (!authCheck.ok) return authCheck.response;
      const rl = checkRateLimit(request, 'voice-session', 30, authCheck.auth.userId);
      if (!rl.allowed) {
        recordRateLimitBlock('voice-session');
        return jsonResponse({ ok: false, error: 'Rate limit exceeded for /api/voice-session' }, 429, { 'Retry-After': '60' });
      }
      return handleVoiceSessionRequest(request);
    }

    return jsonResponse({ error: 'Not found' }, 404);
}

/**
 * Ciclo 12 (INF-12): Seleciona de forma pura quais jobs agendados devem executar neste tick.
 * Um único trigger de 15 em 15 minutos respeita o limite Free de crons da Cloudflare sem perder lembretes T-15m
 * nem as rotinas diárias das 06:00 UTC (compatível também com o cron legado `0 6 * * *`).
 */
export function selectScheduledJobNames(cron, now = new Date()) {
  const names = ['dispatchDueLiveReminders'];
  const isLegacyDaily = cron === '0 6 * * *';
  const isDailyWindow = now.getUTCHours() === 6 && now.getUTCMinutes() < 15;
  if (isLegacyDaily || isDailyWindow) {
    names.unshift('refreshDailyNewsInR2', 'runScheduledPitrBackup');
  }
  return names;
}

export default {
  async fetch(request, env, ctx) {
    const incomingId = request.headers.get('X-Correlation-Id');
    const correlationId =
      incomingId && incomingId.trim() ? incomingId.trim().slice(0, 64) : crypto.randomUUID();
    try {
      const response = await routeRequest(request, env, ctx, correlationId);
      if (response.status >= 500 && ctx?.waitUntil) {
        const url = new URL(request.url);
        ctx.waitUntil(
          dispatchOperationalAlert(env, {
            key: `http_5xx:${url.pathname}`,
            severity: 'critical',
            route: url.pathname,
            message: `HTTP ${response.status} em ${url.pathname} (corr=${correlationId})`,
          }),
        );
      }
      return withCorrelationId(applyCorsHeaders(response, request, env), correlationId);
    } catch (err) {
      const url = new URL(request.url);
      if (ctx?.waitUntil) {
        ctx.waitUntil(
          dispatchOperationalAlert(env, {
            key: `worker_exception:${url.pathname}`,
            severity: 'critical',
            route: url.pathname,
            message: err instanceof Error ? err.message : 'Unhandled Worker exception',
          }),
        );
      }
      const errResp = jsonResponse({ ok: false, error: 'Internal server error', correlationId }, 500);
      return withCorrelationId(applyCorsHeaders(errResp, request, env), correlationId);
    }
  },

  async scheduled(event, env, ctx) {
    const cron = event?.cron || '*/15 * * * *';
    const jobNames = selectScheduledJobNames(cron, new Date());
    const runners = {
      dispatchDueLiveReminders: () => dispatchDueLiveReminders(env),
      refreshDailyNewsInR2: () => refreshDailyNewsInR2(env),
      runScheduledPitrBackup: () => runScheduledPitrBackup(env),
    };
    const run = async () => {
      const jobs = jobNames.map((name) => [name, runners[name]()]);
      const results = await Promise.allSettled(jobs.map(([, p]) => p));
      for (let i = 0; i < results.length; i++) {
        const res = results[i];
        const jobName = jobs[i][0];
        if (res.status === 'rejected') {
          await dispatchOperationalAlert(env, {
            key: `cron:${jobName}`,
            severity: 'critical',
            route: 'scheduled',
            message: `Cron ${cron} falhou em ${jobName}: ${res.reason instanceof Error ? res.reason.message : String(res.reason)}`,
          });
        } else if (res.value && typeof res.value === 'object' && res.value.ok === false) {
          await dispatchOperationalAlert(env, {
            key: `cron:${jobName}`,
            severity: 'warning',
            route: 'scheduled',
            message: `Cron ${cron} retornou ok=false em ${jobName}`,
          });
        }
      }
    };
    ctx.waitUntil(run());
  },
};
