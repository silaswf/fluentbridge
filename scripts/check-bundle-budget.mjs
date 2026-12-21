/**
 * @file scripts/check-bundle-budget.mjs
 * @description Auditoria automatizada de orçamento de bundle (PERF-01/PERF-02/PERF-03): garante zero chunks >500 kB, monitora o tamanho do precache PWA e reporta os 10 maiores chunks.
 * @exports N/A (script CLI)
 */
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const assetsDir = path.join(distDir, 'assets');
const MAX_CHUNK_BYTES = 500 * 1024;
const WARN_CHUNK_BYTES = 450 * 1024;
const MAX_SW_PRECACHE_FILES = 25;
const MAX_SW_PRECACHE_BYTES = Math.floor(1.2 * 1024 * 1024);

if (!fs.existsSync(assetsDir)) {
  console.error('[audit:bundle] dist/assets não encontrado. Execute `npm run build` antes.');
  process.exit(1);
}

const files = fs
  .readdirSync(assetsDir)
  .filter((name) => name.endsWith('.js') || name.endsWith('.css'))
  .map((name) => {
    const full = path.join(assetsDir, name);
    const size = fs.statSync(full).size;
    return { name, size, kb: Number((size / 1024).toFixed(2)) };
  })
  .sort((a, b) => b.size - a.size);

const oversized = files.filter((f) => f.size > MAX_CHUNK_BYTES);
const nearLimit = files.filter((f) => f.size > WARN_CHUNK_BYTES && f.size <= MAX_CHUNK_BYTES);
const totalBytes = files.reduce((sum, f) => sum + f.size, 0);

let swPrecacheCount = 0;
let swPrecacheBytes = 0;
let swSizeBytes = 0;
const swPath = path.join(distDir, 'sw.js');
if (fs.existsSync(swPath)) {
  const swText = fs.readFileSync(swPath, 'utf8');
  swSizeBytes = Buffer.byteLength(swText, 'utf8');
  const matches = [...swText.matchAll(/url:"([^"]+)"/g)];
  swPrecacheCount = matches.length;
  for (const m of matches) {
    const assetPath = path.join(distDir, m[1].replace(/^\.?\//, ''));
    if (fs.existsSync(assetPath) && fs.statSync(assetPath).isFile()) {
      swPrecacheBytes += fs.statSync(assetPath).size;
    }
  }
}

console.log('[audit:bundle] Resumo:');
console.log(`  Total de chunks JS/CSS: ${files.length} (${(totalBytes / (1024 * 1024)).toFixed(2)} MiB)`);
console.log(`  Chunks > 500 kB: ${oversized.length}`);
console.log(`  Chunks entre 450–500 kB (alerta): ${nearLimit.length}`);
console.log(`  Precache SW: ${swPrecacheCount} entradas / ${(swPrecacheBytes / (1024 * 1024)).toFixed(2)} MiB (sw.js ${(swSizeBytes / 1024).toFixed(2)} kB)`);
console.log('  Top 10 maiores chunks:');
for (const f of files.slice(0, 10)) {
  const flag = f.size > MAX_CHUNK_BYTES ? ' [FAIL >500kB]' : f.size > WARN_CHUNK_BYTES ? ' [WARN >450kB]' : '';
  console.log(`    - ${f.name}: ${f.kb} kB${flag}`);
}

const reportDir = path.resolve(process.cwd(), 'reports');
fs.mkdirSync(reportDir, { recursive: true });
fs.writeFileSync(
  path.join(reportDir, 'bundle-budget.json'),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      chunkCount: files.length,
      totalBytes,
      oversizedCount: oversized.length,
      nearLimitCount: nearLimit.length,
      swPrecacheCount,
      swPrecacheBytes,
      swSizeBytes,
      top10: files.slice(0, 10),
    },
    null,
    2,
  ),
  'utf8',
);

if (oversized.length > 0) {
  console.error(`[audit:bundle] FAIL: ${oversized.length} chunk(s) acima de 500 kB.`);
  process.exit(1);
}
if (swPrecacheCount > MAX_SW_PRECACHE_FILES) {
  console.error(`[audit:bundle] FAIL: precache SW com ${swPrecacheCount} entradas (limite <= ${MAX_SW_PRECACHE_FILES}).`);
  process.exit(1);
}
if (swPrecacheBytes > MAX_SW_PRECACHE_BYTES) {
  console.error(`[audit:bundle] FAIL: precache SW com ${(swPrecacheBytes / (1024 * 1024)).toFixed(2)} MiB (limite <= 1.20 MiB).`);
  process.exit(1);
}
console.log('[audit:bundle] OK');
