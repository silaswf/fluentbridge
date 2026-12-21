/**
 * @file src/utils/speech.ts
 * @description Motor unificado de TTS neural (Cloudflare Worker /api/tts + cache IndexedDB + Web Speech fallback), STT Whisper e avaliação de pronúncia.
 * @exports pickBestNaturalVoice, fetchNeuralTtsBlob, fetchNeuralTtsDetailed, prefetchNextSpeechTurn, getLastTtsPlayback, getTtsTelemetryLog, subscribeTtsPlayback, computeSafePlaybackRate, getSelectedVoiceLabels, getAllVoiceProviderLabels, VoiceDiagnosticItem, getAllVoiceDiagnostics, stopSpeaking, speakText, speakTextAsync, speakEnglish, SttWordConfidence, DetailedSttResult, transcribeAudioBlobDetailed, transcribeAudioBlob, isSpeechRecognitionSupported, startSpeechRecognition, evaluatePronunciation
 */
import { Capacitor } from '@capacitor/core';
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import type { Accent } from '../types/learning';
import { isAudioRecordingSupported, startAudioRecording } from './audioRecorder';
import {
  classifyTextLengthBucket,
  fetchNeuralTtsBlob,
  fetchNeuralTtsDetailed,
  getOrUnlockAudioElement,
  recordTtsPlaybackEvent,
  resolveBcp47ForLocale,
  type TtsPlaybackTelemetryEvent,
} from './speechAudioCache';
import { speakWithBrowserSynthesis } from './webSpeechFallback';
import { fetchWorkerWithAuth } from './workerApiClient';

export {
  pickBestNaturalVoice,
  getSelectedVoiceLabels,
  getAllVoiceProviderLabels,
  type VoiceDiagnosticItem,
  getAllVoiceDiagnostics,
  evaluatePronunciation,
} from './webSpeechFallback';
export {
  fetchNeuralTtsBlob,
  fetchNeuralTtsDetailed,
  getLastTtsPlayback,
  getTtsTelemetryLog,
  subscribeTtsPlayback,
  type TtsPlaybackTelemetryEvent,
} from './speechAudioCache';

export function computeSafePlaybackRate(locale: string, rate: number): number {
  const base = locale.trim().toLowerCase().split('-')[0];
  // AUD-10: línguas tonais (zh) e pitch-accent (ja) sofrem distorção acima/abaixo desses limites
  if (base === 'zh' || base === 'ja') {
    return Math.max(0.8, Math.min(1.15, rate));
  }
  return Math.max(0.65, Math.min(1.5, rate));
}

interface SpeakOptions {
  accent?: Accent | string;
  langCode?: string;
  voice?: 'female' | 'male';
  rate?: number;
  onLoading?: (loading: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onPlaybackMeta?: (event: TtsPlaybackTelemetryEvent) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
  length: number;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

interface WindowWithSpeech extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

let activePlayToken = 0;
let activeHtmlAudio: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;
let activeFinishCallback: (() => void) | null = null;

export function stopSpeaking(): void {
  activePlayToken += 1;
  if (activeFinishCallback) {
    const cb = activeFinishCallback;
    activeFinishCallback = null;
    cb();
  }
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.onended = null;
      activeHtmlAudio.onerror = null;
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {
      // Ignore cleanup errors
    }
    activeHtmlAudio = null;
  }
  if (activeObjectUrl && typeof URL !== 'undefined') {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech synthesis cancellation errors in restricted browsers
    }
  }
}

export function prefetchNextSpeechTurn(
  text: string,
  options: { langCode?: string; accent?: string; voice?: 'female' | 'male'; rate?: number } = {},
): void {
  const clean = text.trim();
  if (!clean) return;
  if (typeof navigator !== 'undefined') {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
  }
  const locale = options.langCode ?? options.accent ?? 'en-US';
  void fetchNeuralTtsBlob(clean, locale, options.voice, {
    prefetch: true,
    rate: options.rate,
  });
}

export function speakText(text: string, options: SpeakOptions = {}): void {
  const {
    accent = 'en-US',
    langCode,
    voice,
    rate = 1,
    onLoading,
    onStart,
    onEnd,
    onPlaybackMeta,
  } = options;
  const targetLocale = langCode ?? accent;
  const safeRate = computeSafePlaybackRate(targetLocale, rate);
  const cleanText = text.trim();

  if (!cleanText) {
    onLoading?.(false);
    onEnd?.();
    return;
  }

  stopSpeaking();
  const myToken = activePlayToken;

  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    onLoading?.(false);
    if (activeFinishCallback === finish) {
      activeFinishCallback = null;
    }
    onEnd?.();
  };
  activeFinishCallback = finish;

  if (typeof window === 'undefined') {
    onStart?.();
    globalThis.setTimeout(finish, 600);
    return;
  }

  const unlockedAudio = getOrUnlockAudioElement();
  onLoading?.(true);

  const emitPlaybackEvent = (event: TtsPlaybackTelemetryEvent) => {
    recordTtsPlaybackEvent(event);
    onPlaybackMeta?.(event);
  };

  void (async () => {
    const detailed = await fetchNeuralTtsDetailed(cleanText, targetLocale, voice, {
      rate: safeRate,
    });
    if (myToken !== activePlayToken) {
      onLoading?.(false);
      return;
    }

    const neuralBlob = detailed?.blob ?? null;
    if (detailed && neuralBlob && typeof Audio !== 'undefined' && typeof URL !== 'undefined') {
      try {
        const objectUrl = URL.createObjectURL(neuralBlob);
        if (myToken !== activePlayToken) {
          URL.revokeObjectURL(objectUrl);
          onLoading?.(false);
          return;
        }
        const audio = unlockedAudio ?? new Audio();
        audio.muted = false;
        audio.src = objectUrl;
        // AUD-15: evita duplo resampling quando o Azure já aplicou <prosody rate> nativo
        audio.playbackRate = detailed.nativeRateApplied ? 1 : safeRate;
        if ('preservesPitch' in audio) {
          audio.preservesPitch = true;
        }

        activeObjectUrl = objectUrl;
        activeHtmlAudio = audio;

        audio.onended = () => {
          if (activeHtmlAudio === audio) {
            activeHtmlAudio = null;
          }
          if (activeObjectUrl === objectUrl) {
            URL.revokeObjectURL(objectUrl);
            activeObjectUrl = null;
          }
          finish();
        };

        audio.onerror = () => {
          if (activeHtmlAudio === audio) {
            activeHtmlAudio = null;
          }
          if (activeObjectUrl === objectUrl) {
            URL.revokeObjectURL(objectUrl);
            activeObjectUrl = null;
          }
          emitPlaybackEvent({
            timestamp: new Date().toISOString(),
            locale: targetLocale,
            bcp47: resolveBcp47ForLocale(targetLocale),
            provider: 'web-speech-fallback',
            model: 'browser-synthesis',
            tier: 4,
            playbackMode: 'web-speech-fallback',
            isFallback: true,
            fallbackReason: 'audio_decode_error',
            languageFallback: false,
            cacheStatus: 'BYPASS',
            latencyMs: 0,
            playbackRate: safeRate,
            textLengthBucket: classifyTextLengthBucket(cleanText.length),
          });
          onLoading?.(false);
          onStart?.();
          speakWithBrowserSynthesis(
            cleanText,
            resolveBcp47ForLocale(targetLocale),
            safeRate,
            () => myToken === activePlayToken,
            finish,
          );
        };

        emitPlaybackEvent({
          timestamp: new Date().toISOString(),
          locale: detailed.locale,
          bcp47: resolveBcp47ForLocale(detailed.locale),
          provider: detailed.provider,
          model: detailed.model,
          tier: detailed.tier,
          playbackMode:
            detailed.cacheStatus === 'IDB-HIT'
              ? 'idb-hit'
              : detailed.isFallback
                ? 'network-fallback'
                : 'network-neural',
          isFallback: detailed.isFallback,
          fallbackReason: detailed.fallbackReason,
          languageFallback: detailed.languageFallback,
          cacheStatus: detailed.cacheStatus,
          latencyMs: detailed.latencyMs,
          playbackRate: safeRate,
          textLengthBucket: classifyTextLengthBucket(cleanText.length),
        });

        onLoading?.(false);
        onStart?.();
        await audio.play();
        return;
      } catch {
        // Fallback to Web Speech API if HTMLAudio autoplay or decode fails
      }
    }

    emitPlaybackEvent({
      timestamp: new Date().toISOString(),
      locale: targetLocale,
      bcp47: resolveBcp47ForLocale(targetLocale),
      provider: 'web-speech-fallback',
      model: 'browser-synthesis',
      tier: 4,
      playbackMode: 'web-speech-fallback',
      isFallback: true,
      fallbackReason: 'worker_unavailable_or_auth',
      languageFallback: false,
      cacheStatus: 'BYPASS',
      latencyMs: 0,
      playbackRate: safeRate,
      textLengthBucket: classifyTextLengthBucket(cleanText.length),
    });

    onLoading?.(false);
    onStart?.();
    speakWithBrowserSynthesis(
      cleanText,
      resolveBcp47ForLocale(targetLocale),
      safeRate,
      () => myToken === activePlayToken,
      finish,
    );
  })();
}

export function speakTextAsync(
  text: string,
  options: Omit<SpeakOptions, 'onEnd'> = {},
): Promise<void> {
  return new Promise((resolve) => {
    speakText(text, {
      ...options,
      onEnd: () => resolve(),
    });
  });
}

export function speakEnglish(text: string, options: SpeakOptions = {}): void {
  speakText(text, options);
}

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const w = window as WindowWithSpeech;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

let preferCloudStt = false;

function shouldUseCloudStt(): boolean {
  if (!DEFAULT_BACKEND_API_URL.trim() || !isAudioRecordingSupported()) {
    return false;
  }
  if (preferCloudStt) return true;
  if (Capacitor.isNativePlatform()) return true;
  if (typeof navigator !== 'undefined' && /Electron/i.test(navigator.userAgent)) {
    return true;
  }
  return getSpeechRecognitionConstructor() === null;
}

export interface SttWordConfidence {
  word: string;
  probability?: number;
  start?: number;
  end?: number;
}

export interface DetailedSttResult {
  ok: boolean;
  text?: string;
  words?: SttWordConfidence[];
  error?: string;
}

export async function transcribeAudioBlobDetailed(
  blob: Blob,
  langCode = 'en-US',
): Promise<DetailedSttResult> {
  const apiBase = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
  if (!apiBase || typeof fetch === 'undefined') {
    return { ok: false, error: 'Serviço de transcrição em nuvem não configurado.' };
  }
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId =
    controller !== null
      ? globalThis.setTimeout(() => controller.abort(), 15000)
      : undefined;
  try {
    const res = await fetchWorkerWithAuth(
      `${apiBase}/api/stt?lang=${encodeURIComponent(langCode)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': blob.type || 'audio/webm',
        },
        body: blob,
        signal: controller?.signal,
      },
    );
    if (!res) {
      return {
        ok: false,
        error: 'Sessão de nuvem expirada. Reconecte sua conta para usar a transcrição em nuvem.',
      };
    }
    if (res.status === 401) {
      return {
        ok: false,
        error: 'Sessão de nuvem expirada. Reconecte sua conta para usar a transcrição em nuvem.',
      };
    }
    if (!res.ok) {
      return { ok: false, error: `Falha ao transcrever áudio (${res.status}).` };
    }
    const data = (await res.json()) as {
      ok?: boolean;
      text?: string;
      words?: SttWordConfidence[];
      error?: string;
      turboError?: string;
      fallbackError?: string;
      hint?: string;
    };
    // STT `ok:false` `hasConfidence=false`; não pontua; `onError`.
    if (data.ok === false) {
      return {
        ok: false,
        error:
          data.error ??
          data.fallbackError ??
          data.turboError ??
          'Não captamos fala clara. Tente falar mais perto do microfone.',
      };
    }
    const text = (data.text ?? '').trim();
    if (!text) {
      return {
        ok: false,
        error: 'Não captamos fala clara. Tente falar mais perto do microfone.',
      };
    }
    return { ok: true, text, words: Array.isArray(data.words) ? data.words : undefined };
  } catch {
    return {
      ok: false,
      error: 'Sem conexão para transcrever agora. Você pode gravar para o Professor ou praticar manualmente.',
    };
  } finally {
    if (timeoutId !== undefined) {
      globalThis.clearTimeout(timeoutId);
    }
  }
}

export async function transcribeAudioBlob(
  blob: Blob,
  langCode = 'en-US',
): Promise<{ ok: boolean; text?: string; error?: string }> {
  const res = await transcribeAudioBlobDetailed(blob, langCode);
  return { ok: res.ok, text: res.text, error: res.error };
}

export function isSpeechRecognitionSupported(): boolean {
  return (
    getSpeechRecognitionConstructor() !== null ||
    (isAudioRecordingSupported() && DEFAULT_BACKEND_API_URL.trim().length > 0)
  );
}

export function startSpeechRecognition(
  langCode: string,
  callbacks: {
    onResult: (transcript: string, hasConfidence?: boolean) => void;
    onError: (message: string) => void;
    onEnd: () => void;
    onStatus?: (message: string) => void;
  },
): () => void {
  let finished = false;
  const finish = () => {
    if (!finished) {
      finished = true;
      callbacks.onEnd();
    }
  };

  let activeStopFn: () => void = () => undefined;
  let cancelled = false;

  const startCloudStt = () => {
    callbacks.onStatus?.('Gravando... toque no microfone para analisar');
    void startAudioRecording({
      maxSeconds: 12,
      onComplete: async (blob) => {
        if (cancelled) {
          finish();
          return;
        }
        callbacks.onStatus?.('Analisando sua pronúncia...');
        const stt = await transcribeAudioBlobDetailed(blob, langCode);
        if (!cancelled) {
          if (stt.ok && stt.text) {
            // F3 — `hasConfidence`: `words` presente + transcrição não-vazia; sem confiança não pontua.
            const hasConfidence = Boolean(stt.text.trim()) && (stt.words === undefined || stt.words.length > 0);
            callbacks.onResult(stt.text, hasConfidence);
          } else {
            callbacks.onError(
              stt.error ?? 'Não captamos áudio claro. Tente falar mais perto do microfone.',
            );
          }
        }
        finish();
      },
      onError: (msg) => {
        if (!cancelled) callbacks.onError(msg);
        finish();
      },
    }).then((handle) => {
      if (!handle) {
        finish();
        return;
      }
      if (cancelled) {
        handle.cancel();
        return;
      }
      activeStopFn = () => handle.stop();
    });
  };

  const Recognition = getSpeechRecognitionConstructor();
  if (shouldUseCloudStt() || !Recognition) {
    if (!isAudioRecordingSupported() || !DEFAULT_BACKEND_API_URL.trim()) {
      callbacks.onError(
        'Reconhecimento de voz não disponível neste navegador. Use o botão de prática manual abaixo.',
      );
      finish();
      return () => undefined;
    }
    startCloudStt();
    return () => {
      activeStopFn();
    };
  }

  const recognition = new Recognition();
  recognition.lang = langCode;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  let switchedToCloud = false;
  callbacks.onStatus?.('Ouvindo...');

  recognition.onresult = (event) => {
    const first = event.results[0];
    const alt = first?.[0];
    const transcript = alt?.transcript?.trim() ?? '';
    if (transcript) {
      // F3 — `confidence` do reconhecimento; sem confiança explícita, considera confiante quando transcrição não-vazia.
      const rawConfidence = (alt as { confidence?: number } | undefined)?.confidence;
      const hasConfidence = typeof rawConfidence === 'number' ? rawConfidence > 0 : true;
      callbacks.onResult(transcript, hasConfidence);
    } else {
      callbacks.onError('Não captamos áudio claro. Tente falar mais perto do microfone.');
    }
  };

  recognition.onerror = (event) => {
    if (
      (event.error === 'network' || event.error === 'service-not-allowed') &&
      isAudioRecordingSupported() &&
      DEFAULT_BACKEND_API_URL.trim()
    ) {
      // WebView/Chrome sem serviço Google Speech -> muda automaticamente para Cloud Whisper STT
      preferCloudStt = true;
      switchedToCloud = true;
      try {
        recognition.abort();
      } catch {
        // Ignore abort errors
      }
      startCloudStt();
      return;
    }

    if (event.error === 'not-allowed') {
      callbacks.onError('Permissão de microfone negada. Libere o microfone ou use a prática sem microfone.');
    } else if (event.error === 'no-speech') {
      callbacks.onError('Nenhuma fala detectada. Tente novamente!');
    } else {
      callbacks.onError(`Erro no microfone (${event.error}). Você pode usar a prática sem microfone.`);
    }
    finish();
  };

  recognition.onend = () => {
    if (!switchedToCloud) {
      finish();
    }
  };

  try {
    recognition.start();
    activeStopFn = () => {
      try {
        recognition.stop();
      } catch {
        try {
          recognition.abort();
        } catch {
          // Ignore abort errors
        }
      }
    };
  } catch {
    if (isAudioRecordingSupported() && DEFAULT_BACKEND_API_URL.trim()) {
      preferCloudStt = true;
      switchedToCloud = true;
      startCloudStt();
    } else {
      callbacks.onError('Não foi possível iniciar o microfone neste momento.');
      finish();
    }
  }

  return () => {
    if (switchedToCloud) {
      activeStopFn();
    } else {
      cancelled = true;
      activeStopFn();
    }
  };
}
