/**
 * @file scripts/export-native-review-pack.mjs
 * @description Exporta pacotes estruturados de revisão nativa (JSON + CSV, zero PII) agrupados por 6 famílias linguísticas em reports/native-review/ (CUR-08).
 * @exports N/A (script CLI)
 */
import fs from 'node:fs';
import path from 'node:path';

const FAMILY_GROUPS = {
  romance: ['es', 'fr', 'it', 'pt'],
  germanic_west: ['en', 'de', 'nl', 'af'],
  nordic: ['sv', 'nb', 'da'],
  semitic: ['ar', 'he'],
  cjk: ['ja', 'zh'],
  slavic_turkic: ['ru', 'tr'],
};

const auditPath = path.resolve(process.cwd(), 'reports/curriculum-audit.json');
if (!fs.existsSync(auditPath)) {
  console.error('[review:export] reports/curriculum-audit.json não encontrado. Execute `npm run curriculum:audit` antes.');
  process.exit(1);
}

const audit = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
const langsArray = Array.isArray(audit.languages)
  ? audit.languages
  : Object.values(audit.languages || {});
const byCode = new Map(langsArray.map((item) => [item.languageCode, item]));

const outDir = path.resolve(process.cwd(), 'reports/native-review');
fs.mkdirSync(outDir, { recursive: true });

function csvEscape(v) {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const manifest = {
  generatedAt: new Date().toISOString(),
  policy: 'Zero PII — revisão linguística/nativa humana obrigatória por família (AGENTS.md §11.1 / G7).',
  families: {},
};

for (const [family, codes] of Object.entries(FAMILY_GROUPS)) {
  const items = codes
    .map((code) => {
      const m = byCode.get(code);
      if (!m) return null;
      return {
        languageCode: code,
        reviewStatus: 'REVISAO_HUMANA_PENDENTE',
        topicCount: m.topicCount ?? 0,
        uniqueWords: m.uniqueWords ?? 0,
        moduleCount: m.moduleCount ?? 0,
        checkpointCount: m.checkpointCount ?? 0,
        ptLeakCount: m.ptLeakCount ?? 0,
        immersionMixedCount: m.immersionMixedCount ?? 0,
        extensiveReadingCount: m.extensiveReadingCount ?? 0,
        textProfilePending: m.textProfilePending ?? 0,
        priorityFocus:
          m.ptLeakCount > 0
            ? 'P0: corrigir vazamento PT'
            : m.textProfilePending > 0
              ? 'P1: completar textProfile'
              : 'Revisar naturalidade, idiomaticidade, prosódia e adequação CEFR B2/C1',
        checklist: {
          idiomaticNaturalness: 'PENDENTE',
          cefrProgression: 'PENDENTE',
          culturalAccuracy: 'PENDENTE',
          audioProsodyAndAccent: 'PENDENTE',
          grammarExplanations: 'PENDENTE',
        },
        reviewerName: '',
        reviewerNativeLang: '',
        signedAt: '',
        sampleUnitIds: '',
        verdict: 'REVISAO_HUMANA_PENDENTE',
        reviewerNotes: '',
      };
    })
    .filter(Boolean);

  const jsonFile = path.join(outDir, `review-pack-${family}.json`);
  const csvFile = path.join(outDir, `review-pack-${family}.csv`);

  fs.writeFileSync(
    jsonFile,
    JSON.stringify({ family, generatedAt: manifest.generatedAt, languages: items }, null, 2),
    'utf8',
  );

  const csvHeader = [
    'languageCode',
    'reviewStatus',
    'topicCount',
    'uniqueWords',
    'moduleCount',
    'checkpointCount',
    'ptLeakCount',
    'immersionMixedCount',
    'extensiveReadingCount',
    'textProfilePending',
    'priorityFocus',
    'idiomaticNaturalness',
    'cefrProgression',
    'culturalAccuracy',
    'audioProsodyAndAccent',
    'grammarExplanations',
    'reviewerName',
    'reviewerNativeLang',
    'signedAt',
    'sampleUnitIds',
    'verdict',
    'reviewerNotes',
  ].join(',');
  const csvRows = items.map((it) =>
    [
      it.languageCode,
      it.reviewStatus,
      it.topicCount,
      it.uniqueWords,
      it.moduleCount,
      it.checkpointCount,
      it.ptLeakCount,
      it.immersionMixedCount,
      it.extensiveReadingCount,
      it.textProfilePending,
      it.priorityFocus,
      it.checklist.idiomaticNaturalness,
      it.checklist.cefrProgression,
      it.checklist.culturalAccuracy,
      it.checklist.audioProsodyAndAccent,
      it.checklist.grammarExplanations,
      it.reviewerName,
      it.reviewerNativeLang,
      it.signedAt,
      it.sampleUnitIds,
      it.verdict,
      it.reviewerNotes,
    ]
      .map(csvEscape)
      .join(','),
  );
  fs.writeFileSync(csvFile, [csvHeader, ...csvRows].join('\n'), 'utf8');

  manifest.families[family] = {
    languages: items.map((i) => i.languageCode),
    json: `reports/native-review/review-pack-${family}.json`,
    csv: `reports/native-review/review-pack-${family}.csv`,
  };
}

// A7 / AUD-20 / AUD-NEW-09 — matriz de escuta nativa dos 65 sotaques (sem preenchimento fictício)
const regionalAccentsPath = path.resolve(process.cwd(), 'src/data/regionalAccents.ts');
if (fs.existsSync(regionalAccentsPath)) {
  const src = fs.readFileSync(regionalAccentsPath, 'utf8');
  const mapStart = src.indexOf('export const REGIONAL_ACCENTS_BY_LANGUAGE');
  const mapEnd = src.indexOf('export function getRegionalAccents', mapStart > -1 ? mapStart : 0);
  const block = mapStart > -1 && mapEnd > mapStart ? src.slice(mapStart, mapEnd) : '';
  const langSectionRe = /^\s{2}([a-z]{2}):\s*\[([\s\S]*?)^\s{2}\],/gm;
  const entryRe = /code:\s*'([^']+)'[\s\S]*?shortLabel:\s*'([^']+)'[\s\S]*?regionPt:\s*'([^']+)'[\s\S]*?bcp47:\s*'([^']+)'/g;
  const accents = [];
  let lm;
  while ((lm = langSectionRe.exec(block)) !== null) {
    const languageCode = lm[1];
    const body = lm[2];
    let em;
    while ((em = entryRe.exec(body)) !== null) {
      accents.push({
        languageCode,
        accentCode: em[1],
        shortLabel: em[2],
        regionPt: em[3],
        bcp47: em[4],
        providerTested: '',
        voiceName: '',
        naturalnessScore: '',
        pronunciationScore: '',
        prosodyScore: '',
        intelligibilityScore: '',
        auditoryStatus: 'NAO_AVALIADO_AUDITIVAMENTE',
        reviewStatus: 'REVISAO_HUMANA_PENDENTE',
        evaluatorNotes: '',
      });
    }
  }

  const a7Json = path.join(outDir, 'a7-accents-matrix.json');
  const a7Csv = path.join(outDir, 'a7-accents-matrix.csv');
  fs.writeFileSync(
    a7Json,
    JSON.stringify(
      {
        generatedAt: manifest.generatedAt,
        policy: 'Zero PII — preenchimento exclusivo por ouvintes nativos qualificados (G7).',
        totalAccents: accents.length,
        accents,
      },
      null,
      2,
    ),
    'utf8',
  );
  const a7Header = [
    'languageCode',
    'accentCode',
    'shortLabel',
    'regionPt',
    'bcp47',
    'providerTested',
    'voiceName',
    'naturalnessScore',
    'pronunciationScore',
    'prosodyScore',
    'intelligibilityScore',
    'auditoryStatus',
    'reviewStatus',
    'evaluatorNotes',
  ].join(',');
  const a7Rows = accents.map((a) =>
    [
      a.languageCode,
      a.accentCode,
      a.shortLabel,
      a.regionPt,
      a.bcp47,
      a.providerTested,
      a.voiceName,
      a.naturalnessScore,
      a.pronunciationScore,
      a.prosodyScore,
      a.intelligibilityScore,
      a.auditoryStatus,
      a.reviewStatus,
      a.evaluatorNotes,
    ]
      .map(csvEscape)
      .join(','),
  );
  fs.writeFileSync(a7Csv, [a7Header, ...a7Rows].join('\n'), 'utf8');
  manifest.a7AccentsMatrix = {
    totalAccents: accents.length,
    json: 'reports/native-review/a7-accents-matrix.json',
    csv: 'reports/native-review/a7-accents-matrix.csv',
  };
  console.log(`[review:export] Matriz A7 exportada com ${accents.length} sotaques (REVISAO_HUMANA_PENDENTE).`);
}

fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
console.log(`[review:export] Exportados ${Object.keys(FAMILY_GROUPS).length} pacotes (JSON + CSV) em reports/native-review/.`);
