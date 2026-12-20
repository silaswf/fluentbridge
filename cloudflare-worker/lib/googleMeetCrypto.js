/**
 * @file cloudflare-worker/lib/googleMeetCrypto.js
 * @description Utilitários puros de criptografia AES-256-GCM, HMAC-SHA256, base64url, identidade OAuth e proteção anti-replay de state nonces para o módulo Google Meet/Calendar (ARQ-06 / v22.8.0).
 * @exports normalizeEmail, normalizeIdentity, getR2Bucket, getCryptoSecret, bytesToBase64, base64ToBytes, bytesToBase64Url, base64UrlToBytes, sha256Hex, deriveAesKey, encryptJson, decryptJson, signHmac, safeEqualBytes, safeEqualText, encodeSignedState, decodeSignedStateFull
 */
import { getCandidateDecryptKeys, getCryptoKeyRing } from './cryptoKeyring.js';

export const OAUTH_STATE_TTL_MS = 10 * 60_000;
const OAUTH_STATE_PREFIX = 'calendar/oauth-state/';
const memoryConsumedStateNonces = new Map();

export function getR2Bucket(env) {
  return env?.MEDIA_BUCKET || env?.R2_BUCKET || env?.FLUENTBRIDGE_R2 || null;
}

export function getCryptoSecret(env) {
  return getCryptoKeyRing(env, env?.GOOGLE_CLIENT_SECRET || '').currentKey;
}

export function normalizeEmail(email) {
  const clean = String(email || '').trim().toLowerCase();
  return clean.includes('@') ? clean : '';
}

export function normalizeIdentity(input) {
  if (typeof input === 'string') {
    return { userId: '', email: normalizeEmail(input) };
  }
  const userId = String(input?.userId || '').trim();
  const email = normalizeEmail(input?.email);
  return { userId, email };
}

export function bytesToBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

export function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

export function bytesToBase64Url(bytes) {
  return bytesToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64UrlToBytes(b64url) {
  const padded = b64url.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64url.length + 3) % 4);
  return base64ToBytes(padded);
}

export async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function deriveAesKey(secret) {
  const raw = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(secret)));
  return crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

export async function encryptJson(obj, secret, keyVersion = 'v1', keyId = '') {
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

export async function decryptJson(payload, secret) {
  if (!payload || typeof payload !== 'object' || !payload.iv || !payload.ct) return null;
  const key = await deriveAesKey(secret);
  const iv = base64ToBytes(String(payload.iv));
  const ct = base64ToBytes(String(payload.ct));
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
  return JSON.parse(new TextDecoder().decode(plain));
}

export async function signHmac(dataBytes, secret) {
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

export function safeEqualBytes(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
}

export function safeEqualText(a, b) {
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
        onlyIf: { etagDoesNotMatch: '*' },
      },
    );
    return result !== null;
  } catch {
    return false;
  }
}

export async function encodeSignedState(userEmail, secret, native = false, userId = '', appOrigin = '') {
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

export async function decodeSignedStateFull(stateStr, secretOrEnv) {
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
