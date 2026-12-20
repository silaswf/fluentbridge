/**
 * @file cloudflare-worker/lib/telemetrySanitize.js
 * @description Sanitização e validação server-side de telemetria/RUM e logs operacionais do Worker para evitar vazamento de PII, secrets e query strings.
 * @exports sanitizeTelemetryText, sanitizeTelemetryRoute, sanitizeWorkerLogText, boundedTelemetryString
 */

export function boundedTelemetryString(value, fallback, maxLength) {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value !== 'string') return fallback;
  return value.trim().slice(0, maxLength);
}

export function sanitizeTelemetryText(input, maxLength = 800) {
  return boundedTelemetryString(input, '', maxLength)
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, 'Bearer [token]')
    .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[jwt]')
    .replace(/\bsb_secret_[A-Za-z0-9_-]+/g, '[redacted-secret]')
    .replace(/\bAIza[0-9A-Za-z_-]{20,}/g, '[redacted-key]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, '[redacted]')
    .replace(/\b(?:\+?\d{2}\s?)?\(?\d{2}\)?\s?\d{4,5}-?\d{4}\b/g, '[redacted]')
    .replace(/\b(api[_-]?key|token|secret|password|authorization|cookie|refresh[_-]?token|access[_-]?token)\s*[=:]\s*[^\s,;]+/gi, '$1=[redacted]')
    .replace(/\?[^\s)'"]+/g, '?[redacted]')
    .slice(0, maxLength);
}

/**
 * Redação de strings destinadas a logs operacionais do Cloudflare Worker (SEG-10).
 * Remove Authorization, Bearer, cookie, tokens, chaves sb_secret_/AIza, email, CPF e telefone.
 */
export function sanitizeWorkerLogText(input, maxLength = 400) {
  return sanitizeTelemetryText(input, maxLength)
    .replace(/\bcookie\s*[:=]\s*[^;\n]+/gi, 'cookie=[redacted]')
    .slice(0, maxLength);
}

export function sanitizeTelemetryRoute(route, maxLength = 120) {
  const raw = boundedTelemetryString(route, '/', maxLength * 4).split(/[?#]/, 1)[0] || '/';
  let pathname;
  try {
    pathname = new URL(raw, 'https://fluentbridge.local').pathname || '/';
  } catch {
    pathname = raw.split(/[?#]/, 1)[0] || '/';
  }
  return sanitizeTelemetryText(pathname, maxLength).split(/[?#]/, 1)[0].slice(0, maxLength);
}
