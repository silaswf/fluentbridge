/**
 * @file cloudflare-worker/routes/googleMeet.js
 * @description Rotas OAuth 2.0, Google Calendar/Meet API v3 (/api/google-meet/status, /auth-url, /callback, /create-event, /update-event, /delete-event) e webhook (/api/google-meet/webhook) com log em R2 e degradação graciosa quando OAuth não estiver configurado.
 * @exports handleGoogleMeetRequest
 */
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_CALENDAR_EVENTS_BASE = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
const GOOGLE_CALENDAR_EVENTS_URL = `${GOOGLE_CALENDAR_EVENTS_BASE}?conferenceDataVersion=1`;
const CALENDAR_SCOPE = 'https://www.googleapis.com/auth/calendar.events';
const QUICK_MEET_URL = 'https://meet.google.com/new';
const WEBHOOK_LOG_KEY = 'calendar/webhook-events.json';

function hasOAuthConfig(env) {
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
}

function getRedirectUri(request) {
  return `${new URL(request.url).origin}/api/google-meet/callback`;
}

function renderCallbackHtml(payload, heading, message) {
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

async function refreshServiceAccessToken(env) {
  if (!hasOAuthConfig(env) || !env.GOOGLE_REFRESH_TOKEN) {
    return null;
  }
  const body = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    client_secret: env.GOOGLE_CLIENT_SECRET,
    refresh_token: env.GOOGLE_REFRESH_TOKEN,
    grant_type: 'refresh_token',
  });
  try {
    const res = await fetch(GOOGLE_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    if (!res.ok) return null;
    const data = await res.json().catch(() => ({}));
    return data.access_token || null;
  } catch {
    return null;
  }
}

export async function handleGoogleMeetRequest(request, env, path) {
  const redirectUri = getRedirectUri(request);
  const oauthConfigured = hasOAuthConfig(env);
  const hasServiceRefreshToken = Boolean(env.GOOGLE_REFRESH_TOKEN);

  if (path === '/api/google-meet/status') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    const mode = oauthConfigured
      ? hasServiceRefreshToken
        ? 'service_oauth'
        : 'user_oauth'
      : 'quick_meet_fallback';
    return jsonResponse({
      ok: true,
      oauthConfigured,
      configured: oauthConfigured,
      hasServiceRefreshToken,
      connected: hasServiceRefreshToken,
      redirectUri,
      mode,
    });
  }

  if (path === '/api/google-meet/auth-url') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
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
    const state = reqUrl.searchParams.get('state');
    if (state) authUrl.searchParams.set('state', state);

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

    if (error || !code || !oauthConfigured) {
      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: false,
          accessToken: null,
          expiresIn: 0,
          hasRefreshToken: false,
          error: error || (!oauthConfigured ? 'oauth_not_configured' : 'missing_code'),
        },
        'Google Meet authorization failed',
        'Authorization could not be completed. You may close this window and use Quick Meet instead.',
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
            error: data.error_description || data.error || 'token_exchange_failed',
          },
          'Google Meet authorization failed',
          'Could not exchange the authorization code for an access token. Please try again.',
        );
      }
      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: true,
          accessToken: data.access_token,
          expiresIn: Number(data.expires_in || 3600),
          hasRefreshToken: Boolean(data.refresh_token),
        },
        'Google Meet connected',
        'Your Google Calendar session is ready. This window will close automatically.',
      );
    } catch {
      return renderCallbackHtml(
        {
          type: 'fb_google_meet_auth',
          ok: false,
          accessToken: null,
          expiresIn: 0,
          hasRefreshToken: false,
          error: 'token_exchange_exception',
        },
        'Google Meet authorization failed',
        'An unexpected error occurred while connecting to Google. Please try again.',
      );
    }
  }

  if (path === '/api/google-meet/create-event' || path === '/api/google-meet/events') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }
    let body = {};
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    let accessToken = typeof body.accessToken === 'string' ? body.accessToken.trim() : '';
    if (!accessToken) {
      accessToken = (await refreshServiceAccessToken(env)) || '';
    }

    if (!oauthConfigured || !accessToken) {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'oauth_not_configured',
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
      const res = await fetch(GOOGLE_CALENDAR_EVENTS_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(eventPayload),
      });

      if (!res.ok) {
        return jsonResponse(
          {
            ok: false,
            fallbackRequired: true,
            reason: 'calendar_api_error',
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

    let accessToken = typeof body.accessToken === 'string' ? body.accessToken.trim() : '';
    if (!accessToken) {
      accessToken = (await refreshServiceAccessToken(env)) || '';
    }

    if (!oauthConfigured || !accessToken) {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'oauth_not_configured',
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
      const res = await fetch(
        `${GOOGLE_CALENDAR_EVENTS_BASE}/${encodeURIComponent(eventId)}?conferenceDataVersion=1`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(patchPayload),
        },
      );

      if (!res.ok) {
        return jsonResponse(
          {
            ok: false,
            fallbackRequired: true,
            reason: 'calendar_api_error',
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

    const authHeader = request.headers.get('Authorization') || '';
    const bearerToken = authHeader.toLowerCase().startsWith('bearer ')
      ? authHeader.slice(7).trim()
      : '';
    let accessToken =
      (typeof body.accessToken === 'string' ? body.accessToken.trim() : '') ||
      bearerToken;
    if (!accessToken) {
      accessToken = (await refreshServiceAccessToken(env)) || '';
    }

    if (!oauthConfigured || !accessToken) {
      return jsonResponse(
        {
          ok: false,
          fallbackRequired: true,
          reason: 'oauth_not_configured',
          quickMeetUrl: QUICK_MEET_URL,
        },
        200,
      );
    }

    try {
      const res = await fetch(`${GOOGLE_CALENDAR_EVENTS_BASE}/${encodeURIComponent(eventId)}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      if (!res.ok && res.status !== 204 && res.status !== 410) {
        return jsonResponse(
          {
            ok: false,
            fallbackRequired: true,
            reason: 'calendar_api_error',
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

    const bucket = env?.MEDIA_BUCKET || env?.R2_BUCKET || env?.FLUENTBRIDGE_R2 || null;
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
