/**
 * @file cloudflare-worker/routes/tts.js
 * @description Rota /api/tts do Worker: síntese neural multi-camadas (Gemini 2.5 Native TTS em 65 sotaques, Deepgram Aura-2 e Google TTS fallback) com cache Edge + R2.
 * @exports resolveTtsConfig, base64ToUint8Array, handleTtsRequest
 */
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';
import { resolveTtsConfig } from './ttsVoices.js';

export { resolveTtsConfig };

const MAX_TTS_CHARS = 800;

async function buildR2TtsKey(locale, speaker, text) {
  const data = new TextEncoder().encode(`${locale}|${speaker}|${text}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `tts/v6/${locale}/${hex}.audio`;
}

function pcm16ToWavBuffer(pcmBytes, sampleRate = 24000, numChannels = 1) {
  const byteLength = pcmBytes.byteLength;
  const wavBuffer = new ArrayBuffer(44 + byteLength);
  const view = new DataView(wavBuffer);
  const writeString = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };
  writeString(0, 'RIFF');
  view.setUint32(4, 36 + byteLength, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, byteLength, true);
  new Uint8Array(wavBuffer, 44).set(pcmBytes);
  return wavBuffer;
}

export function base64ToUint8Array(base64) {
  const clean = base64.includes(',') ? base64.split(',')[1] : base64;
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function synthesizeGeminiNeuralTts(text, cfg, env) {
  const apiKey = (env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;

  const models = [cfg.model || 'gemini-2.5-flash-preview-tts', 'gemini-3.8-flash-lite-tts'];
  const qOpen = cfg.quoteOpen || '«';
  const qClose = cfg.quoteClose || '»';
  const promptText = `${cfg.promptPrefix || ''} ${qOpen}${text}${qClose}`.trim();

  const speechConfigs = cfg.bcp47
    ? [
        { voiceConfig: { prebuiltVoiceConfig: { voiceName: cfg.speaker } }, languageCode: cfg.bcp47 },
        { voiceConfig: { prebuiltVoiceConfig: { voiceName: cfg.speaker } } },
      ]
    : [{ voiceConfig: { prebuiltVoiceConfig: { voiceName: cfg.speaker } } }];

  for (const model of models) {
    for (const sc of speechConfigs) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model,
        )}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: sc,
            },
          }),
        });
        if (!res.ok) continue;
        const data = await res.json();
        const inlineData = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (!inlineData?.data) continue;

        const pcmBytes = base64ToUint8Array(inlineData.data);
        if (pcmBytes.byteLength <= 200) continue;
        // Sanity guard: if a short word (<=25 chars) produces >4.5s of audio (~216KB), Gemini likely hallucinated commentary
        if (text.length <= 25 && pcmBytes.byteLength > 216_000) {
          return null;
        }

        const mime = (inlineData.mimeType || '').toLowerCase();
        if (mime.includes('wav') || mime.includes('mpeg') || mime.includes('mp3')) {
          return {
            buffer: pcmBytes.buffer,
            contentType: mime.includes('wav') ? 'audio/wav' : 'audio/mpeg',
            provider: `gemini-neural-tts:${cfg.speaker}`,
          };
        }

        const rateMatch = mime.match(/rate=(\d+)/);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        const wavBuffer = pcm16ToWavBuffer(pcmBytes, sampleRate, 1);
        return {
          buffer: wavBuffer,
          contentType: 'audio/wav',
          provider: `gemini-neural-tts:${cfg.speaker}`,
        };
      } catch {
        // Try next speechConfig / model
      }
    }
  }
  return null;
}

async function aiResultToArrayBuffer(result) {
  if (!result) return null;
  if (result instanceof ArrayBuffer) return result;
  if (ArrayBuffer.isView(result)) {
    return result.buffer.slice(result.byteOffset, result.byteOffset + result.byteLength);
  }
  if (typeof ReadableStream !== 'undefined' && result instanceof ReadableStream) {
    return await new Response(result).arrayBuffer();
  }
  if (result instanceof Response) {
    return await result.arrayBuffer();
  }
  if (typeof result === 'object' && typeof result.audio === 'string') {
    return base64ToUint8Array(result.audio).buffer;
  }
  if (typeof result === 'object' && typeof result.getReader === 'function') {
    return await new Response(result).arrayBuffer();
  }
  return null;
}

async function fetchGoogleTtsFallback(text, googleLang) {
  const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
    googleLang,
  )}&q=${encodeURIComponent(text.slice(0, 200))}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    },
  });
  if (!res.ok) return null;
  const buf = await res.arrayBuffer();
  return buf.byteLength > 200 ? buf : null;
}

export async function handleTtsRequest(request, env, ctx) {
  let text = '';
  let lang = 'en-US';
  let voice = '';

  if (request.method === 'GET') {
    const url = new URL(request.url);
    text = (url.searchParams.get('text') || '').trim();
    lang = url.searchParams.get('lang') || 'en-US';
    voice = url.searchParams.get('voice') || '';
  } else if (request.method === 'POST') {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return jsonResponse({ error: 'Content-Type application/json required for POST /api/tts' }, 415);
    }
    try {
      const body = await request.json();
      if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('invalid_body');
      if (body.text !== undefined && typeof body.text !== 'string') throw new Error('invalid_text');
      if (body.lang !== undefined && typeof body.lang !== 'string') throw new Error('invalid_lang');
      if (body.voice !== undefined && typeof body.voice !== 'string') throw new Error('invalid_voice');
      text = (body.text || '').trim();
      lang = body.lang || 'en-US';
      voice = body.voice || '';
    } catch {
      return jsonResponse({ error: 'Invalid JSON body for /api/tts' }, 400);
    }
  } else {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  if (lang.length > 35 || voice.length > 128 || String(voice).includes('\u0000')) {
    return jsonResponse({ error: 'Invalid lang or voice parameter' }, 400);
  }

  if (!text) {
    return jsonResponse({ error: 'Missing text parameter' }, 400);
  }

  const clippedText = text.slice(0, MAX_TTS_CHARS);
  const cfg = resolveTtsConfig(lang, voice);
  const cacheUrl = new URL(
    `https://fluentbridge-tts-cache.internal/v6/${encodeURIComponent(cfg.locale)}/${encodeURIComponent(cfg.speaker)}/${encodeURIComponent(clippedText)}`,
  );
  const cacheKey = new Request(cacheUrl.toString(), { method: 'GET' });
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const r2Key = env.MEDIA_BUCKET ? await buildR2TtsKey(cfg.locale, cfg.speaker, clippedText) : null;

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) {
      const hitHeaders = new Headers(cached.headers);
      Object.entries(CORS_HEADERS).forEach(([k, v]) => hitHeaders.set(k, v));
      hitHeaders.set('X-TTS-Cache', 'HIT');
      return new Response(cached.body, {
        status: 200,
        headers: hitHeaders,
      });
    }
  }

  if (env.MEDIA_BUCKET && r2Key) {
    try {
      const r2Obj = await env.MEDIA_BUCKET.get(r2Key);
      if (r2Obj) {
        const r2Buf = await r2Obj.arrayBuffer();
        const r2ContentType = r2Obj.httpMetadata?.contentType || 'audio/mpeg';
        const r2Provider = r2Obj.customMetadata?.provider || 'r2-cache';
        const hitHeaders = {
          'Content-Type': r2ContentType,
          'Cache-Control': 'public, max-age=604800',
          'X-TTS-Provider': r2Provider,
          'X-TTS-Locale': cfg.locale,
          'X-TTS-Cache': 'R2-HIT',
          ...CORS_HEADERS,
        };
        if (cache && ctx && typeof ctx.waitUntil === 'function') {
          ctx.waitUntil(cache.put(cacheKey, new Response(r2Buf.slice(0), { status: 200, headers: hitHeaders })));
        }
        return new Response(r2Buf, { status: 200, headers: hitHeaders });
      }
    } catch {
      // Continue to synthesis if R2 read fails
    }
  }

  let audioBuffer = null;
  let contentType = 'audio/mpeg';
  let provider = 'none';
  let isEmergencyFallback = false;

  // Tier 1: Gemini 2.5 Native Neural TTS (prosódia natural em todos os 65 sotaques)
  if (cfg.engine === 'gemini-tts') {
    const gem = await synthesizeGeminiNeuralTts(clippedText, cfg, env);
    if (gem && gem.buffer && gem.buffer.byteLength > 200) {
      audioBuffer = gem.buffer;
      contentType = gem.contentType;
      provider = gem.provider;
    }
  }

  // Tier 2: Deepgram Aura-2 Neural (fallback neural para EN/ES ou quando engine === 'deepgram')
  const dgModel = cfg.fallbackModel || (cfg.engine === 'deepgram' ? cfg.model : null);
  const dgSpeaker = cfg.fallbackSpeaker || cfg.speaker;
  if (!audioBuffer && dgModel && env.AI) {
    try {
      const aiResult = await env.AI.run(dgModel, {
        text: clippedText,
        speaker: dgSpeaker,
        encoding: 'mp3',
      });
      const buf = await aiResultToArrayBuffer(aiResult);
      if (buf && buf.byteLength > 200) {
        audioBuffer = buf;
        provider = `deepgram-aura-2:${dgSpeaker}`;
      }
    } catch (err) {
      try {
        const retryResult = await env.AI.run(dgModel, {
          text: clippedText,
          speaker: dgSpeaker,
        });
        const retryBuf = await aiResultToArrayBuffer(retryResult);
        if (retryBuf && retryBuf.byteLength > 200) {
          audioBuffer = retryBuf;
          provider = `deepgram-aura-2:${dgSpeaker}`;
        }
      } catch {
        console.warn('Workers AI TTS error:', err instanceof Error ? err.message : String(err));
      }
    }
  }

  // Tier 3: Emergencial (nunca gravar no R2 nem no Edge Cache para não envenenar o cache com voz robótica)
  if (!audioBuffer) {
    audioBuffer = await fetchGoogleTtsFallback(clippedText, cfg.googleLang);
    if (audioBuffer) {
      contentType = 'audio/mpeg';
      provider = 'google-tts-fallback';
      isEmergencyFallback = true;
    }
  }

  if (!audioBuffer) {
    return jsonResponse({ error: 'Unable to synthesize speech' }, 502);
  }

  const responseHeaders = {
    'Content-Type': contentType,
    'Cache-Control': isEmergencyFallback ? 'no-store' : 'public, max-age=604800',
    'X-TTS-Provider': provider,
    'X-TTS-Locale': cfg.locale,
    'X-TTS-Cache': isEmergencyFallback ? 'BYPASS' : 'MISS',
    ...(isEmergencyFallback ? { 'X-TTS-Fallback': 'true' } : {}),
    ...CORS_HEADERS,
  };

  if (!isEmergencyFallback && cache && ctx && typeof ctx.waitUntil === 'function') {
    const toCache = new Response(audioBuffer.slice(0), {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=604800',
        'X-TTS-Provider': provider,
        'X-TTS-Locale': cfg.locale,
      },
    });
    ctx.waitUntil(cache.put(cacheKey, toCache));
  }

  if (!isEmergencyFallback && env.MEDIA_BUCKET && r2Key && ctx && typeof ctx.waitUntil === 'function') {
    ctx.waitUntil(
      env.MEDIA_BUCKET.put(r2Key, audioBuffer.slice(0), {
        httpMetadata: { contentType },
        customMetadata: { provider, locale: cfg.locale },
      }).catch(() => undefined),
    );
  }

  return new Response(audioBuffer, {
    status: 200,
    headers: responseHeaders,
  });
}
