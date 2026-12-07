/**
 * @file cloudflare-worker/routes/googleMeet.js
 * @description Rotas OAuth 2.0, Google Calendar/Meet API v3 (/api/google-meet/status, /auth-url, /callback, /disconnect, /create-event, /update-event, /delete-event, /reencrypt) e webhook com autenticação JWT obrigatória, persistência criptografada AES-256-GCM versionada em R2 e auto-refresh de token.
 * @exports handleGoogleMeetRequest, reencryptStoredOAuthRecords
 */
import { isAdminAuth } from '../lib/auth.js';
import {
  computeKeyId,
  decryptWithKeyRing,
  getCandidateDecryptKeys,
  getCryptoKeyRing,
} from '../lib/cryptoKeyring.js';
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';
import { listAllR2Objects } from '../lib/r2Pagination.js';

const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_REVOKE_URL = 'https://oauth2.googleapis.com/revoke';
const GOOGLE_CALENDAR_EVENTS_BASE = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
const GOOGLE_CALENDAR_EVENTS_URL = `${GOOGLE_CALENDAR_EVENTS_BASE}?conferenceDataVersion=1`;
const CALENDAR_SCOPE = 'https://www.googleapis.com/auth/calendar.events';
const QUICK_MEET_URL = 'https://meet.google.com/new';
const WEBHOOK_LOG_KEY = 'calendar/webhook-events.json';
const OAUTH_PREFIX = 'calendar/oauth/';
// Chave primária por `auth.users.id` do Supabase (estável entre dispositivos e modos de login).
// A chave legada por e-mail continua sendo escrita/lida para compatibilidade com APKs antigos.
const OAUTH_USER_PREFIX = 'calendar/oauth/user/';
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

function getR2Bucket(env) {
  return env?.MEDIA_BUCKET || env?.R2_BUCKET || env?.FLUENTBRIDGE_R2 || null;
}

function getCryptoSecret(env) {
  return getCryptoKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '').currentKey;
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

async function encryptJson(obj, secret, keyVersion = 'v1', keyId = '') {
  const key = await deriveAesKey(secret);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(JSON.stringify(obj));
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
  return {
    v: 1,
    alg: 'AES-GCM',
    keyVersion,
    ...(keyId ? { keyId } : {}),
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

/**
 * Normaliza a identidade do usuário do painel (Supabase) usada para guardar o OAuth.
 * `userId` é a chave primária quando existe; `email` continua como fallback/compatibilidade.
 */
function normalizeIdentity(input) {
  if (typeof input === 'string') {
    return { userId: '', email: normalizeEmail(input) };
  }
  const userId = String(input?.userId || '').trim();
  const email = normalizeEmail(input?.email);
  return { userId, email };
}

const OAUTH_STATE_TTL_MS = 10 * 60_000;
const OAUTH_STATE_PREFIX = 'calendar/oauth-state/';
const memoryConsumedStateNonces = new Map();

function safeEqualBytes(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

function safeEqualText(a, b) {
  return safeEqualBytes(new TextEncoder().encode(String(a || '')), new TextEncoder().encode(String(b || '')));
}

function pruneConsumedStateNonces() {
  const now = Date.now();
  for (const [key, expiresAt] of memoryConsumedStateNonces.entries()) {
    if (!Number.isFinite(expiresAt) || expiresAt <= now) memoryConsumedStateNonces.delete(key);
  }
}

async function consumeStateNonce(secretOrEnv, nonce, expiresAt) {
  pruneConsumedStateNonces();
  const nonceHash = await sha256Hex(nonce);
  const replayKey = `${OAUTH_STATE_PREFIX}${nonceHash}`;
  if (memoryConsumedStateNonces.has(replayKey)) return false;
  memoryConsumedStateNonces.set(replayKey, expiresAt);

  const bucket = typeof secretOrEnv === 'string' ? null : getR2Bucket(secretOrEnv);
  if (!bucket) return true;

  try {
    const result = await bucket.put(
      replayKey,
      JSON.stringify({ createdAt: new Date().toISOString(), expiresAt: new Date(expiresAt).toISOString() }),
      {
        httpMetadata: { contentType: 'application/json' },
        customMetadata: { expiresAt: String(expiresAt) },
        // R2 create-if-absent; concurrent callbacks cannot consume the same nonce twice.
        onlyIf: { etagDoesNotMatch: '*' },
      },
    );
    return result !== null;
  } catch {
    return false;
  }
}

async function encodeSignedState(userEmail, secret, native = false, userId = '', appOrigin = '') {
  const clean = normalizeEmail(userEmail);
  const ownerId = String(userId || '').trim();
  if (!secret) return '';
  const issuedAt = Date.now();
  const payload = JSON.stringify({
    u: clean,
    ...(ownerId ? { id: ownerId } : {}),
    ...(appOrigin ? { o: appOrigin } : {}),
    n: crypto.randomUUID(),
    iat: issuedAt,
    exp: issuedAt + OAUTH_STATE_TTL_MS,
    ...(native ? { p: 'native' } : {}),
  });
  const payloadBytes = new TextEncoder().encode(payload);
  const sigBytes = await signHmac(payloadBytes, secret);
  return `${bytesToBase64Url(payloadBytes)}.${bytesToBase64Url(sigBytes)}`;
}

async function decodeSignedStateFull(stateStr, secretOrEnv) {
  const empty = { valid: false, reason: 'invalid_state', email: '', userId: '', native: false, origin: '' };
  const raw = String(stateStr || '').trim();
  const candidates =
    typeof secretOrEnv === 'string'
      ? secretOrEnv
        ? [{ secret: secretOrEnv }]
        : []
      : getCandidateDecryptKeys(secretOrEnv, secretOrEnv?.GOOGLE_CLIENT_SECRET || '');
  if (!raw || candidates.length === 0 || !raw.includes('.')) return empty;
  const parts = raw.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return empty;
  const [payloadB64, sigB64] = parts;
  try {
    const payloadBytes = base64UrlToBytes(payloadB64);
    const sigBytes = base64UrlToBytes(sigB64);
    let matched = false;
    for (const candidate of candidates) {
      const expectedSig = await signHmac(payloadBytes, candidate.secret);
      if (safeEqualBytes(sigBytes, expectedSig)) {
        matched = true;
        break;
      }
    }
    if (!matched) return empty;

    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes));
    const nonce = typeof parsed?.n === 'string' ? parsed.n.trim() : '';
    const issuedAt = typeof parsed?.iat === 'number' ? parsed.iat : NaN;
    const expiresAt = typeof parsed?.exp === 'number' ? parsed.exp : NaN;
    const now = Date.now();
    const expiredOrInvalidTime =
      !nonce ||
      !Number.isFinite(issuedAt) ||
      !Number.isFinite(expiresAt) ||
      issuedAt > now + 60_000 ||
      expiresAt <= issuedAt ||
      expiresAt - issuedAt > OAUTH_STATE_TTL_MS + 60_000;
    if (expiredOrInvalidTime) return { ...empty, reason: 'invalid_state' };
    if (expiresAt <= now) return { ...empty, reason: 'expired' };
    if (!(await consumeStateNonce(secretOrEnv, nonce, expiresAt))) {
      return { ...empty, reason: 'replay' };
    }

    return {
      valid: true,
      reason: '',
      email: normalizeEmail(parsed?.u),
      userId: typeof parsed?.id === 'string' ? parsed.id.trim() : '',
      native: parsed?.p === 'native',
      origin: typeof parsed?.o === 'string' ? parsed.o.trim() : '',
    };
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

/**
 * Lista todas as chaves R2 possíveis para a identidade informada.
 * Primária: `calendar/oauth/user/<auth.users.id>.enc.json` (estável).
 * Legada:   `calendar/oauth/<sha256(email)>.enc.json` (compatível com versões antigas).
 */
async function getOAuthStorageKeys(input) {
  const { userId, email } = normalizeIdentity(input);
  const keys = [];
  if (userId) keys.push(`${OAUTH_USER_PREFIX}${userId}.enc.json`);
  if (email) {
    const legacyKey = await getOAuthStorageKey(email);
    if (legacyKey && !keys.includes(legacyKey)) keys.push(legacyKey);
  }
  return keys;
}

async function readStoredOAuthFromKey(env, key, { rethrow = false } = {}) {
  if (!key) return null;
  const bucket = getR2Bucket(env);
  const ring = getCryptoKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '');
  if (!bucket || !ring.hasKey) {
    if (rethrow) throw new Error('oauth_storage_or_encryption_key_missing');
    return null;
  }
  try {
    const obj = await bucket.get(key);
    if (!obj) return null;
    const raw = await obj.json().catch((err) => {
      if (rethrow) throw err;
      return null;
    });
    if (!raw) {
      if (rethrow) throw new Error('invalid_oauth_json');
      return null;
    }
    const res = await decryptWithKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '', async (sec) => {
      const decrypted = await decryptJson(raw, sec);
      if (!decrypted || (!decrypted.refreshToken && !decrypted.accessToken)) {
        throw new Error('invalid_oauth_payload');
      }
      return decrypted;
    });
    return {
      ...res.value,
      storageKey: key,
      usedPreviousKey: res.usedPreviousKey,
      keyId: raw.keyId || res.keyId,
    };
  } catch (err) {
    if (rethrow) throw err;
    return null;
  }
}

async function writeStoredOAuthToKey(env, key, record, secretOverride = '') {
  if (!key) return false;
  const bucket = getR2Bucket(env);
  const ring = getCryptoKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '');
  const secret = String(secretOverride || ring.currentKey || '').trim();
  if (!bucket || !secret) return false;
  try {
    const keyId = await computeKeyId(secret);
    const encrypted = await encryptJson(record, secret, ring.currentKeyVersion, keyId);
    await bucket.put(key, JSON.stringify(encrypted), {
      httpMetadata: { contentType: 'application/json' },
      customMetadata: {
        keyVersion: ring.currentKeyVersion,
        keyId,
      },
    });
    return true;
  } catch {
    return false;
  }
}

async function loadStoredUserOAuth(env, input, { migrate = true, failOnError = false } = {}) {
  const ring = getCryptoKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '');
  if (!ring.hasKey) {
    if (failOnError) throw new Error('oauth_encryption_key_missing');
    return null;
  }
  const keys = await getOAuthStorageKeys(input);
  for (const key of keys) {
    const stored = await readStoredOAuthFromKey(env, key, { rethrow: failOnError });
    if (!stored) continue;
    const primaryKey = keys[0];
    const { storageKey: _legacyKey, usedPreviousKey, keyId: _keyId, ...cleanRecord } = stored;
    // Migração transparente: token na chave legada por e-mail ou criptografado com chave anterior passa a ser atualizado na chave atual.
    if (migrate && ((primaryKey && primaryKey !== stored.storageKey) || usedPreviousKey)) {
      const targetKey = primaryKey || stored.storageKey;
      void writeStoredOAuthToKey(env, targetKey, cleanRecord, ring.currentKey);
    }
    return stored;
  }
  return null;
}

export async function reencryptStoredOAuthRecords(env, options = {}) {
  const bucket = getR2Bucket(env);
  const ring = getCryptoKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '');
  if (!bucket) {
    return { ok: false, status: 503, error: 'R2 MEDIA_BUCKET not configured' };
  }
  if (!ring.currentKey) {
    return { ok: false, status: 503, error: 'Encryption key not configured' };
  }
  const dryRun = Boolean(options.dryRun);
  const currentKeyId = await computeKeyId(ring.currentKey);
  const listed = await listAllR2Objects(bucket, { prefix: OAUTH_PREFIX, limit: 250 });
  const objects = listed.filter((obj) => String(obj?.key || '').endsWith('.enc.json'));

  let scanned = 0;
  let reencrypted = 0;
  let alreadyCurrent = 0;
  let failed = 0;

  for (const objMeta of objects) {
    const key = objMeta?.key;
    if (!key) continue;
    scanned += 1;
    try {
      const obj = await bucket.get(key);
      if (!obj) {
        failed += 1;
        continue;
      }
      const raw = await obj.json().catch(() => null);
      if (!raw) {
        failed += 1;
        continue;
      }
      const decrypted = await decryptWithKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '', async (sec) => {
        const parsed = await decryptJson(raw, sec);
        if (!parsed || !parsed.refreshToken) throw new Error('invalid_oauth_payload');
        return parsed;
      });
      if (!decrypted.usedPreviousKey && raw.keyId === currentKeyId) {
        alreadyCurrent += 1;
        continue;
      }
      if (!dryRun) {
        const ok = await writeStoredOAuthToKey(env, key, decrypted.value, ring.currentKey);
        if (!ok) {
          failed += 1;
          continue;
        }
      }
      reencrypted += 1;
    } catch {
      failed += 1;
    }
  }

  return {
    ok: failed === 0,
    status: failed === 0 ? 200 : 207,
    dryRun,
    currentKeyVersion: ring.currentKeyVersion,
    currentKeyId,
    scanned,
    reencrypted,
    alreadyCurrent,
    failed,
  };
}

async function saveStoredUserOAuth(env, input, record) {
  const secret = getCryptoSecret(env);
  if (!secret) return false;
  const keys = await getOAuthStorageKeys(input);
  if (keys.length === 0) return false;
  // Nunca persistir metadados internos de leitura (ex.: `storageKey`).
  const { storageKey: _storageKey, ...cleanRecord } = record || {};
  const results = await Promise.all(
    keys.map((key) => writeStoredOAuthToKey(env, key, cleanRecord, secret)),
  );
  return results.some(Boolean);
}

async function deleteStoredUserOAuth(env, input) {
  const bucket = getR2Bucket(env);
  const keys = await getOAuthStorageKeys(input);
  if (!bucket || keys.length === 0) return false;
  const results = await Promise.all(
    keys.map(async (key) => {
      try {
        await bucket.delete(key);
        return true;
      } catch {
        return false;
      }
    }),
  );
  return results.every(Boolean);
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
  // Modo "hybrid" (padrão, igual ao restante do Worker): JWT válido tem precedência e blinda o e-mail;
  // sem JWT mantém compatibilidade com clientes antigos. REQUIRE_SUPABASE_JWT=true ativa o modo estrito (401).
  const strictJwt = String(env?.REQUIRE_SUPABASE_JWT || '') === 'true';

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
    let body = {};
    try {
      const rawText = await request.text();
      if (rawText) body = JSON.parse(rawText);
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

    let stored = null;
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
      remoteRevocationOk = false;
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
    let localCleared = false;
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
    let body = {};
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
