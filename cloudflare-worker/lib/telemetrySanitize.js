/**
 * @file cloudflare-worker/lib/telemetrySanitize.js
 * @description Sanitização e validação server-side de telemetria/RUM para evitar PII, secrets e query strings.
 * @exports sanitizeTelemetryText, sanitizeTelemetryRoute, boundedTelemetryString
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
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, '[redacted]')
    .replace(/\b(?:\+?\d{2}\s?)?\(?\d{2}\)?\s?\d{4,5}-?\d{4}\b/g, '[redacted]')
    .replace(/\b(api[_-]?key|token|secret|password|authorization|refresh[_-]?token|access[_-]?token)\s*[=:]\s*[^\s,;]+/gi, '$1=[redacted]')
    .replace(/\?[^\s)'"]+/g, '?[redacted]')
    .slice(0, maxLength);
}

export function sanitizeTelemetryRoute(route, maxLength = 120) {
  const raw = boundedTelemetryString(route, '/', maxLength * 4).split(/[?#]/, 1)[0] || '/';
  let pathname = raw;
  try {
    pathname = new URL(raw, 'https://fluentbridge.local').pathname || '/';
  } catch {
    pathname = raw.split(/[?#]/, 1)[0] || '/';
  }
  return sanitizeTelemetryText(pathname, maxLength).split(/[?#]/, 1)[0].slice(0, maxLength);
}
