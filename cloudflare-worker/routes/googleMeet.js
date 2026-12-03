/**
 * @file cloudflare-worker/routes/googleMeet.js
 * @description Rotas OAuth 2.0, Google Calendar/Meet API v3 (/api/google-meet/status, /auth-url, /callback, /disconnect, /create-event, /update-event, /delete-event) e webhook com persistência criptografada AES-256-GCM em R2 e auto-refresh de token.
 * @exports handleGoogleMeetRequest
 */
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_REVOKE_URL = 'https://oauth2.googleapis.com/revoke';
const GOOGLE_CALENDAR_EVENTS_BASE = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
const GOOGLE_CALENDAR_EVENTS_URL = `${GOOGLE_CALENDAR_EVENTS_BASE}?conferenceDataVersion=1`;
const CALENDAR_SCOPE = 'https://www.googleapis.com/auth/calendar.events';
const QUICK_MEET_URL = 'https://meet.google.com/new';
const WEBHOOK_LOG_KEY = 'calendar/webhook-events.json';
const OAUTH_PREFIX = 'calendar/oauth/';

function hasOAuthConfig(env) {
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

function getRedirectUri(request) {
  return `${new URL(request.url).origin}/api/google-meet/callback`;
}

function getR2Bucket(env) {
  return env?.MEDIA_BUCKET || env?.R2_BUCKET || env?.FLUENTBRIDGE_R2 || null;
}

function getCryptoSecret(env) {
  return String(env?.PITR_ENCRYPTION_KEY || env?.GOOGLE_CLIENT_SECRET || '');
}

function normalizeEmail(email) {
  const clean = String(email || '').trim().toLowerCase();
  return clean.includes('@') ? clean : '';
}

function bytesToBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

function bytesToBase64Url(bytes) {
  return bytesToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64url) {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
  return base64ToBytes(padded);
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function deriveAesKey(secret) {
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(secret)));
  return crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

async function encryptJson(obj, secret) {
  const key = await deriveAesKey(secret);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(obj));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
  return {
    v: 1,
    alg: 'AES-GCM',
    iv: bytesToBase64(iv),
    ct: bytesToBase64(new Uint8Array(ct)),
  };
}

async function decryptJson(payload, secret) {
  if (!payload || typeof payload !== 'object' || !payload.iv || !payload.ct) return null;
  const key = await deriveAesKey(secret);
  const iv = base64ToBytes(String(payload.iv));
  const ct = base64ToBytes(String(payload.ct));
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
  return JSON.parse(new TextDecoder().decode(plain));
}

async function signHmac(dataBytes, secret) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(String(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, dataBytes);
  return new Uint8Array(sig);
}

async function encodeSignedState(userEmail, secret, native = false) {
  const clean = normalizeEmail(userEmail);
  if (!clean || !secret) return '';
  const payload = JSON.stringify({ u: clean, n: crypto.randomUUID().slice(0, 8), ...(native ? { p: 'native' } : {}) });
  const payloadBytes = new TextEncoder().encode(payload);
  const sigBytes = await signHmac(payloadBytes, secret);
  return `${bytesToBase64Url(payloadBytes)}.${bytesToBase64Url(sigBytes)}`;
}

async function decodeSignedStateFull(stateStr, secret) {
  const empty = { email: '', native: false };
  const raw = String(stateStr || '').trim();
  if (!raw || !secret || !raw.includes('.')) return empty;
  const [payloadB64, sigB64] = raw.split('.');
  if (!payloadB64 || !sigB64) return empty;
  try {
    const payloadBytes = base64UrlToBytes(payloadB64);
    const sigBytes = base64UrlToBytes(sigB64);
    const expectedSig = await signHmac(payloadBytes, secret);
    if (sigBytes.length !== expectedSig.length) return empty;
    let diff = 0;
    for (let i = 0; i < sigBytes.length; i += 1) {
      diff |= sigBytes[i] ^ expectedSig[i];
    }
    if (diff !== 0) return empty;
    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes));
    return { email: normalizeEmail(parsed?.u), native: parsed?.p === 'native' };
  } catch {
    return empty;
  }
}

async function decodeSignedState(stateStr, secret) {
  return (await decodeSignedStateFull(stateStr, secret)).email;
}

async function getOAuthStorageKey(userEmail) {
  const clean = normalizeEmail(userEmail);
  if (!clean) return '';
  const hash = await sha256Hex(clean);
  return `${OAUTH_PREFIX}${hash}.enc.json`;
}

async function loadStoredUserOAuth(env, userEmail) {
  const bucket = getR2Bucket(env);
  const secret = getCryptoSecret(env);
  const key = await getOAuthStorageKey(userEmail);
  if (!bucket || !secret || !key) return null;
  try {
    const obj = await bucket.get(key);
    if (!obj) return null;
    const raw = await obj.json().catch(() => null);
    if (!raw) return null;
    const decrypted = await decryptJson(raw, secret);
    if (!decrypted || !decrypted.refreshToken) return null;
    return decrypted;
  } catch {
    return null;
  }
}

async function saveStoredUserOAuth(env, userEmail, record) {
  const bucket = getR2Bucket(env);
  const secret = getCryptoSecret(env);
  const key = await getOAuthStorageKey(userEmail);
  if (!bucket || !secret || !key) return false;
  try {
    const encrypted = await encryptJson(record, secret);
    await bucket.put(key, JSON.stringify(encrypted), {
      httpMetadata: { contentType: 'application/json' },
    });
    return true;
  } catch {
    return false;
  }
}

async function deleteStoredUserOAuth(env, userEmail) {
  const bucket = getR2Bucket(env);
  const key = await getOAuthStorageKey(userEmail);
  if (!bucket || !key) return false;
  try {
    await bucket.delete(key);
    return true;
  } catch {
    return false;
  }
}

function renderCallbackHtml(payload, heading, message, opts = {}) {
  const deepLink = opts.native
    ? `com.fluentbridge.app://auth-callback?gcal=${opts.ok ? 'connected' : 'error'}`
    : '';
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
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
    ${deepLink ? `<p><a href="${deepLink}" style="color:#93c5fd;font-weight:700">Voltar ao FluentBridge</a></p>` : ''}
    <button onclick="window.close()">Close window</button>
  </div>
  <script>
    (function () {
      var data = ${safeJson};
      try {
        if (window.opener && !window.opener.closed) {
          window.opener.postMessage(data, '*');
        }
      } catch (_) {}
      ${deepLink ? `setTimeout(function () { window.location.href = '${deepLink}'; }, 900);` : ''}
      setTimeout(function () {
        try { window.close(); } catch (_) {}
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

async function exchangeAuthCode(code, env, redirectUri) {
  const body = new URLSearchParams({
    code,
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_CLIENT_SECRET,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
  });
  const res = await fetch(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok && Boolean(data.access_token), data };
}

async function refreshGoogleRefreshToken(refreshToken, env) {
  if (!hasOAuthConfig(env) || !refreshToken) {
    return { ok: false, accessToken: '', expiresIn: 0, revoked: false };
  }
  const body = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_CLIENT_SECRET,
    refresh_token: refreshToken,
    grant_type: 'refresh_token',
  });
  try {
    const res = await fetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.access_token) {
      return {
        ok: true,
        accessToken: data.access_token,
        expiresIn: Number(data.expires_in || 3600),
        revoked: false,
      };
    }
    const revoked = data?.error === 'invalid_grant';
    return { ok: false, accessToken: '', expiresIn: 0, revoked };
  } catch {
    return { ok: false, accessToken: '', expiresIn: 0, revoked: false };
  }
}

async function refreshServiceAccessToken(env) {
  const res = await refreshGoogleRefreshToken(env.GOOGLE_REFRESH_TOKEN, env);
  return res.ok ? res.accessToken : null;
}

async function resolveAccessToken(env, { accessToken, userEmail, forceRefresh = false }) {
  const cleanEmail = normalizeEmail(userEmail);
  if (cleanEmail) {
    const stored = await loadStoredUserOAuth(env, cleanEmail);
    if (stored) {
      if (!forceRefresh && stored.accessToken && Number(stored.expiresAt) > Date.now() + 60_000) {
        return { accessToken: stored.accessToken, source: 'user_r2', revoked: false };
      }
      if (stored.refreshToken) {
        const refreshed = await refreshGoogleRefreshToken(stored.refreshToken, env);
        if (refreshed.ok) {
          await saveStoredUserOAuth(env, cleanEmail, {
            ...stored,
            accessToken: refreshed.accessToken,
            expiresAt: Date.now() + Math.max(60, refreshed.expiresIn) * 1000,
            updatedAt: new Date().toISOString(),
          });
          return { accessToken: refreshed.accessToken, source: 'user_r2_refreshed', revoked: false };
        }
        if (refreshed.revoked) {
          await deleteStoredUserOAuth(env, cleanEmail);
          return { accessToken: '', source: 'revoked', revoked: true };
        }
      }
    }
  }

  const trimmedClient = typeof accessToken === 'string' ? accessToken.trim() : '';
  if (trimmedClient && !forceRefresh) {
    return { accessToken: trimmedClient, source: 'client_token', revoked: false };
  }

  const serviceToken = await refreshServiceAccessToken(env);
  if (serviceToken) {
    return { accessToken: serviceToken, source: 'service_oauth', revoked: false };
  }

  return { accessToken: '', source: 'none', revoked: false };
}

export async function handleGoogleMeetRequest(request, env, path, deps = {}) {
  const redirectUri = getRedirectUri(request);
  const oauthConfigured = hasOAuthConfig(env);
  const hasServiceRefreshToken = Boolean(env.GOOGLE_REFRESH_TOKEN);
  const hasVerifier = typeof deps?.verifySupabaseJwt === 'function';
  // Modo "hybrid" (padrão, igual ao restante do Worker): JWT válido tem precedência e blinda o e-mail;
  // sem JWT mantém compatibilidade com clientes antigos. REQUIRE_SUPABASE_JWT=true ativa o modo estrito (401).
  const strictJwt = String(env?.REQUIRE_SUPABASE_JWT || '') === 'true';

  async function resolveAuthenticatedEmail() {
    if (!hasVerifier) return { ok: true, email: null, verified: false };
    const auth = await deps.verifySupabaseJwt(request, env);
    const email = normalizeEmail(auth?.email);
    if (auth?.authenticated && email) return { ok: true, email, verified: true };
    if (strictJwt) {
      return {
        ok: false,
        response: jsonResponse(
          { ok: false, error: 'Authentication required (valid Supabase JWT)', reason: 'auth_required' },
          401,
        ),
      };
    }
    return { ok: true, email: null, verified: false };
  }

  if (path === '/api/google-meet/status') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedEmail();
    if (!authCheck.ok) return authCheck.response;
    const reqUrl = new URL(request.url);
    const userEmail = authCheck.verified ? authCheck.email : normalizeEmail(reqUrl.searchParams.get('userEmail'));
    const stored = userEmail ? await loadStoredUserOAuth(env, userEmail) : null;
    const hasStoredUserToken = Boolean(stored?.refreshToken);
    const connected = Boolean(hasServiceRefreshToken || hasStoredUserToken);
    const mode = oauthConfigured
      ? hasServiceRefreshToken
        ? 'service_oauth'
        : hasStoredUserToken
          ? 'user_oauth_persisted'
          : 'user_oauth'
      : 'quick_meet_fallback';

    return jsonResponse({
      ok: true,
      oauthConfigured,
      configured: oauthConfigured,
      hasServiceRefreshToken,
      hasStoredUserToken,
      connected,
      email: stored?.userEmail || null,
      connectedAt: stored?.connectedAt || null,
      redirectUri,
      mode,
    });
  }

  if (path === '/api/google-meet/auth-url') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedEmail();
    if (!authCheck.ok) return authCheck.response;
    if (!oauthConfigured) {
      return jsonResponse({
        ok: false,
        configured: false,
        redirectUri,
        setupSteps: [
          'Create an OAuth 2.0 Web Client in Google Cloud Console and enable Google Calendar API.',
          `Add ${redirectUri} to Authorized redirect URIs.`,
          'Run `wrangler secret put GOOGLE_CLIENT_ID` and `wrangler secret put GOOGLE_CLIENT_SECRET`.',
          'Optionally set `GOOGLE_REFRESH_TOKEN` for headless service-account event creation.',
        ],
      });
    }
    const reqUrl = new URL(request.url);
    const authUrl = new URL(GOOGLE_AUTH_URL);
    authUrl.searchParams.set('client_id', env.GOOGLE_CLIENT_ID);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('scope', CALENDAR_SCOPE);
    authUrl.searchParams.set('access_type', 'offline');
    authUrl.searchParams.set('prompt', 'consent');

    const userEmail = authCheck.verified ? authCheck.email : normalizeEmail(reqUrl.searchParams.get('userEmail'));
    const signedState = userEmail
      ? await encodeSignedState(userEmail, getCryptoSecret(env), reqUrl.searchParams.get('native') === '1')
      : '';
    const rawState = reqUrl.searchParams.get('state');
    if (signedState) {
      authUrl.searchParams.set('state', signedState);
    } else if (rawState) {
      authUrl.searchParams.set('state', rawState);
    }

    return jsonResponse({
      ok: true,
      configured: true,
      authUrl: authUrl.toString(),
      redirectUri,
    });
  }

  if (path === '/api/google-meet/callback') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const params = new URL(request.url).searchParams;
    const error = params.get('error');
    const code = params.get('code');
    const decodedState = await decodeSignedStateFull(params.get('state'), getCryptoSecret(env));
    const userEmail = decodedState.email;
    const isNative = decodedState.native;

    if (error || !code || !oauthConfigured) {
      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: false,
          accessToken: null,
          expiresIn: 0,
          hasRefreshToken: false,
          persisted: false,
          email: userEmail || null,
          error: error || (!oauthConfigured ? 'oauth_not_configured' : 'missing_code'),
        },
        'Google Meet authorization failed',
        'Authorization could not be completed. You may close this window and use Quick Meet instead.', { native: isNative, ok: false }
      );
    }

    try {
      const { ok, data } = await exchangeAuthCode(code, env, redirectUri);
      if (!ok) {
        return renderCallbackHtml(
          {
            type: 'fb_google_meet_auth',
            ok: false,
            accessToken: null,
            expiresIn: 0,
            hasRefreshToken: false,
            persisted: false,
            email: userEmail || null,
            error: data.error_description || data.error || 'token_exchange_failed',
          },
          'Google Meet authorization failed',
          'Could not exchange the authorization code for an access token. Please try again.', { native: isNative, ok: false }
        );
      }

      let persisted = false;
      if (userEmail) {
        const existing = await loadStoredUserOAuth(env, userEmail);
        const refreshToken = data.refresh_token || existing?.refreshToken || '';
        if (refreshToken) {
          const nowIso = new Date().toISOString();
          const expiresAt = Date.now() + Math.max(60, Number(data.expires_in || 3600)) * 1000;
          persisted = await saveStoredUserOAuth(env, userEmail, {
            userEmail,
            refreshToken,
            accessToken: data.access_token,
            expiresAt,
            connectedAt: existing?.connectedAt || nowIso,
            updatedAt: nowIso,
          });
        }
      }

      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: true,
          accessToken: data.access_token,
          expiresIn: Number(data.expires_in || 3600),
          hasRefreshToken: Boolean(data.refresh_token),
          persisted,
          email: userEmail || null,
        },
        'Google Meet connected',
        persisted
          ? 'Your Google Calendar session is permanently saved. This window will close automatically.'
          : 'Your Google Calendar session is ready. This window will close automatically.', { native: isNative, ok: true }
      );
    } catch {
      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: false,
          accessToken: null,
          expiresIn: 0,
          hasRefreshToken: false,
          persisted: false,
          email: userEmail || null,
          error: 'token_exchange_exception',
        },
        'Google Meet authorization failed',
        'An unexpected error occurred while connecting to Google. Please try again.', { native: isNative, ok: false }
      );
    }
  }

  if (path === '/api/google-meet/disconnect') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedEmail();
    if (!authCheck.ok) return authCheck.response;
    const reqUrl = new URL(request.url);
    let body = {};
    try {
      const rawText = await request.text();
      if (rawText) body = JSON.parse(rawText);
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }
    const userEmail = authCheck.verified ? authCheck.email : normalizeEmail(body.userEmail || reqUrl.searchParams.get('userEmail'));
    if (!userEmail) {
      return jsonResponse({ ok: false, error: 'userEmail is required' }, 400);
    }
    const stored = await loadStoredUserOAuth(env, userEmail);
    const tokenToRevoke = stored?.refreshToken || stored?.accessToken || '';
    if (tokenToRevoke) {
      await fetch(`${GOOGLE_REVOKE_URL}?token=${encodeURIComponent(tokenToRevoke)}`, {
        method: 'POST',
      }).catch(() => undefined);
    }
    await deleteStoredUserOAuth(env, userEmail);
    return jsonResponse({ ok: true, disconnected: true, email: userEmail });
  }

  if (path === '/api/google-meet/create-event' || path === '/api/google-meet/events') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedEmail();
    if (!authCheck.ok) return authCheck.response;
    let body = {};
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    const userEmail = authCheck.verified ? authCheck.email : normalizeEmail(body.userEmail);
    let tokenRes = await resolveAccessToken(env, {
      accessToken: body.accessToken,
      userEmail,
    });

    if (!oauthConfigured || !tokenRes.accessToken) {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: tokenRes.revoked ? 'token_revoked' : 'oauth_not_configured',
          quickMeetUrl: QUICK_MEET_URL,
        },
        200,
      );
    }

    const rawStart = body.scheduledAt || body.startIso;
    const parsedStart = rawStart ? new Date(rawStart) : new Date(Date.now() + 5 * 60_000);
    const startDate = Number.isNaN(parsedStart.getTime()) ? new Date(Date.now() + 5 * 60_000) : parsedStart;
    const durationMin = Math.min(480, Math.max(15, Number(body.durationMin) || 50));
    const parsedEnd = body.endIso ? new Date(body.endIso) : null;
    const endDate =
      parsedEnd && !Number.isNaN(parsedEnd.getTime()) && parsedEnd.getTime() > startDate.getTime()
        ? parsedEnd
        : new Date(startDate.getTime() + durationMin * 60_000);

    const rawAttendees = Array.isArray(body.attendees)
      ? body.attendees
      : Array.isArray(body.attendeeEmails)
        ? body.attendeeEmails
        : [];
    const attendees = rawAttendees
      .map((item) => (typeof item === 'string' ? item.trim() : String(item?.email || '').trim()))
      .filter((email) => email.includes('@'))
      .slice(0, 20)
      .map((email) => ({ email }));

    const timeZone = typeof body.timeZone === 'string' && body.timeZone.trim() ? body.timeZone.trim() : undefined;
    const eventPayload = {
      summary: String(body.title || body.summary || 'FluentBridge Live Session').slice(0, 200),
      description: String(body.description || 'FluentBridge interactive language session').slice(0, 2000),
      start: timeZone ? { dateTime: startDate.toISOString(), timeZone } : { dateTime: startDate.toISOString() },
      end: timeZone ? { dateTime: endDate.toISOString(), timeZone } : { dateTime: endDate.toISOString() },
      conferenceData: {
        createRequest: {
          requestId: `fb-meet-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          conferenceSolutionKey: { type: 'hangoutsMeet' },
        },
      },
      ...(attendees.length > 0 ? { attendees } : {}),
    };

    try {
      let res = await fetch(GOOGLE_CALENDAR_EVENTS_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${tokenRes.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventPayload),
      });

      if (res.status === 401 && userEmail) {
        tokenRes = await resolveAccessToken(env, { userEmail, forceRefresh: true });
        if (tokenRes.accessToken) {
          res = await fetch(GOOGLE_CALENDAR_EVENTS_URL, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${tokenRes.accessToken}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(eventPayload),
          });
        }
      }

      if (!res.ok) {
        return jsonResponse(
          {
            ok: false,
            fallbackRequired: true,
            reason: tokenRes.revoked ? 'token_revoked' : 'calendar_api_error',
            status: res.status,
            quickMeetUrl: QUICK_MEET_URL,
          },
          200,
        );
      }

      const event = await res.json();
      const videoEntry = event?.conferenceData?.entryPoints?.find((ep) => ep?.entryPointType === 'video')?.uri;
      const meetingUrl = event?.hangoutLink || videoEntry || QUICK_MEET_URL;

      return jsonResponse({
        ok: true,
        meetingUrl,
        meetUrl: meetingUrl,
        calendarEventUrl: event?.htmlLink || null,
        htmlLink: event?.htmlLink || null,
        eventId: event?.id || null,
      });
    } catch {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'calendar_network_error',
          quickMeetUrl: QUICK_MEET_URL,
        },
        200,
      );
    }
  }

  if (path === '/api/google-meet/update-event') {
    if (request.method !== 'PATCH') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedEmail();
    if (!authCheck.ok) return authCheck.response;
    let body = {};
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    const eventId = typeof body.eventId === 'string' ? body.eventId.trim() : '';
    if (!eventId) {
      return jsonResponse({ ok: false, error: 'eventId is required' }, 400);
    }

    const userEmail = authCheck.verified ? authCheck.email : normalizeEmail(body.userEmail);
    let tokenRes = await resolveAccessToken(env, {
      accessToken: body.accessToken,
      userEmail,
    });

    if (!oauthConfigured || !tokenRes.accessToken) {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: tokenRes.revoked ? 'token_revoked' : 'oauth_not_configured',
          quickMeetUrl: QUICK_MEET_URL,
        },
        200,
      );
    }

    const timeZone = typeof body.timeZone === 'string' && body.timeZone.trim() ? body.timeZone.trim() : undefined;
    const patchPayload = {};
    if (body.title || body.summary) {
      patchPayload.summary = String(body.title || body.summary).slice(0, 200);
    }
    if (typeof body.description === 'string') {
      patchPayload.description = body.description.slice(0, 2000);
    }

    const rawStart = body.scheduledAt || body.startIso;
    if (rawStart) {
      const parsedStart = new Date(rawStart);
      if (!Number.isNaN(parsedStart.getTime())) {
        const durationMin = Math.min(480, Math.max(15, Number(body.durationMin) || 50));
        const parsedEnd = body.endIso ? new Date(body.endIso) : null;
        const endDate =
          parsedEnd && !Number.isNaN(parsedEnd.getTime()) && parsedEnd.getTime() > parsedStart.getTime()
            ? parsedEnd
            : new Date(parsedStart.getTime() + durationMin * 60_000);
        patchPayload.start = timeZone
          ? { dateTime: parsedStart.toISOString(), timeZone }
          : { dateTime: parsedStart.toISOString() };
        patchPayload.end = timeZone
          ? { dateTime: endDate.toISOString(), timeZone }
          : { dateTime: endDate.toISOString() };
      }
    }

    const rawAttendees = Array.isArray(body.attendees)
      ? body.attendees
      : Array.isArray(body.attendeeEmails)
        ? body.attendeeEmails
        : null;
    if (rawAttendees) {
      patchPayload.attendees = rawAttendees
        .map((item) => (typeof item === 'string' ? item.trim() : String(item?.email || '').trim()))
        .filter((email) => email.includes('@'))
        .slice(0, 20)
        .map((email) => ({ email }));
    }

    try {
      let res = await fetch(
        `${GOOGLE_CALENDAR_EVENTS_BASE}/${encodeURIComponent(eventId)}?conferenceDataVersion=1`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${tokenRes.accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(patchPayload),
        },
      );

      if (res.status === 401 && userEmail) {
        tokenRes = await resolveAccessToken(env, { userEmail, forceRefresh: true });
        if (tokenRes.accessToken) {
          res = await fetch(
            `${GOOGLE_CALENDAR_EVENTS_BASE}/${encodeURIComponent(eventId)}?conferenceDataVersion=1`,
            {
              method: 'PATCH',
              headers: {
                Authorization: `Bearer ${tokenRes.accessToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(patchPayload),
            },
          );
        }
      }

      if (!res.ok) {
        return jsonResponse(
          {
            ok: false,
            fallbackRequired: true,
            reason: tokenRes.revoked ? 'token_revoked' : 'calendar_api_error',
            status: res.status,
            quickMeetUrl: QUICK_MEET_URL,
          },
          200,
        );
      }

      const event = await res.json();
      const videoEntry = event?.conferenceData?.entryPoints?.find((ep) => ep?.entryPointType === 'video')?.uri;
      const meetingUrl = event?.hangoutLink || videoEntry || QUICK_MEET_URL;

      return jsonResponse({
        ok: true,
        meetingUrl,
        meetUrl: meetingUrl,
        calendarEventUrl: event?.htmlLink || null,
        htmlLink: event?.htmlLink || null,
        eventId: event?.id || eventId,
      });
    } catch {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'calendar_network_error',
          quickMeetUrl: QUICK_MEET_URL,
        },
        200,
      );
    }
  }

  if (path === '/api/google-meet/delete-event') {
    if (request.method !== 'DELETE') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedEmail();
    if (!authCheck.ok) return authCheck.response;
    const reqUrl = new URL(request.url);
    let body = {};
    try {
      const rawText = await request.text();
      if (rawText) body = JSON.parse(rawText);
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    const eventId = (
      (typeof body.eventId === 'string' ? body.eventId : '') ||
      reqUrl.searchParams.get('eventId') ||
      ''
    ).trim();
    if (!eventId) {
      return jsonResponse({ ok: false, error: 'eventId is required' }, 400);
    }

    const userEmail = authCheck.verified ? authCheck.email : normalizeEmail(body.userEmail || reqUrl.searchParams.get('userEmail'));
    let tokenRes = await resolveAccessToken(env, {
      accessToken: typeof body.accessToken === 'string' ? body.accessToken.trim() : '',
      userEmail,
    });

    if (!oauthConfigured || !tokenRes.accessToken) {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: tokenRes.revoked ? 'token_revoked' : 'oauth_not_configured',
          quickMeetUrl: QUICK_MEET_URL,
        },
        200,
      );
    }

    try {
      let res = await fetch(`${GOOGLE_CALENDAR_EVENTS_BASE}/${encodeURIComponent(eventId)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${tokenRes.accessToken}`,
        },
      });

      if (res.status === 401 && userEmail) {
        tokenRes = await resolveAccessToken(env, { userEmail, forceRefresh: true });
        if (tokenRes.accessToken) {
          res = await fetch(`${GOOGLE_CALENDAR_EVENTS_BASE}/${encodeURIComponent(eventId)}`, {
            method: 'DELETE',
            headers: {
              Authorization: `Bearer ${tokenRes.accessToken}`,
            },
          });
        }
      }

      if (!res.ok && res.status !== 204 && res.status !== 410) {
        return jsonResponse(
          {
            ok: false,
            fallbackRequired: true,
            reason: tokenRes.revoked ? 'token_revoked' : 'calendar_api_error',
            status: res.status,
            quickMeetUrl: QUICK_MEET_URL,
          },
          200,
        );
      }
      return jsonResponse({ ok: true, deleted: true, eventId });
    } catch {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'calendar_network_error',
          quickMeetUrl: QUICK_MEET_URL,
        },
        200,
      );
    }
  }

  if (path === '/api/google-meet/webhook') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const channelId = request.headers.get('X-Goog-Channel-ID') || '';
    const resourceId = request.headers.get('X-Goog-Resource-ID') || '';
    const resourceState = request.headers.get('X-Goog-Resource-State') || '';
    const channelToken = request.headers.get('X-Goog-Channel-Token') || '';
    const messageNumber = request.headers.get('X-Goog-Message-Number') || '';
    const resourceUri = request.headers.get('X-Goog-Resource-URI') || '';

    if (!channelId || !resourceId || !resourceState) {
      return jsonResponse(
        {
          ok: false,
          error: 'Missing required Google Calendar channel headers',
        },
        400,
      );
    }

    if (env?.GOOGLE_WEBHOOK_TOKEN && channelToken !== env.GOOGLE_WEBHOOK_TOKEN) {
      return jsonResponse({ ok: false, error: 'Invalid channel token' }, 401);
    }

    const eventEntry = {
      channelId,
      resourceId,
      resourceState,
      messageNumber: messageNumber || null,
      resourceUri: resourceUri || null,
      receivedAt: new Date().toISOString(),
    };

    const bucket = getR2Bucket(env);
    if (bucket) {
      try {
        let existing = [];
        const obj = await bucket.get(WEBHOOK_LOG_KEY);
        if (obj) {
          const parsed = await obj.json().catch(() => []);
          if (Array.isArray(parsed)) existing = parsed;
        }
        existing.push(eventEntry);
        const trimmed = existing.slice(-100);
        await bucket.put(WEBHOOK_LOG_KEY, JSON.stringify(trimmed, null, 2), {
          httpMetadata: { contentType: 'application/json' },
        });
      } catch {
        // Ignore R2 write failure on webhook log
      }
    }

    return jsonResponse({
      ok: true,
      received: true,
      ...eventEntry,
    });
  }

  return jsonResponse({ ok: false, error: 'Not found' }, 404);
}
