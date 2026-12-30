/**
 * @file src/utils/speechAudioCache.ts
 * @description Normalização de códigos de sotaque regional, cache IndexedDB isolado (tts-v7 + FNV-1a 64-bit), telemetria segura sem PII e desbloqueio síncrono de HTMLAudio.
 * @exports TTS_CACHE_VERSION, TTS_PROMPT_VERSION, TtsPlaybackTelemetryEvent, NeuralTtsFetchResult, clipTtsText, hashTtsKey64, recordTtsPlaybackEvent, getLastTtsPlayback, getTtsTelemetryLog, subscribeTtsPlayback, fetchNeuralTtsDetailed, fetchNeuralTtsBlob, getOrUnlockAudioElement
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { REGIONAL_ACCENTS_BY_LANGUAGE } from '../data/regionalAccents';
import { getAudioClip, saveAudioClip } from './audioDb';
import { fetchWorkerWithAuth } from './workerApiClient';

export const TTS_CACHE_VERSION = 'tts-v7';
export const TTS_PROMPT_VERSION = 'p7';
const MAX_TTS_CHARS = 750;
const MAX_TELEMETRY_LOG = 40;

export interface TtsPlaybackTelemetryEvent {
  timestamp: string;
  locale: string;
  bcp47: string;
  provider: string;
  model: string;
  tier: 1 | 2 | 3 | 4;
  playbackMode: 'idb-hit' | 'network-neural' | 'network-fallback' | 'web-speech-fallback';
  isFallback: boolean;
  fallbackReason: string | null;
  languageFallback: boolean;
  cacheStatus: string;
  latencyMs: number;
  playbackRate: number;
  textLengthBucket: 'short_1_40' | 'medium_41_180' | 'long_181_750';
}

export interface NeuralTtsFetchResult {
  blob: Blob;
  locale: string;
  provider: string;
  model: string;
  tier: 1 | 2 | 3;
  isFallback: boolean;
  fallbackReason: string | null;
  languageFallback: boolean;
  tier2Fidelity?: 'native_regional' | 'base_language_voice' | null;
  nativeRateApplied?: boolean;
  cacheStatus: string;
  latencyMs: number;
}

const ttsInFlightRequests = new Map<string, Promise<NeuralTtsFetchResult | null>>();
const telemetryLog: TtsPlaybackTelemetryEvent[] = [];
const telemetryListeners = new Set<(event: TtsPlaybackTelemetryEvent) => void>();

export function recordTtsPlaybackEvent(event: TtsPlaybackTelemetryEvent): void {
  telemetryLog.push(event);
  if (telemetryLog.length > MAX_TELEMETRY_LOG) {
    telemetryLog.shift();
  }
  for (const listener of telemetryListeners) {
    try {
      listener(event);
    } catch {
      // Observabilidade nunca deve quebrar reprodução de áudio
    }
  }
}

export function getLastTtsPlayback(): TtsPlaybackTelemetryEvent | null {
  return telemetryLog.length > 0 ? telemetryLog[telemetryLog.length - 1] : null;
}

export function getTtsTelemetryLog(): TtsPlaybackTelemetryEvent[] {
  return [...telemetryLog];
}

export function subscribeTtsPlayback(
  listener: (event: TtsPlaybackTelemetryEvent) => void,
): () => void {
  telemetryListeners.add(listener);
  return () => {
    telemetryListeners.delete(listener);
  };
}

export function classifyTextLengthBucket(
  len: number,
): TtsPlaybackTelemetryEvent['textLengthBucket'] {
  if (len <= 40) return 'short_1_40';
  if (len <= 180) return 'medium_41_180';
  return 'long_181_750';
}

export function clipTtsText(text: string, maxChars = MAX_TTS_CHARS): string {
  const clean = text.trim();
  if (clean.length <= maxChars) return clean;
  const sliced = clean.slice(0, maxChars);
  const minBoundary = Math.floor(maxChars * 0.6);
  const sentenceEnd = Math.max(
    sliced.lastIndexOf('. '),
    sliced.lastIndexOf('! '),
    sliced.lastIndexOf('? '),
    sliced.lastIndexOf('; '),
  );
  if (sentenceEnd >= minBoundary) {
    return sliced.slice(0, sentenceEnd + 1).trim();
  }
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace >= minBoundary) {
    return sliced.slice(0, lastSpace).trim();
  }
  return sliced.trim();
}

export function hashTtsKey64(text: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + ((i + 1) & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

const REGIONAL_TTS_CODES: Map<string, string> = new Map(
  Object.values(REGIONAL_ACCENTS_BY_LANGUAGE)
    .flat()
    .map((acc) => [acc.code.toLowerCase(), acc.code] as [string, string]),
);

const REGIONAL_BCP47_MAP: Map<string, string> = new Map(
  Object.values(REGIONAL_ACCENTS_BY_LANGUAGE)
    .flat()
    .map((acc) => [acc.code.toLowerCase(), acc.bcp47] as [string, string]),
);

export function resolveBcp47ForLocale(locale: string): string {
  return REGIONAL_BCP47_MAP.get(locale.trim().toLowerCase()) ?? locale;
}

function normalizeTtsLocale(locale: string): string {
  const lower = locale.trim().toLowerCase();
  const regional = REGIONAL_TTS_CODES.get(lower);
  if (regional) return regional;
  if (lower === 'en-gb' || lower.startsWith('en-gb') || lower === 'uk') return 'en-GB';
  if (lower === 'es-es') return 'es-ES';
  if (lower.startsWith('es')) return 'es-MX';
  if (lower === 'fr-ca') return 'fr-CA';
  if (lower.startsWith('fr')) return 'fr-FR';
  if (lower === 'it-ch') return 'it-CH';
  if (lower.startsWith('it')) return 'it-IT';
  if (lower === 'de-at') return 'de-AT';
  if (lower.startsWith('de')) return 'de-DE';
  if (lower === 'ru-spb') return 'ru-SPB';
  if (lower.startsWith('ru')) return 'ru-RU';
  if (lower === 'ja-kansai') return 'ja-KANSAI';
  if (lower.startsWith('ja')) return 'ja-JP';
  if (lower === 'zh-tw') return 'zh-TW';
  if (lower.startsWith('zh')) return 'zh-CN';
  if (lower === 'ar-eg') return 'ar-EG';
  if (lower.startsWith('ar')) return 'ar-SA';
  if (lower === 'nl-be') return 'nl-BE';
  if (lower.startsWith('nl')) return 'nl-NL';
  if (lower === 'af-na') return 'af-NA';
  if (lower.startsWith('af')) return 'af-ZA';
  if (lower === 'sv-fi') return 'sv-FI';
  if (lower.startsWith('sv')) return 'sv-SE';
  if (lower === 'tr-cy') return 'tr-CY';
  if (lower === 'tr-tr-ank') return 'tr-TR-ANK';
  if (lower.startsWith('tr')) return 'tr-TR';
  if (lower === 'he-il-jer') return 'he-IL-JER';
  if (lower === 'he-il-sep') return 'he-IL-SEP';
  if (lower.startsWith('he') || lower.startsWith('iw')) return 'he-IL';
  if (lower === 'nb-no-bgo') return 'nb-NO-BGO';
  if (lower === 'nb-no-trd') return 'nb-NO-TRD';
  if (lower.startsWith('nb') || lower.startsWith('no')) return 'nb-NO';
  if (lower === 'da-dk-aar') return 'da-DK-AAR';
  if (lower === 'da-dk-ode') return 'da-DK-ODE';
  if (lower.startsWith('da')) return 'da-DK';
  if (lower === 'pt-br-sp') return 'pt-BR-SP';
  if (lower === 'pt-br-rj') return 'pt-BR-RJ';
  if (lower === 'pt-br-ne') return 'pt-BR-NE';
  if (lower === 'pt-pt') return 'pt-PT';
  if (lower.startsWith('pt')) return 'pt-BR';
  return 'en-US';
}

export async function fetchNeuralTtsDetailed(
  text: string,
  targetLocale: string,
  voice?: 'female' | 'male',
  options?: { prefetch?: boolean; rate?: number },
): Promise<NeuralTtsFetchResult | null> {
  const apiBase = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
  if (!apiBase || typeof fetch === 'undefined') return null;

  const cleanText = clipTtsText(text, MAX_TTS_CHARS);
  if (!cleanText) return null;

  const normLocale = normalizeTtsLocale(targetLocale);
  const voiceTag = voice === 'male' ? 'male' : 'default';
  const baseLang = normLocale.toLowerCase().split('-')[0];
  const rawRate = options?.rate;
  const shouldSendRate =
    (baseLang === 'zh' || baseLang === 'ja') &&
    typeof rawRate === 'number' &&
    Number.isFinite(rawRate) &&
    Math.abs(rawRate - 1) >= 0.03;
  const effectiveRateStr = shouldSendRate
    ? Math.max(0.75, Math.min(1.25, rawRate)).toFixed(2)
    : '';
  // AUD-03 / AUD-09 / AUD-P2-06: inclui rateTag na chave de cache e deduplicação em voo para zh/ja
  const rateTag = effectiveRateStr ? `:r${effectiveRateStr}` : '';
  const cacheId = `${TTS_CACHE_VERSION}:gemini-tts:${TTS_PROMPT_VERSION}:${normLocale}:${voiceTag}${rateTag}:${cleanText.length}:${hashTtsKey64(cleanText)}`;

  const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const cachedBlob = await getAudioClip(cacheId);
  if (cachedBlob && cachedBlob.size > 200) {
    const latencyMs = Math.max(
      0,
      Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt),
    );
    return {
      blob: cachedBlob,
      locale: normLocale,
      provider: 'gemini-neural-tts',
      model: 'gemini-2.5-flash-preview-tts',
      tier: 1,
      isFallback: false,
      fallbackReason: null,
      languageFallback: false,
      cacheStatus: 'IDB-HIT',
      latencyMs,
    };
  }

  const pending = ttsInFlightRequests.get(cacheId);
  if (pending) return pending;

  const requestPromise = (async (): Promise<NeuralTtsFetchResult | null> => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutMs = Math.min(70000, 15000 + cleanText.length * 100);
    const timeoutId =
      controller !== null
        ? globalThis.setTimeout(() => controller.abort(), timeoutMs)
        : undefined;

    try {
      const voiceQuery = voice ? `&voice=${encodeURIComponent(voice)}` : '';
      const rateQuery = effectiveRateStr ? `&rate=${encodeURIComponent(effectiveRateStr)}` : '';
      const endpoint = `${apiBase}/api/tts?lang=${encodeURIComponent(normLocale)}${voiceQuery}${rateQuery}&text=${encodeURIComponent(
        cleanText,
      )}`;
      let response = await fetchWorkerWithAuth(
        endpoint,
        {
          method: 'GET',
          signal: controller?.signal,
        },
        {
          skipIfUnauthenticated: Boolean(options?.prefetch),
          respectAuthCooldown: true,
        },
      );
      if (!response) return null;
      if (!response.ok && response.status >= 500 && !controller?.signal.aborted) {
        await new Promise((r) => globalThis.setTimeout(r, 400));
        response = await fetchWorkerWithAuth(
          endpoint,
          {
            method: 'GET',
            signal: controller?.signal,
          },
          {
            retryOn401: false,
            respectAuthCooldown: true,
          },
        );
      }
      if (!response || !response.ok) return null;

      const isFallbackHeader = response.headers?.get?.('X-TTS-Fallback') === 'true';
      const tierHeader = Number(response.headers?.get?.('X-TTS-Tier') || (isFallbackHeader ? 3 : 1));
      const tier: 1 | 2 | 3 = tierHeader === 2 ? 2 : tierHeader >= 3 ? 3 : 1;
      const isFallback = isFallbackHeader || tier >= 2;
      const provider = response.headers?.get?.('X-TTS-Provider') || (isFallback ? 'fallback-tts' : 'gemini-neural-tts');
      const model = response.headers?.get?.('X-TTS-Model') || 'gemini-2.5-flash-preview-tts';
      const cacheStatus = response.headers?.get?.('X-TTS-Cache') || (isFallback ? 'BYPASS' : 'MISS');
      const fallbackReason = response.headers?.get?.('X-TTS-Fallback-Reason') || (isFallback ? 'tier_fallback' : null);
      const languageFallback = response.headers?.get?.('X-TTS-Language-Fallback') === 'true';
      const tier2FidelityHeader = response.headers?.get?.('X-TTS-Tier2-Fidelity');
      const tier2Fidelity =
        tier2FidelityHeader === 'native_regional' || tier2FidelityHeader === 'base_language_voice'
          ? tier2FidelityHeader
          : null;
      const nativeRateApplied = response.headers?.get?.('X-TTS-Native-Rate') === 'true';

      const blob = await response.blob();
      if (!blob || blob.size <= 200) return null;

      // AUD-03 / AUD-NEW-04: apenas áudio Tier 1 neural sem fallback de idioma é persistido no slot tts-v7 do IndexedDB
      if (!isFallback && !languageFallback && tier === 1 && !shouldSendRate) {
        void saveAudioClip(cacheId, blob);
      }

      const latencyMs = Math.max(
        0,
        Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt),
      );

      return {
        blob,
        locale: normLocale,
        provider,
        model,
        tier,
        isFallback,
        fallbackReason,
        languageFallback,
        tier2Fidelity,
        nativeRateApplied,
        cacheStatus,
        latencyMs,
      };
    } catch {
      return null;
    } finally {
      if (timeoutId !== undefined) {
        globalThis.clearTimeout(timeoutId);
      }
      ttsInFlightRequests.delete(cacheId);
    }
  })();

  ttsInFlightRequests.set(cacheId, requestPromise);
  return requestPromise;
}

export async function fetchNeuralTtsBlob(
  text: string,
  targetLocale: string,
  voice?: 'female' | 'male',
  options?: { prefetch?: boolean; rate?: number },
): Promise<Blob | null> {
  const res = await fetchNeuralTtsDetailed(text, targetLocale, voice, options);
  return res?.blob ?? null;
}

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

let sharedUnlockedAudio: HTMLAudioElement | null = null;

export function getOrUnlockAudioElement(): HTMLAudioElement | null {
  if (typeof Audio === 'undefined') return null;
  if (!sharedUnlockedAudio) {
    try {
      sharedUnlockedAudio = new Audio();
    } catch {
      return null;
    }
  }
  try {
    if (sharedUnlockedAudio.paused) {
      sharedUnlockedAudio.src = SILENT_WAV_DATA_URI;
      sharedUnlockedAudio.muted = true;
      const p = sharedUnlockedAudio.play();
      if (p && typeof p.then === 'function') {
        void p
          .then(() => {
            if (sharedUnlockedAudio?.src === SILENT_WAV_DATA_URI) {
              sharedUnlockedAudio.pause();
            }
          })
          .catch(() => undefined);
      }
    }
  } catch {
    // Ignore autoplay unlock errors
  }
  return sharedUnlockedAudio;
}
