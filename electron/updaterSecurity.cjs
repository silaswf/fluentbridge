/**
 * @file electron/updaterSecurity.cjs
 * @description Helpers puros de segurança para o auto-updater Electron (INF-NEW-07 / SEG-NEW-14): allowlist HTTPS de hosts GitHub e verificação criptográfica SHA-256.
 * @exports ALLOWED_UPDATE_HOSTS, isAllowedUpdateUrl, parseSha256ChecksumFile, verifyBufferSha256
 */
const crypto = require('node:crypto');

const ALLOWED_UPDATE_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
  'github-releases.githubusercontent.com',
]);

function isAllowedUpdateUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_UPDATE_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function parseSha256ChecksumFile(text) {
  if (typeof text !== 'string') return null;
  const match = text.trim().match(/\b([a-fA-F0-9]{64})\b/);
  return match ? match[1].toLowerCase() : null;
}

function verifyBufferSha256(data, expectedSha256) {
  const normalizedExpected =
    typeof expectedSha256 === 'string' && /^[a-fA-F0-9]{64}$/.test(expectedSha256.trim())
      ? expectedSha256.trim().toLowerCase()
      : null;
  if (!normalizedExpected) {
    return { ok: false, reason: 'missing_or_invalid_expected_sha256', actual: null };
  }
  const actual = crypto.createHash('sha256').update(data).digest('hex').toLowerCase();
  const a = Buffer.from(actual, 'hex');
  const b = Buffer.from(normalizedExpected, 'hex');
  const match = a.length === b.length && crypto.timingSafeEqual(a, b);
  return match
    ? { ok: true, actual }
    : { ok: false, reason: 'sha256_mismatch', actual };
}

module.exports = {
  ALLOWED_UPDATE_HOSTS,
  isAllowedUpdateUrl,
  parseSha256ChecksumFile,
  verifyBufferSha256,
};
