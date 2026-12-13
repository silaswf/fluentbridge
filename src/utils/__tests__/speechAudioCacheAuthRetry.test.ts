/**
 * @file src/utils/__tests__/speechAudioCacheAuthRetry.test.ts
 * @description Regression tests for TTS session renewal on 401, one-retry limits, and authentication error handling.
 * @exports
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../audioDb', () => ({
  getAudioClip: vi.fn(async () => null),
  saveAudioClip: vi.fn(async () => undefined),
}));

import { fetchNeuralTtsBlob } from '../speechAudioCache';

function audioResponse(status = 200): Response {
  if (status !== 200) return new Response('unauthorized', { status });
  return new Response(new Uint8Array(300), { status: 200, headers: { 'Content-Type': 'audio/mpeg' } });
}

describe('fetchNeuralTtsBlob auth renewal', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('retries a server 401 once with a renewed token', async () => {
    const supabase = await import('../supabaseAuth');
    const tokenSpy = vi
      .spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('current-token')
      .mockResolvedValueOnce('renewed-token');
    const calls: Array<{ headers: Headers }> = [];
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_input, init) => {
      calls.push({ headers: new Headers(init?.headers) });
      return audioResponse(calls.length === 1 ? 401 : 200);
    });

    const result = await fetchNeuralTtsBlob('Hello', 'en-US');

    expect(result?.size).toBe(300);
    expect(calls).toHaveLength(2);
    expect(calls[0].headers.get('Authorization')).toBe('Bearer current-token');
    expect(calls[1].headers.get('Authorization')).toBe('Bearer renewed-token');
    expect(tokenSpy).toHaveBeenNthCalledWith(2, true, 'current-token');
  });

  it('does not repeat a 401 when renewal fails', async () => {
    const supabase = await import('../supabaseAuth');
    vi.spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValueOnce('current-token')
      .mockResolvedValueOnce(null);
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(audioResponse(401));

    await expect(fetchNeuralTtsBlob('Hello', 'en-US')).resolves.toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('does not retry non-auth errors or trigger renewal for them', async () => {
    const supabase = await import('../supabaseAuth');
    const tokenSpy = vi
      .spyOn(supabase, 'getSupabaseAccessToken')
      .mockResolvedValue('current-token');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(audioResponse(400));

    await expect(fetchNeuralTtsBlob('Hello', 'en-US')).resolves.toBeNull();
    expect(tokenSpy).not.toHaveBeenCalledWith(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('preserves existing retry on server failure', async () => {
    const supabase = await import('../supabaseAuth');
    vi.spyOn(supabase, 'getSupabaseAccessToken').mockResolvedValue('current-token');
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(audioResponse(503))
      .mockResolvedValueOnce(audioResponse(200));

    await expect(fetchNeuralTtsBlob('Hello', 'en-US')).resolves.not.toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});
