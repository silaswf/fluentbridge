/**
 * @file src/utils/__tests__/audioAud11To17.test.ts
 * @description Testes de regressão cobrindo AUD-11 a AUD-17 (cache Edge isolado Azure 24h, LRU particionado no audioDb, STT hardening com language/timeout/degraded, projeção mensal Azure F0, SSML <prosody rate> + tier2Fidelity, prefetchNextSpeechTurn e sonda acústica pré-A7).
 */
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import {
  clearAudioCache,
  saveAudioClip,
  getAudioClip,
  enforceAudioCacheLru,
  isTtsClipId,
} from '../audioDb';
import { getTier2AccentFidelity, getRegionalAccents } from '../../data/regionalAccents';
import * as speechAudioCache from '../speechAudioCache';
import { prefetchNextSpeechTurn } from '../speech';

// @ts-expect-error — módulo JS puro do Cloudflare Worker
import { getAzureTier2Fidelity, synthesizeAzureNeuralTts } from '../../../cloudflare-worker/routes/azureTts.js';
// @ts-expect-error — módulo JS puro do Cloudflare Worker
import { handleTtsRequest } from '../../../cloudflare-worker/routes/tts.js';
// @ts-expect-error — módulo JS puro do Cloudflare Worker
import { handleSttRequest, resolveSttLanguage } from '../../../cloudflare-worker/routes/stt.js';
// @ts-expect-error — módulo JS puro do Cloudflare Worker
import { AZURE_FREE_MONTHLY_CHAR_LIMIT, buildAzureQuotaSummary } from '../../../cloudflare-worker/routes/adminQuotas.js';
// @ts-expect-error — script ESM utilitário
import { PROBE_SAMPLES, evaluateAudioPayload } from '../../../scripts/audio-sanity-probe.mjs';

function makeFakeMp3Buffer(size = 1500): ArrayBuffer {
  const bytes = new Uint8Array(size);
  bytes[0] = 0xff;
  bytes[1] = 0xfb;
  bytes[2] = 0x90;
  return bytes.buffer;
}

describe('AUD-11..AUD-17', () => {
  beforeEach(async () => {
    await clearAudioCache();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('AUD-11: cache Edge isolado 24h para Azure Tier 2A economiza cota F0 sem poluir Tier 1', async () => {
    const cacheStore = new Map<string, Response>();
    const fakeCache = {
      match: vi.fn(async (req: Request) => {
        const hit = cacheStore.get(req.url);
        return hit ? hit.clone() : undefined;
      }),
      put: vi.fn(async (req: Request, res: Response) => {
        cacheStore.set(req.url, res.clone());
      }),
    };
    vi.stubGlobal('caches', { default: fakeCache });

    const r2Put = vi.fn(async () => undefined);
    const r2Get = vi.fn(async () => null);
    const env = {
      GEMINI_API_KEY: '',
      AZURE_SPEECH_KEY: 'test-key',
      AZURE_SPEECH_REGION: 'brazilsouth',
      MEDIA_BUCKET: { get: r2Get, put: r2Put },
    };

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(makeFakeMp3Buffer(1200), { status: 200, headers: { 'Content-Type': 'audio/mpeg' } }),
    );

    const waitUntilPromises: Promise<unknown>[] = [];
    const ctx = { waitUntil: (p: Promise<unknown>) => waitUntilPromises.push(p) };

    const req1 = new Request('https://example.com/api/tts?lang=pt-BR-SP&text=Ola+mundo+teste');
    const res1 = await handleTtsRequest(req1, env, ctx);
    await Promise.all(waitUntilPromises);

    expect(res1.status).toBe(200);
    expect(res1.headers.get('X-TTS-Cache')).toBe('AZURE-EDGE-MISS');
    expect(res1.headers.get('X-TTS-Fallback')).toBe('true');
    // Resposta HTTP ao cliente permanece no-store para não prender navegador no fallback
    expect(res1.headers.get('Cache-Control')).toBe('no-store');
    // Nunca polui R2 do Tier 1 (`tts/...`); grava apenas contabilidade de cota `quotas/...`
    const ttsR2Puts = r2Put.mock.calls.filter(([k]: unknown[]) => String(k).startsWith('tts/'));
    expect(ttsR2Puts.length).toBe(0);
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    // Objeto gravado no Edge Cache isolado do Worker possui TTL de 24h
    const storedEntries = Array.from(cacheStore.entries());
    expect(storedEntries.length).toBe(1);
    expect(storedEntries[0][0]).toContain('/azure-neural-tts/');
    expect(storedEntries[0][1].headers.get('Cache-Control')).toBe('public, max-age=86400');

    // 2a chamada idêntica deve vir do Edge Cache Azure isolado sem chamar Azure novamente
    const req2 = new Request('https://example.com/api/tts?lang=pt-BR-SP&text=Ola+mundo+teste');
    const res2 = await handleTtsRequest(req2, env, ctx);
    expect(res2.status).toBe(200);
    expect(res2.headers.get('X-TTS-Cache')).toBe('AZURE-EDGE-HIT');
    expect(res2.headers.get('Cache-Control')).toBe('no-store');
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('AUD-12: LRU particionado no audioDb protege gravações de Speaking contra eviction de TTS', async () => {
    expect(isTtsClipId('tts-v7:gemini:p7:en-US:default:10:abc')).toBe(true);
    expect(isTtsClipId('speaking-sub-123')).toBe(false);

    const speakingBlob = new Blob([new Uint8Array(600)], { type: 'audio/webm' });
    const tts1 = new Blob([new Uint8Array(700)], { type: 'audio/wav' });
    const tts2 = new Blob([new Uint8Array(700)], { type: 'audio/wav' });

    await saveAudioClip('speaking-sub-123', speakingBlob);
    await saveAudioClip('tts-v7:1', tts1);
    await saveAudioClip('tts-v7:2', tts2);

    // Evicta partição TTS com limite menor: Speaking permanece intacto
    const res = await enforceAudioCacheLru(800, 'tts');
    expect(res.evictedIds).toContain('tts-v7:1');
    expect(res.evictedIds).not.toContain('speaking-sub-123');
    expect(await getAudioClip('speaking-sub-123')).not.toBeNull();
  });

  it('AUD-13: /api/stt propaga language no fallback Whisper, sinaliza degraded na falha dupla e resolve nb -> no', async () => {
    expect(resolveSttLanguage('nb-NO')).toBe('no');

    const calls: Array<{ model: string; payload: Record<string, unknown> }> = [];
    const aiFallbackOk = {
      run: vi.fn(async (model: string, payload: Record<string, unknown>) => {
        calls.push({ model, payload });
        if (model === '@cf/openai/whisper-large-v3-turbo') {
          throw new Error('turbo down');
        }
        return { text: 'god morgen' };
      }),
    };

    const audioPayload = new Uint8Array(400);
    const req1 = new Request('https://example.com/api/stt?lang=da-DK', {
      method: 'POST',
      body: audioPayload,
    });
    const res1 = await handleSttRequest(req1, { AI: aiFallbackOk });
    const json1 = await res1.json();
    expect(json1.ok).toBe(true);
    expect(json1.text).toBe('god morgen');
    expect(calls[1]?.model).toBe('@cf/openai/whisper');
    expect(calls[1]?.payload.language).toBe('da');

    // Falha dupla retorna degraded: true
    const aiDown = {
      run: vi.fn(async () => {
        throw new Error('provider down');
      }),
    };
    const req2 = new Request('https://example.com/api/stt?lang=en-US', {
      method: 'POST',
      body: audioPayload,
    });
    const res2 = await handleSttRequest(req2, { AI: aiDown });
    const json2 = await res2.json();
    expect(json2.ok).toBe(false);
    expect(json2.degraded).toBe(true);
    expect(json2.fallback).toBe(true);
    expect(json2.reason).toBe('stt_providers_unavailable');
    expect(json2.text).toBe('');
  });

  it('AUD-14: buildAzureQuotaSummary calcula projeção mensal e alertas 75%/90% sobre 500k grátis', () => {
    const healthy = buildAzureQuotaSummary(
      { routes: [{ key: 'azureTts', usedToday: 1000, limitPerActor: 15000, sevenDayTotal: 7000 }] },
      7,
    );
    expect(healthy.monthlyFreeLimitChars).toBe(AZURE_FREE_MONTHLY_CHAR_LIMIT);
    expect(healthy.alertLevel).toBe('healthy');

    const warning = buildAzureQuotaSummary(
      { routes: [{ key: 'azureTts', usedToday: 13000, limitPerActor: 15000, sevenDayTotal: 90000 }] },
      7,
    );
    expect(warning.freeQuotaPercent).toBeGreaterThanOrEqual(75);
    expect(warning.alertLevel).toBe('warning');

    const critical = buildAzureQuotaSummary(
      { routes: [{ key: 'azureTts', usedToday: 15000, limitPerActor: 15000, sevenDayTotal: 110000 }] },
      7,
    );
    expect(critical.freeQuotaPercent).toBeGreaterThanOrEqual(90);
    expect(critical.alertLevel).toBe('critical');
  });

  it('AUD-15: SSML <prosody rate> nativo no Azure e classificação 40 native_regional / 25 base_language_voice', async () => {
    expect(getAzureTier2Fidelity('pt-BR-SP')).toBe('native_regional');
    expect(getAzureTier2Fidelity('pt-BR-RJ')).toBe('base_language_voice');

    const all65 = ['en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt'].flatMap(
      (code) => getRegionalAccents(code as Parameters<typeof getRegionalAccents>[0]),
    );
    expect(all65.length).toBe(65);
    const nativeCount = all65.filter((a) => getTier2AccentFidelity(a) === 'native_regional').length;
    const sharedCount = all65.filter((a) => getTier2AccentFidelity(a) === 'base_language_voice').length;
    expect(nativeCount).toBe(40);
    expect(sharedCount).toBe(25);

    let capturedSsml = '';
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      capturedSsml = String(init?.body || '');
      return new Response(makeFakeMp3Buffer(1000), { status: 200 });
    });

    const out = await synthesizeAzureNeuralTts(
      'おはようございます',
      { locale: 'ja-JP' },
      'female',
      { AZURE_SPEECH_KEY: 'k', AZURE_SPEECH_REGION: 'brazilsouth' },
      0.85,
    );
    expect(out?.nativeRateApplied).toBe(true);
    expect(out?.tier2Fidelity).toBe('native_regional');
    expect(capturedSsml).toContain("<prosody rate='-15%'>");
  });

  it('AUD-16: prefetchNextSpeechTurn respeita saveData e dispara fetchNeuralTtsBlob com prefetch=true', () => {
    const spy = vi.spyOn(speechAudioCache, 'fetchNeuralTtsBlob').mockResolvedValue(null);
    prefetchNextSpeechTurn('Hello world', { langCode: 'en-US', voice: 'female' });
    expect(spy).toHaveBeenCalledWith('Hello world', 'en-US', 'female', {
      prefetch: true,
      rate: undefined,
    });
  });

  it('AUD-17: sonda acústica cobre os 17 idiomas e valida WAV/MP3 corretamente', () => {
    expect(PROBE_SAMPLES.length).toBe(17);
    const mp3Eval = evaluateAudioPayload(makeFakeMp3Buffer(2048), 'audio/mpeg');
    expect(mp3Eval.ok).toBe(true);
    expect(mp3Eval.reason).toBe('ok_mp3');

    const silentWav = new ArrayBuffer(44 + 4000);
    new DataView(silentWav).setUint8(0, 0x52); // 'R'
    new DataView(silentWav).setUint8(1, 0x49); // 'I'
    new DataView(silentWav).setUint8(2, 0x46); // 'F'
    new DataView(silentWav).setUint8(3, 0x46); // 'F'
    const wavEval = evaluateAudioPayload(silentWav, 'audio/wav');
    expect(wavEval.ok).toBe(false);
    expect(wavEval.reason).toBe('wav_silence_detected');
  });
});
