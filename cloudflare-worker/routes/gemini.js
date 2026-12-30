/**
 * @file cloudflare-worker/routes/gemini.js
 * @description Rota POST /api/gemini-tutor do Worker: proxy autenticado para modelos Gemini com fallback automático sem expor GEMINI_API_KEY no cliente.
 * @exports handleGeminiTutorRequest
 */
import { CORS_HEADERS, GEMINI_FALLBACK_MODELS, jsonResponse } from '../lib/http.js';

const ALLOWED_GEMINI_MODELS = new Set(GEMINI_FALLBACK_MODELS);
const MAX_REQUEST_BYTES = 32_768;
const MAX_CONTENTS_TURNS = 24;
const MAX_OUTPUT_TOKENS = 2048;
const GEMINI_TIMEOUT_MS = 20_000;

export async function handleGeminiTutorRequest(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const apiKey = (env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return jsonResponse({ error: 'GEMINI_API_KEY not configured in Worker secrets' }, 503);
  }

  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > MAX_REQUEST_BYTES) {
    return jsonResponse(
      { error: 'Gemini payload exceeds 32KB limit', reason: 'payload_too_large' },
      413,
    );
  }

  let body;
  try {
    body = JSON.parse(rawText);
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
  }

  if (!body || !Array.isArray(body.contents) || body.contents.length === 0) {
    return jsonResponse({ error: 'Missing Gemini contents array' }, 400);
  }
  if (body.contents.length > MAX_CONTENTS_TURNS) {
    return jsonResponse(
      { error: `Too many conversation turns (max ${MAX_CONTENTS_TURNS})`, reason: 'too_many_turns' },
      400,
    );
  }

  const requestedModel = typeof body.model === 'string' ? body.model.trim() : '';
  if (requestedModel && !ALLOWED_GEMINI_MODELS.has(requestedModel)) {
    return jsonResponse(
      { error: 'Unsupported Gemini model', reason: 'model_not_allowed' },
      400,
    );
  }

  let safeGenerationConfig;
  if (body.generationConfig && typeof body.generationConfig === 'object' && !Array.isArray(body.generationConfig)) {
    safeGenerationConfig = { ...body.generationConfig };
    if (safeGenerationConfig.maxOutputTokens !== undefined) {
      const tokens = Number(safeGenerationConfig.maxOutputTokens);
      if (!Number.isFinite(tokens) || tokens <= 0) {
        return jsonResponse({ error: 'Invalid maxOutputTokens', reason: 'invalid_generation_config' }, 400);
      }
      safeGenerationConfig.maxOutputTokens = Math.min(Math.floor(tokens), MAX_OUTPUT_TOKENS);
    } else {
      safeGenerationConfig.maxOutputTokens = MAX_OUTPUT_TOKENS;
    }
  } else {
    safeGenerationConfig = { maxOutputTokens: MAX_OUTPUT_TOKENS };
  }

  const url = new URL(request.url);
  const wantsStream = url.searchParams.get('stream') === '1' || body.stream === true;

  const payload = {
    contents: body.contents,
    ...(body.systemInstruction ? { systemInstruction: body.systemInstruction } : {}),
    generationConfig: safeGenerationConfig,
  };

  const candidateModels = requestedModel
    ? [requestedModel, ...GEMINI_FALLBACK_MODELS.filter((m) => m !== requestedModel)]
    : GEMINI_FALLBACK_MODELS;

  let lastStatus = 502;
  let lastErrorText = 'Gemini upstream unavailable';

  for (const model of candidateModels) {
    const endpoint = wantsStream
      ? `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model,
        )}:streamGenerateContent?alt=sse`
      : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          model,
        )}:generateContent`;

    try {
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
      });

      if (upstream.ok) {
        if (wantsStream && upstream.body) {
          return new Response(upstream.body, {
            status: 200,
            headers: {
              'Content-Type': 'text/event-stream; charset=utf-8',
              'Cache-Control': 'no-cache, no-transform',
              'X-Model-Used': model,
              ...CORS_HEADERS,
            },
          });
        }
        const data = await upstream.json();
        return new Response(JSON.stringify({ ...data, _modelUsed: model }), {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            ...CORS_HEADERS,
          },
        });
      }

      lastStatus = upstream.status;
      lastErrorText = await upstream.text().catch(() => '');
      // IA-NEW-01: Short-circuit em erros de cliente/auth (não desperdicar cota tentando fallback)
      if (upstream.status === 400 || upstream.status === 401 || upstream.status === 403) {
        break;
      }
    } catch (err) {
      const isTimeout =
        err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
      if (isTimeout) {
        return jsonResponse(
          { error: 'Gemini upstream timeout', reason: 'timeout' },
          504,
        );
      }
      lastErrorText = err instanceof Error ? err.message : String(err);
    }
  }

  return jsonResponse(
    {
      error: 'Gemini tutor request failed',
      upstreamStatus: lastStatus,
      detail: String(lastErrorText || '').replace(/\b(AIza[0-9A-Za-z_-]{20,}|Bearer\s+\S+)\b/gi, '[redacted]').slice(0, 200),
    },
    lastStatus >= 400 && lastStatus < 600 ? lastStatus : 502,
  );
}
