/**
 * @file cloudflare-worker/routes/pitrBackup.js
 * @description Rotas administrativas de Backup PITR (Point-in-Time Recovery) criptografado com AES-256-GCM e verificação SHA-256 no R2 (com fallback em memória).
 * @exports handlePitrBackupRequest, runScheduledPitrBackup
 */
import { jsonResponse } from '../lib/http.js';

const DEFAULT_RETENTION_DAYS = 30;
const PITR_PREFIX = 'pitr/';
const memorySnapshots = new Map();

function toBase64(bytes) {
  let binary = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i += 1) {
    binary += String.fromCharCode(arr[i]);
  }
  return btoa(binary);
}

function fromBase64(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function computeSha256Hex(bytes) {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return toHex(digest);
}

async function deriveAes256Key(secretString, usage) {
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

function buildSnapshotKey(createdAt) {
  const datePart = createdAt.slice(0, 10);
  const ts = Date.now();
  return `${PITR_PREFIX}${datePart}/pitr-${ts}.enc.json`;
}

async function pruneExpiredSnapshots(bucket, retentionDays) {
  const cutoffMs = Date.now() - Math.max(1, retentionDays) * 86400_000;
  let prunedCount = 0;

  for (const [key, entry] of memorySnapshots.entries()) {
    const createdMs = Date.parse(entry.createdAt || '');
    if (Number.isFinite(createdMs) && createdMs < cutoffMs) {
      memorySnapshots.delete(key);
      prunedCount += 1;
    }
  }

  if (bucket) {
    try {
      const listed = await bucket.list({ prefix: PITR_PREFIX, limit: 250 });
      const objects = listed?.objects || [];
      for (const obj of objects) {
        const uploadedMs = obj?.uploaded ? new Date(obj.uploaded).getTime() : NaN;
        if (Number.isFinite(uploadedMs) && uploadedMs < cutoffMs) {
          await bucket.delete(obj.key);
          prunedCount += 1;
        }
      }
    } catch {
      // Ignore R2 pruning errors to avoid failing the snapshot creation
    }
  }

  return prunedCount;
}

async function createEncryptedSnapshot(env, options = {}) {
  const encryptionKey = env?.PITR_ENCRYPTION_KEY;
  if (!encryptionKey || typeof encryptionKey !== 'string') {
    return {
      ok: false,
      status: 503,
      error: 'PITR_ENCRYPTION_KEY is not configured',
    };
  }

  const retentionDays = Math.max(
    1,
    Math.min(365, Number(options.retentionDays || DEFAULT_RETENTION_DAYS)),
  );
  const createdAt = new Date().toISOString();
  const id = `pitr-${Date.now()}`;
  const key = buildSnapshotKey(createdAt);

  const tables = Array.isArray(options.tables) && options.tables.length > 0
    ? options.tables
    : ['profiles', 'schools', 'classes', 'submissions', 'live_sessions', 'audit_logs'];

  const plaintextObj = {
    schemaVersion: 'pitr-v1',
    id,
    createdAt,
    tables,
    data: options.payload ?? {
      checkpoint: 'scheduled-or-manual',
      r2Connected: Boolean(env.MEDIA_BUCKET),
    },
  };

  const plaintextBytes = new TextEncoder().encode(JSON.stringify(plaintextObj));
  const sha256 = await computeSha256Hex(plaintextBytes);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cryptoKey = await deriveAes256Key(encryptionKey, ['encrypt']);
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    cryptoKey,
    plaintextBytes,
  );

  const envelope = {
    version: 'pitr-v1',
    id,
    key,
    createdAt,
    retentionDays,
    algorithm: 'AES-256-GCM',
    ivBase64: toBase64(iv),
    ciphertextBase64: toBase64(cipherBuffer),
    sha256,
    byteLength: plaintextBytes.byteLength,
  };

  if (env.MEDIA_BUCKET) {
    await env.MEDIA_BUCKET.put(key, JSON.stringify(envelope), {
      httpMetadata: { contentType: 'application/json' },
      customMetadata: {
        id,
        sha256,
        createdAt,
        retentionDays: String(retentionDays),
      },
    });
  } else {
    memorySnapshots.set(key, envelope);
  }

  const prunedCount = await pruneExpiredSnapshots(env.MEDIA_BUCKET, retentionDays);

  return {
    ok: true,
    status: 200,
    id,
    key,
    sha256,
    encrypted: true,
    retentionDays,
    createdAt,
    prunedCount,
    storage: env.MEDIA_BUCKET ? 'r2' : 'memory',
  };
}

export async function runScheduledPitrBackup(env) {
  return createEncryptedSnapshot(env, {
    retentionDays: Number(env?.PITR_RETENTION_DAYS || DEFAULT_RETENTION_DAYS),
  });
}

async function listPitrSnapshots(env) {
  const snapshots = [];

  if (env.MEDIA_BUCKET) {
    try {
      const listed = await env.MEDIA_BUCKET.list({ prefix: PITR_PREFIX, limit: 100 });
      for (const obj of listed?.objects || []) {
        snapshots.push({
          id: obj.customMetadata?.id || obj.key.split('/').pop()?.replace('.enc.json', ''),
          key: obj.key,
          size: obj.size || 0,
          createdAt: obj.customMetadata?.createdAt || (obj.uploaded ? new Date(obj.uploaded).toISOString() : null),
          sha256: obj.customMetadata?.sha256 || null,
          retentionDays: Number(obj.customMetadata?.retentionDays || DEFAULT_RETENTION_DAYS),
          encrypted: true,
          storage: 'r2',
        });
      }
    } catch {
      // Fallback to memory list below
    }
  }

  for (const entry of memorySnapshots.values()) {
    snapshots.push({
      id: entry.id,
      key: entry.key,
      size: entry.byteLength,
      createdAt: entry.createdAt,
      sha256: entry.sha256,
      retentionDays: entry.retentionDays,
      encrypted: true,
      storage: 'memory',
    });
  }

  snapshots.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  return snapshots.slice(0, 50);
}

async function verifyPitrSnapshot(env, body = {}) {
  const encryptionKey = env?.PITR_ENCRYPTION_KEY;
  if (!encryptionKey || typeof encryptionKey !== 'string') {
    return { ok: false, status: 503, error: 'PITR_ENCRYPTION_KEY is not configured' };
  }

  let targetKey = body.key;
  if (!targetKey && body.id) {
    const listed = await listPitrSnapshots(env);
    targetKey = listed.find((s) => s.id === body.id)?.key;
  }
  if (!targetKey) {
    const listed = await listPitrSnapshots(env);
    targetKey = listed[0]?.key;
  }
  if (!targetKey) {
    return { ok: false, status: 404, error: 'No PITR snapshot found to verify' };
  }

  let envelope = null;
  if (env.MEDIA_BUCKET) {
    const obj = await env.MEDIA_BUCKET.get(targetKey);
    if (obj) {
      envelope = await obj.json();
    }
  }
  if (!envelope) {
    envelope = memorySnapshots.get(targetKey) || null;
  }
  if (!envelope) {
    return { ok: false, status: 404, error: `Snapshot not found: ${targetKey}` };
  }

  const iv = fromBase64(envelope.ivBase64);
  const ciphertext = fromBase64(envelope.ciphertextBase64);
  const cryptoKey = await deriveAes256Key(encryptionKey, ['decrypt']);
  const plainBuffer = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    cryptoKey,
    ciphertext,
  );
  const plainBytes = new Uint8Array(plainBuffer);
  const computedSha256 = await computeSha256Hex(plainBytes);
  const decoded = JSON.parse(new TextDecoder().decode(plainBytes));
  const valid =
    computedSha256 === envelope.sha256 &&
    decoded?.schemaVersion === 'pitr-v1';

  return {
    ok: true,
    status: 200,
    valid,
    id: envelope.id,
    key: targetKey,
    sha256: computedSha256,
    byteLength: plainBytes.byteLength,
  };
}

export async function handlePitrBackupRequest(request, env, { verifySupabaseJwt }) {
  if (env.REQUIRE_SUPABASE_JWT === 'true') {
    const auth = await verifySupabaseJwt(request, env);
    if (!auth.authenticated) {
      return jsonResponse(
        { ok: false, error: 'Authentication required for PITR admin operations' },
        401,
      );
    }
  }

  const url = new URL(request.url);
  const path = url.pathname;

  if (request.method === 'POST' && path === '/api/admin/pitr/snapshot') {
    const body = await request.json().catch(() => ({}));
    const result = await createEncryptedSnapshot(env, body || {});
    return jsonResponse(result, result.status || 200);
  }

  if (request.method === 'GET' && path === '/api/admin/pitr/list') {
    const snapshots = await listPitrSnapshots(env);
    return jsonResponse({
      ok: true,
      storage: env.MEDIA_BUCKET ? 'r2' : 'memory',
      retentionDaysDefault: DEFAULT_RETENTION_DAYS,
      snapshots,
    });
  }

  if (request.method === 'POST' && path === '/api/admin/pitr/verify') {
    const body = await request.json().catch(() => ({}));
    const result = await verifyPitrSnapshot(env, body || {});
    return jsonResponse(result, result.status || 200);
  }

  return jsonResponse({ ok: false, error: 'PITR route or method not allowed' }, 405);
}
