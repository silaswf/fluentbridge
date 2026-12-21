/**
 * @file cloudflare-worker/routes/tts.js
 * @description Rota /api/tts do Worker (v22.4.0): síntese neural multi-camadas (Gemini 2.5 Native TTS em 65 sotaques, Azure AI Speech F0 Tier 2A nos 17 idiomas, Deepgram Aura-2 Tier 2B EN/ES e Google TTS chunked Tier 3) com cache Edge + R2 isolado por provedor/modelo/prompt (tts/v7).
 * @exports resolveTtsConfig, base64ToUint8Array, clipTtsText, splitTextForGoogleTts, handleTtsRequest
 */
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';
import { getAzureTier2Fidelity, resolveAzureVoice, synthesizeAzureNeuralTts } from './azureTts.js';
import { resolveTtsConfig } from './ttsVoices.js';

export { resolveTtsConfig };

const MAX_TTS_CHARS = 750;
const TTS_CACHE_VERSION = 'v7';
const TTS_PROMPT_VERSION = 'p7';
const TIER1_PROVIDER_TAG = 'gemini-neural-tts';

export function clipTtsText(text, maxChars = MAX_TTS_CHARS) {
  const clean = String(text || '').trim();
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

export function splitTextForGoogleTts(text, maxChunk = 180, maxChunks = 5) {
  const clean = String(text || '').trim();
  if (!clean) return [];
  if (clean.length <= maxChunk) return [clean];

  const chunks = [];
  let remaining = clean;

  while (remaining.length > 0 && chunks.length < maxChunks) {
    if (remaining.length <= maxChunk) {
      chunks.push(remaining);
      break;
    }
    const windowStr = remaining.slice(0, maxChunk);
    const minBreak = Math.floor(maxChunk * 0.45);
    const punctBreak = Math.max(
      windowStr.lastIndexOf('. '),
      windowStr.lastIndexOf('! '),
      windowStr.lastIndexOf('? '),
      windowStr.lastIndexOf('; '),
      windowStr.lastIndexOf(', '),
      windowStr.lastIndexOf('。'),
      windowStr.lastIndexOf('！'),
      windowStr.lastIndexOf('？'),
      windowStr.lastIndexOf('、'),
    );
    let cutAt;
    if (punctBreak >= minBreak) {
      cutAt = punctBreak + 1;
    } else {
      const spaceBreak = windowStr.lastIndexOf(' ');
      if (spaceBreak >= minBreak) {
        cutAt = spaceBreak;
      } else {
        cutAt = maxChunk;
      }
    }
    const piece = remaining.slice(0, cutAt).trim();
    if (piece) chunks.push(piece);
    remaining = remaining.slice(cutAt).trim();
  }

  return chunks;
}

async function buildR2TtsKey(providerTag, modelTag, promptVersion, locale, speaker, text) {
  const data = new TextEncoder().encode(
    `${providerTag}|${modelTag}|${promptVersion}|${locale}|${speaker}|${text}`,
  );
  const digest = await crypto.subtle.digest('SHA-256', data);
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `tts/${TTS_CACHE_VERSION}/${providerTag}/${modelTag}/${promptVersion}/${locale}/${hex}.audio`;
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

function concatArrayBuffers(buffers) {
  const total = buffers.reduce((sum, b) => sum + b.byteLength, 0);
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const b of buffers) {
    merged.set(new Uint8Array(b), offset);
    offset += b.byteLength;
  }
  return merged.buffer;
}

async function fetchWithTimeout(url, init, timeoutMs) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer =
    controller !== null ? setTimeout(() => controller.abort(), timeoutMs) : undefined;
  try {
    return await fetch(url, {
      ...init,
      ...(controller ? { signal: controller.signal } : {}),
    });
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

async function synthesizeGeminiNeuralTts(text, cfg, env) {
  const apiKey = (env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;

  // AUD-01: apenas o modelo real ativo (removido modelo inexistente 'gemini-3.8-flash-lite-tts')
  const primaryModel = cfg.model || 'gemini-2.5-flash-preview-tts';
  const qOpen = cfg.quoteOpen || '«';
  const qClose = cfg.quoteClose || '»';
  const basePromptText = `${cfg.promptPrefix || ''} ${qOpen}${text}${qClose}`.trim();
  const timeoutMs = Math.min(18000, 8000 + text.length * 25);

  const attempts = cfg.bcp47
    ? [
        {
          sc: { voiceConfig: { prebuiltVoiceConfig: { voiceName: cfg.speaker } }, languageCode: cfg.bcp47 },
          prompt: basePromptText,
          languageFallback: false,
          allowTransientRetry: true,
        },
        {
          sc: { voiceConfig: { prebuiltVoiceConfig: { voiceName: cfg.speaker } } },
          prompt: `[Language: ${cfg.bcp47}] ${basePromptText}`,
          languageFallback: true,
          allowTransientRetry: false,
        },
      ]
    : [
        {
          sc: { voiceConfig: { prebuiltVoiceConfig: { voiceName: cfg.speaker } } },
          prompt: basePromptText,
          languageFallback: false,
          allowTransientRetry: true,
        },
      ];

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    primaryModel,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  for (const attempt of attempts) {
    const maxTries = attempt.allowTransientRetry ? 2 : 1;
    for (let tryIdx = 0; tryIdx < maxTries; tryIdx++) {
      try {
        const res = await fetchWithTimeout(
          endpoint,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: attempt.prompt }] }],
              generationConfig: {
                responseModalities: ['AUDIO'],
                speechConfig: attempt.sc,
              },
            }),
          },
          timeoutMs,
        );

        if (!res.ok) {
          const isTransient = res.status === 429 || res.status >= 500;
          if (isTransient && tryIdx + 1 < maxTries) {
            await new Promise((r) => setTimeout(r, 300));
            continue;
          }
          break;
        }

        const data = await res.json();
        const inlineData = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (!inlineData?.data) break;

        const pcmBytes = base64ToUint8Array(inlineData.data);
        if (pcmBytes.byteLength <= 200) break;

        // AUD-05: guardrail relaxado (~10s PCM 24kHz) para não descartar saudações/palavras curtas com pausa natural
        if (text.length <= 25 && pcmBytes.byteLength > 480_000) {
          return null;
        }

        const mime = (inlineData.mimeType || '').toLowerCase();
        if (mime.includes('wav') || mime.includes('mpeg') || mime.includes('mp3')) {
          return {
            buffer: pcmBytes.buffer,
            contentType: mime.includes('wav') ? 'audio/wav' : 'audio/mpeg',
            provider: `${TIER1_PROVIDER_TAG}:${cfg.speaker}`,
            model: primaryModel,
            tier: 1,
            languageFallback: attempt.languageFallback,
          };
        }

        const rateMatch = mime.match(/rate=(\d+)/);
        const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
        const wavBuffer = pcm16ToWavBuffer(pcmBytes, sampleRate, 1);
        return {
          buffer: wavBuffer,
          contentType: 'audio/wav',
          provider: `${TIER1_PROVIDER_TAG}:${cfg.speaker}`,
          model: primaryModel,
          tier: 1,
          languageFallback: attempt.languageFallback,
        };
      } catch {
        if (tryIdx + 1 < maxTries) {
          await new Promise((r) => setTimeout(r, 300));
          continue;
        }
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
  const chunks = splitTextForGoogleTts(text, 180, 5);
  if (chunks.length === 0) return null;

  const buffers = [];
  for (const chunk of chunks) {
    const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
      googleLang,
    )}&q=${encodeURIComponent(chunk)}`;
    try {
      const res = await fetchWithTimeout(
        url,
        {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
          },
        },
        6000,
      );
      if (!res.ok) return null;
      const buf = await res.arrayBuffer();
      if (buf.byteLength <= 200) return null;
      buffers.push(buf);
    } catch {
      return null;
    }
  }

  return buffers.length === 1 ? buffers[0] : concatArrayBuffers(buffers);
}

export async function handleTtsRequest(request, env, ctx) {
  let text;
  let lang;
  let voice;
  let rawRate = 1;

  if (request.method === 'GET') {
    const url = new URL(request.url);
    text = (url.searchParams.get('text') || '').trim();
    lang = url.searchParams.get('lang') || 'en-US';
    voice = url.searchParams.get('voice') || '';
    const r = url.searchParams.get('rate');
    if (r !== null && r !== '') rawRate = Number(r);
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
      if (body.rate !== undefined) rawRate = Number(body.rate);
    } catch {
      return jsonResponse({ error: 'Invalid JSON body for /api/tts' }, 400);
    }
  } else {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const safeRate = Number.isFinite(rawRate) ? Math.max(0.75, Math.min(1.25, rawRate)) : 1;
  const rateTag = Math.abs(safeRate - 1) >= 0.03 ? `r${Math.round(safeRate * 100)}` : 'r100';

  if (lang.length > 35 || voice.length > 128 || String(voice).includes('\u0000')) {
    return jsonResponse({ error: 'Invalid lang or voice parameter' }, 400);
  }

  if (!text) {
    return jsonResponse({ error: 'Missing text parameter' }, 400);
  }

  const clippedText = clipTtsText(text, MAX_TTS_CHARS);
  const cfg = resolveTtsConfig(lang, voice);
  const primaryModel = cfg.model || 'gemini-2.5-flash-preview-tts';

  // AUD-03: namespace exclusivo do Tier 1 (provider + model + promptVersion) para nunca misturar vozes no cache
  const cacheUrl = new URL(
    `https://fluentbridge-tts-cache.internal/${TTS_CACHE_VERSION}/${encodeURIComponent(
      TIER1_PROVIDER_TAG,
    )}/${encodeURIComponent(primaryModel)}/${TTS_PROMPT_VERSION}/${encodeURIComponent(
      cfg.locale,
    )}/${encodeURIComponent(cfg.speaker)}/${encodeURIComponent(clippedText)}`,
  );
  const cacheKey = new Request(cacheUrl.toString(), { method: 'GET' });
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const r2Key = env.MEDIA_BUCKET
    ? await buildR2TtsKey(
        TIER1_PROVIDER_TAG,
        primaryModel,
        TTS_PROMPT_VERSION,
        cfg.locale,
        cfg.speaker,
        clippedText,
      )
    : null;

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) {
      const hitHeaders = new Headers(cached.headers);
      Object.entries(CORS_HEADERS).forEach(([k, v]) => hitHeaders.set(k, v));
      hitHeaders.set('X-TTS-Cache', 'HIT');
      if (!hitHeaders.get('X-TTS-Model')) hitHeaders.set('X-TTS-Model', primaryModel);
      if (!hitHeaders.get('X-TTS-Tier')) hitHeaders.set('X-TTS-Tier', '1');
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
        const r2ContentType = r2Obj.httpMetadata?.contentType || 'audio/wav';
        const r2Provider = r2Obj.customMetadata?.provider || `${TIER1_PROVIDER_TAG}:${cfg.speaker}`;
        const r2Model = r2Obj.customMetadata?.model || primaryModel;
        const hitHeaders = {
          'Content-Type': r2ContentType,
          'Cache-Control': 'public, max-age=604800',
          'X-TTS-Provider': r2Provider,
          'X-TTS-Model': r2Model,
          'X-TTS-Tier': '1',
          'X-TTS-Locale': cfg.locale,
          'X-TTS-Cache': 'R2-HIT',
          ...CORS_HEADERS,
        };
        if (cache && ctx && typeof ctx.waitUntil === 'function') {
          ctx.waitUntil(
            cache.put(cacheKey, new Response(r2Buf.slice(0), { status: 200, headers: hitHeaders })),
          );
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
  let ttsModel = primaryModel;
  let ttsTier = 1;
  let isFallbackResponse = false;
  let fallbackReason = '';
  let languageFallback = false;
  let tier2Fidelity = '';
  let nativeRateApplied = false;
  let azureCacheKey = null;

  // Tier 1: Gemini 2.5 Native Neural TTS (prosódia natural em todos os 65 sotaques)
  if (cfg.engine === 'gemini-tts') {
    const gem = await synthesizeGeminiNeuralTts(clippedText, cfg, env);
    if (gem && gem.buffer && gem.buffer.byteLength > 200) {
      audioBuffer = gem.buffer;
      contentType = gem.contentType;
      provider = gem.provider;
      ttsModel = gem.model;
      ttsTier = 1;
      languageFallback = Boolean(gem.languageFallback);
    }
  }

  // Tier 2A: Azure AI Speech F0 Neural (17 idiomas / 65 sotaques — cache Edge isolado 24h, NUNCA polui Tier 1)
  if (!audioBuffer && (env?.AZURE_SPEECH_KEY || '').trim() && (env?.AZURE_SPEECH_REGION || '').trim()) {
    const { voiceName: azVoiceName } = resolveAzureVoice(cfg.locale || 'en-US', voice);
    const azureCacheUrl = new URL(
      `https://fluentbridge-tts-cache.internal/${TTS_CACHE_VERSION}/azure-neural-tts/${encodeURIComponent(
        azVoiceName,
      )}/p1/${encodeURIComponent(cfg.locale)}/${encodeURIComponent(rateTag)}/${encodeURIComponent(
        clippedText,
      )}`,
    );
    azureCacheKey = new Request(azureCacheUrl.toString(), { method: 'GET' });

    if (cache) {
      const azCached = await cache.match(azureCacheKey);
      if (azCached) {
        const hitHeaders = new Headers(azCached.headers);
        Object.entries(CORS_HEADERS).forEach(([k, v]) => hitHeaders.set(k, v));
        hitHeaders.set('Cache-Control', 'no-store');
        hitHeaders.set('X-TTS-Cache', 'AZURE-EDGE-HIT');
        hitHeaders.set('X-TTS-Tier', '2');
        hitHeaders.set('X-TTS-Fallback', 'true');
        hitHeaders.set('X-TTS-Fallback-Reason', 'gemini_unavailable');
        if (!hitHeaders.get('X-TTS-Tier2-Fidelity')) {
          hitHeaders.set('X-TTS-Tier2-Fidelity', getAzureTier2Fidelity(cfg.locale || 'en-US'));
        }
        const hitBaseLang = String(cfg.locale || '').trim().toLowerCase().split('-')[0];
        if (
          !hitHeaders.get('X-TTS-Native-Rate') &&
          (hitBaseLang === 'zh' || hitBaseLang === 'ja') &&
          Math.abs(safeRate - 1) >= 0.03
        ) {
          hitHeaders.set('X-TTS-Native-Rate', 'true');
        }
        return new Response(azCached.body, {
          status: 200,
          headers: hitHeaders,
        });
      }
    }

    const az = await synthesizeAzureNeuralTts(clippedText, cfg, voice, env, safeRate);
    if (az && az.buffer && az.buffer.byteLength > 200) {
      audioBuffer = az.buffer;
      contentType = az.contentType;
      provider = az.provider;
      ttsModel = az.model;
      ttsTier = 2;
      isFallbackResponse = true;
      fallbackReason = 'gemini_unavailable';
      tier2Fidelity = az.tier2Fidelity || getAzureTier2Fidelity(cfg.locale || 'en-US');
      nativeRateApplied = Boolean(az.nativeRateApplied);
    }
  }

  // Tier 2B: Deepgram Aura-2 Neural (fallback neural para EN/ES — NUNCA polui o cache do Tier 1)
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
        ttsModel = dgModel;
        ttsTier = 2;
        isFallbackResponse = true;
        fallbackReason = 'gemini_unavailable';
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
          ttsModel = dgModel;
          ttsTier = 2;
          isFallbackResponse = true;
          fallbackReason = 'gemini_unavailable';
        }
      } catch {
        console.warn('Workers AI TTS error:', err instanceof Error ? err.message : String(err));
      }
    }
  }

  // Tier 3: Google Translate TTS chunked (<=180 chars por bloco; nunca polui Edge Cache nem R2)
  if (!audioBuffer) {
    audioBuffer = await fetchGoogleTtsFallback(clippedText, cfg.googleLang);
    if (audioBuffer) {
      contentType = 'audio/mpeg';
      provider = 'google-tts-fallback';
      ttsModel = 'translate-tts';
      ttsTier = 3;
      isFallbackResponse = true;
      fallbackReason = dgModel ? 'tier1_and_tier2_unavailable' : 'tier1_unavailable_no_tier2';
    }
  }

  if (!audioBuffer) {
    return jsonResponse({ error: 'Unable to synthesize speech' }, 502);
  }

  const isCacheableTier1 = !isFallbackResponse && !languageFallback && ttsTier === 1;
  const isCacheableAzureTier2A =
    isFallbackResponse && ttsTier === 2 && String(provider).startsWith('azure-neural-tts:');
  const responseHeaders = {
    'Content-Type': contentType,
    // Respostas de fallback (incl. Tier 2A Azure) nunca ficam no cache HTTP do navegador;
    // apenas o Edge Cache isolado do Worker guarda Azure por 24h (AUD-11).
    'Cache-Control': isCacheableTier1 ? 'public, max-age=604800' : 'no-store',
    'X-TTS-Provider': provider,
    'X-TTS-Model': ttsModel,
    'X-TTS-Tier': String(ttsTier),
    'X-TTS-Locale': cfg.locale,
    'X-TTS-Cache': isCacheableTier1
      ? 'MISS'
      : isCacheableAzureTier2A
        ? 'AZURE-EDGE-MISS'
        : 'BYPASS',
    ...(isFallbackResponse ? { 'X-TTS-Fallback': 'true' } : {}),
    ...(fallbackReason ? { 'X-TTS-Fallback-Reason': fallbackReason } : {}),
    ...(languageFallback ? { 'X-TTS-Language-Fallback': 'true' } : {}),
    ...(tier2Fidelity ? { 'X-TTS-Tier2-Fidelity': tier2Fidelity } : {}),
    ...(nativeRateApplied ? { 'X-TTS-Native-Rate': 'true' } : {}),
    ...CORS_HEADERS,
  };

  if (isCacheableAzureTier2A && azureCacheKey && cache && ctx && typeof ctx.waitUntil === 'function') {
    const toAzureCache = new Response(audioBuffer.slice(0), {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400',
        'X-TTS-Provider': provider,
        'X-TTS-Model': ttsModel,
        'X-TTS-Tier': '2',
        'X-TTS-Locale': cfg.locale,
        'X-TTS-Fallback': 'true',
        'X-TTS-Fallback-Reason': 'gemini_unavailable',
        ...(tier2Fidelity ? { 'X-TTS-Tier2-Fidelity': tier2Fidelity } : {}),
        ...(nativeRateApplied ? { 'X-TTS-Native-Rate': 'true' } : {}),
      },
    });
    ctx.waitUntil(cache.put(azureCacheKey, toAzureCache));
  }

  if (isCacheableTier1 && cache && ctx && typeof ctx.waitUntil === 'function') {
    const toCache = new Response(audioBuffer.slice(0), {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=604800',
        'X-TTS-Provider': provider,
        'X-TTS-Model': ttsModel,
        'X-TTS-Tier': '1',
        'X-TTS-Locale': cfg.locale,
      },
    });
    ctx.waitUntil(cache.put(cacheKey, toCache));
  }

  if (
    isCacheableTier1 &&
    env.MEDIA_BUCKET &&
    r2Key &&
    ctx &&
    typeof ctx.waitUntil === 'function'
  ) {
    ctx.waitUntil(
      env.MEDIA_BUCKET.put(r2Key, audioBuffer.slice(0), {
        httpMetadata: { contentType },
        customMetadata: {
          provider,
          model: ttsModel,
          promptVersion: TTS_PROMPT_VERSION,
          locale: cfg.locale,
        },
      }).catch(() => undefined),
    );
  }

  return new Response(audioBuffer, {
    status: 200,
    headers: responseHeaders,
  });
}
