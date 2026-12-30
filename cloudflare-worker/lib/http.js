/**
 * @file cloudflare-worker/lib/http.js
 * @description Helpers HTTP compartilhados do Worker: CORS allowlist dinâmica (com Vary: Origin), lista de modelos Gemini fallback válidos e builder jsonResponse().
 * @exports CORS_HEADERS, DEFAULT_ALLOWED_ORIGINS, resolveAllowedOrigin, buildCorsHeaders, applyCorsHeaders, GEMINI_FALLBACK_MODELS, jsonResponse
 */
export const DEFAULT_ALLOWED_ORIGINS = [
  'https://fluentbridge.pages.dev',
  'https://stage.fluentbridge.pages.dev',
  'https://fluentbridge.app',
  'https://www.fluentbridge.app',
  'https://localhost',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:4173',
  'capacitor://localhost',
  'ionic://localhost',
];

const PAGES_PREVIEW_ORIGIN_RE = /^https:\/\/[a-z0-9-]+\.fluentbridge\.pages\.dev$/i;

function getAllowedOriginsList(env) {
  const raw = env && typeof env.ALLOWED_ORIGINS === 'string' ? env.ALLOWED_ORIGINS : '';
  if (!raw.trim()) return DEFAULT_ALLOWED_ORIGINS;
  const custom = raw
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return custom.length > 0 ? Array.from(new Set([...DEFAULT_ALLOWED_ORIGINS, ...custom])) : DEFAULT_ALLOWED_ORIGINS;
}

export function resolveAllowedOrigin(request, env) {
  const origin = request?.headers?.get?.('Origin') || '';
  if (!origin) return { origin: '', allowed: true, allowOriginHeader: DEFAULT_ALLOWED_ORIGINS[0] };
  // AUD-P1-10: Electron desktop carregado via file:// envia Origin: "null"
  if (origin === 'null') {
    return { origin, allowed: true, allowOriginHeader: 'null' };
  }
  const allowlist = getAllowedOriginsList(env);
  if (allowlist.includes(origin) || PAGES_PREVIEW_ORIGIN_RE.test(origin)) {
    return { origin, allowed: true, allowOriginHeader: origin };
  }
  return { origin, allowed: false, allowOriginHeader: '' };
}

export const CORS_HEADERS = {
  'Access-Control-Allow-Origin': DEFAULT_ALLOWED_ORIGINS[0],
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, Range, X-Correlation-Id',
  'Access-Control-Expose-Headers': 'Accept-Ranges, Content-Range, Content-Length, X-TTS-Cache, X-TTS-Fallback, X-TTS-Provider, X-TTS-Model, X-TTS-Tier, X-TTS-Locale, X-TTS-Language-Fallback, X-TTS-Fallback-Reason, X-TTS-Native-Rate, X-TTS-Tier2-Fidelity, X-Correlation-Id',
  'Access-Control-Max-Age': '86400',
  Vary: 'Origin',
};

export function buildCorsHeaders(request, env) {
  const resolved = resolveAllowedOrigin(request, env);
  if (!resolved.allowed) {
    return {
      Vary: 'Origin',
    };
  }
  return {
    ...CORS_HEADERS,
    'Access-Control-Allow-Origin': resolved.allowOriginHeader,
  };
}

export function applyCorsHeaders(response, request, env) {
  const resolved = resolveAllowedOrigin(request, env);
  const cors = buildCorsHeaders(request, env);
  const headers = new Headers(response.headers);
  Object.entries(cors).forEach(([k, v]) => headers.set(k, v));
  if (!resolved.allowed) {
    headers.delete('Access-Control-Allow-Origin');
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export const GEMINI_FALLBACK_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash'];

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
