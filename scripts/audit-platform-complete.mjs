/**
 * @file scripts/audit-platform-complete.mjs
 * @description Super-auditoria automatizada da plataforma (Ciclo 9): consolida checks estáticos de segurança (SEG-01/02/03), acessibilidade (A11Y-01/05/08/09), bundle (PERF-01/02/03), analytics (ENG-03) e raio-X estrutural completo do currículo nos 17 idiomas em reports/platform-audit-complete.json.
 * @exports N/A (script CLI)
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => (fs.existsSync(path.join(root, p)) ? fs.readFileSync(path.join(root, p), 'utf8') : '');

const checks = [];
function addCheck(id, status, detail) {
  checks.push({ id, status, detail });
}

// 1. SEG-01 — CORS allowlist
const httpJs = read('cloudflare-worker/lib/http.js');
addCheck(
  'SEG-01',
  httpJs.includes('DEFAULT_ALLOWED_ORIGINS') && !httpJs.includes("'Access-Control-Allow-Origin': '*'") ? 'PASS' : 'FAIL',
  'CORS allowlist dinâmica com Vary: Origin no Worker',
);

// 2. SEG-02 — Valid Gemini models
addCheck(
  'SEG-02',
  !httpJs.includes('gemini-3.8-flash') && httpJs.includes('gemini-2.5-flash') ? 'PASS' : 'FAIL',
  'GEMINI_FALLBACK_MODELS sem modelos inexistentes',
);

// 3. SEG-03 — Zero dangerouslySetInnerHTML em src/ (fora de testes)
const dangerous = [];
function walkSrc(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkSrc(full);
    else if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !full.includes('__tests__')) {
      const txt = fs.readFileSync(full, 'utf8');
      if (txt.includes('dangerouslySetInnerHTML')) dangerous.push(path.relative(root, full));
    }
  }
}
walkSrc(path.join(root, 'src'));
addCheck('SEG-03', dangerous.length === 0 ? 'PASS' : 'FAIL', dangerous.length === 0 ? '0 ocorrências de dangerouslySetInnerHTML em produção' : `Encontradas: ${dangerous.join(', ')}`);

// 4. SEG-09 — Media MIME allowlist + nosniff + CSP
const mediaJs = read('cloudflare-worker/routes/media.js');
addCheck(
  'SEG-09',
  mediaJs.includes('ALLOWED_MEDIA_MIME_TYPES') && mediaJs.includes("default-src 'none'") && mediaJs.includes('nosniff') ? 'PASS' : 'FAIL',
  'MIME allowlist + nosniff + CSP em /api/media/*',
);

// 5. SEG-10 — Log redaction helper
const sanitizeJs = read('cloudflare-worker/lib/telemetrySanitize.js');
addCheck('SEG-10', sanitizeJs.includes('sanitizeWorkerLogText') && sanitizeJs.includes('sb_secret_') ? 'PASS' : 'FAIL', 'Redação de logs/segredos no Worker');

// 6. A11Y-01 — prefers-reduced-motion
const css = read('src/index.css');
addCheck('A11Y-01', css.includes('prefers-reduced-motion: reduce') ? 'PASS' : 'FAIL', 'Suporte a prefers-reduced-motion em src/index.css');

// 7. A11Y-05 — accessible transcript skip button
const listeningView = read('src/components/steps/ListeningStepView.tsx');
addCheck('A11Y-05', listeningView.includes('listening-skip-accessible-btn') ? 'PASS' : 'FAIL', 'Botão acessível para ver transcrição sem áudio');

// 8. A11Y-09 — Interactive video captions/karaoke
const videoView = read('src/components/InteractiveVideoView.tsx');
addCheck('A11Y-09', videoView.includes('karaokeWordIdx') || videoView.includes('showPtSubtitle') ? 'PASS' : 'WARN', 'Legendas interativas/karaoke em InteractiveVideoView');

// 9. IA-04 — mistakeBank PII scrub
const mistakeBank = read('src/utils/mistakeBank.ts');
addCheck('IA-04', mistakeBank.includes('sanitizeLgpdPiiSnippet') ? 'PASS' : 'FAIL', 'Sanitização PII/segredos no mistakeBank');

// 10. PERF-01/02/03 — Placement lazy loader + Workbox globIgnores + bundle budget
const bundlePath = path.join(root, 'reports/bundle-budget.json');
const bundle = fs.existsSync(bundlePath) ? JSON.parse(fs.readFileSync(bundlePath, 'utf8')) : null;
addCheck(
  'PERF-01/02/03',
  bundle && bundle.oversizedCount === 0 ? 'PASS' : bundle ? 'FAIL' : 'PENDING',
  bundle ? `${bundle.chunkCount} chunks, ${bundle.oversizedCount} >500kB, SW precache=${bundle.swPrecacheCount}` : 'Execute npm run build && npm run audit:bundle',
);

// 11. ENG-03 / PROF-07 — productAnalytics.ts
addCheck('ENG-03/PROF-07', fs.existsSync(path.join(root, 'src/utils/productAnalytics.ts')) ? 'PASS' : 'FAIL', 'Telemetria local zero-PII implementada');

// 11b. Ciclo 10 / v25.0.0 — ARQ-02, INF-06/09, IA-08, QA-01 & A11Y-08 inventário modal-a-modal
addCheck(
  'C10-REGISTRY',
  fs.existsSync(path.join(root, 'src/data/courseLanguageRegistry.ts')) ? 'PASS' : 'FAIL',
  'Registro declarativo por idioma (ARQ-02)',
);
addCheck(
  'C10-ALERTS',
  fs.existsSync(path.join(root, 'cloudflare-worker/lib/alerting.js')) ? 'PASS' : 'FAIL',
  'Webhook de alertas operacionais sanitizado (INF-06/09)',
);
addCheck(
  'C10-COST',
  fs.existsSync(path.join(root, 'src/utils/tutorCostEstimator.ts')) ? 'PASS' : 'FAIL',
  'Estimador de custo USD/sessão do Tutor IA (IA-08)',
);
const pkg = JSON.parse(read('package.json') || '{}');
addCheck(
  'QA-01',
  pkg.devDependencies?.['@vitest/coverage-v8'] && pkg.scripts?.['test:coverage'] ? 'PASS' : 'WARN',
  'Cobertura Vitest v8 configurada (test:coverage)',
);

const modalInventory = [];
function walkModals(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkModals(full);
    else if (
      (entry.name.endsWith('Modal.tsx') || entry.name.endsWith('Dialog.tsx')) &&
      !full.includes('__tests__')
    ) {
      const txt = fs.readFileSync(full, 'utf8');
      modalInventory.push({
        file: path.relative(root, full).replace(/\\/g, '/'),
        usesAccessibleModal: txt.includes('useAccessibleModal') || txt.includes('role="dialog"'),
      });
    }
  }
}
walkModals(path.join(root, 'src'));
const modalsAccessibleCount = modalInventory.filter((m) => m.usesAccessibleModal).length;
const missingModals = modalInventory.filter((m) => !m.usesAccessibleModal).map((m) => m.file);
addCheck(
  'A11Y-08',
  modalInventory.length > 0 && modalsAccessibleCount === modalInventory.length ? 'PASS' : 'FAIL',
  `${modalsAccessibleCount}/${modalInventory.length} modais/diálogos com useAccessibleModal/role=dialog${missingModals.length ? ` (faltam: ${missingModals.join(', ')})` : ''}`,
);

// 12. Raio-X estrutural do currículo nos 17 idiomas
const curriculumPath = path.join(root, 'reports/curriculum-audit.json');
let curriculumXray = null;
if (fs.existsSync(curriculumPath)) {
  const cAudit = JSON.parse(fs.readFileSync(curriculumPath, 'utf8'));
  const langs = Array.isArray(cAudit.languages) ? cAudit.languages : Object.values(cAudit.languages || {});
  const summary = langs.map((l) => {
    const modSizes = Array.isArray(l.modules) ? l.modules.map((m) => m.unitCount ?? m.topicCount ?? 0) : [];
    const smallModules = modSizes.filter((s) => s > 0 && s < 5).length;
    const largeModules = modSizes.filter((s) => s > 10).length;
    const levelsBelow5New = Object.entries(l.newPerLevel || {})
      .filter(([, avg]) => typeof avg === 'number' && avg < 5.0)
      .map(([lvl, avg]) => `${lvl}:${avg}`);
    return {
      lang: l.languageCode,
      topics: l.topicCount ?? 0,
      uniqueWords: l.uniqueWords ?? 0,
      modules: l.moduleCount ?? 0,
      minModSize: modSizes.length ? Math.min(...modSizes) : 0,
      maxModSize: modSizes.length ? Math.max(...modSizes) : 0,
      smallModules,
      largeModules,
      checkpoints: l.checkpointCount ?? 0,
      extReading: l.extensiveReadingCount ?? 0,
      textProfilePending: l.textProfilePending ?? 0,
      ptLeakCount: l.ptLeakCount ?? 0,
      immersionMixedCount: l.immersionMixedCount ?? 0,
      immersionUnknownCount: l.immersionUnknownCount ?? 0,
      duplicatedNewRate: l.duplicatedNewRate ?? 0,
      unitsOverCap: l.unitsOverCap ?? 0,
      levelsBelow5New,
    };
  });
  curriculumXray = {
    generatedAt: cAudit.generatedAt || null,
    languageCount: summary.length,
    totalTopics: summary.reduce((s, r) => s + r.topics, 0),
    totalPtLeaks: summary.reduce((s, r) => s + r.ptLeakCount, 0),
    totalTextProfilePending: summary.reduce((s, r) => s + r.textProfilePending, 0),
    totalImmersionMixed: summary.reduce((s, r) => s + r.immersionMixedCount, 0),
    totalSmallModules: summary.reduce((s, r) => s + r.smallModules, 0),
    languages: summary,
  };
  addCheck(
    'CUR-XRAY',
    curriculumXray.totalPtLeaks === 0 && curriculumXray.totalTextProfilePending === 0 ? 'PASS' : 'WARN',
    `${curriculumXray.languageCount} idiomas, ${curriculumXray.totalTopics} tópicos, ptLeaks=${curriculumXray.totalPtLeaks}, textProfilePending=${curriculumXray.totalTextProfilePending}, mixed=${curriculumXray.totalImmersionMixed}`,
  );
  addCheck(
    'C10-MODULES',
    curriculumXray.totalSmallModules === 0 ? 'PASS' : 'FAIL',
    `Módulos <5 unidades nos 17 idiomas: ${curriculumXray.totalSmallModules}`,
  );
}

const report = {
  generatedAt: new Date().toISOString(),
  checks,
  summary: {
    pass: checks.filter((c) => c.status === 'PASS').length,
    warn: checks.filter((c) => c.status === 'WARN').length,
    fail: checks.filter((c) => c.status === 'FAIL').length,
    pending: checks.filter((c) => c.status === 'PENDING').length,
  },
  modalInventory,
  curriculumXray,
};

fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
fs.writeFileSync(path.join(root, 'reports/platform-audit-complete.json'), JSON.stringify(report, null, 2), 'utf8');

console.log('[audit:all] Resultado:');
for (const c of checks) {
  console.log(`  [${c.status}] ${c.id}: ${c.detail}`);
}
console.log(`[audit:all] Total: PASS=${report.summary.pass} WARN=${report.summary.warn} FAIL=${report.summary.fail} PENDING=${report.summary.pending}`);
if (report.summary.fail > 0) {
  process.exit(1);
}
