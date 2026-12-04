/**
 * @file scripts/curriculum-audit.mjs
 * @description F0 — CLI de auditoria curricular (`npm run curriculum:audit`): transpila o carregador TS com esbuild, audita os 17 idiomas, grava `reports/curriculum-audit.json` e falha (exit 1) se um KPI das fases F0–F2 regredir.
 * @exports (script executável)
 */
import { build } from 'esbuild';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, '..');
const reportDir = path.join(projectRoot, 'reports');
const reportPath = path.join(reportDir, 'curriculum-audit.json');

async function loadAuditBundle() {
  const tempDir = await mkdtemp(path.join(tmpdir(), 'fb-curriculum-audit-'));
  const entryPath = path.join(tempDir, 'entry.ts');
  const outfile = path.join(tempDir, 'bundle.mjs');
  const absolute = (relativePath) =>
    JSON.stringify(path.join(projectRoot, relativePath).replace(/\\/g, '/'));

  await writeFile(
    entryPath,
    [
      `import { loadLanguageCourseData } from ${absolute('src/data/courseLoader.ts')};`,
      `import { LANGUAGE_COURSES_META } from ${absolute('src/data/platformDefaults.ts')};`,
      `import { auditLanguage, evaluateCurriculumAudit } from ${absolute('src/utils/curriculum/contentAudit.ts')};`,
      'export { loadLanguageCourseData, LANGUAGE_COURSES_META, auditLanguage, evaluateCurriculumAudit };',
    ].join('\n'),
    'utf8',
  );

  await build({
    entryPoints: [entryPath],
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node22',
    outfile,
    logLevel: 'silent',
    sourcemap: false,
  });

  const module = await import(pathToFileURL(outfile).href);
  return { module, cleanup: () => rm(tempDir, { recursive: true, force: true }) };
}

function formatPercent(value) {
  return `${(value * 100).toFixed(1)}%`;
}

async function main() {
  const startedAt = Date.now();
  const { module, cleanup } = await loadAuditBundle();
  try {
    const reports = [];
    for (const course of module.LANGUAGE_COURSES_META) {
      const bundle = await module.loadLanguageCourseData(course.code);
      reports.push(
        module.auditLanguage(course.code, bundle.topics, bundle.vocab, bundle.diagnostics),
      );
    }

    const thresholds = module.evaluateCurriculumAudit(reports, {
      enforcePrerequisites: true,
      enforceExamples: true,
    });

    const aggregate = {
      languages: reports.length,
      topics: reports.reduce((acc, report) => acc + report.topicCount, 0),
      vocabCards: reports.reduce((acc, report) => acc + report.vocabCards, 0),
      uniqueWords: reports.reduce((acc, report) => acc + report.uniqueWords, 0),
      crossTopicRepeatedCards: reports.reduce(
        (acc, report) => acc + report.crossTopicRepeatedCards,
        0,
      ),
      unmarkedRecycledCards: reports.reduce(
        (acc, report) => acc + report.unmarkedRecycledCards,
        0,
      ),
      unitsOverCap: reports.reduce((acc, report) => acc + report.unitsOverCap, 0),
      unitsBelowThreeCards: reports.reduce(
        (acc, report) => acc + report.unitsBelowThreeCards,
        0,
      ),
      minPrerequisiteCoverage: Math.min(
        ...reports.map((report) => report.prerequisiteCoverage),
      ),
      maxDuplicatedNewRate: Math.max(
        ...reports.map((report) => report.duplicatedNewRate),
      ),
      ptHeuristicB2C1Steps: reports.reduce(
        (acc, report) => acc + report.ptHeuristicB2C1Steps,
        0,
      ),
    };

    const payload = {
      generatedAt: new Date().toISOString(),
      durationMs: Date.now() - startedAt,
      aggregate,
      thresholds,
      languages: reports,
    };

    await mkdir(reportDir, { recursive: true });
    await writeFile(reportPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');

    console.log('Currículo — auditoria F0/F1/F2 (17 idiomas)');
    console.log(
      'idioma  unidades  cards  novos/uni  reciclados  sem-marca  cobertura-pré  PT(B2/C1)',
    );
    for (const report of reports) {
      console.log(
        [
          report.languageCode.padEnd(6),
          String(report.topicCount).padStart(8),
          String(report.vocabCards).padStart(6),
          String(report.maxNewPerUnit).padStart(10),
          String(report.crossTopicRepeatedCards).padStart(10),
          String(report.unmarkedRecycledCards).padStart(10),
          formatPercent(report.prerequisiteCoverage).padStart(13),
          `${report.ptHeuristicB2C1Steps}/${report.b2c1Steps}`.padStart(10),
        ].join('  '),
      );
    }

    console.log('\nAgregado:');
    console.log(`  idiomas: ${aggregate.languages}`);
    console.log(`  unidades: ${aggregate.topics}`);
    console.log(`  cards: ${aggregate.vocabCards} (${aggregate.uniqueWords} palavras únicas)`);
    console.log(`  repetições cross-topic: ${aggregate.crossTopicRepeatedCards}`);
    console.log(`  repetições sem isRecycled: ${aggregate.unmarkedRecycledCards}`);
    console.log(`  unidades acima do teto: ${aggregate.unitsOverCap}`);
    console.log(`  menor cobertura de pré-requisitos: ${formatPercent(aggregate.minPrerequisiteCoverage)}`);
    console.log(`  maior taxa de novos duplicados: ${formatPercent(aggregate.maxDuplicatedNewRate)}`);
    console.log(`  relatório: ${path.relative(projectRoot, reportPath)}`);
    console.log(`  tempo: ${((Date.now() - startedAt) / 1000).toFixed(1)}s`);

    if (!thresholds.ok) {
      console.error('\nKPIs reprovados:');
      for (const failure of thresholds.failures) {
        console.error(
          `  [${failure.languageCode}] ${failure.metric}: ${failure.value} (limite ${failure.limit}) — ${failure.message}`,
        );
      }
      process.exitCode = 1;
    } else {
      console.log('\nTodos os KPIs das fases F0–F2 estão dentro do limite. ✅');
    }
  } finally {
    await cleanup();
  }
}

main().catch((error) => {
  console.error('Falha na auditoria curricular:', error);
  process.exitCode = 1;
});
