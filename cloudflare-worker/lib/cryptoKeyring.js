/**
 * @file cloudflare-worker/lib/cryptoKeyring.js
 * @description Gerenciamento versionado de chaves AES-GCM-256 (PITR_ENCRYPTION_KEY + PITR_ENCRYPTION_KEY_PREVIOUS) para rotação controlada sem perda de leitura em pitr/ e calendar/oauth/.
 * @exports getCryptoKeyRing, computeKeyId, deriveAes256Key, getCandidateDecryptKeys, decryptWithKeyRing
 */

export function getCryptoKeyRing(env, fallbackSecret = '') {
  const primary = String(env?.PITR_ENCRYPTION_KEY || '').trim();
  const fallback = String(fallbackSecret || '').trim();
  const previousEnv = String(env?.PITR_ENCRYPTION_KEY_PREVIOUS || '').trim();
  const currentKey = primary || fallback;
  const previousKey =
    previousEnv && previousEnv !== currentKey
      ? previousEnv
      : primary && fallback && fallback !== primary
        ? fallback
        : '';
  const currentKeyVersion = String(env?.PITR_ENCRYPTION_KEY_VERSION || 'v1').trim() || 'v1';
  return {
    currentKey,
    previousKey,
    currentKeyVersion,
    hasKey: Boolean(currentKey),
  };
}

export async function computeKeyId(secret) {
  const raw = new TextEncoder().encode(String(secret || ''));
  const digest = await crypto.subtle.digest('SHA-256', raw);
  return Array.from(new Uint8Array(digest))
    .slice(0, 4)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function deriveAes256Key(secretString, usage) {
  const raw = new TextEncoder().encode(String(secretString));
  const keyBytes = await crypto.subtle.digest('SHA-256', raw);
  return crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'AES-GCM', length: 256 },
    false,
    usage,
  );
}

export function getCandidateDecryptKeys(env, fallbackSecret = '') {
  const ring = getCryptoKeyRing(env, fallbackSecret);
  const out = [];
  const seen = new Set();
  const push = (secret, isPrevious) => {
    const clean = String(secret || '').trim();
    if (!clean || seen.has(clean)) return;
    seen.add(clean);
    out.push({ secret: clean, isPrevious });
  };
  push(ring.currentKey, false);
  push(ring.previousKey, true);
  if (fallbackSecret && fallbackSecret !== ring.currentKey && fallbackSecret !== ring.previousKey) {
    push(fallbackSecret, true);
  }
  return out;
}

export async function decryptWithKeyRing(env, fallbackSecret, decryptFn) {
  const candidates = getCandidateDecryptKeys(env, fallbackSecret);
  if (candidates.length === 0) {
    throw new Error('encryption_key_missing');
  }
  let lastError = null;
  for (const candidate of candidates) {
    try {
      const value = await decryptFn(candidate.secret);
      const keyId = await computeKeyId(candidate.secret);
      return {
        value,
        usedPreviousKey: candidate.isPrevious,
        keyId,
      };
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('integrity_or_key_mismatch');
}
