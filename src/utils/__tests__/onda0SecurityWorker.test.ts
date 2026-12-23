/**
 * @file src/utils/__tests__/onda0SecurityWorker.test.ts
 * @description Testes de segurança e confiabilidade da Onda 0 (P0) no Cloudflare Worker: SEG-NEW-01 (/api/media/*), PROF-NEW-02/INF-NEW-03 (/api/billing/webhook), DATA-NEW-03 (PITR backup lógico real/fail-closed) e AUD-NEW-01 (CORS X-TTS-Native-Rate).
 */
import { describe, expect, it, vi, afterEach } from 'vitest';
// @ts-expect-error Worker lib JS module without .d.ts
import { applyCorsHeaders, CORS_HEADERS } from '../../../cloudflare-worker/lib/http.js';
// @ts-expect-error Worker route JS module without .d.ts
import { handleBillingRequest } from '../../../cloudflare-worker/routes/billing.js';
// @ts-expect-error Worker route JS module without .d.ts
import { handleMediaRequest } from '../../../cloudflare-worker/routes/media.js';
// @ts-expect-error Worker route JS module without .d.ts
import { handlePitrBackupRequest } from '../../../cloudflare-worker/routes/pitrBackup.js';
// @ts-expect-error CLI MJS module without .d.ts
import { restorePitrSnapshot } from '../../../scripts/restore-pitr.mjs';

function createMockBucket(seed: Record<string, string | Uint8Array> = {}, failPut = false) {
  const store = new Map<string, { body: Uint8Array; customMetadata?: Record<string, string>; uploaded: Date }>();
  for (const [k, v] of Object.entries(seed)) {
    const bytes = typeof v === 'string' ? new TextEncoder().encode(v) : v;
    store.set(k, { body: bytes, uploaded: new Date() });
  }
  return {
    async head(key: string) {
      const entry = store.get(key);
      if (!entry) return null;
      return { key, size: entry.body.byteLength, uploaded: entry.uploaded };
    },
    async get(key: string, opts?: { range?: { offset: number; length: number } }) {
      const entry = store.get(key);
      if (!entry) return null;
      const sliced = opts?.range
        ? entry.body.slice(opts.range.offset, opts.range.offset + opts.range.length)
        : entry.body;
      return {
        key,
        size: sliced.byteLength,
        body: sliced,
        uploaded: entry.uploaded,
        customMetadata: entry.customMetadata,
        writeHttpMetadata() {},
        async json() {
          return JSON.parse(new TextDecoder().decode(entry.body));
        },
      };
    },
    async put(key: string, body: ArrayBuffer | Uint8Array | string, opts?: { customMetadata?: Record<string, string>; onlyIf?: { etagDoesNotMatch?: string } }) {
      if (failPut) throw new Error('R2 write unavailable');
      if (opts?.onlyIf?.etagDoesNotMatch === '*' && store.has(key)) {
        throw new Error('412 Precondition Failed');
      }
      const bytes =
        typeof body === 'string'
          ? new TextEncoder().encode(body)
          : body instanceof Uint8Array
            ? body
            : new Uint8Array(body);
      store.set(key, { body: bytes, customMetadata: opts?.customMetadata, uploaded: new Date() });
    },
    async delete(key: string) {
      store.delete(key);
    },
    async list({ prefix = '' }: { prefix?: string } = {}) {
      const objects = Array.from(store.entries())
        .filter(([k]) => k.startsWith(prefix))
        .map(([k, v]) => ({ key: k, size: v.body.byteLength, uploaded: v.uploaded, customMetadata: v.customMetadata }));
      return { objects, truncated: false };
    },
  };
}

async function signStripeBody(rawBody: string, secret: string, tsSec: number) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${tsSec}.${rawBody}`));
  const hex = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `t=${tsSec},v1=${hex}`;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Onda 0 — Worker Security, Billing, PITR & CORS', () => {
  it('SEG-NEW-01: bloqueia GET /api/media/* fora da allowlist pública, prefix confusion, traversal e SVG upload', async () => {
    const bucket = createMockBucket({
      'videos/lesson.mp4': new Uint8Array([1, 2, 3, 4]),
      'videos-private/secret.mp4': new Uint8Array([9, 9, 9]),
      'pitr/2026-12-20/snap.enc.json': '{"secret":true}',
      'push/subscriptions.json': '[{"endpoint":"https://x"}]',
    });
    const env = { MEDIA_BUCKET: bucket };
    const unauth = async () => ({ authenticated: false });
    const student = async () => ({ authenticated: true, userId: 'stu-1', role: 'student' });

    // Fora da allowlist sem auth -> 401
    expect(
      (await handleMediaRequest(new Request('https://w/api/media/pitr/2026-12-20/snap.enc.json'), env, '/api/media/pitr/2026-12-20/snap.enc.json', { verifySupabaseJwt: unauth })).status,
    ).toBe(401);

    // Fora da allowlist autenticado -> 403
    expect(
      (await handleMediaRequest(new Request('https://w/api/media/push/subscriptions.json'), env, '/api/media/push/subscriptions.json', { verifySupabaseJwt: student })).status,
    ).toBe(403);

    // Prefix confusion videos-private/ -> 403
    expect(
      (await handleMediaRequest(new Request('https://w/api/media/videos-private/secret.mp4'), env, '/api/media/videos-private/secret.mp4', { verifySupabaseJwt: student })).status,
    ).toBe(403);

    // Traversal e double encoding -> 400
    expect(
      (await handleMediaRequest(new Request('https://w/api/media/%252e%252e/pitr/snap.json'), env, '/api/media/%252e%252e/pitr/snap.json', { verifySupabaseJwt: student })).status,
    ).toBe(400);

    // Prefixo público válido -> 200 e Range 206; ausente -> 404
    expect(
      (await handleMediaRequest(new Request('https://w/api/media/videos/lesson.mp4'), env, '/api/media/videos/lesson.mp4', { verifySupabaseJwt: unauth })).status,
    ).toBe(200);
    expect(
      (await handleMediaRequest(new Request('https://w/api/media/videos/lesson.mp4', { headers: { Range: 'bytes=0-1' } }), env, '/api/media/videos/lesson.mp4', { verifySupabaseJwt: unauth })).status,
    ).toBe(206);
    expect(
      (await handleMediaRequest(new Request('https://w/api/media/videos/missing.mp4'), env, '/api/media/videos/missing.mp4', { verifySupabaseJwt: unauth })).status,
    ).toBe(404);

    // SVG upload bloqueado -> 415
    const svgRes = await handleMediaRequest(
      new Request('https://w/api/media/upload?key=images/concepts/xss.svg', {
        method: 'POST',
        headers: { 'Content-Type': 'image/svg+xml' },
        body: '<svg onload="alert(1)"/>',
      }),
      env,
      '/api/media/upload',
      { verifySupabaseJwt: student },
    );
    expect(svgRes.status).toBe(415);
  });

  it('PROF-NEW-02 / INF-NEW-03: /api/billing/webhook é fail-closed, valida HMAC/tempo, idempotência e erro de storage', async () => {
    const verifySupabaseJwt = async () => ({ authenticated: false });
    const secret = 'whsec_test_onda0_secret';
    const rawValid = JSON.stringify({ id: 'evt_onda0_1', type: 'checkout.session.completed' });
    const nowSec = Math.floor(Date.now() / 1000);

    // Sem secret -> 503
    expect(
      (await handleBillingRequest(new Request('https://w/api/billing/webhook', { method: 'POST', body: rawValid }), { MEDIA_BUCKET: createMockBucket() }, '/api/billing/webhook', { verifySupabaseJwt })).status,
    ).toBe(503);

    const env = { MEDIA_BUCKET: createMockBucket(), STRIPE_WEBHOOK_SECRET: secret };

    // Sem assinatura -> 401
    expect(
      (await handleBillingRequest(new Request('https://w/api/billing/webhook', { method: 'POST', body: rawValid }), env, '/api/billing/webhook', { verifySupabaseJwt })).status,
    ).toBe(401);

    // Assinatura inválida -> 401
    expect(
      (await handleBillingRequest(new Request('https://w/api/billing/webhook', { method: 'POST', headers: { 'stripe-signature': `t=${nowSec},v1=deadbeef` }, body: rawValid }), env, '/api/billing/webhook', { verifySupabaseJwt })).status,
    ).toBe(401);

    // Timestamp expirado (>300s) -> 401
    const oldSig = await signStripeBody(rawValid, secret, nowSec - 600);
    expect(
      (await handleBillingRequest(new Request('https://w/api/billing/webhook', { method: 'POST', headers: { 'stripe-signature': oldSig }, body: rawValid }), env, '/api/billing/webhook', { verifySupabaseJwt })).status,
    ).toBe(401);

    // Payload malformado assinado -> 400
    const badJson = '{broken';
    const badSig = await signStripeBody(badJson, secret, nowSec);
    expect(
      (await handleBillingRequest(new Request('https://w/api/billing/webhook', { method: 'POST', headers: { 'stripe-signature': badSig }, body: badJson }), env, '/api/billing/webhook', { verifySupabaseJwt })).status,
    ).toBe(400);

    // Evento válido -> 200 registrado, duplicate=false, processed=false (nada processa de fato ainda)
    const okSig = await signStripeBody(rawValid, secret, nowSec);
    const okRes = await handleBillingRequest(
      new Request('https://w/api/billing/webhook', { method: 'POST', headers: { 'stripe-signature': okSig }, body: rawValid }),
      env,
      '/api/billing/webhook',
      { verifySupabaseJwt },
    );
    expect(okRes.status).toBe(200);
    const okJson = await okRes.json();
    expect(okJson.duplicate).toBe(false);
    expect(okJson.processed).toBe(false);
    expect(okJson.status).toBe('recorded_not_processed');

    // Replay duplicado -> 200 duplicate=true, processed=false
    const dupRes = await handleBillingRequest(
      new Request('https://w/api/billing/webhook', { method: 'POST', headers: { 'stripe-signature': okSig }, body: rawValid }),
      env,
      '/api/billing/webhook',
      { verifySupabaseJwt },
    );
    expect(dupRes.status).toBe(200);
    const dupJson = await dupRes.json();
    expect(dupJson.duplicate).toBe(true);
    expect(dupJson.processed).toBe(false);

    // Falha no R2 -> 500
    const failRaw = JSON.stringify({ id: 'evt_fail_r2', type: 'invoice.paid' });
    const failSig = await signStripeBody(failRaw, secret, nowSec);
    const failRes = await handleBillingRequest(
      new Request('https://w/api/billing/webhook', { method: 'POST', headers: { 'stripe-signature': failSig }, body: failRaw }),
      { MEDIA_BUCKET: createMockBucket({}, true), STRIPE_WEBHOOK_SECRET: secret },
      '/api/billing/webhook',
      { verifySupabaseJwt },
    );
    expect(failRes.status).toBe(500);
  });

  it('DATA-NEW-03: pitrBackup recusa stub vazio (503), exporta tabelas reais do Supabase e falha fechado em erro 502', async () => {
    const adminDeps = {
      verifySupabaseJwt: async () => ({
        authenticated: true,
        userId: 'admin-1',
        email: 'silaswf@gmail.com',
        role: 'admin',
        isAdmin: true,
      }),
    };
    const key = 'test-pitr-key-onda0-32bytes-min!!!';

    // Sem payload nem Supabase creds -> 503 sem stub falso
    const unconfRes = await handlePitrBackupRequest(
      new Request('https://w/api/admin/pitr/snapshot', { method: 'POST', body: '{}' }),
      { ADMIN_EMAILS: 'silaswf@gmail.com', MEDIA_BUCKET: createMockBucket(), PITR_ENCRYPTION_KEY: key }, // auditoria: allowlist E role (antes OR)
      adminDeps,
    );
    expect(unconfRes.status).toBe(503);
    const unconfJson = await unconfRes.json();
    expect(unconfJson.backupMode).toBe('unconfigured');

    // Com Supabase mockado -> snapshot lógico real criptografado + restore validado
    const bucket = createMockBucket();
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      const u = String(url);
      if (u.includes('/rest/v1/profiles')) {
        return new Response(JSON.stringify([{ id: 'u1', role: 'student' }, { id: 'u2', role: 'teacher' }]), { status: 200 });
      }
      return new Response(JSON.stringify([]), { status: 200 });
    });

    const realRes = await handlePitrBackupRequest(
      new Request('https://w/api/admin/pitr/snapshot', {
        method: 'POST',
        body: JSON.stringify({ tables: ['profiles', 'schools'] }),
      }),
      {
        ADMIN_EMAILS: 'silaswf@gmail.com',
        MEDIA_BUCKET: bucket,
        PITR_ENCRYPTION_KEY: key,
        SUPABASE_URL: 'https://supa.test',
        SUPABASE_SERVICE_ROLE_KEY: 'srv-test',
      },
      adminDeps,
    );
    expect(realRes.status).toBe(200);
    const realJson = await realRes.json();
    expect(realJson.backupMode).toBe('supabase_logical_export');
    expect(realJson.totalRows).toBe(2);
    expect(realJson.rowCounts).toEqual({ profiles: 2, schools: 0 });

    const stored = await bucket.get(realJson.key);
    const envelope = await stored?.json();
    const restored = restorePitrSnapshot(envelope, key);
    expect(restored.valid).toBe(true);
    expect(restored.backupMode).toBe('supabase_logical_export');
    expect(restored.totalRows).toBe(2);

    // Erro Supabase -> 502 fail-closed
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response('boom', { status: 500 }));
    const errRes = await handlePitrBackupRequest(
      new Request('https://w/api/admin/pitr/snapshot', {
        method: 'POST',
        body: JSON.stringify({ tables: ['profiles'] }),
      }),
      {
        ADMIN_EMAILS: 'silaswf@gmail.com',
        MEDIA_BUCKET: bucket,
        PITR_ENCRYPTION_KEY: key,
        SUPABASE_URL: 'https://supa.test',
        SUPABASE_SERVICE_ROLE_KEY: 'srv-test',
      },
      adminDeps,
    );
    expect(errRes.status).toBe(502);
  });

  it('AUD-NEW-01: expõe X-TTS-Native-Rate e X-TTS-Tier2-Fidelity no CORS e remove ACAO em origem rejeitada', () => {
    const exposed = CORS_HEADERS['Access-Control-Expose-Headers'];
    expect(exposed).toContain('X-TTS-Native-Rate');
    expect(exposed).toContain('X-TTS-Tier2-Fidelity');

    const badReq = new Request('https://w/api/tts', { headers: { Origin: 'https://evil.example' } });
    const rawResp = new Response('ok', { headers: { 'Access-Control-Allow-Origin': 'https://fluentbridge.pages.dev' } });
    const filtered = applyCorsHeaders(rawResp, badReq, {});
    expect(filtered.headers.get('Access-Control-Allow-Origin')).toBeNull();
  });
});
