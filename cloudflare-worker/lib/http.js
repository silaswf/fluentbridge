/**
 * @file cloudflare-worker/lib/http.js
 * @description Helpers HTTP compartilhados do Worker: cabeçalhos CORS padrão, lista de modelos Gemini fallback e builder jsonResponse().
 * @exports CORS_HEADERS, GEMINI_FALLBACK_MODELS, jsonResponse
 */
export const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, Range, X-Correlation-Id',
  'Access-Control-Expose-Headers': 'Accept-Ranges, Content-Range, Content-Length, X-TTS-Cache, X-TTS-Fallback, X-TTS-Provider, X-TTS-Model, X-TTS-Tier, X-TTS-Locale, X-TTS-Language-Fallback, X-TTS-Fallback-Reason, X-Correlation-Id',
  'Access-Control-Max-Age': '86400',
};

export const GEMINI_FALLBACK_MODELS = ['gemini-3.8-flash', 'gemini-2.5-flash'];

export function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}
