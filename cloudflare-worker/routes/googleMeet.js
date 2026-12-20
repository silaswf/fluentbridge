/**
 * @file cloudflare-worker/routes/googleMeet.js
 * @description Rotas OAuth 2.0, Google Calendar/Meet API v3 (/api/google-meet/status, /auth-url, /callback, /disconnect, /create-event, /update-event, /delete-event, /reencrypt) e webhook com autenticação JWT obrigatória, persistência criptografada AES-256-GCM versionada em R2 e auto-refresh de token.
 * @exports handleGoogleMeetRequest, reencryptStoredOAuthRecords
 */
import { isAdminAuth } from '../lib/auth.js';
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';
import {
  decodeSignedStateFull,
  encodeSignedState,
  getCryptoSecret,
  getR2Bucket,
  normalizeEmail,
  normalizeIdentity,
  safeEqualText,
} from '../lib/googleMeetCrypto.js';
import {
  deleteStoredUserOAuth,
  loadStoredUserOAuth,
  reencryptStoredOAuthRecords,
  saveStoredUserOAuth,
} from '../lib/googleMeetStorage.js';

export { reencryptStoredOAuthRecords };

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_REVOKE_URL = 'https://oauth2.googleapis.com/revoke';
const GOOGLE_CALENDAR_EVENTS_BASE = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
const GOOGLE_CALENDAR_EVENTS_URL = `${GOOGLE_CALENDAR_EVENTS_BASE}?conferenceDataVersion=1`;
const CALENDAR_SCOPE = 'https://www.googleapis.com/auth/calendar.events';
const QUICK_MEET_URL = 'https://meet.google.com/new';
const WEBHOOK_LOG_KEY = 'calendar/webhook-events.json';
const DEFAULT_APP_ORIGIN = 'https://fluentbridge.pages.dev';

function isAllowedAppOrigin(rawOrigin, env) {
  const candidate = String(rawOrigin || '').trim();
  if (!candidate) return false;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol === 'https:' && (host === 'fluentbridge.pages.dev' || host.endsWith('.fluentbridge.pages.dev'))) {
      return true;
    }
    if ((host === 'localhost' || host === '127.0.0.1') && (parsed.protocol === 'http:' || parsed.protocol === 'https:')) {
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

function resolveAllowedAppOrigin(rawOrigin, env) {
  if (isAllowedAppOrigin(rawOrigin, env)) {
    return new URL(String(rawOrigin).trim()).origin;
  }
  const extraOrigin = String(env?.ALLOWED_APP_ORIGIN || '').trim();
  if (extraOrigin && isAllowedAppOrigin(extraOrigin, env)) {
    return new URL(extraOrigin).origin;
  }
  return DEFAULT_APP_ORIGIN;
}

function hasOAuthConfig(env) {
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

function getRedirectUri(request) {
  return `${new URL(request.url).origin}/api/google-meet/callback`;
}

function renderCallbackHtml(payload, heading, message, opts = {}) {
  const deepLinkState = opts.ok ? 'connected' : 'error';
  const deepLink = opts.native
    ? `com.fluentbridge.app://auth-callback?gcal=${deepLinkState}`
    : '';
  // Chrome no Android pode bloquear a navegação para esquema customizado sem gesto do usuário.
  // `intent://` é o caminho oficial do Chrome para abrir o app instalado; o link direto fica como fallback.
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
          // Um Chrome Custom Tab não pode ser fechado por script; só fechamos popups reais.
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

async function resolveAccessToken(env, { accessToken, userId = '', userEmail = '', forceRefresh = false }) {
  const identity = normalizeIdentity({ userId, email: userEmail });
  if (identity.userId || identity.email) {
    const stored = await loadStoredUserOAuth(env, identity);
    if (stored) {
      if (!forceRefresh && stored.accessToken && Number(stored.expiresAt) > Date.now() + 60_000) {
        return { accessToken: stored.accessToken, source: 'user_r2', revoked: false };
      }
      if (stored.refreshToken) {
        const refreshed = await refreshGoogleRefreshToken(stored.refreshToken, env);
        if (refreshed.ok) {
          await saveStoredUserOAuth(env, identity, {
            ...stored,
            accessToken: refreshed.accessToken,
            expiresAt: Date.now() + Math.max(60, refreshed.expiresIn) * 1000,
            updatedAt: new Date().toISOString(),
          });
          return { accessToken: refreshed.accessToken, source: 'user_r2_refreshed', revoked: false };
        }
        if (refreshed.revoked) {
          await deleteStoredUserOAuth(env, identity);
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

  async function resolveAuthenticatedIdentity() {
    if (!hasVerifier) {
      return {
        ok: false,
        response: jsonResponse(
          { ok: false, error: 'Authentication verifier not configured', reason: 'auth_required' },
          401,
        ),
      };
    }
    const auth = await deps.verifySupabaseJwt(request, env);
    const email = normalizeEmail(auth?.email);
    const userId = typeof auth?.userId === 'string' ? auth.userId.trim() : '';
    if (auth?.authenticated && (email || userId)) {
      return { ok: true, email, userId, verified: true, auth };
    }
    return {
      ok: false,
      response: jsonResponse(
        { ok: false, error: 'Authentication required (valid Supabase JWT)', reason: 'auth_required' },
        401,
      ),
    };
  }

  if (path === '/api/google-meet/status') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedIdentity();
    if (!authCheck.ok) return authCheck.response;
    const identity = {
      userId: authCheck.userId || '',
      email: authCheck.email || '',
    };
    const stored = identity.userId || identity.email ? await loadStoredUserOAuth(env, identity) : null;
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
      // G06: escopo mínimo estrito (apenas calendar.events, sem chamada a oauth2/v3/userinfo).
      email: stored?.userEmail || null,
      googleEmail: null,
      accountEmail: stored?.userEmail || null,
      userId: stored?.userId || null,
      connectedAt: stored?.connectedAt || null,
      redirectUri,
      mode,
    });
  }

  if (path === '/api/google-meet/auth-url') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedIdentity();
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

    const userEmail = authCheck.email || '';
    // Qualquer professor/coordenador autenticado tem a própria identidade (user.id) assinada no state.
    const userId = authCheck.userId || '';
    const appOrigin = resolveAllowedAppOrigin(
      reqUrl.searchParams.get('origin') || request.headers.get('Origin'),
      env,
    );
    const signedState = await encodeSignedState(
      userEmail,
      getCryptoSecret(env),
      reqUrl.searchParams.get('native') === '1',
      userId,
      appOrigin,
    );
    if (signedState) {
      authUrl.searchParams.set('state', signedState);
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
    const rawStateParam = params.get('state');
    const decodedState = await decodeSignedStateFull(rawStateParam, env);
    const userEmail = decodedState.email;
    const userId = decodedState.userId;
    const isNative = decodedState.native;
    const targetOrigin = resolveAllowedAppOrigin(decodedState.origin, env);

    if (!decodedState.valid) {
      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: false,
          accessToken: null,
          expiresIn: 0,
          hasRefreshToken: false,
          persisted: false,
          email: null,
          error: 'invalid_state',
        },
        'Google Meet authorization failed',
        'Invalid or expired authorization state. Please restart the connection from FluentBridge.',
        { native: false, ok: false, targetOrigin },
      );
    }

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
        'Authorization could not be completed. You may close this window and use Quick Meet instead.',
        { native: isNative, ok: false, targetOrigin },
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
          'Could not exchange the authorization code for an access token. Please try again.',
          { native: isNative, ok: false, targetOrigin },
        );
      }

      let persisted = false;
      const identity = { userId, email: userEmail };
      if (userId || userEmail) {
        const existing = await loadStoredUserOAuth(env, identity);
        const refreshToken = data.refresh_token || existing?.refreshToken || '';
        if (refreshToken) {
          const nowIso = new Date().toISOString();
          const expiresAt = Date.now() + Math.max(60, Number(data.expires_in || 3600)) * 1000;
          persisted = await saveStoredUserOAuth(env, identity, {
            userId: userId || existing?.userId || '',
            userEmail: userEmail || existing?.userEmail || '',
            refreshToken,
            accessToken: data.access_token,
            expiresAt,
            scope: typeof data.scope === 'string' ? data.scope : existing?.scope || '',
            connectedAt: existing?.connectedAt || nowIso,
            updatedAt: nowIso,
          });
        }
      }

      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: true,
          accessToken: persisted ? null : data.access_token,
          expiresIn: Number(data.expires_in || 3600),
          hasRefreshToken: Boolean(data.refresh_token),
          persisted,
          email: userEmail || null,
          googleEmail: null,
        },
        'Google Meet connected',
        persisted
          ? 'Your Google Calendar session is permanently saved. This window will close automatically.'
          : 'Your Google Calendar session is ready. This window will close automatically.',
        { native: isNative, ok: true, targetOrigin },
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
        'An unexpected error occurred while connecting to Google. Please try again.',
        { native: isNative, ok: false, targetOrigin },
      );
    }
  }

  if (path === '/api/google-meet/disconnect') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedIdentity();
    if (!authCheck.ok) return authCheck.response;
    try {
      const rawText = await request.text();
      if (rawText) JSON.parse(rawText);
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }
    const identity = {
      userId: authCheck.userId || '',
      email: authCheck.email || '',
    };
    if (!identity.userId && !identity.email) {
      return jsonResponse({ ok: false, error: 'userEmail is required' }, 400);
    }

    let stored;
    let storedReadOk = true;
    try {
      stored = await loadStoredUserOAuth(env, identity, { migrate: false, failOnError: true });
    } catch {
      stored = null;
      storedReadOk = false;
    }
    const tokenToRevoke = stored?.refreshToken || stored?.accessToken || '';
    let remoteRevocationOk = storedReadOk;
    if (tokenToRevoke) {
      try {
        const revocationResponse = await fetch(`${GOOGLE_REVOKE_URL}?token=${encodeURIComponent(tokenToRevoke)}`, {
          method: 'POST',
        });
        remoteRevocationOk = revocationResponse.ok;
      } catch {
        remoteRevocationOk = false;
      }
    }

    // Local cleanup is attempted independently; remote revocation is not claimed without evidence.
    let localCleared;
    try {
      localCleared = await deleteStoredUserOAuth(env, identity);
    } catch {
      localCleared = false;
    }

    if (remoteRevocationOk && localCleared) {
      return jsonResponse({
        ok: true,
        disconnected: true,
        revokedRemote: Boolean(tokenToRevoke),
        revocationRequired: Boolean(tokenToRevoke),
        localCleared: true,
        email: identity.email || stored?.userEmail || null,
      });
    }
    return jsonResponse(
      {
        ok: false,
        disconnected: false,
        revokedRemote: Boolean(tokenToRevoke && remoteRevocationOk),
        revocationRequired: Boolean(tokenToRevoke),
        localCleared,
        error: !remoteRevocationOk ? 'remote_revocation_failed' : 'local_cleanup_failed',
      },
      remoteRevocationOk ? 500 : 502,
    );
  }

  if (path === '/api/google-meet/create-event' || path === '/api/google-meet/events') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedIdentity();
    if (!authCheck.ok) return authCheck.response;
    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    const identity = {
      userId: authCheck.userId || '',
      email: authCheck.email || '',
    };
    const userEmail = identity.email;
    let tokenRes = await resolveAccessToken(env, {
      accessToken: body.accessToken,
      userId: identity.userId,
      userEmail: identity.email,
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
        tokenRes = await resolveAccessToken(env, {
          userId: identity.userId,
          userEmail,
          forceRefresh: true,
        });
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
    const authCheck = await resolveAuthenticatedIdentity();
    if (!authCheck.ok) return authCheck.response;
    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    const eventId = typeof body.eventId === 'string' ? body.eventId.trim() : '';
    if (!eventId) {
      return jsonResponse({ ok: false, error: 'eventId is required' }, 400);
    }

    const identity = {
      userId: authCheck.userId || '',
      email: authCheck.email || '',
    };
    const userEmail = identity.email;
    let tokenRes = await resolveAccessToken(env, {
      accessToken: body.accessToken,
      userId: identity.userId,
      userEmail: identity.email,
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
        tokenRes = await resolveAccessToken(env, {
          userId: identity.userId,
          userEmail,
          forceRefresh: true,
        });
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
    const authCheck = await resolveAuthenticatedIdentity();
    if (!authCheck.ok) return authCheck.response;
    const reqUrl = new URL(request.url);
    let body;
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

    const identity = {
      userId: authCheck.userId || '',
      email: authCheck.email || '',
    };
    const userEmail = identity.email;
    let tokenRes = await resolveAccessToken(env, {
      accessToken: typeof body.accessToken === 'string' ? body.accessToken.trim() : '',
      userId: identity.userId,
      userEmail: identity.email,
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
        tokenRes = await resolveAccessToken(env, {
          userId: identity.userId,
          userEmail,
          forceRefresh: true,
        });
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
    const channelId = (request.headers.get('X-Goog-Channel-ID') || '').trim();
    const resourceId = (request.headers.get('X-Goog-Resource-ID') || '').trim();
    const resourceState = (request.headers.get('X-Goog-Resource-State') || '').trim();
    const channelToken = (request.headers.get('X-Goog-Channel-Token') || '').trim();
    const messageNumber = (request.headers.get('X-Goog-Message-Number') || '').trim();
    const resourceUri = (request.headers.get('X-Goog-Resource-URI') || '').trim();

    if (!channelId || !resourceId || !resourceState) {
      return jsonResponse(
        {
          ok: false,
          error: 'Missing required Google Calendar channel headers',
        },
        400,
      );
    }
    if (channelId.length > 512 || resourceId.length > 512 || resourceState.length > 64) {
      return jsonResponse({ ok: false, error: 'Invalid Google Calendar channel header lengths' }, 400);
    }
    if (messageNumber && (!/^\d+$/.test(messageNumber) || messageNumber.length > 32)) {
      return jsonResponse({ ok: false, error: 'Invalid Google Calendar message number' }, 400);
    }
    if (resourceUri) {
      if (resourceUri.length > 2048) return jsonResponse({ ok: false, error: 'Invalid resourceUri' }, 400);
      try {
        if (new URL(resourceUri).protocol !== 'https:') throw new Error('invalid_protocol');
      } catch {
        return jsonResponse({ ok: false, error: 'Invalid resourceUri' }, 400);
      }
    }

    const configuredWebhookToken = String(env?.GOOGLE_WEBHOOK_TOKEN || '').trim();
    if (configuredWebhookToken && !safeEqualText(channelToken, configuredWebhookToken)) {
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

  if (path === '/api/google-meet/reencrypt') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const authCheck = await resolveAuthenticatedIdentity();
    if (!authCheck.ok) return authCheck.response;
    if (!isAdminAuth(authCheck.auth, env)) {
      return jsonResponse(
        { ok: false, error: 'Forbidden: administrator privileges required', reason: 'admin_required' },
        403,
      );
    }
    const body = await request.json().catch(() => ({}));
    const result = await reencryptStoredOAuthRecords(env, body || {});
    return jsonResponse(result, result.status || 200);
  }

  return jsonResponse({ ok: false, error: 'Not found' }, 404);
}
