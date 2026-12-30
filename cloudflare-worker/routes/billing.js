/**
 * @file cloudflare-worker/routes/billing.js
 * @description Rotas de preparação do motor de planos e assinaturas (/api/billing/plans, /api/billing/checkout, /api/billing/webhook), operando em modo 100% gratuito enquanto BILLING_ENABLED != 'true'. O webhook valida a assinatura no formato real de cada provedor (Stripe: t/v1 sobre "t.rawBody"; Mercado Pago: x-signature ts/v1 sobre o manifest "id:<data.id>;request-id:<x-request-id>;ts:<ts>;"), é fail-closed sem o segredo do provedor apresentado, deduplica de forma atômica no R2 (put condicional; retorno null = duplicado) e nunca afirma processed:true sem processar: enquanto não há processador de eventos, o evento é apenas registrado (status received_unprocessed, payload preservado para reprocessamento) com processed:false — e, se BILLING_ENABLED='true', responde 503 reprocessável em vez de dar ack de cobrança não processada.
 * @exports handleBillingRequest
 */
import { isSupabaseJwtRequired } from '../lib/auth.js';
import { jsonResponse } from '../lib/http.js';

const PLAN_CATALOG = [
  { id: 'free', name: 'Acesso Livre (Gratuito)', active: true },
  { id: 'school_grant', name: 'Bolsa Escola / Aluno Vinculado', active: true },
  { id: 'student_pro', name: 'Aluno Autônomo Pro', active: false },
  { id: 'student_vip', name: 'Mentoria VIP', active: false },
  { id: 'school_b2b', name: 'Escola Parceira (B2B)', active: false },
];

const WEBHOOK_TOLERANCE_SEC = 300;
const WEBHOOK_MAX_BODY_BYTES = 256 * 1024;

function timingSafeEqualHex(a, b) {
  const s1 = String(a || '').toLowerCase();
  const s2 = String(b || '').toLowerCase();
  if (!s1 || s1.length !== s2.length) return false;
  let diff = 0;
  for (let i = 0; i < s1.length; i += 1) {
    diff |= s1.charCodeAt(i) ^ s2.charCodeAt(i);
  }
  return diff === 0;
}

function parseSignatureHeader(sigHeader) {
  return Object.fromEntries(
    String(sigHeader || '')
      .split(',')
      .map((kv) => {
        const idx = kv.indexOf('=');
        if (idx <= 0) return ['', ''];
        return [kv.slice(0, idx).trim(), kv.slice(idx + 1).trim()];
      })
      .filter(([k]) => Boolean(k)),
  );
}

function isTimestampWithinTolerance(tsRaw, toleranceSec = WEBHOOK_TOLERANCE_SEC) {
  let ts = Number(tsRaw);
  if (!Number.isFinite(ts) || ts <= 0) return false;
  // Mercado Pago já emitiu ts em milissegundos; normaliza para segundos.
  if (ts > 1e12) ts = Math.floor(ts / 1000);
  const nowSec = Math.floor(Date.now() / 1000);
  return Math.abs(nowSec - ts) <= toleranceSec;
}

async function computeHmacSha256Hex(payload, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function verifyStripeHmac(rawBody, sigHeader, secret, toleranceSec = WEBHOOK_TOLERANCE_SEC) {
  if (!sigHeader || !secret) return { ok: false, reason: 'missing_signature' };
  const parts = parseSignatureHeader(sigHeader);
  if (!parts.t || !parts.v1) return { ok: false, reason: 'malformed_signature' };
  if (!isTimestampWithinTolerance(parts.t, toleranceSec)) {
    return { ok: false, reason: 'timestamp_expired' };
  }
  const expectedHex = await computeHmacSha256Hex(`${parts.t}.${rawBody}`, secret);
  return timingSafeEqualHex(expectedHex, parts.v1)
    ? { ok: true }
    : { ok: false, reason: 'invalid_signature' };
}

/**
 * Assinatura real do Mercado Pago: header x-signature "ts=<ts>,v1=<hmac hex>",
 * header x-request-id e data.id (query ?data.id=...). O HMAC-SHA256 é calculado
 * sobre o manifest "id:<data.id>;request-id:<x-request-id>;ts:<ts>;" com a
 * assinatura secreta do painel do MP. data.id alfanumérico entra em minúsculas.
 * Segmentos ausentes (ex.: sem x-request-id) são omitidos do manifest, como no MP.
 */
async function verifyMercadoPagoHmac(
  { sigHeader, requestId, dataId },
  secret,
  toleranceSec = WEBHOOK_TOLERANCE_SEC,
) {
  if (!sigHeader || !secret) return { ok: false, reason: 'missing_signature' };
  const parts = parseSignatureHeader(sigHeader);
  if (!parts.ts || !parts.v1) return { ok: false, reason: 'malformed_signature' };
  if (!dataId) return { ok: false, reason: 'missing_data_id' };
  if (!isTimestampWithinTolerance(parts.ts, toleranceSec)) {
    return { ok: false, reason: 'timestamp_expired' };
  }
  const manifest =
    `id:${String(dataId).toLowerCase()};` +
    (requestId ? `request-id:${requestId};` : '') +
    `ts:${parts.ts};`;
  const expectedHex = await computeHmacSha256Hex(manifest, secret);
  return timingSafeEqualHex(expectedHex, parts.v1)
    ? { ok: true }
    : { ok: false, reason: 'invalid_signature' };
}

export async function handleBillingRequest(request, env, path, { verifySupabaseJwt }) {
  const billingEnabled = env.BILLING_ENABLED === 'true';
  const hasStripe = Boolean(env.STRIPE_SECRET_KEY);
  const hasMercadoPago = Boolean(env.MERCADOPAGO_ACCESS_TOKEN);

  if (path === '/api/billing/plans') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    return jsonResponse({
      ok: true,
      billingEnabled,
      mode: billingEnabled ? 'active' : 'free',
      providers: {
        stripe: hasStripe,
        mercadopago: hasMercadoPago,
      },
      plans: PLAN_CATALOG.map((p) => ({
        ...p,
        active: billingEnabled ? true : p.id === 'free' || p.id === 'school_grant',
      })),
    });
  }

  if (path === '/api/billing/checkout') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    if (!billingEnabled) {
      return jsonResponse({
        ok: true,
        billingEnabled: false,
        mode: 'free',
        message: 'Cobrança desativada — acesso 100% gratuito por tempo indeterminado.',
      });
    }

    const auth = await verifySupabaseJwt(request, env);
    if (isSupabaseJwtRequired(env) && !auth.authenticated) {
      return jsonResponse({ ok: false, error: 'Authentication required for checkout' }, 401);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    const planId = String(body.planId || 'student_pro');
    const validPlan = PLAN_CATALOG.some((p) => p.id === planId);
    if (!validPlan) {
      return jsonResponse({ ok: false, error: 'Unknown planId' }, 400);
    }

    if (!hasStripe && !hasMercadoPago) {
      return jsonResponse(
        {
          ok: false,
          billingEnabled: true,
          mode: 'active',
          error: 'Configure STRIPE_SECRET_KEY ou MERCADOPAGO_ACCESS_TOKEN nos secrets do Worker.',
        },
        503,
      );
    }

    return jsonResponse({
      ok: true,
      billingEnabled: true,
      mode: 'active',
      planId,
      provider: hasStripe ? 'stripe' : 'mercadopago',
      message: 'Sessão de checkout pronta para integração com o provedor configurado.',
    });
  }

  if (path === '/api/billing/webhook') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }

    const stripeSecret = env.STRIPE_WEBHOOK_SECRET || '';
    const mpSecret = env.MERCADOPAGO_WEBHOOK_SECRET || '';
    const stripeSig = request.headers.get('stripe-signature');
    const mpSig = request.headers.get('x-signature');

    // O provedor é quem assina: x-signature é Mercado Pago, stripe-signature é Stripe.
    // Sem o segredo DESSE provedor é fail-closed (503 reprocessável), nunca aceitar no escuro.
    let provider = null;
    if (mpSig) provider = 'mercadopago';
    else if (stripeSig) provider = 'stripe';

    if (!provider) {
      if (!stripeSecret && !mpSecret) {
        return jsonResponse(
          {
            ok: false,
            error: 'Webhook secret not configured',
            reason: 'webhook_secret_not_configured',
            processed: false,
          },
          503,
        );
      }
      return jsonResponse(
        {
          ok: false,
          error: 'Missing or unsupported webhook signature',
          reason: 'missing_signature',
          processed: false,
        },
        401,
      );
    }

    const providerSecret = provider === 'mercadopago' ? mpSecret : stripeSecret;
    if (!providerSecret) {
      return jsonResponse(
        {
          ok: false,
          error: 'Webhook secret not configured for provider',
          reason: 'webhook_secret_not_configured',
          provider,
          processed: false,
          retryable: true,
        },
        503,
      );
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > WEBHOOK_MAX_BODY_BYTES) {
      return jsonResponse(
        { ok: false, error: 'Webhook payload too large', processed: false },
        413,
      );
    }

    let parsed = null;
    let parseFailed = false;
    try {
      parsed = JSON.parse(rawBody || '');
    } catch {
      parseFailed = true;
    }
    const parsedObject =
      parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null;

    let verification;
    if (provider === 'stripe') {
      verification = await verifyStripeHmac(rawBody, stripeSig, stripeSecret);
    } else {
      const url = new URL(request.url);
      const queryDataId = url.searchParams.get('data.id')?.trim() || '';
      const bodyDataId =
        parsedObject?.data && typeof parsedObject.data === 'object'
          ? String(parsedObject.data.id ?? '').trim()
          : '';
      if (queryDataId && bodyDataId && queryDataId !== bodyDataId) {
        return jsonResponse(
          {
            ok: false,
            error: 'Webhook data.id mismatch between query and body',
            reason: 'data_id_mismatch',
            processed: false,
          },
          401,
        );
      }
      verification = await verifyMercadoPagoHmac(
        {
          sigHeader: mpSig,
          requestId: request.headers.get('x-request-id')?.trim() || '',
          dataId: queryDataId || bodyDataId,
        },
        mpSecret,
      );
    }

    if (!verification.ok) {
      return jsonResponse(
        {
          ok: false,
          error: 'Invalid webhook signature',
          reason: verification.reason,
          processed: false,
        },
        401,
      );
    }

    if (parseFailed || !parsedObject) {
      return jsonResponse(
        { ok: false, error: 'Invalid webhook JSON', processed: false },
        400,
      );
    }

    // MP manda id numérico; Stripe, string. Ambos são a identidade do evento.
    const rawId =
      typeof parsedObject.id === 'string'
        ? parsedObject.id.trim()
        : typeof parsedObject.id === 'number' && Number.isFinite(parsedObject.id)
          ? String(parsedObject.id)
          : '';
    const eventType =
      typeof parsedObject.type === 'string' && parsedObject.type.trim()
        ? parsedObject.type.trim()
        : typeof parsedObject.action === 'string' && parsedObject.action.trim()
          ? parsedObject.action.trim()
          : '';
    if (!rawId || !eventType) {
      return jsonResponse(
        {
          ok: false,
          error: 'Webhook payload requires non-empty id and type/action',
          processed: false,
        },
        400,
      );
    }

    if (!env.MEDIA_BUCKET) {
      // Sem armazenamento durável não há idempotência de verdade (memória do
      // isolate não sobrevive nem é compartilhada): pede retry em vez de fingir.
      return jsonResponse(
        {
          ok: false,
          error: 'Webhook storage not configured',
          reason: 'webhook_storage_not_configured',
          processed: false,
          retryable: true,
        },
        503,
      );
    }

    // Chave por hash de provedor+id: sem colisão de sanitização nem entre provedores.
    const eventKeyHash = await sha256Hex(`${provider}:${rawId}`);
    const idempotencyKey = `billing/events/by-id/${provider}/${eventKeyHash}.json`;
    // Registros gravados antes desta correção usavam a chave sanitizada sem provedor.
    const legacyKey = `billing/events/by-id/${rawId.replace(/[^a-zA-Z0-9._-]/g, '_')}.json`;

    const unprocessedResponse = (duplicate) => {
      if (billingEnabled) {
        // Cobrança ligada e nenhum processador: não dar ack. O provedor retenta
        // e o evento registrado pode ser reprocessado quando o processador existir.
        return jsonResponse(
          {
            ok: false,
            received: true,
            duplicate,
            processed: false,
            status: 'recorded_not_processed',
            reason: 'billing_processing_not_implemented',
            retryable: true,
            id: rawId,
            provider,
            billingEnabled,
          },
          503,
        );
      }
      return jsonResponse({
        ok: true,
        received: true,
        duplicate,
        processed: false,
        status: 'recorded_not_processed',
        id: rawId,
        provider,
        billingEnabled,
      });
    };

    try {
      const existing =
        typeof env.MEDIA_BUCKET.head === 'function'
          ? await env.MEDIA_BUCKET.head(idempotencyKey)
          : await env.MEDIA_BUCKET.get(idempotencyKey);
      const legacyExisting = existing
        ? null
        : typeof env.MEDIA_BUCKET.head === 'function'
          ? await env.MEDIA_BUCKET.head(legacyKey)
          : await env.MEDIA_BUCKET.get(legacyKey);
      if (existing || legacyExisting) {
        return unprocessedResponse(true);
      }

      const putResult = await env.MEDIA_BUCKET.put(
        idempotencyKey,
        JSON.stringify({
          id: rawId,
          provider,
          type: eventType,
          action: typeof parsedObject.action === 'string' ? parsedObject.action : null,
          status: 'received_unprocessed',
          billingEnabled,
          receivedAt: new Date().toISOString(),
          payload: parsedObject,
        }),
        {
          httpMetadata: { contentType: 'application/json' },
          onlyIf: { etagDoesNotMatch: '*' },
        },
      );
      // R2 real: put condicional que perde a corrida retorna null, não lança.
      // Ignorar esse retorno era a idempotência furada (duplicate:false para os dois).
      if (putResult === null) {
        return unprocessedResponse(true);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/precondition|already exists|412|etag/i.test(msg)) {
        return unprocessedResponse(true);
      }
      return jsonResponse(
        {
          ok: false,
          error: 'Failed to persist webhook event',
          reason: 'storage_write_failed',
          processed: false,
          retryable: true,
        },
        500,
      );
    }

    return unprocessedResponse(false);
  }

  return jsonResponse({ ok: false, error: 'Unknown billing endpoint' }, 404);
}
