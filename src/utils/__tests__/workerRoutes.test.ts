/**
 * @file src/utils/__tests__/workerRoutes.test.ts
 * @description Testes unitários para as rotas do Cloudflare Worker (media.js, gemini.js e quotas.js) com mocks de env.MEDIA_BUCKET e fetch.
 * @exports none
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker route JS module without .d.ts
import { handleMediaRequest } from '../../../cloudflare-worker/routes/media.js';
// @ts-expect-error Worker route JS module without .d.ts
import { handleGeminiTutorRequest } from '../../../cloudflare-worker/routes/gemini.js';
// @ts-expect-error Worker route JS module without .d.ts
import { handleGoogleMeetRequest } from '../../../cloudflare-worker/routes/googleMeet.js';
import {
  checkPersistentDailyQuota,
  getRouteLatencyStats,
  recordRouteLatency,
// @ts-expect-error Worker lib JS module without .d.ts
} from '../../../cloudflare-worker/lib/quotas.js';

function createMockBucket(initialObjects: Record<string, Uint8Array> = {}) {
  const store = new Map<string, { bytes: Uint8Array; contentType: string }>();
  for (const [k, v] of Object.entries(initialObjects)) {
    store.set(k, { bytes: v, contentType: 'application/octet-stream' });
  }

  return {
    store,
    put: vi.fn(
      async (
        key: string,
        data: ArrayBuffer | string,
        opts?: { httpMetadata?: { contentType?: string } },
      ) => {
        const bytes =
          typeof data === 'string'
            ? new TextEncoder().encode(data)
            : new Uint8Array(data);
        store.set(key, {
          bytes,
          contentType: opts?.httpMetadata?.contentType ?? 'application/octet-stream',
        });
      },
    ),
    head: vi.fn(async (key: string) => {
      const entry = store.get(key);
      if (!entry) return null;
      return { size: entry.bytes.byteLength };
    }),
    get: vi.fn(async (key: string, opts?: { range?: { offset: number; length: number } }) => {
      const entry = store.get(key);
      if (!entry) return null;
      const slice = opts?.range
        ? entry.bytes.slice(opts.range.offset, opts.range.offset + opts.range.length)
        : entry.bytes;
      return {
        size: slice.byteLength,
        body: slice,
        writeHttpMetadata: (headers: Headers) => {
          headers.set('Content-Type', entry.contentType);
        },
        json: async () => JSON.parse(new TextDecoder().decode(slice)),
      };
    }),
    list: vi.fn(async ({ prefix }: { prefix: string }) => {
      const objects = Array.from(store.entries())
        .filter(([k]) => k.startsWith(prefix))
        .map(([k, v]) => ({
          key: k,
          size: v.bytes.byteLength,
          uploaded: new Date().toISOString(),
        }));
      return { objects };
    }),
    delete: vi.fn(async (key: string) => {
      store.delete(key);
    }),
  };
}

describe('Cloudflare Worker routes', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  describe('media.js', () => {
    const verifySupabaseJwt = vi.fn(async () => ({
      authenticated: true,
      userId: 'user-123',
      role: 'teacher',
    }));

    it('aceita prefixos seguros no upload e sanitiza tentativas de path traversal (..)', async () => {
      const bucket = createMockBucket();
      const env = { MEDIA_BUCKET: bucket };

      // AUD-P0-07: aluno comum recebe 403 em prefixo global images/concepts/
      const studentReq = new Request(
        'https://worker.test/api/media/upload?key=images/concepts/apple.webp',
        {
          method: 'POST',
          headers: { 'Content-Type': 'image/webp' },
          body: new Uint8Array([1, 2, 3, 4]),
        },
      );
      const studentRes = await handleMediaRequest(studentReq, env, '/api/media/upload', {
        verifySupabaseJwt: async () => ({
          authenticated: true,
          userId: 'student-123',
          role: 'student',
        }),
      });
      expect(studentRes.status).toBe(403);

      // Prefixo seguro images/concepts/ (staff autorizado)
      const okReq = new Request(
        'https://worker.test/api/media/upload?key=images/concepts/apple.webp',
        {
          method: 'POST',
          headers: { 'Content-Type': 'image/webp' },
          body: new Uint8Array([1, 2, 3, 4]),
        },
      );
      const okRes = await handleMediaRequest(okReq, env, '/api/media/upload', {
        verifySupabaseJwt,
      });
      expect(okRes.status).toBe(200);
      const okJson = await okRes.json();
      expect(okJson.key).toBe('images/concepts/apple.webp');

      // SEG-NEW-01: tentativa de path traversal é sempre rejeitada com 400
      const traversalReq = new Request(
        'https://worker.test/api/media/upload?key=../../etc/passwd',
        {
          method: 'POST',
          headers: { 'Content-Type': 'video/mp4' },
          body: new Uint8Array([9, 8, 7]),
        },
      );
      const traversalRes = await handleMediaRequest(
        traversalReq,
        env,
        '/api/media/upload',
        { verifySupabaseJwt },
      );
      expect(traversalRes.status).toBe(400);
    });

    it('restringe /api/media/list a prefixos seguros e retorna 400 para chave vazia', async () => {
      const bucket = createMockBucket({
        'videos/intro.mp4': new Uint8Array([1, 2, 3]),
        'secrets/private.txt': new Uint8Array([4, 5, 6]),
      });
      const env = { MEDIA_BUCKET: bucket };

      // SEG-NEW-01: prefixos fora da allowlist pública retornam 403
      const forbiddenListReq = new Request('https://worker.test/api/media/list?prefix=secrets/', {
        method: 'GET',
      });
      const forbiddenListRes = await handleMediaRequest(forbiddenListReq, env, '/api/media/list', {
        verifySupabaseJwt,
      });
      expect(forbiddenListRes.status).toBe(403);

      const listReq = new Request('https://worker.test/api/media/list?prefix=videos/', {
        method: 'GET',
      });
      const listRes = await handleMediaRequest(listReq, env, '/api/media/list', {
        verifySupabaseJwt,
      });
      expect(listRes.status).toBe(200);
      const listJson = await listRes.json();
      expect(listJson.items.map((i: { key: string }) => i.key)).toEqual(['videos/intro.mp4']);

      const emptyKeyReq = new Request('https://worker.test/api/media/', { method: 'GET' });
      const emptyKeyRes = await handleMediaRequest(emptyKeyReq, env, '/api/media/', {
        verifySupabaseJwt,
      });
      expect(emptyKeyRes.status).toBe(400);
    });

    it('entrega HTTP 206 Partial Content quando header Range: bytes=0-9 é enviado', async () => {
      const payload = new Uint8Array(32);
      for (let i = 0; i < 32; i++) payload[i] = i;
      const bucket = createMockBucket({ 'videos/sample.mp4': payload });
      const env = { MEDIA_BUCKET: bucket };

      const req = new Request('https://worker.test/api/media/videos/sample.mp4', {
        method: 'GET',
        headers: { Range: 'bytes=0-9' },
      });
      const res = await handleMediaRequest(req, env, '/api/media/videos/sample.mp4', {
        verifySupabaseJwt,
      });

      expect(res.status).toBe(206);
      expect(res.headers.get('Accept-Ranges')).toBe('bytes');
      expect(res.headers.get('Content-Range')).toBe('bytes 0-9/32');
      expect(res.headers.get('Content-Length')).toBe('10');
      const bodyBuf = new Uint8Array(await res.arrayBuffer());
      expect(bodyBuf.byteLength).toBe(10);
      expect(Array.from(bodyBuf)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });
  });

  describe('gemini.js', () => {
    it('retorna 503 quando GEMINI_API_KEY não está configurada', async () => {
      const req = new Request('https://worker.test/api/gemini-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: 'Olá' }] }] }),
      });
      const res = await handleGeminiTutorRequest(req, {});
      expect(res.status).toBe(503);
    });

    it('retorna 400 quando contents está ausente ou vazio', async () => {
      const req = new Request('https://worker.test/api/gemini-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [] }),
      });
      const res = await handleGeminiTutorRequest(req, { GEMINI_API_KEY: 'test-key' });
      expect(res.status).toBe(400);
    });

    it('retorna resposta JSON 200 com _modelUsed no modo padrão', async () => {
      const mockFetch = vi.fn(async () => {
        return new Response(
          JSON.stringify({
            candidates: [{ content: { parts: [{ text: 'Resposta do tutor' }] } }],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        );
      });
      globalThis.fetch = mockFetch as typeof fetch;

      const req = new Request('https://worker.test/api/gemini-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: 'Explain past tense' }] }] }),
      });
      const res = await handleGeminiTutorRequest(req, { GEMINI_API_KEY: 'test-key' });
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data._modelUsed).toBeTruthy();
      expect(data.candidates[0].content.parts[0].text).toBe('Resposta do tutor');
    });

    it('retorna stream SSE 200 (text/event-stream) quando ?stream=1 é enviado', async () => {
      const sseStream = new ReadableStream({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('data: {"text":"hi"}\n\n'));
          controller.close();
        },
      });
      const mockFetch = vi.fn(async () => {
        return new Response(sseStream, {
          status: 200,
          headers: { 'Content-Type': 'text/event-stream' },
        });
      });
      globalThis.fetch = mockFetch as typeof fetch;

      const req = new Request('https://worker.test/api/gemini-tutor?stream=1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: 'Stream me' }] }] }),
      });
      const res = await handleGeminiTutorRequest(req, { GEMINI_API_KEY: 'test-key' });
      expect(res.status).toBe(200);
      expect(res.headers.get('Content-Type')).toContain('text/event-stream');
      const text = await res.text();
      expect(text).toContain('data: {"text":"hi"}');
    });
  });

  describe('quotas.js', () => {
    it('registra latência e calcula avgMs e p95Ms corretamente', () => {
      const routeKey = `test-route-${Date.now()}`;
      const samples = [10, 20, 30, 40, 50, 60, 70, 80, 90, 200];
      for (const s of samples) {
        recordRouteLatency(routeKey, s);
      }
      const stats = getRouteLatencyStats(routeKey);
      expect(stats.samples).toBe(10);
      // (10+20+30+40+50+60+70+80+90+200) / 10 = 650 / 10 = 65
      expect(stats.avgMs).toBe(65);
      // sorted[floor(10 * 0.95)] = sorted[9] = 200
      expect(stats.p95Ms).toBe(200);
    });

    it('aplica cota diária persistente no R2 e bloqueia ao atingir o limite', async () => {
      const bucket = createMockBucket();
      const env = { MEDIA_BUCKET: bucket };
      const req = new Request('https://worker.test/api/gemini-tutor', {
        headers: { 'CF-Connecting-IP': '203.0.113.10' },
      });

      const first = await checkPersistentDailyQuota(env, req, 'gemini', 2, 'user-abc');
      expect(first).toEqual({ allowed: true, remaining: 1 });

      const second = await checkPersistentDailyQuota(env, req, 'gemini', 2, 'user-abc');
      expect(second).toEqual({ allowed: true, remaining: 0 });

      const third = await checkPersistentDailyQuota(env, req, 'gemini', 2, 'user-abc');
      expect(third).toEqual({ allowed: false, remaining: 0 });
    });
  });

  describe('googleMeet.js — persistent R2 OAuth & auto-refresh', () => {
    it('persiste refresh_token criptografado em R2 no callback, mantém /status conectado e permite /disconnect', async () => {
      const bucket = createMockBucket();
      const env = {
        MEDIA_BUCKET: bucket,
        GOOGLE_CLIENT_ID: 'client-123',
        GOOGLE_CLIENT_SECRET: 'secret-456',
        PITR_ENCRYPTION_KEY: 'pitr-test-key-32-bytes-minimum!!',
      };

      const authDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({
          authenticated: true,
          userId: 'uid-prof',
          email: 'prof@escola.com',
        }),
      };

      const authRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/auth-url?userEmail=Prof@Escola.com'),
        env,
        '/api/google-meet/auth-url',
        authDeps,
      );
      expect(authRes.status).toBe(200);
      const authJson = await authRes.json();
      const state = new URL(authJson.authUrl).searchParams.get('state');
      expect(state).toBeTruthy();

      globalThis.fetch = vi.fn(async (url: RequestInfo | URL) => {
        const u = String(url);
        if (u.includes('oauth2.googleapis.com/token')) {
          return new Response(
            JSON.stringify({
              access_token: 'ya29.initial-access',
              refresh_token: '1//refresh-forever',
              expires_in: 3600,
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } },
          );
        }
        return new Response('{}', { status: 200 });
      }) as typeof fetch;

      const cbRes = await handleGoogleMeetRequest(
        new Request(
          `https://worker.test/api/google-meet/callback?code=auth-code-1&state=${encodeURIComponent(state!)}`,
        ),
        env,
        '/api/google-meet/callback',
      );
      expect(cbRes.status).toBe(200);
      const cbHtml = await cbRes.text();
      expect(cbHtml).toContain('"persisted":true');
      expect(cbHtml).not.toContain('1//refresh-forever');

      const statusConnected = await (
        await handleGoogleMeetRequest(
          new Request('https://worker.test/api/google-meet/status?userEmail=prof@escola.com'),
          env,
          '/api/google-meet/status',
          authDeps,
        )
      ).json();
      expect(statusConnected.connected).toBe(true);
      expect(statusConnected.hasStoredUserToken).toBe(true);
      expect(statusConnected.email).toBe('prof@escola.com');

      const discRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/disconnect', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userEmail: 'prof@escola.com' }),
        }),
        env,
        '/api/google-meet/disconnect',
        authDeps,
      );
      expect((await discRes.json()).disconnected).toBe(true);

      const statusAfter = await (
        await handleGoogleMeetRequest(
          new Request('https://worker.test/api/google-meet/status?userEmail=prof@escola.com'),
          env,
          '/api/google-meet/status',
          authDeps,
        )
      ).json();
      expect(statusAfter.connected).toBe(false);
    });

    it('renova token expirado via R2 automaticamente em /create-event e cria evento sem token no cliente', async () => {
      const bucket = createMockBucket();
      const env = {
        MEDIA_BUCKET: bucket,
        GOOGLE_CLIENT_ID: 'client-123',
        GOOGLE_CLIENT_SECRET: 'secret-456',
      };

      const silasDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({
          authenticated: true,
          userId: 'uid-silas',
          email: 'silas@escola.com',
        }),
      };

      const authJson = await (
        await handleGoogleMeetRequest(
          new Request('https://worker.test/api/google-meet/auth-url?userEmail=silas@escola.com'),
          env,
          '/api/google-meet/auth-url',
          silasDeps,
        )
      ).json();
      const state = new URL(authJson.authUrl).searchParams.get('state')!;

      let callStep = 0;
      globalThis.fetch = vi.fn(async (url: RequestInfo | URL, init?: RequestInit) => {
        const u = String(url);
        if (u.includes('oauth2.googleapis.com/token')) {
          callStep += 1;
          if (callStep === 1) {
            return new Response(
              JSON.stringify({
                access_token: 'ya29.expired-soon',
                refresh_token: '1//refresh-auto',
                expires_in: 1,
              }),
              { status: 200 },
            );
          }
          return new Response(
            JSON.stringify({
              access_token: 'ya29.refreshed-fresh',
              expires_in: 3600,
            }),
            { status: 200 },
          );
        }
        if (u.includes('googleapis.com/calendar/v3/calendars/primary/events')) {
          const headers = new Headers(init?.headers);
          expect(headers.get('Authorization')).toBe('Bearer ya29.refreshed-fresh');
          return new Response(
            JSON.stringify({
              id: 'evt-99',
              hangoutLink: 'https://meet.google.com/abc-defg-hij',
              htmlLink: 'https://calendar.google.com/event?eid=99',
            }),
            { status: 200 },
          );
        }
        return new Response('{}', { status: 404 });
      }) as typeof fetch;

      await handleGoogleMeetRequest(
        new Request(
          `https://worker.test/api/google-meet/callback?code=c2&state=${encodeURIComponent(state)}`,
        ),
        env,
        '/api/google-meet/callback',
      );

      const createRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/create-event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: 'Aula VIP Persistente',
            userEmail: 'silas@escola.com',
          }),
        }),
        env,
        '/api/google-meet/create-event',
        silasDeps,
      );
      const createJson = await createRes.json();
      expect(createJson.ok).toBe(true);
      expect(createJson.meetUrl).toBe('https://meet.google.com/abc-defg-hij');
      expect(createJson.eventId).toBe('evt-99');
    });

    it('modo estrito (REQUIRE_SUPABASE_JWT=true) exige Supabase JWT, ignora userEmail falsificado e não vaza JWT no /delete-event', async () => {
      const bucket = createMockBucket();
      const env = {
        REQUIRE_SUPABASE_JWT: 'true',
        MEDIA_BUCKET: bucket,
        GOOGLE_CLIENT_ID: 'client-123',
        GOOGLE_CLIENT_SECRET: 'secret-456',
        PITR_ENCRYPTION_KEY: 'pitr-test-key-32-bytes-minimum!!',
      };

      const unauthDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({ authenticated: false, userId: null, email: null }),
      };

      for (const [path, method, body] of [
        ['/api/google-meet/status?userEmail=vitima@escola.com', 'GET', undefined],
        ['/api/google-meet/auth-url?userEmail=vitima@escola.com', 'GET', undefined],
        ['/api/google-meet/create-event', 'POST', JSON.stringify({ userEmail: 'vitima@escola.com' })],
        ['/api/google-meet/update-event', 'PATCH', JSON.stringify({ eventId: 'evt-1', userEmail: 'vitima@escola.com' })],
        ['/api/google-meet/delete-event', 'DELETE', JSON.stringify({ eventId: 'evt-1', userEmail: 'vitima@escola.com' })],
        ['/api/google-meet/disconnect', 'POST', JSON.stringify({ userEmail: 'vitima@escola.com' })],
      ] as const) {
        const res = await handleGoogleMeetRequest(
          new Request(`https://worker.test${path}`, {
            method,
            ...(body ? { headers: { 'Content-Type': 'application/json' }, body } : {}),
          }),
          env,
          path.split('?')[0],
          unauthDeps,
        );
        expect(res.status).toBe(401);
        const json = await res.json();
        expect(json.reason).toBe('auth_required');
      }

      const ownerDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({
          authenticated: true,
          userId: 'uid-owner',
          email: 'owner@escola.com',
        }),
      };

      const authRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/auth-url?userEmail=vitima@escola.com'),
        env,
        '/api/google-meet/auth-url',
        ownerDeps,
      );
      const authJson = await authRes.json();
      const state = new URL(authJson.authUrl).searchParams.get('state')!;
      const payloadPart = JSON.parse(
        Buffer.from(state.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'),
      );
      expect(payloadPart.u).toBe('owner@escola.com');

      globalThis.fetch = vi.fn(async (url: RequestInfo | URL, init?: RequestInit) => {
        const u = String(url);
        if (u.includes('oauth2.googleapis.com/token')) {
          return new Response(
            JSON.stringify({
              access_token: 'ya29.owner-google-token',
              refresh_token: '1//owner-refresh',
              expires_in: 3600,
            }),
            { status: 200 },
          );
        }
        if (u.includes('googleapis.com/calendar/v3/calendars/primary/events/evt-del')) {
          const headers = new Headers(init?.headers);
          expect(headers.get('Authorization')).toBe('Bearer ya29.owner-google-token');
          expect(headers.get('Authorization')).not.toContain('fake-supabase-jwt');
          return new Response(null, { status: 204 });
        }
        return new Response('{}', { status: 200 });
      }) as typeof fetch;

      await handleGoogleMeetRequest(
        new Request(
          `https://worker.test/api/google-meet/callback?code=c-owner&state=${encodeURIComponent(state)}`,
        ),
        env,
        '/api/google-meet/callback',
        ownerDeps,
      );

      const statusRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/status?userEmail=vitima@escola.com'),
        env,
        '/api/google-meet/status',
        ownerDeps,
      );
      const statusJson = await statusRes.json();
      expect(statusJson.connected).toBe(true);
      expect(statusJson.email).toBe('owner@escola.com');

      const delRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/delete-event', {
          method: 'DELETE',
          headers: {
            Authorization: 'Bearer fake-supabase-jwt',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ eventId: 'evt-del', userEmail: 'vitima@escola.com' }),
        }),
        env,
        '/api/google-meet/delete-event',
        ownerDeps,
      );
      expect((await delRes.json()).deleted).toBe(true);
    });

    it('rejeita requisições sem JWT mesmo sem flag e callback nativo devolve deep link ao app quando autenticado', async () => {
      const bucket = createMockBucket();
      const env = {
        MEDIA_BUCKET: bucket,
        GOOGLE_CLIENT_ID: 'client-123',
        GOOGLE_CLIENT_SECRET: 'secret-456',
        PITR_ENCRYPTION_KEY: 'pitr-test-key-32-bytes-minimum!!',
      };
      const noJwtDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({ authenticated: false, userId: null, email: null }),
      };
      const authDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({
          authenticated: true,
          userId: 'uid-native',
          email: 'legacy@escola.com',
        }),
      };

      const deniedRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/auth-url?userEmail=legacy@escola.com&native=1'),
        env,
        '/api/google-meet/auth-url',
        noJwtDeps,
      );
      expect(deniedRes.status).toBe(401);

      const authRes = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/auth-url?native=1'),
        env,
        '/api/google-meet/auth-url',
        authDeps,
      );
      expect(authRes.status).toBe(200);
      const state = new URL((await authRes.json()).authUrl).searchParams.get('state')!;

      globalThis.fetch = vi.fn(async (url: RequestInfo | URL) => {
        if (String(url).includes('oauth2.googleapis.com/token')) {
          return new Response(
            JSON.stringify({ access_token: 'ya29.legacy', refresh_token: '1//legacy', expires_in: 3600 }),
            { status: 200 },
          );
        }
        return new Response('{}', { status: 200 });
      }) as typeof fetch;

      const cbHtml = await (
        await handleGoogleMeetRequest(
          new Request(`https://worker.test/api/google-meet/callback?code=c-legacy&state=${encodeURIComponent(state)}`),
          env,
          '/api/google-meet/callback',
          authDeps,
        )
      ).text();
      expect(cbHtml).toContain('com.fluentbridge.app://auth-callback?gcal=connected');

      const statusDenied = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/status?userEmail=legacy@escola.com'),
        env,
        '/api/google-meet/status',
        noJwtDeps,
      );
      expect(statusDenied.status).toBe(401);

      const statusJson = await (
        await handleGoogleMeetRequest(
          new Request('https://worker.test/api/google-meet/status'),
          env,
          '/api/google-meet/status',
          authDeps,
        )
      ).json();
      expect(statusJson.connected).toBe(true);
      expect(statusJson.email).toBe('legacy@escola.com');
    });

    it('v19.0.5 — persiste por user.id do Supabase, exibe a conta Google real, isola professores e mantém compatibilidade por e-mail', async () => {
      const bucket = createMockBucket();
      const env = {
        MEDIA_BUCKET: bucket,
        GOOGLE_CLIENT_ID: 'client-123',
        GOOGLE_CLIENT_SECRET: 'secret-456',
        PITR_ENCRYPTION_KEY: 'pitr-test-key-32-bytes-minimum!!',
      };
      const profDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({
          authenticated: true,
          userId: 'uid-prof-1',
          email: 'prof1@escola.com',
        }),
      };
      const outroDeps = {
        verifySupabaseJwt: vi.fn().mockResolvedValue({
          authenticated: true,
          userId: 'uid-prof-2',
          email: 'prof2@escola.com',
        }),
      };

      // 1) Com JWT, o e-mail da query é ignorado: qualquer professor/coordenador conecta a própria conta.
      const authJson = await (
        await handleGoogleMeetRequest(
          new Request('https://worker.test/api/google-meet/auth-url?userEmail=vitima@escola.com&native=1'),
          env,
          '/api/google-meet/auth-url',
          profDeps,
        )
      ).json();
      const state = new URL(authJson.authUrl).searchParams.get('state')!;
      const payloadPart = JSON.parse(
        Buffer.from(state.split('.')[0].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'),
      );
      expect(payloadPart.u).toBe('prof1@escola.com');
      expect(payloadPart.id).toBe('uid-prof-1');

      globalThis.fetch = vi.fn(async (url: RequestInfo | URL) => {
        const u = String(url);
        if (u.includes('oauth2.googleapis.com/token')) {
          return new Response(
            JSON.stringify({
              access_token: 'ya29.prof1',
              refresh_token: '1//prof1',
              expires_in: 3600,
            }),
            { status: 200 },
          );
        }
        if (u.includes('oauth2/v3/userinfo')) {
          return new Response(JSON.stringify({ email: 'prof1.titular@gmail.com' }), { status: 200 });
        }
        return new Response('{}', { status: 200 });
      }) as typeof fetch;

      const cbHtml = await (
        await handleGoogleMeetRequest(
          new Request(
            `https://worker.test/api/google-meet/callback?code=c-prof1&state=${encodeURIComponent(state)}`,
          ),
          env,
          '/api/google-meet/callback',
          profDeps,
        )
      ).text();
      expect(cbHtml).toContain('"persisted":true');
      expect(cbHtml).toContain('com.fluentbridge.app://auth-callback?gcal=connected');
      expect(bucket.store.has('calendar/oauth/user/uid-prof-1.enc.json')).toBe(true);

      // 2) /status autenticado devolve a conta Google real + a conta do painel (chave estável).
      const own = await (
        await handleGoogleMeetRequest(
          new Request('https://worker.test/api/google-meet/status'),
          env,
          '/api/google-meet/status',
          profDeps,
        )
      ).json();
      expect(own.connected).toBe(true);
      expect(own.accountEmail).toBe('prof1@escola.com');
      expect(own.googleEmail).toBeNull();
      expect(own.email).toBe('prof1@escola.com');

      // 3) Isolamento: outro professor autenticado não enxerga a conexão do primeiro.
      const other = await (
        await handleGoogleMeetRequest(
          new Request('https://worker.test/api/google-meet/status'),
          env,
          '/api/google-meet/status',
          outroDeps,
        )
      ).json();
      expect(other.connected).toBe(false);

      // 4) Segurança: chamada sem JWT informando userEmail da vítima retorna 401.
      const unauthAttempt = await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/status?userEmail=prof1@escola.com'),
        env,
        '/api/google-meet/status',
      );
      expect(unauthAttempt.status).toBe(401);
    });
  });
});
