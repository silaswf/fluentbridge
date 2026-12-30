/**
 * @file cloudflare-worker/routes/pitrBackup.js
 * @description Rotas administrativas de Backup PITR (Point-in-Time Recovery) criptografado com AES-256-GCM, versionamento de chaves (PITR_ENCRYPTION_KEY / PITR_ENCRYPTION_KEY_PREVIOUS), recriptografia controlada e verificação SHA-256 no R2.
 * @exports handlePitrBackupRequest, runScheduledPitrBackup, reencryptPitrSnapshots
 */
import { isAdminAuth } from '../lib/auth.js';
import {
  computeKeyId,
  decryptWithKeyRing,
  deriveAes256Key,
  getCryptoKeyRing,
} from '../lib/cryptoKeyring.js';
import { jsonResponse } from '../lib/http.js';
import { listAllR2Objects } from '../lib/r2Pagination.js';

const DEFAULT_RETENTION_DAYS = 30;
const PITR_PREFIX = 'pitr/';
const DEFAULT_BACKUP_TABLES = [
  'profiles',
  'schools',
  'classes',
  'class_members',
  'student_progress',
  'submissions',
  'assignments',
  'certificates',
  'certificate_verifications',
  'live_sessions',
  'admin_audit_logs',
  'custom_topics',
  'custom_assessments',
  'assessment_attempts',
  'school_notices',
  'community_posts',
  'community_replies',
  'exam_attempts',
  'vocab_progress',
  'lti_launches',
  'subscriptions',
  'oral_proctoring_audits',
  'billing_events',
  'error_telemetry',
  'pitr_backup_logs',
  'school_invoices',
  'user_quotas',
  'web_push_subscriptions',
  'fb_user_state',
  'fb_school_shared_state',
  'fb_school_state',
];
const MAX_ROWS_PER_TABLE = 10_000;
const PAGE_SIZE = 1_000;
const memorySnapshots = new Map();

function toBase64(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < arr.length; i += chunkSize) {
    binary += String.fromCharCode(...arr.subarray(i, i + chunkSize));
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
      const objects = await listAllR2Objects(bucket, { prefix: PITR_PREFIX, limit: 250 });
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

async function exportSupabaseTablesLogical(env, tables) {
  const baseUrl = String(env?.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const serviceKey = String(env?.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!baseUrl || !serviceKey) {
    return { ok: false, status: 503, error: 'SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY not configured' };
  }

  const data = {};
  const rowCounts = {};
  const truncatedTables = [];
  let totalRows = 0;

  for (const table of tables) {
    const safeTable = String(table || '').trim();
    if (!/^[a-z_][a-z0-9_]*$/i.test(safeTable)) continue;

    const rows = [];
    let tableTruncated = false;
    for (let offset = 0; offset < MAX_ROWS_PER_TABLE; offset += PAGE_SIZE) {
      const rangeEnd = offset + PAGE_SIZE - 1;
      const endpoint = `${baseUrl}/rest/v1/${encodeURIComponent(safeTable)}?select=*`;
      let res;
      try {
        res = await fetch(endpoint, {
          method: 'GET',
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            Range: `${offset}-${rangeEnd}`,
            Prefer: 'count=exact',
          },
          signal: AbortSignal.timeout(15_000),
        });
      } catch (err) {
        return {
          ok: false,
          status: 502,
          error: `Supabase export request failed for table ${safeTable}: ${err instanceof Error ? err.message : String(err)}`,
        };
      }

      if (res.status === 404) {
        break;
      }
      if (!res.ok) {
        return {
          ok: false,
          status: 502,
          error: `Supabase export failed for table ${safeTable} (HTTP ${res.status})`,
        };
      }

      const page = await res.json().catch(() => null);
      if (!Array.isArray(page)) {
        return {
          ok: false,
          status: 502,
          error: `Supabase export returned non-array payload for table ${safeTable}`,
        };
      }
      rows.push(...page);
      if (page.length < PAGE_SIZE) break;
      if (offset + PAGE_SIZE >= MAX_ROWS_PER_TABLE) {
        tableTruncated = true;
      }
    }

    if (tableTruncated) truncatedTables.push(safeTable);
    data[safeTable] = rows;
    rowCounts[safeTable] = rows.length;
    totalRows += rows.length;
  }

  return {
    ok: true,
    data,
    rowCounts,
    totalRows,
    truncated: truncatedTables.length > 0,
    truncatedTables,
  };
}

async function createEncryptedSnapshot(env, options = {}) {
  const ring = getCryptoKeyRing(env);
  const encryptionKey = ring.currentKey;
  if (!encryptionKey) {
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
    : DEFAULT_BACKUP_TABLES;

  let backupMode;
  let snapshotData;
  let rowCounts = null;
  let totalRows = null;
  let truncated = false;
  let truncatedTables = [];

  if (options.payload !== undefined) {
    backupMode = 'provided_payload';
    snapshotData = options.payload;
  } else if (
    String(env?.SUPABASE_URL || '').trim() &&
    String(env?.SUPABASE_SERVICE_ROLE_KEY || '').trim()
  ) {
    backupMode = 'supabase_logical_export';
    const exported = await exportSupabaseTablesLogical(env, tables);
    if (!exported.ok) {
      return {
        ok: false,
        status: exported.status || 502,
        backupMode,
        error: exported.error,
      };
    }
    snapshotData = exported.data;
    rowCounts = exported.rowCounts;
    totalRows = exported.totalRows;
    truncated = Boolean(exported.truncated);
    truncatedTables = Array.isArray(exported.truncatedTables) ? exported.truncatedTables : [];
  } else {
    return {
      ok: false,
      status: 503,
      backupMode: 'unconfigured',
      error:
        'Real database backup requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY; empty stub snapshots are disabled.',
    };
  }

  const plaintextObj = {
    schemaVersion: 'pitr-v1',
    id,
    createdAt,
    backupMode,
    tables,
    ...(rowCounts ? { rowCounts } : {}),
    totalRows,
    truncated,
    ...(truncatedTables.length > 0 ? { truncatedTables } : {}),
    data: snapshotData,
  };

  const plaintextBytes = new TextEncoder().encode(JSON.stringify(plaintextObj));
  const sha256 = await computeSha256Hex(plaintextBytes);
  const keyId = await computeKeyId(encryptionKey);
  const keyVersion = ring.currentKeyVersion;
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
    backupMode,
    totalRows,
    truncated,
    ...(truncatedTables.length > 0 ? { truncatedTables } : {}),
    retentionDays,
    algorithm: 'AES-256-GCM',
    keyVersion,
    keyId,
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
        backupMode,
        totalRows: totalRows === null ? '' : String(totalRows),
        truncated: truncated ? 'true' : 'false',
        retentionDays: String(retentionDays),
        keyVersion,
        keyId,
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
    backupMode,
    totalRows,
    truncated,
    ...(truncatedTables.length > 0 ? { truncatedTables } : {}),
    ...(rowCounts ? { rowCounts } : {}),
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

async function listPitrSnapshots(env, { all = false } = {}) {
  const snapshots = [];

  if (env.MEDIA_BUCKET) {
    try {
      const listed = all
        ? await listAllR2Objects(env.MEDIA_BUCKET, { prefix: PITR_PREFIX, limit: 100 })
        : (await env.MEDIA_BUCKET.list({ prefix: PITR_PREFIX, limit: 100 })).objects || [];
      for (const obj of listed || []) {
        snapshots.push({
          id: obj.customMetadata?.id || obj.key.split('/').pop()?.replace('.enc.json', ''),
          key: obj.key,
          size: obj.size || 0,
          createdAt: obj.customMetadata?.createdAt || (obj.uploaded ? new Date(obj.uploaded).toISOString() : null),
          sha256: obj.customMetadata?.sha256 || null,
          backupMode: obj.customMetadata?.backupMode || 'unknown',
          totalRows:
            obj.customMetadata?.totalRows !== undefined && obj.customMetadata.totalRows !== ''
              ? Number(obj.customMetadata.totalRows)
              : null,
          retentionDays: Number(obj.customMetadata?.retentionDays || DEFAULT_RETENTION_DAYS),
          encrypted: true,
          storage: 'r2',
        });
      }
    } catch (err) {
      // Reencrypt is fail-closed: a truncated inventory must never be reported as full coverage.
      if (all) throw err;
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
      backupMode: entry.backupMode || 'unknown',
      totalRows: typeof entry.totalRows === 'number' ? entry.totalRows : null,
      retentionDays: entry.retentionDays,
      encrypted: true,
      storage: 'memory',
    });
  }

  snapshots.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  return all ? snapshots : snapshots.slice(0, 50);
}

async function decryptEnvelopeWithKeyRing(env, envelope) {
  const iv = fromBase64(envelope.ivBase64);
  const ciphertext = fromBase64(envelope.ciphertextBase64);
  return decryptWithKeyRing(env, '', async (secret) => {
    const cryptoKey = await deriveAes256Key(secret, ['decrypt']);
    const plainBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      cryptoKey,
      ciphertext,
    );
    const plainBytes = new Uint8Array(plainBuffer);
    const computedSha256 = await computeSha256Hex(plainBytes);
    const decoded = JSON.parse(new TextDecoder().decode(plainBytes));
    return { plainBytes, computedSha256, decoded };
  });
}

async function verifyPitrSnapshot(env, body = {}) {
  const ring = getCryptoKeyRing(env);
  if (!ring.hasKey) {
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
      envelope = await obj.json().catch(() => null);
    }
  }
  if (!envelope) {
    envelope = memorySnapshots.get(targetKey) || null;
  }
  if (!envelope) {
    return { ok: false, status: 404, error: `Snapshot not found: ${targetKey}` };
  }

  try {
    const decrypted = await decryptEnvelopeWithKeyRing(env, envelope);
    const { plainBytes, computedSha256, decoded } = decrypted.value;
    const valid =
      computedSha256 === envelope.sha256 &&
      decoded?.schemaVersion === 'pitr-v1';

    if (!valid) {
      return {
        ok: false,
        valid: false,
        status: 422,
        error: 'Snapshot SHA-256 or schema integrity mismatch',
      };
    }

    return {
      ok: true,
      status: 200,
      valid: true,
      id: envelope.id,
      key: targetKey,
      sha256: computedSha256,
      backupMode: decoded?.backupMode || envelope.backupMode || 'unknown',
      totalRows: typeof decoded?.totalRows === 'number' ? decoded.totalRows : null,
      byteLength: plainBytes.byteLength,
      keyId: decrypted.keyId,
      usedPreviousKey: decrypted.usedPreviousKey,
      needsReencrypt: decrypted.usedPreviousKey || !envelope.keyId,
    };
  } catch {
    return {
      ok: false,
      valid: false,
      status: 422,
      error: 'Snapshot decryption or integrity verification failed',
    };
  }
}

export async function reencryptPitrSnapshots(env, options = {}) {
  const ring = getCryptoKeyRing(env);
  if (!ring.currentKey) {
    return { ok: false, status: 503, error: 'PITR_ENCRYPTION_KEY is not configured' };
  }
  const dryRun = Boolean(options.dryRun);
  const currentKeyId = await computeKeyId(ring.currentKey);
  const listed = options.key
    ? [{ key: String(options.key) }]
    : await listPitrSnapshots(env, { all: true });

  let scanned = 0;
  let reencrypted = 0;
  let alreadyCurrent = 0;
  let failed = 0;
  const processedKeys = [];

  for (const item of listed) {
    const targetKey = item?.key;
    if (!targetKey) continue;
    scanned += 1;
    let envelope = null;
    if (env.MEDIA_BUCKET) {
      const obj = await env.MEDIA_BUCKET.get(targetKey);
      if (obj) envelope = await obj.json().catch(() => null);
    }
    if (!envelope) {
      envelope = memorySnapshots.get(targetKey) || null;
    }
    if (!envelope) {
      failed += 1;
      continue;
    }
    try {
      const decrypted = await decryptEnvelopeWithKeyRing(env, envelope);
      const { plainBytes, computedSha256, decoded } = decrypted.value;
      if (computedSha256 !== envelope.sha256 || decoded?.schemaVersion !== 'pitr-v1') {
        failed += 1;
        continue;
      }
      if (!decrypted.usedPreviousKey && envelope.keyId === currentKeyId) {
        alreadyCurrent += 1;
        continue;
      }
      if (!dryRun) {
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const cryptoKey = await deriveAes256Key(ring.currentKey, ['encrypt']);
        const cipherBuffer = await crypto.subtle.encrypt(
          { name: 'AES-GCM', iv },
          cryptoKey,
          plainBytes,
        );
        const updatedEnvelope = {
          ...envelope,
          keyVersion: ring.currentKeyVersion,
          keyId: currentKeyId,
          ivBase64: toBase64(iv),
          ciphertextBase64: toBase64(cipherBuffer),
        };
        if (env.MEDIA_BUCKET) {
          await env.MEDIA_BUCKET.put(targetKey, JSON.stringify(updatedEnvelope), {
            httpMetadata: { contentType: 'application/json' },
            customMetadata: {
              id: String(envelope.id || ''),
              sha256: computedSha256,
              createdAt: String(envelope.createdAt || ''),
              retentionDays: String(envelope.retentionDays || DEFAULT_RETENTION_DAYS),
              keyVersion: ring.currentKeyVersion,
              keyId: currentKeyId,
              ...(envelope.backupMode ? { backupMode: String(envelope.backupMode) } : {}),
              ...(envelope.totalRows !== undefined ? { totalRows: String(envelope.totalRows) } : {}),
            },
          });
        } else {
          memorySnapshots.set(targetKey, updatedEnvelope);
        }
      }
      reencrypted += 1;
      processedKeys.push(targetKey);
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
    keys: processedKeys,
  };
}

export async function handlePitrBackupRequest(request, env, { verifySupabaseJwt }) {
  if (typeof verifySupabaseJwt !== 'function') {
    return jsonResponse({ ok: false, error: 'Authentication verifier not configured' }, 500);
  }
  const auth = await verifySupabaseJwt(request, env);
  if (!auth?.authenticated) {
    return jsonResponse(
      { ok: false, error: 'Authentication required for PITR admin operations', reason: 'auth_required' },
      401,
    );
  }
  if (!isAdminAuth(auth, env)) {
    return jsonResponse(
      { ok: false, error: 'Forbidden: administrator privileges required', reason: 'admin_required' },
      403,
    );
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

  if (request.method === 'POST' && path === '/api/admin/pitr/reencrypt') {
    const body = await request.json().catch(() => ({}));
    const result = await reencryptPitrSnapshots(env, body || {});
    return jsonResponse(result, result.status || 200);
  }

  return jsonResponse({ ok: false, error: 'PITR route or method not allowed' }, 405);
}
