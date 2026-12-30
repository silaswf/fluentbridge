/**
 * @file cloudflare-worker/routes/adminQuotas.js
 * @description Rota GET /api/admin/quotas do Worker: retorna consumo diário, acumulado de 7 dias, projeção mensal Azure F0 (AUD-14), latência média/p95, auditoria de rate limit, saúde dos feeds de notícias no R2, estimativa de uso do R2 e auditoria booleana de segredos.
 * @exports AZURE_FREE_MONTHLY_CHAR_LIMIT, buildAzureQuotaSummary, handleAdminQuotasRequest
 */
import { isAdminAuth } from '../lib/auth.js';
import { jsonResponse } from '../lib/http.js';
import { getDailyQuotasSnapshot, getRateLimitAuditSnapshot } from '../lib/quotas.js';
import { WORKER_VERSION } from '../lib/version.js';

export const AZURE_FREE_MONTHLY_CHAR_LIMIT = 500_000;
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

function classifyAlertLevel(tokens, ttsChars, r2Mb, azureFreeQuotaPercent = 0) {
  if (tokens >= 2_500_000 || ttsChars >= 1_500_000 || r2Mb >= 4096 || azureFreeQuotaPercent >= 90) {
    return 'critical';
  }
  if (tokens >= 1_500_000 || ttsChars >= 900_000 || r2Mb >= 2500 || azureFreeQuotaPercent >= 75) {
    return 'warning';
  }
  return 'healthy';
}

export function buildAzureQuotaSummary(snapshot, daysWindow = 7) {
  const safeDays = Math.max(1, Number(daysWindow || 7));
  const scaleToMonth = 30 / safeDays;
  const routes = Array.isArray(snapshot?.routes) ? snapshot.routes : [];
  const azureRoute = routes.find((r) => r.key === 'azureTts');
  const usedTodayChars = Number(azureRoute?.usedToday || 0);
  const dailyLimitChars = Number(azureRoute?.limitPerActor || 15_000);
  const periodChars = Number(azureRoute?.sevenDayTotal ?? usedTodayChars);
  const projectedMonthlyChars = Math.round(periodChars * scaleToMonth);
  const freeQuotaPercent = Math.round(
    (projectedMonthlyChars / AZURE_FREE_MONTHLY_CHAR_LIMIT) * 100,
  );
  const alertLevel =
    freeQuotaPercent >= 90 ? 'critical' : freeQuotaPercent >= 75 ? 'warning' : 'healthy';

  return {
    usedTodayChars,
    dailyLimitChars,
    periodChars,
    projectedMonthlyChars,
    monthlyFreeLimitChars: AZURE_FREE_MONTHLY_CHAR_LIMIT,
    freeQuotaPercent,
    alertLevel,
  };
}

function buildTenantProjections(snapshot, r2Usage, daysWindow = 7) {
  const safeDays = Math.max(1, Number(daysWindow || 7));
  const scaleToMonth = 30 / safeDays;
  const routes = Array.isArray(snapshot?.routes) ? snapshot.routes : [];

  const geminiRoute = routes.find((r) => r.key === 'gemini');
  const ttsRoute = routes.find((r) => r.key === 'tts');
  const azureTtsRoute = routes.find((r) => r.key === 'azureTts');

  const geminiReqs = Number(geminiRoute?.sevenDayTotal || geminiRoute?.usedToday || 0);
  const ttsReqs = Number(ttsRoute?.sevenDayTotal || ttsRoute?.usedToday || 0);
  const azureFallbackChars = Number(azureTtsRoute?.sevenDayTotal || 0);
  void azureFallbackChars;

  const azureSummary = buildAzureQuotaSummary(snapshot, safeDays);
  const projectedMonthlyGeminiTokens = Math.round(geminiReqs * scaleToMonth * 650);
  const billableTtsChars = Math.round(ttsReqs * scaleToMonth * 180);
  const billableAzureOverflowChars = Math.max(
    0,
    azureSummary.projectedMonthlyChars - AZURE_FREE_MONTHLY_CHAR_LIMIT,
  );
  const projectedMonthlyTtsChars = billableTtsChars + azureSummary.projectedMonthlyChars;
  const currentR2Mb = Number(((r2Usage?.totalBytes || 0) / (1024 * 1024)).toFixed(2));
  const projectedMonthlyR2Mb = Number((currentR2Mb * 1.15).toFixed(2));

  const estimatedMonthlyUsd = Number(
    (
      (projectedMonthlyGeminiTokens / 1_000_000) * 0.15 +
      ((billableTtsChars + billableAzureOverflowChars) / 1_000_000) * 4.0 +
      (projectedMonthlyR2Mb / 1024) * 0.015
    ).toFixed(2),
  );

  const alertLevel = classifyAlertLevel(
    projectedMonthlyGeminiTokens,
    projectedMonthlyTtsChars,
    projectedMonthlyR2Mb,
    azureSummary.freeQuotaPercent,
  );

  return [
    {
      tenantId: 'default-platform',
      tenantName: 'Plataforma Global (Consolidado)',
      projectedMonthlyGeminiTokens,
      projectedMonthlyTtsChars,
      projectedMonthlyAzureChars: azureSummary.projectedMonthlyChars,
      azureFreeQuotaPercent: azureSummary.freeQuotaPercent,
      projectedMonthlyR2Mb,
      estimatedMonthlyUsd,
      alertLevel,
    },
  ];
}

export async function handleAdminQuotasRequest(request, env, { verifySupabaseJwt }) {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  if (typeof verifySupabaseJwt !== 'function') {
    return jsonResponse(
      { ok: false, error: 'Authentication verifier not configured' },
      500,
    );
  }
  const auth = await verifySupabaseJwt(request, env);
  if (!auth?.authenticated) {
    return jsonResponse(
      { ok: false, error: 'Authentication required for admin quotas', reason: 'auth_required' },
      401,
    );
  }
  if (!isAdminAuth(auth, env)) {
    return jsonResponse(
      { ok: false, error: 'Forbidden: administrator privileges required', reason: 'admin_required' },
      403,
    );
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
    azureSpeechKey: Boolean(env.AZURE_SPEECH_KEY && env.AZURE_SPEECH_REGION),
    aiBinding: Boolean(env.AI),
    strictJwtMode: env.REQUIRE_SUPABASE_JWT === 'true',
    supabaseAuthDelegated: true,
    supabaseServiceRoleKey: Boolean(env.SUPABASE_SERVICE_ROLE_KEY),
    pitrEncryptionKey: Boolean(env.PITR_ENCRYPTION_KEY),
    pitrPreviousKeyConfigured: Boolean(env.PITR_ENCRYPTION_KEY_PREVIOUS),
    googleMeetOAuth: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
    stripeSecret: Boolean(env.STRIPE_SECRET_KEY),
    mercadoPagoToken: Boolean(env.MERCADOPAGO_ACCESS_TOKEN),
    workerVersion: WORKER_VERSION,
  };

  const azureQuotaSummary = buildAzureQuotaSummary(snapshot, daysParam);
  const tenantProjections = buildTenantProjections(snapshot, r2Usage, daysParam);

  return jsonResponse({
    ...snapshot,
    rateLimitBlocks: getRateLimitAuditSnapshot(),
    newsFeedsHealth,
    r2Usage,
    secretsAudit,
    azureQuotaSummary,
    tenantProjections,
  });
}
