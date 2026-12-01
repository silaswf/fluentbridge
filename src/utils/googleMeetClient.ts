/**
 * @file src/utils/googleMeetClient.ts
 * @description Cliente HTTP com timeout de 12s e fallback seguro para integração com Google Meet e Google Calendar via backend FluentBridge.
 * @exports GoogleMeetStatusResult, GoogleMeetAuthUrlResult, GoogleMeetEventPayload, GoogleMeetEventResult, fetchGoogleMeetStatus, getGoogleMeetAuthUrl, createGoogleMeetCalendarEvent
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';

const REQUEST_TIMEOUT_MS = 12000;
const QUICK_MEET_URL = 'https://meet.google.com/new';

export interface GoogleMeetFallback {
  ok: false;
  fallbackRequired: true;
  quickMeetUrl: string;
  reason?: string;
}

export type GoogleMeetStatusResult =
  | {
      ok: true;
      configured: boolean;
      connected: boolean;
      email?: string;
      fallbackRequired: false;
    }
  | GoogleMeetFallback;

export type GoogleMeetAuthUrlResult =
  | {
      ok: true;
      authUrl: string;
      fallbackRequired: false;
    }
  | GoogleMeetFallback;

export interface GoogleMeetEventPayload {
  summary: string;
  startIso: string;
  endIso: string;
  description?: string;
  attendeeEmails?: string[];
  timeZone?: string;
  accessToken?: string;
}

export type GoogleMeetEventResult =
  | {
      ok: true;
      eventId: string;
      meetUrl: string;
      htmlLink?: string;
      fallbackRequired: false;
    }
  | GoogleMeetFallback;

function buildFallback(reason?: string): GoogleMeetFallback {
  return {
    ok: false,
    fallbackRequired: true,
    quickMeetUrl: QUICK_MEET_URL,
    ...(reason ? { reason } : {}),
  };
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit = {}
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchGoogleMeetStatus(
  baseUrl: string = DEFAULT_BACKEND_API_URL
): Promise<GoogleMeetStatusResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!cleanBase) {
    return buildFallback('backend_url_missing');
  }

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/status`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      return buildFallback(`http_${res.status}`);
    }
    const data = (await res.json()) as {
      configured?: boolean;
      oauthConfigured?: boolean;
      connected?: boolean;
      hasServiceRefreshToken?: boolean;
      email?: string;
    };
    const isConfigured = data.oauthConfigured ?? data.configured;
    if (isConfigured === false) {
      return buildFallback('oauth_not_configured');
    }
    return {
      ok: true,
      configured: Boolean(isConfigured ?? true),
      connected: Boolean(data.hasServiceRefreshToken ?? data.connected),
      email: data.email,
      fallbackRequired: false,
    };
  } catch (err) {
    return buildFallback(err instanceof Error ? err.message : 'network_error');
  }
}

export async function getGoogleMeetAuthUrl(
  baseUrl: string = DEFAULT_BACKEND_API_URL
): Promise<GoogleMeetAuthUrlResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!cleanBase) {
    return buildFallback('backend_url_missing');
  }

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/auth-url`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      return buildFallback(`http_${res.status}`);
    }
    const data = (await res.json()) as { authUrl?: string; configured?: boolean };
    if (data.configured === false || !data.authUrl) {
      return buildFallback('oauth_not_configured');
    }
    return {
      ok: true,
      authUrl: data.authUrl,
      fallbackRequired: false,
    };
  } catch (err) {
    return buildFallback(err instanceof Error ? err.message : 'network_error');
  }
}

export async function createGoogleMeetCalendarEvent(
  payload: GoogleMeetEventPayload,
  baseUrl: string = DEFAULT_BACKEND_API_URL
): Promise<GoogleMeetEventResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!cleanBase) {
    return buildFallback('backend_url_missing');
  }

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/create-event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        title: payload.summary,
        scheduledAt: payload.startIso,
        attendees: payload.attendeeEmails,
      }),
    });
    if (!res.ok) {
      return buildFallback(`http_${res.status}`);
    }
    const data = (await res.json()) as {
      ok?: boolean;
      reason?: string;
      eventId?: string;
      meetUrl?: string;
      meetingUrl?: string;
      htmlLink?: string;
      calendarEventUrl?: string | null;
    };
    const resolvedMeetUrl = data.meetingUrl || data.meetUrl;
    if (data.ok === false || !resolvedMeetUrl) {
      return buildFallback(data.reason || 'missing_meet_url');
    }
    return {
      ok: true,
      eventId: data.eventId ?? 'meet-event',
      meetUrl: resolvedMeetUrl,
      htmlLink: data.calendarEventUrl ?? data.htmlLink ?? undefined,
      fallbackRequired: false,
    };
  } catch (err) {
    return buildFallback(err instanceof Error ? err.message : 'network_error');
  }
}
