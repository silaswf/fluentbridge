/**
 * @file cloudflare-worker/routes/billing.js
 * @description Rotas de preparação do motor de planos e assinaturas (/api/billing/plans, /api/billing/checkout, /api/billing/webhook), operando em modo 100% gratuito enquanto BILLING_ENABLED != 'true'.
 * @exports handleBillingRequest
 */
import { jsonResponse } from '../lib/http.js';

const PLAN_CATALOG = [
  { id: 'free', name: 'Acesso Livre (Gratuito)', active: true },
  { id: 'school_grant', name: 'Bolsa Escola / Aluno Vinculado', active: true },
  { id: 'student_pro', name: 'Aluno Autônomo Pro', active: false },
  { id: 'student_vip', name: 'Mentoria VIP', active: false },
  { id: 'school_b2b', name: 'Escola Parceira (B2B)', active: false },
];

const WEBHOOK_TOLERANCE_SEC = 300;
const processedWebhookEventIds = new Set();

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
  const ts = Number(tsRaw);
  if (!Number.isFinite(ts) || ts <= 0) return false;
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

async function verifyMercadoPagoHmac(rawBody, sigHeader, secret, toleranceSec = WEBHOOK_TOLERANCE_SEC) {
  if (!sigHeader || !secret) return { ok: false, reason: 'missing_signature' };
  const parts = parseSignatureHeader(sigHeader);
  if (!parts.ts || !parts.v1) return { ok: false, reason: 'malformed_signature' };
  if (!isTimestampWithinTolerance(parts.ts, toleranceSec)) {
    return { ok: false, reason: 'timestamp_expired' };
  }
  const expectedHex = await computeHmacSha256Hex(`${parts.ts}.${rawBody}`, secret);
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
    if (env.REQUIRE_SUPABASE_JWT === 'true' && !auth.authenticated) {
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
    if (!stripeSecret && !mpSecret) {
      return jsonResponse(
        {
          ok: false,
          error: 'Webhook secret not configured',
          reason: 'webhook_secret_not_configured',
        },
        503,
      );
    }

    const rawBody = await request.text();
    const stripeSig = request.headers.get('stripe-signature');
    const mpSig = request.headers.get('x-signature');
    let provider;
    let verification;

    if (stripeSig && stripeSecret) {
      provider = 'stripe';
      verification = await verifyStripeHmac(rawBody, stripeSig, stripeSecret);
    } else if (mpSig && mpSecret) {
      provider = 'mercadopago';
      verification = await verifyMercadoPagoHmac(rawBody, mpSig, mpSecret);
    } else {
      return jsonResponse(
        {
          ok: false,
          error: 'Missing or unsupported webhook signature',
          reason: 'missing_signature',
        },
        401,
      );
    }

    if (!verification.ok) {
      return jsonResponse(
        {
          ok: false,
          error: 'Invalid webhook signature',
          reason: verification.reason,
        },
        401,
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(rawBody || '');
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid webhook JSON' }, 400);
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return jsonResponse({ ok: false, error: 'Invalid webhook payload object' }, 400);
    }

    const rawId = typeof parsed.id === 'string' ? parsed.id.trim() : '';
    const eventType =
      typeof parsed.type === 'string' && parsed.type.trim()
        ? parsed.type.trim()
        : typeof parsed.action === 'string' && parsed.action.trim()
          ? parsed.action.trim()
          : '';
    if (!rawId || !eventType) {
      return jsonResponse(
        { ok: false, error: 'Webhook payload requires non-empty id and type/action' },
        400,
      );
    }

    const eventId = rawId.replace(/[^a-zA-Z0-9._-]/g, '_');
    const idempotencyKey = `billing/events/by-id/${eventId}.json`;

    if (env.MEDIA_BUCKET) {
      try {
        const existing =
          typeof env.MEDIA_BUCKET.head === 'function'
            ? await env.MEDIA_BUCKET.head(idempotencyKey)
            : await env.MEDIA_BUCKET.get(idempotencyKey);
        if (existing) {
          return jsonResponse({
            ok: true,
            received: true,
            duplicate: true,
            processed: false,
            id: eventId,
            billingEnabled,
          });
        }
        await env.MEDIA_BUCKET.put(
          idempotencyKey,
          JSON.stringify({
            id: eventId,
            provider,
            type: eventType,
            billingEnabled,
            receivedAt: new Date().toISOString(),
          }),
          {
            httpMetadata: { contentType: 'application/json' },
            onlyIf: { etagDoesNotMatch: '*' },
          },
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (/precondition|already exists|412|etag/i.test(msg)) {
          return jsonResponse({
            ok: true,
            received: true,
            duplicate: true,
            processed: false,
            id: eventId,
            billingEnabled,
          });
        }
        return jsonResponse(
          { ok: false, error: 'Failed to persist webhook event', reason: 'storage_write_failed' },
          500,
        );
      }
    } else {
      if (processedWebhookEventIds.has(eventId)) {
        return jsonResponse({
          ok: true,
          received: true,
          duplicate: true,
          processed: false,
          id: eventId,
          billingEnabled,
        });
      }
      processedWebhookEventIds.add(eventId);
    }

    return jsonResponse({
      ok: true,
      received: true,
      duplicate: false,
      processed: true,
      id: eventId,
      billingEnabled,
    });
  }

  return jsonResponse({ ok: false, error: 'Unknown billing endpoint' }, 404);
}
