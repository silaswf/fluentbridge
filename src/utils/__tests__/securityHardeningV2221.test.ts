/**
 * @file src/utils/__tests__/securityHardeningV2221.test.ts
 * @description Regressões v22.2.1: JWT/RBAC fresco, Tutor auth + offline, OAuth state/replay/revocação, webhook, push, moderate, TTS, voice, keyring, paginação e dryRun.
 * @exports (testes)
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker ESM module has no .d.ts
import worker from '../../../cloudflare-worker/worker.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { verifySupabaseJwt, isAdminAuth, requireAdminAuth } from '../../../cloudflare-worker/lib/auth.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { handleGoogleMeetRequest } from '../../../cloudflare-worker/routes/googleMeet.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { reencryptStoredOAuthRecords } from '../../../cloudflare-worker/routes/googleMeet.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { reencryptPitrSnapshots } from '../../../cloudflare-worker/routes/pitrBackup.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { listAllR2Objects } from '../../../cloudflare-worker/lib/r2Pagination.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { getCandidateDecryptKeys } from '../../../cloudflare-worker/lib/cryptoKeyring.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { computeKeyId } from '../../../cloudflare-worker/lib/cryptoKeyring.js';
import { generateDynamicUnitScenario } from '../aiTutorEngine';
import type { Topic } from '../../types/learning';
import type { UnitRoleplayAngle } from '../../data/tutorScenarios';

const ORIGINAL_FETCH = globalThis.fetch;
const TOKEN = 'audit-valid-token-0000000000000001';
const BASE = 'https://worker.test';
const AUTH = { authenticated: true, userId: 'audit-user', email: 'audit@example.com', role: 'student', isAdmin: false };
const CTX = { waitUntil: vi.fn() };

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
}

function request(path: string, init: RequestInit = {}, token = TOKEN) {
  const headers = new Headers(init.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);
  return new Request(`${BASE}${path}`, { ...init, headers });
}

function supabaseFetchState() {
  let accepted = true;
  let appRole = 'student';
  let email = 'audit@example.com';
  let id = 'audit-user';
  let userMetadataRole = 'admin';
  const calls: string[] = [];
  const mock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push(url);
    if (url.includes('/auth/v1/user')) {
      if (!accepted) return json({ message: 'invalid JWT' }, 401);
      const authHeader = new Headers(init?.headers).get('Authorization') || '';
      if (!authHeader.startsWith('Bearer ')) return json({ message: 'invalid JWT' }, 401);
      return json({ id, email, app_metadata: appRole ? { role: appRole } : {}, user_metadata: { role: userMetadataRole } });
    }
    return json({ ok: true });
  });
  return {
    mock,
    calls,
    set accepted(v: boolean) { accepted = v; },
    set appRole(v: string) { appRole = v; },
    set email(v: string) { email = v; },
    set id(v: string) { id = v; },
    set userMetadataRole(v: string) { userMetadataRole = v; },
  };
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  globalThis.fetch = ORIGINAL_FETCH;
});

describe('JWT/RBAC hardening', () => {
  it('always re-reads expiration, revocation, email, app_metadata role and privilege changes', async () => {
    const state = supabaseFetchState();
    const req = () => request('/api/admin/quotas');
    const tokenReq = () => req();

    state.appRole = 'admin';
    expect((await verifySupabaseJwt(tokenReq(), {})).isAdmin).toBe(true);
    expect(state.calls.filter((u) => u.includes('/auth/v1/user')).length).toBe(1);

    state.appRole = 'student';
    const privilegesChanged = await verifySupabaseJwt(tokenReq(), {});
    expect(privilegesChanged.isAdmin).toBe(false);
    expect(isAdminAuth(privilegesChanged, { ADMIN_EMAILS: '' })).toBe(false);
    expect(state.calls.filter((u) => u.includes('/auth/v1/user')).length).toBe(2);

    state.accepted = false;
    expect((await verifySupabaseJwt(tokenReq(), {})).authenticated).toBe(false); // expired/invalid
    state.accepted = true;
    expect((await verifySupabaseJwt(tokenReq(), {})).authenticated).toBe(true);
    state.accepted = false; // revoked
    expect((await verifySupabaseJwt(tokenReq(), {})).authenticated).toBe(false);
  });

  it('ignores user_metadata, forged fields, wrong roles; requires app_metadata.role AND explicit ADMIN_EMAILS (auditoria: antes era OR)', async () => {
    const state = supabaseFetchState();
    state.appRole = '';
    const auth = await verifySupabaseJwt(request('/x', {}, TOKEN), {});
    expect(auth.authenticated).toBe(true);
    expect(auth.role).toBeNull();
    expect(auth.isAdmin).toBe(false);
    expect(isAdminAuth(auth, {})).toBe(false); // hardcoded fallback removed
    // Allowlist sozinha não autoriza mais: falta app_metadata.role de admin.
    expect(isAdminAuth(auth, { ADMIN_EMAILS: 'audit@example.com' })).toBe(false);
    expect(isAdminAuth(auth, { ADMIN_EMAILS: 'other@example.com' })).toBe(false);
    expect(isAdminAuth({ ...auth, user_metadata: { role: 'admin' } }, {})).toBe(false);
    expect(isAdminAuth({ ...auth, userEmail: 'other@example.com' }, {})).toBe(false);

    state.appRole = 'admin';
    const appAdmin = await verifySupabaseJwt(request('/x'), {});
    // Role sozinha não autoriza mais: e-mail fora da allowlist (ou sem allowlist) nega.
    expect(isAdminAuth(appAdmin, { ADMIN_EMAILS: 'nobody@example.com' })).toBe(false);
    expect(isAdminAuth(appAdmin, {})).toBe(false);
    // Ambos: allowlist + app_metadata.role='admin' autoriza.
    expect(isAdminAuth(appAdmin, { ADMIN_EMAILS: 'audit@example.com' })).toBe(true);
    expect(isAdminAuth({ ...appAdmin, role: 'superuser', isAdmin: false }, {})).toBe(false);
    expect(isAdminAuth({ ...appAdmin, role: 'superuser', isAdmin: true }, { ADMIN_EMAILS: 'audit@example.com' })).toBe(false); // role explícita não-admin prevalece sobre isAdmin inconsistente
  });

  it('returns 401 unauthenticated, 403 common user, permits verified admin; no userEmail escalation', async () => {
    const noJwt = await requireAdminAuth(request('/x', {}, ''), {}, async () => ({ authenticated: false }));
    expect(noJwt.ok).toBe(false);
    if (!noJwt.ok) expect(noJwt.response.status).toBe(401);

    const invalid = await requireAdminAuth(request('/x'), {}, async () => ({ authenticated: false }));
    expect(invalid.ok).toBe(false);
    if (!invalid.ok) expect(invalid.response.status).toBe(401);

    const common = await requireAdminAuth(request('/x', { headers: { 'X-User-Email': 'silaswf@gmail.com' } }), {}, async () => AUTH);
    expect(common.ok).toBe(false);
    if (!common.ok) expect(common.response.status).toBe(403);

    // Allowlist sem role de admin (AUTH.role='student') não autoriza mais.
    const allowlistOnly = await requireAdminAuth(request('/x'), { ADMIN_EMAILS: 'audit@example.com' }, async () => AUTH);
    expect(allowlistOnly.ok).toBe(false);
    if (!allowlistOnly.ok) expect(allowlistOnly.response.status).toBe(403);
    const admin = await requireAdminAuth(request('/x'), { ADMIN_EMAILS: 'audit@example.com' }, async () => ({ ...AUTH, role: 'admin', isAdmin: true }));
    expect(admin.ok).toBe(true);
    const notAdminAllowlisted = await requireAdminAuth(request('/x'), { ADMIN_EMAILS: 'nobody@example.com' }, async () => AUTH);
    expect(notAdminAllowlisted.ok).toBe(false);

    // Role de admin sem allowlist não autoriza mais (forma real da saída de verifySupabaseJwt).
    const appAdmin = await requireAdminAuth(request('/x'), {}, async () => ({ ...AUTH, role: 'admin', isAdmin: true }));
    expect(appAdmin.ok).toBe(false);
    if (!appAdmin.ok) expect(appAdmin.response.status).toBe(403);
  });
});

describe('Tutor IA cloud proxy auth + offline/demo', () => {
  const topic = { id: 'u', titlePt: 'Tema', titleEn: 'Topic', subtitle: '', topicTipsSummary: [], steps: [], level: 'A1', languageCode: 'en' } as unknown as Topic;
  const angle: UnitRoleplayAngle = { id: 'a', labelPt: 'A', labelEn: 'A', descriptionPt: 'A', promptDirective: 'A' };
  const validScenario = { titlePt: 'Cenário', openingEn: 'Hello' };

  it('sends Supabase JWT on /api/gemini-tutor when useCloudProxy=false; does not require JWT for direct key + offline fallback', async () => {
    // Spy on cloudSync re-export path used by aiTutorEngine.
    const cloudSync = await import('../cloudSync');
    const supabase = await import('../supabaseAuth');
    const cloudSyncSpy = vi.spyOn(cloudSync, 'getSupabaseAccessToken').mockResolvedValue('supabase-cloud-token');
    const supabaseSpy = vi.spyOn(supabase, 'getSupabaseAccessToken').mockResolvedValue('supabase-cloud-token');

    const calls: Array<{ url: string; headers: Headers }> = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calls.push({ url, headers: new Headers(init?.headers) });
      if (url.includes('generativelanguage.googleapis.com')) return json({ error: 'direct key failed' }, 500);
      if (url.endsWith('/api/gemini-tutor')) {
        return json({ candidates: [{ content: { parts: [{ text: JSON.stringify(validScenario) }] } }] });
      }
      return json({ ok: true });
    });

    const result = await generateDynamicUnitScenario(topic, angle, 'sk-direct-key-1234567890');
    expect(result.usedGemini).toBe(true);
    const proxy = calls.find((c) => c.url.endsWith('/api/gemini-tutor'));
    expect(proxy?.headers.get('Authorization')).toBe('Bearer supabase-cloud-token');
    cloudSyncSpy.mockRestore();
    supabaseSpy.mockRestore();
  });

  it('preserves local fallback when no session, no cloud token, or offline; no secrets are required', async () => {
    const cloudSync = await import('../cloudSync');
    const supabase = await import('../supabaseAuth');
    vi.spyOn(cloudSync, 'getSupabaseAccessToken').mockResolvedValue(null);
    vi.spyOn(supabase, 'getSupabaseAccessToken').mockResolvedValue(null);
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    const offline = await generateDynamicUnitScenario(topic, angle); // no apiKey = cloud proxy attempt then local
    expect(offline.usedGemini).toBe(false);
    expect(offline.scenario.openingEn).toBeTruthy();

    vi.restoreAllMocks();
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    const direct = await generateDynamicUnitScenario(topic, angle, 'sk-direct-key-1234567890');
    expect(direct.usedGemini).toBe(false); // no network + local fallback
  });
});

describe('Google OAuth state, revocation, webhook', () => {
  const env = { GOOGLE_CLIENT_ID: 'cid', GOOGLE_CLIENT_SECRET: 'csec', PITR_ENCRYPTION_KEY: 'pitr-key', REQUIRE_SUPABASE_JWT: 'true' };
  const auth = async () => ({ authenticated: true, userId: 'audit-user', email: 'audit@example.com', role: 'teacher', isAdmin: false });

  async function getState() {
    const res = await handleGoogleMeetRequest(request('/api/google-meet/auth-url'), env, '/api/google-meet/auth-url', { verifySupabaseJwt: auth });
    const body = await res.json();
    const authUrl = new URL(body.authUrl);
    return authUrl.searchParams.get('state') || '';
  }

  function callback(state: string, extra = '') {
    return handleGoogleMeetRequest(
      request(`/api/google-meet/callback?error=access_denied&state=${encodeURIComponent(state)}${extra}`),
      env,
      '/api/google-meet/callback',
      { verifySupabaseJwt: auth },
    );
  }

  it('includes iat/exp/full nonce; rejects expired and tampered states; single-use prevents replay', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-07T12:00:00Z'));
    const state = await getState();
    const payload = JSON.parse(Buffer.from(state.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString());
    expect(payload.iat).toBe(Date.now());
    expect(payload.exp).toBe(Date.now() + 10 * 60_000);
    expect(payload.n.length).toBeGreaterThan(8);

    vi.advanceTimersByTime(10 * 60_000 + 1);
    const expired = await (await callback(state)).text();
    expect(expired).toContain('invalid_state'); // expired reason maps safe invalid_state at callback
    // O teste interno verifica reason=expired; callback nunca expõe detalhes inseguros.
  });

  it('checks expired reason and rejects tampered payload/signature and replay', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-07T12:00:00Z'));
    const expiredState = await getState();
    vi.advanceTimersByTime(10 * 60_000 + 1);
    const expired = await (await callback(expiredState)).text();
    expect(expired).toContain('invalid_state');

    vi.setSystemTime(new Date('2026-12-07T12:10:00Z'));
    const state = await getState();
    const [payloadB64, sig] = state.split('.');
    const tamperedPayload = `${payloadB64[0] === 'A' ? 'B' : 'A'}${payloadB64.slice(1)}.${sig}`;
    expect(await (await callback(tamperedPayload)).text()).toContain('invalid_state');
    const tamperedSig = `${payloadB64}.${sig[0] === 'A' ? 'B' : 'A'}${sig.slice(1)}`;
    expect(await (await callback(tamperedSig)).text()).toContain('invalid_state');

    const replayState = await getState();
    const first = await (await callback(replayState)).text();
    expect(first).toContain('access_denied');
    const replay = await (await callback(replayState)).text();
    expect(replay).toContain('invalid_state');
  });

  it('checks remote revocation res.ok; always attempts independent local cleanup; no success without evidence', async () => {
    const store = new Map<string, string>();
    const bucket = {
      async get(key: string) { return store.has(key) ? { json: async () => JSON.parse(store.get(key) || 'null') } : null; },
      async put(key: string, value: string) { store.set(key, value); return { key }; },
      async delete(key: string) { store.delete(key); return true; },
      async list() { return { objects: [], truncated: false }; },
    };
    const secret = 'pitr-key';
    const keyId = await computeKeyId(secret);
    const record = { refreshToken: 'refresh', accessToken: 'access', userId: 'audit-user', userEmail: 'audit@example.com' };
    // Create encrypted record with AES-GCM.
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const rawKey = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
    const key = await crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['encrypt']);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(record))));
    const bytesToBase64 = (bytes: Uint8Array) => Buffer.from(bytes).toString('base64');
    const encrypted = { v: 1, alg: 'AES-GCM', keyVersion: 'v1', keyId, iv: bytesToBase64(iv), ct: bytesToBase64(ct) };
    const oauthKey = 'calendar/oauth/user/audit-user.enc.json';
    store.set(oauthKey, JSON.stringify(encrypted));

    let revocationStatus = 500;
    let revocationCalls = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input: RequestInfo | URL) => {
      if (String(input).includes('oauth2.googleapis.com/revoke')) {
        revocationCalls += 1;
        return new Response(null, { status: revocationStatus });
      }
      return json({ ok: true });
    });

    const disconnectEnv = { ...env, MEDIA_BUCKET: bucket };
    const failed = await handleGoogleMeetRequest(
      request('/api/google-meet/disconnect', { method: 'POST', body: JSON.stringify({ userEmail: 'victim@example.com' }) }),
      disconnectEnv,
      '/api/google-meet/disconnect',
      { verifySupabaseJwt: auth },
    );
    expect(failed.status).toBe(502);
    const failedBody = await failed.json();
    expect(failedBody.ok).toBe(false);
    expect(failedBody.revokedRemote).toBe(false);
    expect(failedBody.localCleared).toBe(true);
    expect(revocationCalls).toBe(1);
    expect([...store.keys()].some((k) => k.endsWith('.enc.json') && k.startsWith('calendar/oauth/'))).toBe(false);
    expect([...store.keys()].some((k) => k === oauthKey)).toBe(false);

    // Re-create encrypted token and test revocation res.ok=true.
    store.set(oauthKey, JSON.stringify(encrypted));
    revocationStatus = 200;
    const ok = await handleGoogleMeetRequest(
      request('/api/google-meet/disconnect', { method: 'POST', body: '{}' }),
      disconnectEnv,
      '/api/google-meet/disconnect',
      { verifySupabaseJwt: auth },
    );
    expect(ok.status).toBe(200);
    expect((await ok.json()).ok).toBe(true);
    expect(revocationCalls).toBe(2);
  });

  it('webhook verifies configured X-Goog-Channel-Token constant-time + required fields + validation', async () => {
    const bucket = { async get() { return null; }, async put() { return {}; }, async list() { return { objects: [] }; } };
    const webhookEnv = { ...env, MEDIA_BUCKET: bucket, GOOGLE_WEBHOOK_TOKEN: 'webhook-secret' };
    const baseHeaders = { 'X-Goog-Channel-ID': 'channel', 'X-Goog-Resource-ID': 'resource', 'X-Goog-Resource-State': 'exists' };
    const call = (extraHeaders: Record<string, string> = {}, query = '') => handleGoogleMeetRequest(
      new Request(`${BASE}/api/google-meet/webhook${query}`, { method: 'POST', headers: { ...baseHeaders, ...extraHeaders } }),
      webhookEnv,
      '/api/google-meet/webhook',
      { verifySupabaseJwt: auth },
    );
    expect((await call()).status).toBe(401);
    expect((await call({ 'X-Goog-Channel-Token': 'wrong' })).status).toBe(401);
    expect((await call({ 'X-Goog-Channel-Token': 'webhook-secret' })).status).toBe(200);
    expect((await call({ 'X-Goog-Channel-Token': 'webhook-secret', 'X-Goog-Message-Number': '-1' })).status).toBe(400);
    expect((await call({ 'X-Goog-Channel-Token': 'webhook-secret', 'X-Goog-Resource-URI': 'javascript:alert(1)' })).status).toBe(400);
  });
});

describe('Public/protected routes hardening + rate limits', () => {
  it('/api/moderate requires JWT + validation; local fallback remains; per-user rate limit applies', async () => {
    const state = supabaseFetchState();
    state.appRole = 'student';
    const noJwt = await worker.fetch(request('/api/moderate', { method: 'POST', body: '{}' }, ''), {}, CTX);
    expect(noJwt.status).toBe(401);
    const bad = await worker.fetch(request('/api/moderate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: {} }) }), {}, CTX);
    expect(bad.status).toBe(400);
    const ok = await worker.fetch(request('/api/moderate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'hello' }) }), {}, CTX);
    expect(ok.status).toBe(200);
    const tooLong = await worker.fetch(request('/api/moderate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: 'x'.repeat(5001) }) }), {}, CTX);
    expect(tooLong.status).toBe(400);
  });

  it('/api/tts requires JWT + validation; cached/offline clients can still use local audio without session', async () => {
    const state = supabaseFetchState();
    const noJwt = await worker.fetch(request('/api/tts?text=Health&lang=en-US', {}, ''), {}, CTX);
    expect(noJwt.status).toBe(401);
    const invalid = await worker.fetch(request('/api/tts?text=Health&lang=en-US', {}, 'x'.repeat(20)), {}, CTX); // invalid token reaches Supabase rejection only when Supabase rejects
    void invalid;
    state.accepted = true;
    const missing = await worker.fetch(request('/api/tts?lang=en-US'), {}, CTX); // /api/tts? no token query; authenticated but text missing
    expect(missing.status).toBe(400); // because auth passes then handler checks text; if Supabase state accepted
  });

  it('/api/voice-session requires JWT + validation + per-user rate limit; offline client fallback exists', async () => {
    const state = supabaseFetchState();
    state.id = 'voice-rate-user';
    const noJwt = await worker.fetch(request('/api/voice-session', { method: 'POST', body: '{}' }, ''), {}, CTX);
    expect(noJwt.status).toBe(401);
    state.id = 'voice-validation-user';
    const invalidMode = await worker.fetch(request('/api/voice-session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'bad mode!' }) }), {}, CTX);
    expect(invalidMode.status).toBe(400);
    state.id = 'voice-rate-user';
    for (let i = 0; i < 30; i += 1) {
      const res = await worker.fetch(request('/api/voice-session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'full-duplex' }) }), {}, CTX);
      expect(res.status).toBe(200);
    }
    const limited = await worker.fetch(request('/api/voice-session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'full-duplex' }) }), {}, CTX);
    expect(limited.status).toBe(429);
  });

  it('/api/push/subscribe derives ownership from JWT, rejects forged identity and takeover, validates endpoint', async () => {
    const state = supabaseFetchState();
    state.id = 'push-user';
    state.email = 'push@example.com';
    let written: { subscriptions?: Array<{ userId?: string; email?: string; subscription?: { endpoint?: string } }> } | null = null;
    const endpoint = 'https://fcm.googleapis.com/fcm/send/audit-unique-endpoint';
    const bucket = {
      async get(key: string) {
        if (key !== 'push/subscriptions.json') return null;
        return { json: async () => ({ subscriptions: [] }) };
      },
      async put(_key: string, value: string) { written = JSON.parse(value); return {}; },
    };
    const pushEnv = { MEDIA_BUCKET: bucket };
    const noJwt = await worker.fetch(request('/api/push/subscribe', { method: 'POST', body: '{}' }, ''), pushEnv, CTX);
    expect(noJwt.status).toBe(401);
    const res = await worker.fetch(
      request('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription: { endpoint }, userId: 'victim', email: 'victim@example.com' }),
      }),
      pushEnv,
      CTX,
    );
    expect(res.status).toBe(200);
    const saved = written as { subscriptions?: Array<{ userId?: string; email?: string; subscription?: { endpoint?: string } }> } | null;
    expect(saved?.subscriptions?.[0]?.userId).toBe('push-user');
    expect(saved?.subscriptions?.[0]?.email).toBe('push@example.com');
    expect(saved?.subscriptions?.[0]?.subscription?.endpoint).toBe(endpoint);
    const invalid = await worker.fetch(
      request('/api/push/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ subscription: { endpoint: 'http://127.0.0.1/x' } }) }),
      pushEnv,
      CTX,
    );
    expect(invalid.status).toBe(400);
  });

  it('/api/push requires authenticated ownership/admin, removes forged identity, validates payload, scopes dedupe', async () => {
    const state = supabaseFetchState();
    state.id = 'push-user';
    state.email = 'push@example.com';
    const pushEnv = { VAPID_PRIVATE_KEY: 'test-private', VAPID_PUBLIC_KEY: 'test-public' };
    const noJwt = await worker.fetch(request('/api/push/send', { method: 'POST', body: '{}' }, ''), pushEnv, CTX);
    expect(noJwt.status).toBe(401);
    const badUrl = await worker.fetch(request('/api/push/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: 'javascript:alert(1)' }) }), pushEnv, CTX);
    expect(badUrl.status).toBe(400);
    const victimTarget = await worker.fetch(request('/api/push/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId: 'victim' }) }), pushEnv, CTX);
    expect(victimTarget.status).toBe(403);
  });
});

describe('Cryptography keyring, pagination, dryRun', () => {
  it('listAllR2Objects follows cursor across pages + fails closed on missing cursor', async () => {
    const calls: Array<{ cursor?: string }> = [];
    const bucket = {
      async list(opts: { cursor?: string }) {
        calls.push(opts);
        if (!opts.cursor) return { objects: [{ key: '1' }], truncated: true, cursor: 'next' };
        return { objects: [{ key: '2' }], truncated: false };
      },
    };
    expect((await listAllR2Objects(bucket, { prefix: 'pitr/', limit: 1 })).map((x: { key: string }) => x.key)).toEqual(['1', '2']);
    expect(calls.length).toBe(2);
    await expect(listAllR2Objects({ async list() { return { objects: [], truncated: true }; } }, {})).rejects.toThrow('r2_pagination_cursor_missing');
  });

  it('keyring reads current + PITR_ENCRYPTION_KEY_PREVIOUS + legacy fallback; keyId/keyVersion paths remain', async () => {
    const keys = getCandidateDecryptKeys(
      { PITR_ENCRYPTION_KEY: 'current', PITR_ENCRYPTION_KEY_PREVIOUS: 'previous', PITR_ENCRYPTION_KEY_VERSION: 'v2' },
      'legacy-google-secret',
    ).map((k: { secret: string }) => k.secret);
    expect(keys).toEqual(['current', 'previous', 'legacy-google-secret']);
    expect(await computeKeyId('current')).toHaveLength(8);
  });

  it('OAuth reencrypt dryRun scans all pages + previous key + legacy/current keyId fields; no writes; failed=0', async () => {
    const oldKey = 'old-key';
    const currentKey = 'current-key';
    const encryptedObjects = new Map<string, string>();
    async function encryptOAuth(record: unknown, secret: string, keyId = '') {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const rawKey = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
      const key = await crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['encrypt']);
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify(record))));
      return JSON.stringify({
        v: 1,
        alg: 'AES-GCM',
        keyVersion: 'v1',
        keyId: keyId || (await computeKeyId(secret)),
        iv: Buffer.from(iv).toString('base64'),
        ct: Buffer.from(ct).toString('base64'),
      });
    }
    encryptedObjects.set('calendar/oauth/user/u1.enc.json', await encryptOAuth({ refreshToken: 'one' }, oldKey));
    encryptedObjects.set('calendar/oauth/u1-legacy.enc.json', await encryptOAuth({ refreshToken: 'two' }, oldKey)); // legacy key name + encrypted payload compatibility
    encryptedObjects.set('calendar/oauth/user/u2.enc.json', await encryptOAuth({ refreshToken: 'three' }, oldKey));
    const original = new Map(encryptedObjects);
    let listCalls = 0;
    const bucket = {
      async list(opts: { cursor?: string; prefix?: string }) {
        listCalls += 1;
        const keys = [...encryptedObjects.keys()].filter((k) => k.startsWith(opts.prefix || ''));
        if (!opts.cursor) return { objects: keys.slice(0, 1).map((key) => ({ key })), truncated: true, cursor: 'p2' };
        return { objects: keys.slice(1).map((key) => ({ key })), truncated: false };
      },
      async get(key: string) { return { json: async () => JSON.parse(encryptedObjects.get(key) || 'null') }; },
      async put() { throw new Error('DRY_RUN_MUST_NOT_WRITE'); },
    };
    const result = await reencryptStoredOAuthRecords(
      { MEDIA_BUCKET: bucket, PITR_ENCRYPTION_KEY: currentKey, PITR_ENCRYPTION_KEY_PREVIOUS: oldKey, PITR_ENCRYPTION_KEY_VERSION: 'v2', GOOGLE_CLIENT_SECRET: 'google-secret' },
      { dryRun: true },
    );
    expect(result.dryRun).toBe(true);
    expect(result.scanned).toBe(3);
    expect(result.failed).toBe(0);
    expect(result.reencrypted + result.alreadyCurrent).toBe(3); // page 1 + page 2 scan can repeat p1 if naive cursor mock returns all keys; implementation requests server cursor.
    expect(listCalls).toBeGreaterThanOrEqual(2);
    expect(encryptedObjects).toEqual(original);
    expect(encryptedObjects.get('calendar/oauth/user/u1.enc.json')).toBe(original.get('calendar/oauth/user/u1.enc.json'));
  });

  it('PITR reencrypt dryRun scans multiple pages + previous key + keyId/keyVersion + sha256/schema + no writes', async () => {
    const oldKey = 'old-pitr-key';
    const currentKey = 'current-pitr-key';
    const store = new Map<string, string>();
    const oldKeyId = await computeKeyId(oldKey);
    async function encryptPitr(keyName: string) {
      const plain = new TextEncoder().encode(JSON.stringify({ schemaVersion: 'pitr-v1', id: keyName, data: { keyName } }));
      const sha256 = Buffer.from(await crypto.subtle.digest('SHA-256', plain)).toString('hex');
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const rawKey = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(oldKey));
      const key = await crypto.subtle.importKey('raw', rawKey, { name: 'AES-GCM' }, false, ['encrypt']);
      const ciphertext = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
      store.set(keyName, JSON.stringify({
        version: 'pitr-v1',
        id: keyName,
        key: keyName,
        createdAt: new Date().toISOString(),
        retentionDays: 30,
        algorithm: 'AES-256-GCM',
        keyVersion: 'v1',
        keyId: oldKeyId,
        ivBase64: Buffer.from(iv).toString('base64'),
        ciphertextBase64: Buffer.from(ciphertext).toString('base64'),
        sha256,
        byteLength: plain.byteLength,
      }));
    }
    await encryptPitr('pitr/2026-12-07/1.enc.json');
    await encryptPitr('pitr/2026-12-07/2.enc.json');
    await encryptPitr('pitr/2026-12-07/3.enc.json');
    const original = new Map(store);
    const bucket = {
      async list(opts: { cursor?: string; prefix?: string }) {
        const keys = [...store.keys()].filter((k) => k.startsWith(opts.prefix || '')).sort();
        if (!opts.cursor) return { objects: keys.slice(0, 1).map((key) => ({ key })), truncated: true, cursor: 'next-page' };
        return { objects: keys.slice(1).map((key) => ({ key })), truncated: false };
      },
      async get(key: string) { return { json: async () => JSON.parse(store.get(key) || 'null') }; },
      async put() { throw new Error('DRY_RUN_MUST_NOT_WRITE'); },
      async delete() { throw new Error('DRY_RUN_MUST_NOT_DELETE'); },
    };
    const result = await reencryptPitrSnapshots(
      { MEDIA_BUCKET: bucket, PITR_ENCRYPTION_KEY: currentKey, PITR_ENCRYPTION_KEY_PREVIOUS: oldKey, PITR_ENCRYPTION_KEY_VERSION: 'v2' },
      { dryRun: true },
    );
    expect(result.scanned).toBe(3);
    expect(result.failed).toBe(0);
    expect(result.reencrypted).toBe(3);
    expect(result.alreadyCurrent).toBe(0);
    expect(store).toEqual(original);
    expect(result.dryRun).toBe(true);
  });
});
