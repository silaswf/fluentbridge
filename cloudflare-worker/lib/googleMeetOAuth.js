/**
 * @file cloudflare-worker/lib/googleMeetOAuth.js
 * @description Helpers de troca de código, refresh e resolução de access token OAuth 2.0 do Google Meet/Calendar (extraído de googleMeet.js).
 * @exports GOOGLE_TOKEN_URL, exchangeAuthCode, refreshGoogleRefreshToken, refreshServiceAccessToken, resolveAccessToken
 */
import { hasOAuthConfig } from './googleMeetOAuthHelpers.js';
import { normalizeIdentity } from './googleMeetCrypto.js';
import {
  deleteStoredUserOAuth,
  loadStoredUserOAuth,
  saveStoredUserOAuth,
} from './googleMeetStorage.js';

export const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';

export async function exchangeAuthCode(code, env, redirectUri) {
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

export async function refreshGoogleRefreshToken(refreshToken, env) {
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

export async function refreshServiceAccessToken(env) {
  const res = await refreshGoogleRefreshToken(env.GOOGLE_REFRESH_TOKEN, env);
  return res.ok ? res.accessToken : null;
}

export async function resolveAccessToken(
  env,
  { accessToken, userId = '', userEmail = '', forceRefresh = false, allowServiceFallback = false },
) {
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

  if (allowServiceFallback) {
    const serviceToken = await refreshServiceAccessToken(env);
    if (serviceToken) {
      return { accessToken: serviceToken, source: 'service_oauth', revoked: false };
    }
  }

  return { accessToken: '', source: 'none', revoked: false };
}
