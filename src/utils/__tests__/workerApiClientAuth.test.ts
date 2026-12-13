/**
 * @file src/utils/__tests__/workerApiClientAuth.test.ts
 * @description Testes de regressão para o cliente autenticado centralizado (fetchWorkerWithAuth), anti-flood 401/cooldown, prefetch de TTS, classificação authReason e CORS/TTS do Cloudflare Worker.
 * @exports (testes)
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../audioDb', () => ({
  getAudioClip: vi.fn(async () => null),
  saveAudioClip: vi.fn(async () => undefined),
}));

// @ts-expect-error Worker ESM module has no .d.ts
import { verifySupabaseJwt, requireAuthenticated } from '../../../cloudflare-worker/lib/auth.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { CORS_HEADERS } from '../../../cloudflare-worker/lib/http.js';
// @ts-expect-error Worker ESM module has no .d.ts
import worker from '../../../cloudflare-worker/worker.js';
import * as supabaseAuth from '../supabaseAuth';
import {
  fetchWorkerWithAuth,
  isWorkerAuthCooldownActive,
  resetWorkerAuthCooldown,
} from '../workerApiClient';
import { fetchNeuralTtsBlob } from '../speechAudioCache';

describe('fetchWorkerWithAuth centralized auth & cooldown', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    supabaseAuth.resetSupabaseAuthRuntimeStateForTests();
    resetWorkerAuthCooldown();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    resetWorkerAuthCooldown();
  });

  it('attaches Bearer JWT on authenticated requests and clears cooldown on success', async () => {
    vi.spyOn(supabaseAuth, 'getSupabaseAccessToken').mockResolvedValue('valid-jwt-token');
    const seenHeaders: Headers[] = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      seenHeaders.push(new Headers(init?.headers));
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });

    const res = await fetchWorkerWithAuth('https://worker.test/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Correlation-Id': 'cid-123' },
      body: JSON.stringify({ text: 'hello' }),
    });

    expect(res?.status).toBe(200);
    expect(seenHeaders).toHaveLength(1);
    expect(seenHeaders[0].get('Authorization')).toBe('Bearer valid-jwt-token');
    expect(seenHeaders[0].get('Content-Type')).toBe('application/json');
    expect(seenHeaders[0].get('X-Correlation-Id')).toBe('cid-123');
    expect(isWorkerAuthCooldownActive()).toBe(false);
  });

  it('retries exactly once with a renewed token when the server returns 401', async () => {
    const tokenSpy = vi
      .spyOn(supabaseAuth, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('stale-token')
      .mockResolvedValueOnce('fresh-token');

    const seenAuth: Array<string | null> = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      seenAuth.push(new Headers(init?.headers).get('Authorization'));
      if (seenAuth.length === 1) {
        return new Response(
          JSON.stringify({ ok: false, reason: 'auth_required', authReason: 'token_rejected' }),
          { status: 401, headers: { 'Content-Type': 'application/json' } },
        );
      }
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });

    const res = await fetchWorkerWithAuth('https://worker.test/api/gemini-tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [] }),
    });

    expect(res?.status).toBe(200);
    expect(seenAuth).toEqual(['Bearer stale-token', 'Bearer fresh-token']);
    expect(tokenSpy).toHaveBeenNthCalledWith(2, true, 'stale-token');
    expect(isWorkerAuthCooldownActive()).toBe(false);
  });

  it('does not loop when refresh returns the same rejected token and activates cooldown', async () => {
    vi.spyOn(supabaseAuth, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('same-bad-token')
      .mockResolvedValueOnce('same-bad-token');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({ ok: false, reason: 'auth_required', authReason: 'token_rejected' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const res = await fetchWorkerWithAuth('https://worker.test/api/youtube-study', {
      method: 'POST',
    });

    expect(res?.status).toBe(401);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(isWorkerAuthCooldownActive()).toBe(true);
    expect(supabaseAuth.getCloudAuthStatus()).toBe('expired');
  });

  it('does not mark session expired or trigger refresh on transient upstream auth outage/rate limit', async () => {
    for (const authReason of ['auth_upstream_unavailable', 'auth_upstream_rate_limited']) {
      supabaseAuth.resetSupabaseAuthRuntimeStateForTests();
      resetWorkerAuthCooldown();
      supabaseAuth.setCloudAuthStatus('authenticated');
      const tokenSpy = vi
        .spyOn(supabaseAuth, 'getSupabaseAccessToken')
        .mockResolvedValue('valid-token');
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
        new Response(
          JSON.stringify({ ok: false, reason: 'auth_required', authReason }),
          { status: 401, headers: { 'Content-Type': 'application/json' } },
        ),
      );

      const res = await fetchWorkerWithAuth('https://worker.test/api/tts?lang=en-US&text=Hi');

      expect(res?.status).toBe(401);
      expect(fetchSpy).toHaveBeenCalledTimes(1);
      expect(tokenSpy).toHaveBeenCalledTimes(1);
      expect(isWorkerAuthCooldownActive()).toBe(false);
      expect(supabaseAuth.getCloudAuthStatus()).toBe('authenticated');
      vi.restoreAllMocks();
    }
  });

  it('skips network calls completely for TTS prefetch when unauthenticated', async () => {
    vi.spyOn(supabaseAuth, 'getSupabaseAccessToken').mockResolvedValue(null);
    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const blob = await fetchNeuralTtsBlob('Hello prefetch', 'en-US', undefined, {
      prefetch: true,
    });

    expect(blob).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('stops flooding /api/tts after 401 cooldown and resumes once a token becomes available again', async () => {
    const tokenSpy = vi
      .spyOn(supabaseAuth, 'getSupabaseAccessToken')
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce('reconnected-jwt');

    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ ok: false, reason: 'auth_required', authReason: 'missing_bearer' }),
          { status: 401, headers: { 'Content-Type': 'application/json' } },
        ),
      )
      .mockResolvedValueOnce(
        new Response(new Uint8Array(300), {
          status: 200,
          headers: { 'Content-Type': 'audio/mpeg' },
        }),
      );

    // 1st unauthenticated request hits 401 -> activates cooldown
    expect(await fetchNeuralTtsBlob('First phrase', 'en-US')).toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(isWorkerAuthCooldownActive()).toBe(true);

    // 2nd unauthenticated request skips fetch cleanly so webSpeechFallback runs without 401 flood
    expect(await fetchNeuralTtsBlob('Second phrase', 'en-US')).toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    // Reconnection restores token -> cooldown clears and /api/tts succeeds
    const reconnectedBlob = await fetchNeuralTtsBlob('Third phrase', 'en-US');
    expect(reconnectedBlob?.size).toBe(300);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(tokenSpy).toHaveBeenCalledTimes(4);
    expect(isWorkerAuthCooldownActive()).toBe(false);
  });
});

describe('Cloudflare Worker authReason diagnostics, CORS & TTS', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('classifies auth failure reasons fail-closed without caching tokens', async () => {
    expect((await verifySupabaseJwt(new Request('https://worker.test/api/tts'), {})).reason).toBe(
      'missing_bearer',
    );

    expect(
      (
        await verifySupabaseJwt(
          new Request('https://worker.test/api/tts', {
            headers: { Authorization: 'Bearer short' },
          }),
          {},
        )
      ).reason,
    ).toBe('malformed_token');

    const token = 'valid-length-token-1234567890';
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify({ message: 'invalid' }), { status: 401 }))
      .mockResolvedValueOnce(new Response('rate limited', { status: 429 }))
      .mockResolvedValueOnce(new Response('server error', { status: 503 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ email: 'no-id@test.com' }), { status: 200 }))
      .mockRejectedValueOnce(new Error('timeout'))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'user-1',
            email: 'user@test.com',
            app_metadata: { role: 'student' },
          }),
          { status: 200 },
        ),
      );

    expect(
      (
        await verifySupabaseJwt(
          new Request('https://worker.test/api/tts', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          {},
        )
      ).reason,
    ).toBe('token_rejected');
    expect(
      (
        await verifySupabaseJwt(
          new Request('https://worker.test/api/tts', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          {},
        )
      ).reason,
    ).toBe('auth_upstream_rate_limited');
    expect(
      (
        await verifySupabaseJwt(
          new Request('https://worker.test/api/tts', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          {},
        )
      ).reason,
    ).toBe('auth_upstream_unavailable');
    expect(
      (
        await verifySupabaseJwt(
          new Request('https://worker.test/api/tts', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          {},
        )
      ).reason,
    ).toBe('invalid_user_payload');
    expect(
      (
        await verifySupabaseJwt(
          new Request('https://worker.test/api/tts', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          {},
        )
      ).reason,
    ).toBe('auth_upstream_unavailable');

    const ok = await verifySupabaseJwt(
      new Request('https://worker.test/api/tts', {
        headers: { Authorization: `Bearer ${token}` },
      }),
      {},
    );
    expect(ok.authenticated).toBe(true);
    expect(ok.reason).toBeNull();
  });

  it('includes reason=auth_required and structured authReason on protected routes', async () => {
    const authCheck = await requireAuthenticated(
      new Request('https://worker.test/api/moderate'),
      {},
      async () => ({ authenticated: false, reason: 'missing_bearer' }),
    );
    expect(authCheck.ok).toBe(false);
    if (!authCheck.ok) {
      expect(authCheck.response.status).toBe(401);
      const body = await authCheck.response.json();
      expect(body.reason).toBe('auth_required');
      expect(body.authReason).toBe('missing_bearer');
    }

    const res = await worker.fetch(
      new Request('https://worker.test/api/tts?lang=en-US&text=Hello'),
      { REQUIRE_SUPABASE_JWT: 'true' },
      { waitUntil: vi.fn() },
    );
    expect(res.status).toBe(401);
    const json = await res.json();
    expect(json.reason).toBe('auth_required');
    expect(json.authReason).toBe('missing_bearer');
  });

  it('exposes X-TTS-Fallback, X-TTS-Provider, and X-TTS-Locale via CORS', () => {
    const expose = CORS_HEADERS['Access-Control-Expose-Headers'];
    expect(expose).toContain('X-TTS-Fallback');
    expect(expose).toContain('X-TTS-Provider');
    expect(expose).toContain('X-TTS-Locale');
    expect(expose).toContain('X-TTS-Cache');
  });
});
