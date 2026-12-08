/**
 * @file src/utils/speechAudioCache.ts
 * @description Normalização de códigos de sotaque regional, cache IndexedDB de TTS neural (/api/tts) e desbloqueio síncrono de elemento HTMLAudio.
 * @exports fetchNeuralTtsBlob, getOrUnlockAudioElement
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { REGIONAL_ACCENTS_BY_LANGUAGE } from '../data/regionalAccents';
import { getAudioClip, saveAudioClip } from './audioDb';
import { getSupabaseAccessToken } from './supabaseAuth';

const ttsInFlightRequests = new Map<string, Promise<Blob | null>>();

function hashTtsKey(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

const REGIONAL_TTS_CODES: Map<string, string> = new Map(
  Object.values(REGIONAL_ACCENTS_BY_LANGUAGE)
    .flat()
    .map((acc) => [acc.code.toLowerCase(), acc.code] as [string, string]),
);

function normalizeTtsLocale(locale: string): string {
  const lower = locale.trim().toLowerCase();
  // Sotaques regionais (49) precisam chegar intactos ao Worker; antes eram
  // colapsados para o idioma base (ex.: en-AU → en-US, es-AR → es-MX) e por isso
  // todos soavam iguais ao sotaque padrão.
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

export async function fetchNeuralTtsBlob(
  text: string,
  targetLocale: string,
  voice?: 'female' | 'male',
): Promise<Blob | null> {
  const apiBase = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
  if (!apiBase || typeof fetch === 'undefined') return null;

  const cleanText = text.trim().slice(0, 750);
  if (!cleanText) return null;

  const normLocale = normalizeTtsLocale(targetLocale);
  const voiceTag = voice === 'male' ? 'male' : 'default';
  const cacheId = `tts-v6:${normLocale}:${voiceTag}:${cleanText.length}:${hashTtsKey(cleanText)}`;

  const cachedBlob = await getAudioClip(cacheId);
  if (cachedBlob && cachedBlob.size > 200) {
    return cachedBlob;
  }

  const pending = ttsInFlightRequests.get(cacheId);
  if (pending) return pending;

  const requestPromise = (async () => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    // A síntese neural de trechos longos (ex.: áudios de simulados com 200–500
    // caracteres) leva 11–20 s na primeira geração (depois fica em cache R2).
    const timeoutMs = Math.min(70000, 15000 + cleanText.length * 100);
    const timeoutId =
      controller !== null
        ? globalThis.setTimeout(() => controller.abort(), timeoutMs)
        : undefined;

    try {
      const voiceQuery = voice ? `&voice=${encodeURIComponent(voice)}` : '';
      const endpoint = `${apiBase}/api/tts?lang=${encodeURIComponent(normLocale)}${voiceQuery}&text=${encodeURIComponent(
        cleanText,
      )}`;
      let token: string | null = null;
      try {
        token = await getSupabaseAccessToken();
      } catch {
        token = null;
      }
      const headers: Record<string, string> = {};
      if (token) headers.Authorization = `Bearer ${token}`;
      let response = await fetch(endpoint, {
        method: 'GET',
        headers,
        signal: controller?.signal,
      });
      if (!response.ok && !controller?.signal.aborted && response.status === 401) {
        let renewedToken: string | null = null;
        try {
          renewedToken = await getSupabaseAccessToken(true);
        } catch {
          renewedToken = null;
        }
        if (renewedToken) {
          response = await fetch(endpoint, {
            method: 'GET',
            headers: { ...headers, Authorization: `Bearer ${renewedToken}` },
            signal: controller?.signal,
          });
        }
      } else if (!response.ok && response.status >= 500 && !controller?.signal.aborted) {
        await new Promise((r) => globalThis.setTimeout(r, 400));
        response = await fetch(endpoint, {
          method: 'GET',
          headers,
          signal: controller?.signal,
        });
      }
      if (!response.ok) return null;

      const isEmergencyFallback =
        response.headers?.get?.('X-TTS-Fallback') === 'true';
      const blob = await response.blob();
      if (!blob || blob.size <= 200) return null;

      if (!isEmergencyFallback) {
        void saveAudioClip(cacheId, blob);
      }
      return blob;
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
    // Desbloqueio síncrono durante o clique do usuário para evitar NotAllowedError
    // caso a síntese neural leve >5 segundos antes de iniciar o áudio.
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
