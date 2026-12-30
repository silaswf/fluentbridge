/**
 * @file scripts/exams-audit.mjs
 * @description Auditoria permanente dos Simulados (`npm run exams:audit`): transpila o catálogo TS com esbuild e mede estrutura (100 exames / 25 formatos / 4 por formato / 12+ questões / 3 partes orais), vazamento de PT em B2-C1 (`detectPedagogicalLeak`), perfil de texto por CEFR (`TEXT_PROFILE`), modelos de writing vs `minWords`, bullets de speaking, distribuição do gabarito, duração oficial vs. simulada, prompts duplicados e lacunas nas tabelas de bandas. Com a Onda final de autoria (E2) do plano curricular, inclui também o gate do perfil de texto (exames pendentes e passagens acima do teto anti-simulação). Grava `reports/exams-audit.json` e, com `--strict`, falha (exit 1) quando um KPI bloqueante regride. Desde o C8.1, `writing` abaixo de `minWords`, `speaking` com <3 bullets, gabarito fora de 22%–28% por letra e duração divergente também são bloqueantes em `--strict`.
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
const reportPath = path.join(reportDir, 'exams-audit.json');
const strict = process.argv.includes('--strict');
const jsonOutIndex = process.argv.indexOf('--json');
const jsonOutPath = jsonOutIndex >= 0 ? process.argv[jsonOutIndex + 1] : '';

async function loadExamBundle() {
  const tempDir = await mkdtemp(path.join(tmpdir(), 'fb-exams-audit-'));
  const entryPath = path.join(tempDir, 'entry.ts');
  const outfile = path.join(tempDir, 'bundle.mjs');
  const absolute = (relativePath) =>
    JSON.stringify(path.join(projectRoot, relativePath).replace(/\\/g, '/'));

  await writeFile(
    entryPath,
    [
      `import { ALL_MOCK_EXAMS } from ${absolute('src/data/exams/index.ts')};`,
      `import { EXAM_TYPES } from ${absolute('src/data/exams/examCatalog.ts')};`,
      `import { detectPedagogicalLeak, detectLanguage } from ${absolute('src/utils/curriculum/languageDetector.ts')};`,
      `import { countWords } from ${absolute('src/utils/curriculum/text.ts')};`,
      `import { getExamTextProfile } from ${absolute('src/utils/exams/examTextProfile.ts')};`,
      'export { ALL_MOCK_EXAMS, EXAM_TYPES, detectPedagogicalLeak, detectLanguage, countWords, getExamTextProfile };',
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

  const module = await import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
  return { module, cleanup: () => rm(tempDir, { recursive: true, force: true }) };
}

function pct(value, total) {
  return total > 0 ? (value / total) * 100 : 0;
}

function percentile(values, p) {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];
}

function summarize(values) {
  if (values.length === 0) return { min: 0, p50: 0, p90: 0, max: 0 };
  return {
    min: Math.min(...values),
    p50: percentile(values, 50),
    p90: percentile(values, 90),
    max: Math.max(...values),
  };
}

function uniqueAudios(exam) {
  const seen = new Map();
  for (const q of exam.questions) {
    if (!q.audioText) continue;
    if (!seen.has(q.audioText)) seen.set(q.audioText, { text: q.audioText });
  }
  return [...seen.values()];
}

async function main() {
  const startedAt = Date.now();
  const { module, cleanup } = await loadExamBundle();
  try {
    const {
      ALL_MOCK_EXAMS: exams,
      EXAM_TYPES: types,
      detectPedagogicalLeak,
      countWords,
      getExamTextProfile,
    } = module;

    const questions = exams.flatMap((exam) =>
      exam.questions.map((q) => ({ exam, q })),
    );

    // ---------------------------------------------------------------- estrutura
    const structure = {
      exams: exams.length,
      types: types.length,
      perType: {},
      totalQuestions: questions.length,
      questionsPerExam: summarize(exams.map((e) => e.questions.length)),
      examsBelow12Questions: exams.filter((e) => e.questions.length < 12).map((e) => e.id),
      examsWithout3SpeakingParts: exams
        .filter((e) => (e.speakingTask?.parts.length ?? 0) !== 3)
        .map((e) => e.id),
      duplicateExamIds: duplicateValues(exams.map((e) => e.id)),
      sectionTotals: {
        reading: questions.filter((x) => x.q.section === 'reading').length,
        listening: questions.filter((x) => x.q.section === 'listening').length,
        language_use: questions.filter((x) => x.q.section === 'language_use').length,
      },
    };
    for (const meta of types) {
      structure.perType[meta.id] = exams.filter((e) => e.examTypeId === meta.id).length;
    }

    const readingQuestions = questions.filter((x) => x.q.section === 'reading');
    structure.readingWithoutPassage = readingQuestions
      .filter((x) => !x.q.passageText)
      .map((x) => `${x.exam.id}:${x.q.id}`);
    structure.listeningWithoutAudio = questions
      .filter((x) => x.q.section === 'listening' && !x.q.audioText)
      .map((x) => `${x.exam.id}:${x.q.id}`);

    // ----------------------------------------------------------------- imersão
    const leaks = [];
    const leakStepsByLang = {};
    let leakSteps = 0;
    let totalSteps = 0;
    for (const exam of exams) {
      if (exam.targetCefr !== 'B2' && exam.targetCefr !== 'C1') continue;
      const lang = exam.languageCode;
      leakStepsByLang[lang] ??= { exams: 0, steps: 0, leaks: 0 };
      leakStepsByLang[lang].exams += 1;

      const check = (label, fields) => {
        totalSteps += 1;
        leakStepsByLang[lang].steps += 1;
        const res = detectPedagogicalLeak(fields, lang, exam.targetCefr);
        if (!res.leak) return;
        leakSteps += 1;
        leakStepsByLang[lang].leaks += 1;
        leaks.push({
          exam: exam.id,
          lang,
          level: exam.targetCefr,
          field: label,
          question: fields.question ?? '',
          options: fields.options ?? [],
          explanation: fields.explanation ?? '',
          detected: res.detected,
        });
      };

      for (const q of exam.questions) {
        check(`${q.id}:prompt`, { question: q.prompt });
        if (q.options?.length) check(`${q.id}:options`, { question: q.options.join(' ') });
        if (q.explanation) check(`${q.id}:explanation`, { explanation: q.explanation });
        if (q.passageText) check(`${q.id}:passage`, { question: q.passageText });
        if (q.audioText) check(`${q.id}:audio`, { question: q.audioText });
      }

      const w = exam.writingTask;
      if (w) {
        check(`${exam.id}:writing:prompt`, { question: w.prompt });
        check(`${exam.id}:writing:rubric`, { question: (w.rubricCriteria ?? []).join(' ') });
        check(`${exam.id}:writing:model`, { question: w.modelAnswer });
      }
      const s = exam.speakingTask;
      if (s) {
        check(`${exam.id}:speaking:title`, { question: s.title });
        for (const part of s.parts ?? []) {
          check(`${exam.id}:${part.id}:prompt`, { question: part.prompt });
          if (part.bulletPoints?.length) {
            check(`${exam.id}:${part.id}:bullets`, { question: part.bulletPoints.join(' ') });
          }
          if (part.evaluationCriteria?.length) {
            check(`${exam.id}:${part.id}:criteria`, { question: part.evaluationCriteria.join(' ') });
          }
        }
      }
    }

    // ------------------------------------------------------- perfil de texto
    const profileRows = [];
    for (const exam of exams) {
      const profile = getExamTextProfile(exam);
      const audios = uniqueAudios(exam).map((a) => {
        const words = countWords(a.text);
        return { words, ok: words > 0 };
      });
      profileRows.push({
        id: exam.id,
        lang: exam.languageCode,
        level: exam.targetCefr,
        range: profile.range,
        passages: profile.passages,
        audios,
        examPassageWords: profile.totalWords,
        wordsNeeded: profile.wordsNeeded,
        pending:
          profile.pending ||
          audios.length === 0 ||
          audios.some((a) => !a.ok),
      });
    }

    const profileByLang = {};
    for (const row of profileRows) {
      profileByLang[row.lang] ??= {
        exams: 0,
        pending: 0,
        passages: 0,
        belowMin: 0,
        belowMinWordsNeeded: 0,
      };
      const bucket = profileByLang[row.lang];
      bucket.exams += 1;
      if (row.pending) bucket.pending += 1;
      for (const p of row.passages) {
        bucket.passages += 1;
        if (p.belowMin) {
          bucket.belowMin += 1;
          bucket.belowMinWordsNeeded += row.range.min - p.words;
        }
      }
    }

    // ------------------------------------------------------------- writing
    const writingShort = [];
    for (const exam of exams) {
      const w = exam.writingTask;
      if (!w) continue;
      const words = countWords(w.modelAnswer);
      if (words < w.minWords) {
        writingShort.push({
          id: exam.id,
          lang: exam.languageCode,
          level: exam.targetCefr,
          words,
          minWords: w.minWords,
        });
      }
    }

    // ------------------------------------------------------------- speaking
    const bulletHistogram = {};
    const bulletShort = [];
    for (const exam of exams) {
      for (const part of exam.speakingTask?.parts ?? []) {
        const n = (part.bulletPoints ?? []).length;
        bulletHistogram[n] = (bulletHistogram[n] ?? 0) + 1;
        if (n < 3) bulletShort.push({ exam: exam.id, part: part.id, bullets: n });
      }
    }

    // ------------------------------------------------------------- gabarito
    const answerDistribution = { A: 0, B: 0, C: 0, D: 0, other: 0 };
    for (const { q } of questions) {
      const letter = ['A', 'B', 'C', 'D'][q.correctIndex];
      if (letter) answerDistribution[letter] += 1;
      else answerDistribution.other += 1;
    }

    // -------------------------------------------------------------- duração
    const durationMismatch = exams
      .map((exam) => {
        const meta = types.find((t) => t.id === exam.examTypeId);
        return {
          id: exam.id,
          official: meta?.durationMinutes ?? 0,
          simulation: exam.durationMinutes,
        };
      })
      .filter((d) => d.official !== d.simulation);

    // ------------------------------------------------------- prompts repetidos
    const duplicatedPrompts = [];
    for (const exam of exams) {
      const seen = new Map();
      for (const q of exam.questions) {
        const key = q.prompt.trim().toLowerCase();
        if (seen.has(key)) {
          duplicatedPrompts.push({ exam: exam.id, prompt: q.prompt, ids: [seen.get(key), q.id] });
        } else {
          seen.set(key, q.id);
        }
      }
    }

    // ---------------------------------------------------------- tabela bandas
    const bandGaps = [];
    for (const meta of types) {
      const table = [...meta.referenceTable].sort((a, b) => a.minScore - b.minScore);
      const problems = [];
      for (let i = 0; i < table.length - 1; i += 1) {
        if (table[i].maxScore + 1 < table[i + 1].minScore) {
          problems.push(`gap ${table[i].maxScore}->${table[i + 1].minScore}`);
        }
        if (table[i].maxScore >= table[i + 1].minScore) {
          problems.push(`overlap ${table[i].maxScore}/${table[i + 1].minScore}`);
        }
      }
      if (problems.length) bandGaps.push({ id: meta.id, problems });
    }

    // --------------------------------------------------------------- scoring
    const scoringSamples = exams.map((exam) => {
      const meta = types.find((t) => t.id === exam.examTypeId);
      const correctAll = exam.questions.map(() => 0);
      const firstBand = meta ? [...meta.referenceTable].sort((a, b) => a.minScore - b.minScore)[0] : null;
      const lastBand = meta ? [...meta.referenceTable].sort((a, b) => a.minScore - b.minScore).at(-1) : null;
      return {
        id: exam.id,
        totalQuestions: exam.questions.length,
        minScale: firstBand?.minScore ?? null,
        maxScale: lastBand?.maxScore ?? null,
        correctAllLength: correctAll.length,
      };
    });

    const report = {
      generatedAt: new Date().toISOString(),
      durationMs: Date.now() - startedAt,
      structure,
      immersion: {
        totalSteps,
        leakSteps,
        leakRate: pct(leakSteps, totalSteps),
        byLanguage: leakStepsByLang,
        leaks,
      },
      textProfile: {
        byLanguage: profileByLang,
        pendingExams: profileRows.filter((r) => r.pending).length,
        exams: profileRows,
      },
      writing: {
        belowMinWords: writingShort.length,
        evaluated: exams.filter((e) => e.writingTask).length,
        rows: writingShort,
      },
      speaking: {
        histogram: bulletHistogram,
        partsBelow3Bullets: bulletShort.length,
        totalParts: exams.reduce((acc, e) => acc + (e.speakingTask?.parts.length ?? 0), 0),
      },
      answerDistribution,
      durationMismatch,
      duplicatedPrompts,
      bandGaps,
      scoringSamples,
    };

    // ------------------------------------------------------------------ gates
    const failures = [];
    if (structure.exams !== 100) failures.push(`exams=${structure.exams} (esperado 100)`);
    if (structure.types !== 25) failures.push(`types=${structure.types} (esperado 25)`);
    for (const [id, count] of Object.entries(structure.perType)) {
      if (count !== 4) failures.push(`${id}: ${count} exames (esperado 4)`);
    }
    if (structure.examsBelow12Questions.length) {
      failures.push(`exames com <12 questões: ${structure.examsBelow12Questions.join(', ')}`);
    }
    if (structure.examsWithout3SpeakingParts.length) {
      failures.push(`exames sem 3 partes orais: ${structure.examsWithout3SpeakingParts.join(', ')}`);
    }
    if (structure.duplicateExamIds.length) {
      failures.push(`IDs duplicados: ${structure.duplicateExamIds.join(', ')}`);
    }
    if (structure.readingWithoutPassage.length) {
      failures.push(`reading sem passagem: ${structure.readingWithoutPassage.length}`);
    }
    if (structure.listeningWithoutAudio.length) {
      failures.push(`listening sem áudio: ${structure.listeningWithoutAudio.length}`);
    }
    if (leaks.length) {
      failures.push(`vazamento PT em B2/C1: ${leaks.length} campo(s)`);
    }
    if (duplicatedPrompts.length) {
      failures.push(`prompts duplicados no mesmo exame: ${duplicatedPrompts.length}`);
    }
    if (bandGaps.length) {
      failures.push(`lacunas nas tabelas de bandas: ${bandGaps.map((b) => b.id).join(', ')}`);
    }
    // Onda final de autoria (E2): exames com passagens abaixo do perfil de texto
    // ou acima do teto anti-simulação só podem passar com a autoria das ondas.
    if (report.textProfile.pendingExams > 0) {
      failures.push(
        `perfil de texto: ${report.textProfile.pendingExams}/${exams.length} exames pendentes (Onda final de autoria E2)`,
      );
    }
    const aboveMaxExams = report.textProfile.exams.filter((e) =>
      e.passages.some((p) => p.aboveMax),
    );
    if (aboveMaxExams.length) {
      failures.push(
        `passagens acima do teto anti-simulação: ${aboveMaxExams.map((e) => e.id).join(', ')}`,
      );
    }
    // C8.1 (CUR-01..CUR-03): fechamento integral dos simulados — os quatro KPIs
    // do radar passam a bloquear o --strict (antes eram apenas informativos).
    if (report.writing.belowMinWords > 0) {
      failures.push(
        `writing: ${report.writing.belowMinWords} modelAnswer abaixo de minWords (C8.1/CUR-01)`,
      );
    }
    if (report.speaking.partsBelow3Bullets > 0) {
      failures.push(
        `speaking: ${report.speaking.partsBelow3Bullets} partes com menos de 3 bullets (C8.1/CUR-02)`,
      );
    }
    for (const letter of ['A', 'B', 'C', 'D']) {
      const letterPct = pct(answerDistribution[letter], structure.totalQuestions);
      if (letterPct < 22 || letterPct > 28) {
        failures.push(
          `gabarito ${letter}: ${letterPct.toFixed(1)}% fora da faixa 22%–28% (C8.1/CUR-03)`,
        );
      }
    }
    if (answerDistribution.other > 0) {
      failures.push(`gabarito: ${answerDistribution.other} questões sem alternativa A–D (C8.1/CUR-03)`);
    }
    if (durationMismatch.length > 0) {
      failures.push(
        `duração divergente oficial × simulação: ${durationMismatch.length} exame(s) (C8.1/CUR-03)`,
      );
    }

    await mkdir(reportDir, { recursive: true });
    await writeFile(reportPath, JSON.stringify(report, null, 2), 'utf8');
    if (jsonOutPath) {
      await writeFile(jsonOutPath, JSON.stringify(report, null, 2), 'utf8');
    }

    console.log('Simulados — auditoria');
    console.log(`  exames: ${structure.exams} · formatos: ${structure.types} · questões: ${structure.totalQuestions}`);
    console.log(
      `  questões/exame: p50 ${structure.questionsPerExam.p50} · mín ${structure.questionsPerExam.min}`,
    );
    console.log(
      `  seções: reading ${structure.sectionTotals.reading} · listening ${structure.sectionTotals.listening} · language_use ${structure.sectionTotals.language_use}`,
    );
    console.log(
      `  imersão B2/C1: ${leakSteps}/${totalSteps} campos com PT (${pct(leakSteps, totalSteps).toFixed(2)}%)`,
    );
    console.log(
      `  perfil de texto: ${report.textProfile.pendingExams}/${exams.length} exames pendentes`,
    );
    console.log(
      `  writing abaixo de minWords: ${report.writing.belowMinWords}/${report.writing.evaluated}`,
    );
    console.log(
      `  speaking <3 bullets: ${report.speaking.partsBelow3Bullets}/${report.speaking.totalParts}`,
    );
    console.log(
      `  gabarito: A ${answerDistribution.A} · B ${answerDistribution.B} · C ${answerDistribution.C} · D ${answerDistribution.D}`,
    );
    console.log(`  duração divergente: ${durationMismatch.length}`);
    console.log(`  prompts duplicados: ${duplicatedPrompts.length}`);
    console.log(`  tabelas de bandas com lacuna: ${bandGaps.length}`);

    // AUD-P0-04: diagnóstico transparente de repetição literal, listas de vírgulas, و-soup árabe e espaços artificiais CJK
    const checkProse = process.argv.includes('--check-prose');
    let repeatedSentencePassages = 0;
    let commaSoupPassages = 0;
    let arabicWawSoupPassages = 0;
    let cjkArtificialSpacePassages = 0;
    for (const exam of exams) {
      const seenPassages = new Set();
      for (const q of exam.questions ?? []) {
        const text = typeof q?.passageText === 'string' ? q.passageText.trim() : '';
        if (!text || seenPassages.has(text)) continue;
        seenPassages.add(text);
        const sents = text
          .split(/[.!?。！？؟]+/)
          .map((s) => s.trim().toLowerCase())
          .filter((s) => s.length >= 20);
        const sentCounts = new Map();
        for (const s of sents) sentCounts.set(s, (sentCounts.get(s) ?? 0) + 1);
        if ([...sentCounts.values()].some((c) => c >= 2)) repeatedSentencePassages += 1;
        if (sents.some((s) => (s.match(/[,،、，]/g) ?? []).length >= 8)) commaSoupPassages += 1;
        if (exam.languageCode === 'ar' && sents.some((s) => (s.match(/\sو[^\s]/g) ?? []).length >= 6)) {
          arabicWawSoupPassages += 1;
        }
        if (exam.languageCode === 'ja' || exam.languageCode === 'zh') {
          const cjkChars = (text.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/g) ?? []).length;
          const spaces = (text.match(/ /g) ?? []).length;
          if (cjkChars >= 40 && spaces / cjkChars > 0.05) cjkArtificialSpacePassages += 1;
        }
      }
    }
    console.log(
      `  prosa (AUD-P0-04 diagnóstico): repetição literal=${repeatedSentencePassages} · listas>=8 vírgulas=${commaSoupPassages} · ar و-soup=${arabicWawSoupPassages} · cjk espaços=${cjkArtificialSpacePassages}`,
    );
    if (
      checkProse &&
      (repeatedSentencePassages > 0 ||
        commaSoupPassages > 0 ||
        arabicWawSoupPassages > 0 ||
        cjkArtificialSpacePassages > 0)
    ) {
      failures.push(
        `prosa (AUD-P0-04): ${repeatedSentencePassages} passagens com frases repetidas, ${commaSoupPassages} com listas>=8 vírgulas, ${arabicWawSoupPassages} ar و-soup, ${cjkArtificialSpacePassages} cjk espaços artificiais`,
      );
    }

    console.log(`  relatório: ${path.relative(projectRoot, reportPath)}`);

    if (failures.length) {
      console.log('\nKPIs bloqueantes em regressão:');
      for (const failure of failures) console.log(`  - ${failure}`);
      if (strict) process.exitCode = 1;
      else console.log('\n(rode com --strict para falhar o build)');
    } else {
      console.log('\nKPIs bloqueantes: OK');
    }
  } finally {
    await cleanup();
  }
}

function duplicateValues(values) {
  const seen = new Set();
  const dupes = new Set();
  for (const value of values) {
    if (seen.has(value)) dupes.add(value);
    else seen.add(value);
  }
  return [...dupes];
}

main().catch((error) => {
  console.error('[exams-audit] falhou:', error);
  process.exit(1);
});
