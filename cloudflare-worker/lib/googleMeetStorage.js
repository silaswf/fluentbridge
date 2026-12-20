/**
 * @file cloudflare-worker/lib/googleMeetStorage.js
 * @description Persistência R2 criptografada (AES-256-GCM com rotação de chaves) para credenciais OAuth do Google Meet/Calendar (ARQ-06 / v22.8.0).
 * @exports OAUTH_PREFIX, OAUTH_USER_PREFIX, getOAuthStorageKey, getOAuthStorageKeys, readStoredOAuthFromKey, writeStoredOAuthToKey, loadStoredUserOAuth, reencryptStoredOAuthRecords, saveStoredUserOAuth, deleteStoredUserOAuth
 */
import { computeKeyId, decryptWithKeyRing, getCryptoKeyRing } from './cryptoKeyring.js';
import {
  decryptJson,
  encryptJson,
  getCryptoSecret,
  getR2Bucket,
  normalizeEmail,
  normalizeIdentity,
  sha256Hex,
} from './googleMeetCrypto.js';
import { listAllR2Objects } from './r2Pagination.js';

export const OAUTH_PREFIX = 'calendar/oauth/';
export const OAUTH_USER_PREFIX = 'calendar/oauth/user/';

export async function getOAuthStorageKey(userEmail) {
  const clean = normalizeEmail(userEmail);
  if (!clean) return '';
  const hash = await sha256Hex(clean);
  return `${OAUTH_PREFIX}${hash}.enc.json`;
}

export async function getOAuthStorageKeys(input) {
  const { userId, email } = normalizeIdentity(input);
  const keys = [];
  if (userId) keys.push(`${OAUTH_USER_PREFIX}${userId}.enc.json`);
  if (email) {
    const legacyKey = await getOAuthStorageKey(email);
    if (legacyKey && !keys.includes(legacyKey)) keys.push(legacyKey);
  }
  return keys;
}

export async function readStoredOAuthFromKey(env, key, { rethrow = false } = {}) {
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

export async function writeStoredOAuthToKey(env, key, record, secretOverride = '') {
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

export async function loadStoredUserOAuth(env, input, { migrate = true, failOnError = false } = {}) {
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

export async function saveStoredUserOAuth(env, input, record) {
  const secret = getCryptoSecret(env);
  if (!secret) return false;
  const keys = await getOAuthStorageKeys(input);
  if (keys.length === 0) return false;
  const { storageKey: _storageKey, ...cleanRecord } = record || {};
  const results = await Promise.all(
    keys.map((key) => writeStoredOAuthToKey(env, key, cleanRecord, secret)),
  );
  return results.some(Boolean);
}

export async function deleteStoredUserOAuth(env, input) {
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
