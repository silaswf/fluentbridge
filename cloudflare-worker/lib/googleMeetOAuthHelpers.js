/**
 * @file cloudflare-worker/lib/googleMeetOAuthHelpers.js
 * @description Helpers puros e de resposta HTML extraídos de routes/googleMeet.js (ARQ-NEW-02 / Ciclo 12): validação de origin allowlist, redirect URI, checagem de config OAuth e HTML seguro de callback.
 * @exports DEFAULT_APP_ORIGIN, isAllowedAppOrigin, resolveAllowedAppOrigin, hasOAuthConfig, getRedirectUri, renderCallbackHtml
 */
import { CORS_HEADERS } from './http.js';

export const DEFAULT_APP_ORIGIN = 'https://fluentbridge.pages.dev';

export function isAllowedAppOrigin(rawOrigin, env) {
  const candidate = String(rawOrigin || '').trim();
  if (!candidate) return false;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === 'https:' &&
      (host === 'fluentbridge.pages.dev' || host.endsWith('.fluentbridge.pages.dev'))
    ) {
      return true;
    }
    if (
      (host === 'localhost' || host === '127.0.0.1') &&
      (parsed.protocol === 'http:' || parsed.protocol === 'https:')
    ) {
      return true;
    }
    const extraOrigin = String(env?.ALLOWED_APP_ORIGIN || '').trim();
    if (extraOrigin && parsed.origin === extraOrigin) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function resolveAllowedAppOrigin(rawOrigin, env) {
  if (isAllowedAppOrigin(rawOrigin, env)) {
    return new URL(String(rawOrigin).trim()).origin;
  }
  const extraOrigin = String(env?.ALLOWED_APP_ORIGIN || '').trim();
  if (extraOrigin && isAllowedAppOrigin(extraOrigin, env)) {
    return new URL(extraOrigin).origin;
  }
  return DEFAULT_APP_ORIGIN;
}

export function hasOAuthConfig(env) {
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

export function getRedirectUri(request) {
  return `${new URL(request.url).origin}/api/google-meet/callback`;
}

export function renderCallbackHtml(payload, heading, message, opts = {}) {
  const deepLinkState = opts.ok ? 'connected' : 'error';
  const deepLink = opts.native
    ? `com.fluentbridge.app://auth-callback?gcal=${deepLinkState}`
    : '';
  const intentLink = opts.native
    ? `intent://auth-callback?gcal=${deepLinkState}#Intent;scheme=com.fluentbridge.app;package=com.fluentbridge.app;end`
    : '';
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  const safeTargetOrigin = JSON.stringify(opts.targetOrigin || DEFAULT_APP_ORIGIN);
  const safeHeading = String(heading).replace(/[<>&]/g, '');
  const safeMessage = String(message).replace(/[<>&]/g, '');
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>FluentBridge Google Meet Auth</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #f8fafc; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 24px; }
    .card { max-width: 420px; width: 100%; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 24px; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,.35); }
    h1 { font-size: 1.2rem; margin: 0 0 8px; }
    p { font-size: 0.95rem; color: #cbd5e1; margin: 0 0 18px; line-height: 1.5; }
    button { background: #3b82f6; color: #fff; border: 0; border-radius: 10px; padding: 10px 18px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h1>${safeHeading}</h1>
    <p>${safeMessage}</p>
    ${deepLink ? `<p><a href="${deepLink}" data-testid="fb-back-to-app" style="color:#93c5fd;font-weight:700">Voltar ao FluentBridge</a></p>` : ''}
    <button onclick="window.close()">Close window</button>
  </div>
  <script>
    (function () {
      var data = ${safeJson};
      var targetOrigin = ${safeTargetOrigin};
      try {
        if (window.opener && !window.opener.closed && targetOrigin) {
          window.opener.postMessage(data, targetOrigin);
        }
      } catch (_) {}
      var deepLink = ${JSON.stringify(deepLink)};
      var intentLink = ${JSON.stringify(intentLink)};
      var isAndroid = /Android/i.test(navigator.userAgent || '');
      if (deepLink) {
        setTimeout(function () {
          try {
            window.location.href = isAndroid && intentLink ? intentLink : deepLink;
          } catch (_) {}
          setTimeout(function () {
            try { window.location.href = deepLink; } catch (_) {}
          }, 700);
        }, 600);
      }
      setTimeout(function () {
        try {
          if (window.opener && !window.opener.closed) window.close();
        } catch (_) {}
      }, 1500);
    })();
  </script>
</body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}
