/**
 * @file cloudflare-worker/routes/stt.js
 * @description Rota POST /api/stt do Worker: transcrição Whisper v3 Turbo via Cloudflare Workers AI com timeout explícito, fallback `@cf/openai/whisper` preservando `language` e sinalização `degraded` honesta.
 * @exports resolveSttLanguage, handleSttRequest
 */
import { jsonResponse } from '../lib/http.js';
import { base64ToUint8Array } from './tts.js';

const WHISPER_TURBO_TIMEOUT_MS = 12_000;
const WHISPER_FALLBACK_TIMEOUT_MS = 8_000;

async function runWhisperWithTimeout(ai, model, payload, timeoutMs) {
  let timer;
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`STT timeout after ${timeoutMs}ms (${model})`)), timeoutMs);
  });
  try {
    return await Promise.race([ai.run(model, payload), timeoutPromise]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

export function resolveSttLanguage(rawLang) {
  const lower = (rawLang || 'en').trim().toLowerCase();
  if (lower.startsWith('es')) return 'es';
  if (lower.startsWith('fr')) return 'fr';
  if (lower.startsWith('it')) return 'it';
  if (lower.startsWith('de')) return 'de';
  if (lower.startsWith('ru')) return 'ru';
  if (lower.startsWith('ja')) return 'ja';
  if (lower.startsWith('zh')) return 'zh';
  if (lower.startsWith('ar')) return 'ar';
  if (lower.startsWith('nl')) return 'nl';
  if (lower.startsWith('af')) return 'af';
  if (lower.startsWith('sv')) return 'sv';
  if (lower.startsWith('tr')) return 'tr';
  if (lower.startsWith('he') || lower.startsWith('iw')) return 'he';
  if (lower.startsWith('nb') || lower.startsWith('no')) return 'no';
  if (lower.startsWith('da')) return 'da';
  if (lower.startsWith('pt')) return 'pt';
  return 'en';
}

export async function handleSttRequest(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }
  if (!env.AI) {
    return jsonResponse({ error: 'Workers AI binding unavailable' }, 503);
  }

  const url = new URL(request.url);
  let lang = url.searchParams.get('lang') || 'en-US';
  let audioBuffer = null;
  let base64Audio = '';

  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('application/json')) {
    try {
      const body = await request.json();
      if (typeof body.lang === 'string') lang = body.lang;
      if (typeof body.audioBase64 === 'string' && body.audioBase64.trim()) {
        base64Audio = body.audioBase64.includes(',')
          ? body.audioBase64.split(',')[1]
          : body.audioBase64.trim();
        audioBuffer = base64ToUint8Array(base64Audio).buffer;
      }
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload for /api/stt' }, 400);
    }
  } else {
    audioBuffer = await request.arrayBuffer();
  }

  if (!audioBuffer || audioBuffer.byteLength <= 100) {
    return jsonResponse({ error: 'Audio payload too small or empty' }, 400);
  }
  if (audioBuffer.byteLength > 4_000_000) {
    return jsonResponse({ error: 'Audio payload exceeds 4MB limit' }, 413);
  }

  if (!base64Audio) {
    base64Audio = arrayBufferToBase64(audioBuffer);
  }

  const isoLang = resolveSttLanguage(lang);

  let turboErr = null;
  let turboSucceededEmpty = false;
  try {
    const turboRes = await runWhisperWithTimeout(
      env.AI,
      '@cf/openai/whisper-large-v3-turbo',
      {
        audio: base64Audio,
        language: isoLang,
        task: 'transcribe',
        vad_filter: true,
      },
      WHISPER_TURBO_TIMEOUT_MS,
    );
    const text = typeof turboRes?.text === 'string' ? turboRes.text.trim() : '';
    if (text) {
      return jsonResponse({
        ok: true,
        text,
        words: Array.isArray(turboRes?.words) ? turboRes.words : undefined,
        segments: Array.isArray(turboRes?.segments) ? turboRes.segments : undefined,
        model: '@cf/openai/whisper-large-v3-turbo',
      });
    }
    turboSucceededEmpty = true;
  } catch (err) {
    turboErr = err instanceof Error ? err.message : String(err);
    console.warn('Whisper turbo error:', turboErr);
  }

  // AUD-P1-14: se o Turbo respondeu normalmente sem fala (silêncio), não aciona fallback Array.from
  if (turboSucceededEmpty && turboErr === null) {
    return jsonResponse({
      ok: true,
      text: '',
      model: '@cf/openai/whisper-large-v3-turbo',
    });
  }

  // Fallback `@cf/openai/whisper`: preserva `language: isoLang` e protege memória do Worker (<= 1.5MB)
  let fallbackErr;
  if (audioBuffer.byteLength > 1_500_000) {
    console.warn('Whisper fallback skipped for audio > 1.5MB to protect Worker memory');
  } else try {
    const audioArray = Array.from(new Uint8Array(audioBuffer));
    let fallbackRes;
    try {
      fallbackRes = await runWhisperWithTimeout(
        env.AI,
        '@cf/openai/whisper',
        { audio: audioArray, language: isoLang },
        WHISPER_FALLBACK_TIMEOUT_MS,
      );
    } catch (langErr) {
      const msg = langErr instanceof Error ? langErr.message : String(langErr);
      // Repete sem `language` apenas se o modelo rejeitar explicitamente o parâmetro
      if (/language|schema|invalid|parameter|unexpected/i.test(msg)) {
        fallbackRes = await runWhisperWithTimeout(
          env.AI,
          '@cf/openai/whisper',
          { audio: audioArray },
          WHISPER_FALLBACK_TIMEOUT_MS,
        );
      } else {
        throw langErr;
      }
    }
    const text = typeof fallbackRes?.text === 'string' ? fallbackRes.text.trim() : '';
    if (text) {
      return jsonResponse({
        ok: true,
        text,
        model: '@cf/openai/whisper',
      });
    }
    // `@cf/openai/whisper` não falhou mas não detectou fala.
    return jsonResponse({
      ok: true,
      text: '',
      model: '@cf/openai/whisper',
      turboError: turboErr ?? undefined,
    });
  } catch (err) {
    fallbackErr = err instanceof Error ? err.message : String(err);
    console.warn('Whisper fallback error:', fallbackErr);
  }

  // AUD-13 / AUD-P1-14 / G4: falha dupla retorna HTTP 503 com sinalização explícita sem vazar detalhes internos
  return jsonResponse(
    {
      ok: false,
      text: '',
      fallback: true,
      degraded: true,
      retryable: true,
      reason: 'stt_providers_unavailable',
      error: 'STT providers temporarily unavailable',
      model: 'none',
      words: [],
      avgConfidence: 0,
    },
    503,
  );
}
