/**
 * @file cloudflare-worker/routes/adminQuotas.js
 * @description Rota GET /api/admin/quotas do Worker: retorna consumo diário, acumulado de 7 dias, latência média/p95, auditoria de rate limit, saúde dos feeds de notícias no R2, estimativa de uso do R2 e auditoria booleana de segredos.
 * @exports handleAdminQuotasRequest
 */
import { jsonResponse } from '../lib/http.js';
import { getDailyQuotasSnapshot, getRateLimitAuditSnapshot } from '../lib/quotas.js';

const R2_AUDIT_PREFIXES = ['tts/', 'news/', 'quotas/', 'telemetry/'];

async function inspectNewsFeedsHealth(bucket) {
  const today = new Date().toISOString().slice(0, 10);
  if (!bucket) {
    return {
      connected: false,
      status: 'unavailable',
      today,
      todayLanguagesCount: 0,
      latestDate: null,
    };
  }

  try {
    const listed = await bucket.list({ prefix: 'news/', limit: 250 });
    const objs = listed?.objects || [];
    const todayLangs = new Set();
    let latestDate = null;

    for (const obj of objs) {
      const match = String(obj.key || '').match(/^news\/([a-z]{2})\/(\d{4}-\d{2}-\d{2})\.json$/);
      if (!match) continue;
      const [, lang, dateStr] = match;
      if (dateStr === today) {
        todayLangs.add(lang);
      }
      if (!latestDate || dateStr > latestDate) {
        latestDate = dateStr;
      }
    }

    const status =
      todayLangs.size >= 17
        ? 'healthy'
        : todayLangs.size > 0
          ? 'partial'
          : latestDate
            ? 'stale'
            : 'empty';

    return {
      connected: true,
      status,
      today,
      todayLanguagesCount: todayLangs.size,
      latestDate,
      sampledObjects: objs.length,
      truncated: Boolean(listed?.truncated),
    };
  } catch {
    return {
      connected: true,
      status: 'error',
      today,
      todayLanguagesCount: 0,
      latestDate: null,
    };
  }
}

async function estimateR2Usage(bucket) {
  if (!bucket) {
    return {
      connected: false,
      totalObjects: 0,
      totalBytes: 0,
      prefixes: {},
    };
  }

  const entries = await Promise.all(
    R2_AUDIT_PREFIXES.map(async (prefix) => {
      try {
        const listed = await bucket.list({ prefix, limit: 250 });
        const objs = listed?.objects || [];
        let bytes = 0;
        for (const obj of objs) {
          bytes += Number(obj?.size || 0);
        }
        return [prefix, { objects: objs.length, bytes, truncated: Boolean(listed?.truncated) }];
      } catch {
        return [prefix, { objects: 0, bytes: 0, truncated: false }];
      }
    }),
  );

  const prefixes = {};
  let totalObjects = 0;
  let totalBytes = 0;
  for (const [prefix, stats] of entries) {
    prefixes[prefix] = stats;
    totalObjects += stats.objects;
    totalBytes += stats.bytes;
  }

  return {
    connected: true,
    totalObjects,
    totalBytes,
    prefixes,
  };
}

export async function handleAdminQuotasRequest(request, env, { verifySupabaseJwt }) {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  if (env.REQUIRE_SUPABASE_JWT === 'true') {
    const auth = await verifySupabaseJwt(request, env);
    if (!auth.authenticated) {
      return jsonResponse(
        { ok: false, error: 'Authentication required for admin quotas' },
        401,
      );
    }
  }

  const url = new URL(request.url);
  const daysParam = Number(url.searchParams.get('days') || '7');

  const [snapshot, newsFeedsHealth, r2Usage] = await Promise.all([
    getDailyQuotasSnapshot(env, daysParam),
    inspectNewsFeedsHealth(env.MEDIA_BUCKET),
    estimateR2Usage(env.MEDIA_BUCKET),
  ]);

  const secretsAudit = {
    geminiKey: Boolean(env.GEMINI_API_KEY),
    aiBinding: Boolean(env.AI),
    supabaseJwtSecret: Boolean(env.REQUIRE_SUPABASE_JWT),
    googleMeetOAuth: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
    stripeSecret: Boolean(env.STRIPE_SECRET_KEY),
    mercadoPagoToken: Boolean(env.MERCADOPAGO_ACCESS_TOKEN),
    workerVersion: '15.0.0',
  };

  return jsonResponse({
    ...snapshot,
    rateLimitBlocks: getRateLimitAuditSnapshot(),
    newsFeedsHealth,
    r2Usage,
    secretsAudit,
  });
}
