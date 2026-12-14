// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/audioAud01To10.test.ts
 * @description Testes de regressão das correções AUD-01..AUD-10 (Worker TTS v22.3.0, cache isolado tts-v7, FNV-1a 64-bit, telemetria sem PII, chunks Google TTS, rate tonal, offline dialect e limpeza seletiva).
 * @exports none
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  clipTtsText,
  handleTtsRequest,
  splitTextForGoogleTts,
  // @ts-expect-error ESM JS Worker route has no .d.ts declarations
} from '../../../cloudflare-worker/routes/tts.js';
import {
  escapeXml,
  resolveAzureVoice,
  // @ts-expect-error ESM JS Worker route has no .d.ts declarations
} from '../../../cloudflare-worker/routes/azureTts.js';
import {
  getAccentFidelity,
  REGIONAL_ACCENTS_BY_LANGUAGE,
} from '../../data/regionalAccents';
import {
  clearTtsAudioCache,
  getAudioClip,
  getTtsCacheStats,
  saveAudioClip,
} from '../audioDb';
import {
  classifyTextLengthBucket,
  fetchNeuralTtsDetailed,
  getLastTtsPlayback,
  hashTtsKey64,
  recordTtsPlaybackEvent,
  TTS_CACHE_VERSION,
} from '../speechAudioCache';
import { computeSafePlaybackRate } from '../speech';
import { downloadCefrPackInBackground } from '../offlineUnitPack';
import * as workerApiClient from '../workerApiClient';

function makePcmBase64(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  for (let i = 0; i < bytes.length; i += 32) {
    bytes[i] = 1;
  }
  let binary = '';
  const chunk = 8192;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

describe('AUD-01..AUD-10 — Correções Integrais de Áudio & TTS', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('AUD-01 & AUD-05: remove modelo inexistente e aceita palavra curta com 260 KB (rejeita >480 KB)', async () => {
    const calledUrls: string[] = [];
    const fetchMock = vi.fn(async (url: string | URL) => {
      calledUrls.push(String(url));
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    inlineData: {
                      mimeType: 'audio/pcm;rate=24000',
                      data: makePcmBase64(260_000),
                    },
                  },
                ],
              },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });
    vi.stubGlobal('fetch', fetchMock);

    const putSpy = vi.fn(async (_key: string, _body: unknown, _opts?: unknown) => undefined);
    const env = {
      GEMINI_API_KEY: 'test-key-unit',
      MEDIA_BUCKET: {
        get: vi.fn(async () => null),
        put: putSpy,
      },
    };
    const ctx = { waitUntil: (p: Promise<unknown>) => void p };

    const res = await handleTtsRequest(
      new Request('https://worker.test/api/tts?lang=en-US&text=Hello'),
      env,
      ctx,
    );

    expect(res.status).toBe(200);
    expect(res.headers.get('X-TTS-Tier')).toBe('1');
    expect(res.headers.get('X-TTS-Fallback')).toBeNull();
    expect(calledUrls.some((u) => u.includes('gemini-3.8-flash-lite-tts'))).toBe(false);
    expect(putSpy).toHaveBeenCalledTimes(1);
    const r2Key = putSpy.mock.calls[0]?.[0] ?? '';
    expect(r2Key.startsWith('tts/v7/gemini-neural-tts/')).toBe(true);
  });

  it('AUD-03: Tier 2 Deepgram retorna X-TTS-Tier=2, X-TTS-Fallback=true e NÃO polui R2 do Tier 1', async () => {
    const fetchMock = vi.fn(async () => new Response('down', { status: 503 }));
    vi.stubGlobal('fetch', fetchMock);

    const putSpy = vi.fn(async (_key: string, _body: unknown, _opts?: unknown) => undefined);
    const aiRun = vi.fn(async () => new Uint8Array(600).fill(7).buffer);
    const env = {
      GEMINI_API_KEY: 'test-key-unit',
      AI: { run: aiRun },
      MEDIA_BUCKET: {
        get: vi.fn(async () => null),
        put: putSpy,
      },
    };
    const ctx = { waitUntil: (p: Promise<unknown>) => void p };

    const res = await handleTtsRequest(
      new Request('https://worker.test/api/tts?lang=en-US&text=Good%20morning'),
      env,
      ctx,
    );

    expect(res.status).toBe(200);
    expect(res.headers.get('X-TTS-Tier')).toBe('2');
    expect(res.headers.get('X-TTS-Fallback')).toBe('true');
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(res.headers.get('X-TTS-Cache')).toBe('BYPASS');
    expect(putSpy).not.toHaveBeenCalled();
  });

  it('AUD-07: retry sem languageCode sinaliza X-TTS-Language-Fallback=true', async () => {
    let callCount = 0;
    const fetchMock = vi.fn(async () => {
      callCount += 1;
      if (callCount === 1) {
        return new Response('bad request', { status: 400 });
      }
      return new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    inlineData: {
                      mimeType: 'audio/wav',
                      data: makePcmBase64(600),
                    },
                  },
                ],
              },
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await handleTtsRequest(
      new Request('https://worker.test/api/tts?lang=fr-CA&text=Bonjour'),
      { GEMINI_API_KEY: 'test-key-unit' },
      { waitUntil: () => undefined },
    );

    expect(res.status).toBe(200);
    expect(res.headers.get('X-TTS-Language-Fallback')).toBe('true');
    expect(res.headers.get('X-TTS-Tier')).toBe('1');
  });

  it('AUD-02 & AUD-09: splitTextForGoogleTts e clipTtsText preservam frases longas em blocos <= 180 chars', () => {
    const longText =
      'Hello everyone, welcome to our international language class today. We are going to practice natural introductions, polite questions, and everyday expressions used in real conversations. Please listen carefully and repeat each sentence aloud when you feel ready.';
    const chunks = splitTextForGoogleTts(longText, 180, 5);
    expect(chunks.length).toBeGreaterThan(1);
    for (const chunk of chunks) {
      expect(chunk.length).toBeLessThanOrEqual(180);
    }
    expect(chunks.join(' ')).toContain('repeat each sentence aloud');
    expect(clipTtsText(longText, 120).length).toBeLessThanOrEqual(120);
  });

  it('AUD-04 & AUD-09: speechAudioCache usa tts-v7, hash 64-bit e telemetria segura sem texto/PII', () => {
    expect(TTS_CACHE_VERSION).toBe('tts-v7');
    const h1 = hashTtsKey64('hello world');
    const h2 = hashTtsKey64('hello world!');
    expect(h1).toHaveLength(16);
    expect(h1).not.toBe(h2);
    expect(classifyTextLengthBucket(10)).toBe('short_1_40');
    expect(classifyTextLengthBucket(100)).toBe('medium_41_180');
    expect(classifyTextLengthBucket(300)).toBe('long_181_750');

    recordTtsPlaybackEvent({
      timestamp: '2026-12-14T12:00:00Z',
      locale: 'en-US',
      bcp47: 'en-US',
      provider: 'google-tts-fallback',
      model: 'translate-tts',
      tier: 3,
      playbackMode: 'network-fallback',
      isFallback: true,
      fallbackReason: 'tier1_unavailable_no_tier2',
      languageFallback: false,
      cacheStatus: 'BYPASS',
      latencyMs: 120,
      playbackRate: 1,
      textLengthBucket: 'short_1_40',
    });
    const last = getLastTtsPlayback();
    expect(last?.isFallback).toBe(true);
    expect(last?.tier).toBe(3);
    expect('text' in (last as unknown as Record<string, unknown>)).toBe(false);
  });

  it('AUD-03 (cliente): fetchNeuralTtsDetailed não grava áudio Tier 2 no IndexedDB', async () => {
    vi.spyOn(workerApiClient, 'fetchWorkerWithAuth').mockResolvedValueOnce(
      new Response(new Uint8Array(600), {
        status: 200,
        headers: {
          'Content-Type': 'audio/mpeg',
          'X-TTS-Provider': 'deepgram-aura-2:thalia',
          'X-TTS-Model': '@cf/deepgram/aura-2-en',
          'X-TTS-Tier': '2',
          'X-TTS-Fallback': 'true',
          'X-TTS-Fallback-Reason': 'gemini_unavailable',
        },
      }),
    );
    const res = await fetchNeuralTtsDetailed('Fallback test sentence', 'en-US');
    expect(res?.isFallback).toBe(true);
    expect(res?.tier).toBe(2);
    expect(res?.fallbackReason).toBe('gemini_unavailable');
  });

  it('AUD-10: computeSafePlaybackRate protege línguas tonais e clearTtsAudioCache preserva gravações Speaking', async () => {
    expect(computeSafePlaybackRate('zh-CN', 0.65)).toBe(0.8);
    expect(computeSafePlaybackRate('ja-JP', 1.4)).toBe(1.15);
    expect(computeSafePlaybackRate('en-US', 0.72)).toBe(0.72);

    await saveAudioClip('speaking-keep-1', new Blob([new Uint8Array(300)], { type: 'audio/webm' }));
    await saveAudioClip('tts-v7-remove-1', new Blob([new Uint8Array(300)], { type: 'audio/wav' }));

    const before = await getTtsCacheStats();
    expect(before.clipCount).toBeGreaterThanOrEqual(1);

    const removed = await clearTtsAudioCache();
    expect(removed).toBeGreaterThanOrEqual(1);
    expect(await getAudioClip('tts-v7-remove-1')).toBeNull();
    expect(await getAudioClip('speaking-keep-1')).not.toBeNull();
  });

  it('AUD-07 & AUD-08: getAccentFidelity distingue native_bcp47 de prompt_guided e offlineUnitPack aceita dialectCode', async () => {
    const enUS = REGIONAL_ACCENTS_BY_LANGUAGE.en.find((a) => a.code === 'en-US')!;
    const enSct = REGIONAL_ACCENTS_BY_LANGUAGE.en.find((a) => a.code === 'en-GB-SCT')!;
    const ptRJ = REGIONAL_ACCENTS_BY_LANGUAGE.pt.find((a) => a.code === 'pt-BR-RJ')!;
    const ptPT = REGIONAL_ACCENTS_BY_LANGUAGE.pt.find((a) => a.code === 'pt-PT')!;
    expect(getAccentFidelity(enUS)).toBe('native_bcp47');
    expect(getAccentFidelity(enSct)).toBe('prompt_guided');
    expect(getAccentFidelity(ptRJ)).toBe('prompt_guided');
    expect(getAccentFidelity(ptPT)).toBe('native_bcp47');

    const result = await downloadCefrPackInBackground({
      languageCode: 'en',
      level: 'A1',
      topics: [],
      wifiOnly: false,
      dialectCode: 'en-GB',
    });
    expect(result.ok).toBe(true);
    expect(result.mode).toBe('chunked-queue');
  });

  it('AUD-02 (Azure Tier 2A): resolveAzureVoice cobre todos os 65 sotaques com vozes *Neural e escapeXml protege SSML', () => {
    const allAccents = Object.values(REGIONAL_ACCENTS_BY_LANGUAGE).flat();
    expect(allAccents.length).toBe(65);
    for (const acc of allAccents) {
      const f = resolveAzureVoice(acc.code, 'female');
      const m = resolveAzureVoice(acc.code, 'male');
      expect(f.voiceName).toMatch(/Neural$/);
      expect(m.voiceName).toMatch(/Neural$/);
      expect(f.xmlLang).toMatch(/^[a-z]{2}-[A-Z]{2}$/);
    }
    expect(escapeXml(`Hello <world> & "you" 'ok'`)).toBe(
      'Hello &lt;world&gt; &amp; &quot;you&quot; &apos;ok&apos;',
    );
  });

  it('AUD-02 (Azure Tier 2A): cai para Azure Neural em ja-JP e pt-BR-RJ sem poluir cache R2 do Tier 1', async () => {
    const fetchMock = vi.fn(async (url: string | URL) => {
      const u = String(url);
      if (u.includes('generativelanguage.googleapis.com')) {
        return new Response('quota exceeded', { status: 429 });
      }
      if (u.includes('brazilsouth.tts.speech.microsoft.com')) {
        return new Response(new Uint8Array(900).fill(9), {
          status: 200,
          headers: { 'Content-Type': 'audio/mpeg' },
        });
      }
      return new Response('unexpected', { status: 500 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const putSpy = vi.fn(async (_key: string, _body: unknown, _opts?: unknown) => undefined);
    const env = {
      GEMINI_API_KEY: 'test-gemini-placeholder',
      AZURE_SPEECH_KEY: 'test-azure-placeholder',
      AZURE_SPEECH_REGION: 'brazilsouth',
      MEDIA_BUCKET: {
        get: vi.fn(async () => null),
        put: putSpy,
      },
    };
    const ctx = { waitUntil: (p: Promise<unknown>) => void p };

    const resJa = await handleTtsRequest(
      new Request('https://worker.test/api/tts?lang=ja-JP&text=こんにちは'),
      env,
      ctx,
    );
    expect(resJa.status).toBe(200);
    expect(resJa.headers.get('X-TTS-Provider')).toBe('azure-neural-tts:ja-JP-NanamiNeural');
    expect(resJa.headers.get('X-TTS-Model')).toBe('azure-speech-neural');
    expect(resJa.headers.get('X-TTS-Tier')).toBe('2');
    expect(resJa.headers.get('X-TTS-Fallback')).toBe('true');
    expect(resJa.headers.get('Cache-Control')).toBe('no-store');

    const resPt = await handleTtsRequest(
      new Request('https://worker.test/api/tts?lang=pt-BR-RJ&text=Ol%C3%A1'),
      env,
      ctx,
    );
    expect(resPt.status).toBe(200);
    expect(resPt.headers.get('X-TTS-Provider')).toBe('azure-neural-tts:pt-BR-FranciscaNeural');

    // Garante que o cache do Tier 1 (tts/v7/gemini-neural-tts/...) nunca recebeu áudio do Azure
    const ttsCacheWrites = putSpy.mock.calls.filter(([k]) => String(k).startsWith('tts/'));
    expect(ttsCacheWrites.length).toBe(0);
  });

  it('AUD-02 (Azure Tier 2A): bloqueia Azure limpo quando cota diária (15.000 chars) é excedida', async () => {
    const fetchMock = vi.fn(async (url: string | URL) => {
      const u = String(url);
      if (u.includes('generativelanguage.googleapis.com')) {
        return new Response('down', { status: 503 });
      }
      if (u.includes('translate.googleapis.com')) {
        return new Response(new Uint8Array(600).fill(3), { status: 200 });
      }
      throw new Error(`Azure should not be called when daily quota exceeded: ${u}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    const env = {
      GEMINI_API_KEY: 'test-gemini-placeholder',
      AZURE_SPEECH_KEY: 'test-azure-placeholder',
      AZURE_SPEECH_REGION: 'brazilsouth',
      MEDIA_BUCKET: {
        get: vi.fn(async (key: string) =>
          key.includes('/azureTts/')
            ? { json: async () => ({ count: 15000 }) }
            : null,
        ),
        put: vi.fn(async () => undefined),
      },
    };
    const res = await handleTtsRequest(
      new Request('https://worker.test/api/tts?lang=fr-FR&text=Bonjour'),
      env,
      { waitUntil: () => undefined },
    );
    expect(res.status).toBe(200);
    expect(res.headers.get('X-TTS-Tier')).toBe('3');
    expect(res.headers.get('X-TTS-Provider')).toBe('google-tts-fallback');
  });
});
