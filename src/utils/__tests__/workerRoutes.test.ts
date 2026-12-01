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
    }));

    it('aceita prefixos seguros no upload e sanitiza tentativas de path traversal (..)', async () => {
      const bucket = createMockBucket();
      const env = { MEDIA_BUCKET: bucket };

      // Prefixo seguro images/concepts/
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

      // Tentativa de path traversal e prefixo não autorizado -> sanitizado sem '..' e confinado a videos/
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
      expect(traversalRes.status).toBe(200);
      const traversalJson = await traversalRes.json();
      expect(traversalJson.key).not.toContain('..');
      expect(traversalJson.key.startsWith('videos/')).toBe(true);
    });

    it('restringe /api/media/list a prefixos seguros e retorna 400 para chave vazia', async () => {
      const bucket = createMockBucket({
        'videos/intro.mp4': new Uint8Array([1, 2, 3]),
        'secrets/private.txt': new Uint8Array([4, 5, 6]),
      });
      const env = { MEDIA_BUCKET: bucket };

      const listReq = new Request('https://worker.test/api/media/list?prefix=secrets/', {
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
});
