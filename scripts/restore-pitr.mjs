/**
 * @file scripts/restore-pitr.mjs
 * @description CLI Node para validação e restauração (--dry-run) de snapshots PITR criptografados em AES-256-GCM com verificação SHA-256.
 * @exports restorePitrSnapshot
 */
import { createDecipheriv, createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

function parseCliArgs(argv) {
  const args = { dryRun: false, input: '', outputDir: '' };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--dry-run') {
      args.dryRun = true;
    } else if (token === '--input' && argv[i + 1]) {
      args.input = argv[i + 1];
      i += 1;
    } else if (token === '--output-dir' && argv[i + 1]) {
      args.outputDir = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

export function restorePitrSnapshot(envelope, encryptionKey) {
  if (!encryptionKey || typeof encryptionKey !== 'string') {
    throw new Error('PITR_ENCRYPTION_KEY environment variable is required');
  }
  if (!envelope?.ivBase64 || !envelope?.ciphertextBase64 || !envelope?.sha256) {
    throw new Error('Invalid PITR envelope: missing ivBase64, ciphertextBase64, or sha256');
  }

  const keyBytes = createHash('sha256').update(encryptionKey, 'utf8').digest();
  const iv = Buffer.from(envelope.ivBase64, 'base64');
  const combined = Buffer.from(envelope.ciphertextBase64, 'base64');
  if (combined.length <= 16) {
    throw new Error('Invalid ciphertext: missing AES-GCM auth tag');
  }

  const ciphertext = combined.subarray(0, combined.length - 16);
  const authTag = combined.subarray(combined.length - 16);

  const decipher = createDecipheriv('aes-256-gcm', keyBytes, iv);
  decipher.setAuthTag(authTag);
  const plainBuf = Buffer.concat([decipher.update(ciphertext), decipher.final()]);

  const computedSha256 = createHash('sha256').update(plainBuf).digest('hex');
  if (computedSha256 !== envelope.sha256) {
    throw new Error(`SHA-256 mismatch: expected ${envelope.sha256}, got ${computedSha256}`);
  }

  const parsed = JSON.parse(plainBuf.toString('utf8'));
  if (parsed?.schemaVersion !== 'pitr-v1' || !Array.isArray(parsed?.tables)) {
    throw new Error('Invalid decrypted PITR payload schema');
  }

  return {
    valid: true,
    id: parsed.id,
    createdAt: parsed.createdAt,
    backupMode: parsed.backupMode || 'unknown',
    rowCounts: parsed.rowCounts || null,
    totalRows: typeof parsed.totalRows === 'number' ? parsed.totalRows : null,
    tables: parsed.tables,
    sha256: computedSha256,
    byteLength: plainBuf.length,
    payload: parsed,
  };
}

function main() {
  const args = parseCliArgs(process.argv.slice(2));
  if (!args.input) {
    console.error('Usage: node scripts/restore-pitr.mjs --dry-run --input <path-to-snapshot.enc.json> [--output-dir <dir>]');
    process.exit(1);
  }

  const key = process.env.PITR_ENCRYPTION_KEY;
  if (!key) {
    console.error('Error: PITR_ENCRYPTION_KEY is not set in environment.');
    process.exit(1);
  }

  const absPath = resolve(process.cwd(), args.input);
  const raw = readFileSync(absPath, 'utf8');
  const envelope = JSON.parse(raw);
  const result = restorePitrSnapshot(envelope, key);

  const writtenFiles = [];
  if (!args.dryRun && args.outputDir) {
    const outDir = resolve(process.cwd(), args.outputDir);
    mkdirSync(outDir, { recursive: true });
    const dataObj = result.payload?.data;
    if (dataObj && typeof dataObj === 'object' && !Array.isArray(dataObj)) {
      for (const [tableName, rows] of Object.entries(dataObj)) {
        const safeName = tableName.replace(/[^a-zA-Z0-9_-]/g, '_');
        const target = join(outDir, `${safeName}.json`);
        writeFileSync(target, JSON.stringify(rows, null, 2), 'utf8');
        writtenFiles.push(target);
      }
    }
  }

  console.log(
    JSON.stringify(
      {
        ok: true,
        dryRun: args.dryRun,
        valid: result.valid,
        id: result.id,
        createdAt: result.createdAt,
        backupMode: result.backupMode,
        rowCounts: result.rowCounts,
        totalRows: result.totalRows,
        tables: result.tables,
        sha256: result.sha256,
        byteLength: result.byteLength,
        ...(writtenFiles.length > 0 ? { writtenFiles } : {}),
      },
      null,
      2,
    ),
  );
}

import { fileURLToPath } from 'node:url';

const isDirectRun =
  process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url));
if (isDirectRun) {
  main();
}
