/**
 * @file src/utils/googleMeetClient.ts
 * @description Cliente HTTP com timeout de 12s e fallback seguro para integração com Google Meet e Google Calendar via backend FluentBridge.
 * @exports GoogleMeetStatusResult, GoogleMeetAuthUrlResult, GoogleMeetDisconnectResult, GoogleMeetEventPayload, GoogleMeetUpdatePayload, GoogleMeetEventResult, GoogleMeetDeleteResult, fetchGoogleMeetStatus, getGoogleMeetAuthUrl, disconnectGoogleMeet, createGoogleMeetCalendarEvent, updateGoogleMeetCalendarEvent, deleteGoogleMeetCalendarEvent
 */
import { Capacitor } from '@capacitor/core';
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { fetchWorkerWithAuth } from './workerApiClient';

const REQUEST_TIMEOUT_MS = 12000;
const QUICK_MEET_URL = 'https://meet.google.com/new';

async function buildAuthHeaders(extra: Record<string, string> = {}): Promise<Record<string, string>> {
  return { ...extra };
}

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
      /** Rótulo exibido: conta Google autorizada quando conhecida. */
      email?: string;
      /** E-mail real da conta Google que autorizou o Calendar (pode diferir do login do app). */
      googleEmail?: string;
      /** E-mail da conta do painel (Supabase) dona da conexão — chave estável de persistência. */
      accountEmail?: string;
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
  userEmail?: string;
}

export type GoogleMeetDisconnectResult =
  | {
      ok: true;
      disconnected: true;
    }
  | {
      ok: false;
      error?: string;
    };

export interface GoogleMeetUpdatePayload extends Partial<GoogleMeetEventPayload> {
  eventId: string;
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

export type GoogleMeetDeleteResult =
  | {
      ok: true;
      deleted: true;
      eventId: string;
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
    const res = await fetchWorkerWithAuth(url, {
      ...init,
      signal: controller.signal,
    });
    if (!res) {
      return new Response(JSON.stringify({ ok: false, reason: 'auth_required' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return res;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchGoogleMeetStatus(
  baseUrl: string = DEFAULT_BACKEND_API_URL,
  userEmail?: string
): Promise<GoogleMeetStatusResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!cleanBase) {
    return buildFallback('backend_url_missing');
  }

  const query = userEmail?.trim()
    ? `?userEmail=${encodeURIComponent(userEmail.trim().toLowerCase())}`
    : '';

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/status${query}`, {
      method: 'GET',
      headers: await buildAuthHeaders({ Accept: 'application/json' }),
    });
    if (res.status === 401) {
      return buildFallback('auth_required');
    }
    if (!res.ok) {
      return buildFallback(`http_${res.status}`);
    }
    const data = (await res.json()) as {
      configured?: boolean;
      oauthConfigured?: boolean;
      connected?: boolean;
      hasServiceRefreshToken?: boolean;
      email?: string;
      googleEmail?: string;
      accountEmail?: string;
    };
    const isConfigured = data.oauthConfigured ?? data.configured;
    if (isConfigured === false) {
      return buildFallback('oauth_not_configured');
    }
    return {
      ok: true,
      configured: Boolean(isConfigured ?? true),
      // `hasServiceRefreshToken` (conta de serviço) é sempre `false` no modo OAuth por usuário.
      // Usar `??` aqui fazia `false ?? true` virar `false`, escondendo conexões válidas (bug do Android).
      connected: Boolean(data.connected || data.hasServiceRefreshToken),
      email: data.email ?? data.googleEmail,
      googleEmail: data.googleEmail,
      accountEmail: data.accountEmail,
      fallbackRequired: false,
    };
  } catch (err) {
    return buildFallback(err instanceof Error ? err.message : 'network_error');
  }
}

export async function getGoogleMeetAuthUrl(
  baseUrl: string = DEFAULT_BACKEND_API_URL,
  userEmail?: string
): Promise<GoogleMeetAuthUrlResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!cleanBase) {
    return buildFallback('backend_url_missing');
  }

  const params = new URLSearchParams();
  if (userEmail?.trim()) params.set('userEmail', userEmail.trim().toLowerCase());
  if (Capacitor.isNativePlatform()) {
    params.set('native', '1');
  } else if (typeof window !== 'undefined' && window.location?.origin) {
    params.set('origin', window.location.origin);
  }
  const query = params.toString() ? `?${params.toString()}` : '';

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/auth-url${query}`, {
      method: 'GET',
      headers: await buildAuthHeaders({ Accept: 'application/json' }),
    });
    if (res.status === 401) {
      return buildFallback('auth_required');
    }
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
      headers: await buildAuthHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
      }),
      body: JSON.stringify({
        ...payload,
        title: payload.summary,
        scheduledAt: payload.startIso,
        attendees: payload.attendeeEmails,
      }),
    });
    if (res.status === 401) {
      return buildFallback('auth_required');
    }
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

export async function updateGoogleMeetCalendarEvent(
  payload: GoogleMeetUpdatePayload,
  baseUrl: string = DEFAULT_BACKEND_API_URL
): Promise<GoogleMeetEventResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!cleanBase) {
    return buildFallback('backend_url_missing');
  }

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/update-event`, {
      method: 'PATCH',
      headers: await buildAuthHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
      }),
      body: JSON.stringify({
        ...payload,
        ...(payload.summary ? { title: payload.summary } : {}),
        ...(payload.startIso ? { scheduledAt: payload.startIso } : {}),
        ...(payload.attendeeEmails ? { attendees: payload.attendeeEmails } : {}),
      }),
    });
    if (res.status === 401) {
      return buildFallback('auth_required');
    }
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
      eventId: data.eventId ?? payload.eventId,
      meetUrl: resolvedMeetUrl,
      htmlLink: data.calendarEventUrl ?? data.htmlLink ?? undefined,
      fallbackRequired: false,
    };
  } catch (err) {
    return buildFallback(err instanceof Error ? err.message : 'network_error');
  }
}

export async function disconnectGoogleMeet(
  userEmail: string = '',
  baseUrl: string = DEFAULT_BACKEND_API_URL
): Promise<GoogleMeetDisconnectResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanEmail = userEmail.trim().toLowerCase();
  if (!cleanBase) {
    return { ok: false, error: 'missing_params' };
  }

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/disconnect`, {
      method: 'POST',
      headers: await buildAuthHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
      }),
      body: JSON.stringify(cleanEmail ? { userEmail: cleanEmail } : {}),
    });
    if (res.status === 401) {
      return { ok: false, error: 'auth_required' };
    }
    if (!res.ok) {
      return { ok: false, error: `http_${res.status}` };
    }
    return { ok: true, disconnected: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'network_error' };
  }
}

export async function deleteGoogleMeetCalendarEvent(
  eventId: string,
  accessToken?: string,
  baseUrl: string = DEFAULT_BACKEND_API_URL,
  userEmail?: string
): Promise<GoogleMeetDeleteResult> {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  if (!cleanBase) {
    return buildFallback('backend_url_missing');
  }

  try {
    const res = await fetchWithTimeout(`${cleanBase}/api/google-meet/delete-event`, {
      method: 'DELETE',
      headers: await buildAuthHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
      }),
      body: JSON.stringify({
        eventId,
        ...(accessToken ? { accessToken } : {}),
        ...(userEmail ? { userEmail: userEmail.trim().toLowerCase() } : {}),
      }),
    });
    if (res.status === 401) {
      return buildFallback('auth_required');
    }
    if (!res.ok) {
      return buildFallback(`http_${res.status}`);
    }
    const data = (await res.json()) as {
      ok?: boolean;
      deleted?: boolean;
      eventId?: string;
      reason?: string;
    };
    if (data.ok === false) {
      return buildFallback(data.reason || 'delete_failed');
    }
    return {
      ok: true,
      deleted: true,
      eventId: data.eventId ?? eventId,
      fallbackRequired: false,
    };
  } catch (err) {
    return buildFallback(err instanceof Error ? err.message : 'network_error');
  }
}
