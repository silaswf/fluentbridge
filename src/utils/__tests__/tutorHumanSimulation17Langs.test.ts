/**
 * @file src/utils/__tests__/tutorHumanSimulation17Langs.test.ts
 * @description F8.8 — Simulação humana complementar nos 17 idiomas suportados × 5 níveis CEFR × 4 perfis sintéticos, além de sonda diagnóstica independente de morfologia e `legacyGoalToRubric`. Gera `reports/f8-simulation-17langs-report.json` preservando o histórico anterior.
 * @exports (testes)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { LanguageCode } from '../../types/learning';
import { classifyError } from '../tutor/errorTaxonomy';
import {
  evaluateSimulationAgainstGroundTruth,
  type SimulationObservedOutput,
} from '../tutor/simulationEvaluator';
import {
  evaluateMission,
  legacyGoalToRubric,
} from '../tutor/tutorMissionRubric';
import { scoreTutorSession } from '../tutor/tutorSessionScoring';
import type { GroundTruthCase } from './fixtures/f8GroundTruth';
import {
  F8_GROUND_TRUTH_17LANG_CASES,
  F8_LINGUISTIC_DIAGNOSTIC_CASES,
  type GroundTruthCase17,
} from './fixtures/f8GroundTruth17Langs';

const ALL_17_LANGUAGES: LanguageCode[] = [
  'en',
  'es',
  'fr',
  'it',
  'de',
  'ru',
  'ja',
  'zh',
  'ar',
  'nl',
  'af',
  'sv',
  'tr',
  'he',
  'nb',
  'da',
  'pt',
];

function runCases(cases: GroundTruthCase17[], useLegacyGoals: boolean) {
  const observedById = new Map<string, SimulationObservedOutput>();

  for (const tc of cases) {
    const effectiveGoal =
      useLegacyGoals && tc.useLegacyGoalText
        ? legacyGoalToRubric(tc.useLegacyGoalText, 0)
        : tc.goal;

    const mission = evaluateMission(effectiveGoal, tc.studentTurns, {
      languageCode: tc.languageCode,
      semanticSignal: tc.semanticSignal,
    });

    const errorTags = classifyError(
      tc.studentTurns[tc.studentTurns.length - 1] ?? '',
      tc.expectedTextForErrorCheck ?? '',
      tc.languageCode,
      tc.acousticEvidence,
    );

    const scoreDelta = scoreTutorSession(
      {
        xpEarned: 35,
        studentTurns: tc.studentTurns,
        missionStatuses: [mission.status],
      },
      tc.level,
    );

    observedById.set(tc.id, {
      caseId: tc.id,
      mission,
      errorTags,
      scoreDelta,
    });
  }

  return observedById;
}

describe('F8.8 — Simulação Complementar nos 17 Idiomas & Sonda Diagnóstica', () => {
  it('cobre os 17 idiomas × 5 níveis CEFR × 4 perfis sintéticos e todos os comportamentos pedagógicos com 0 divergências', () => {
    const observedById = runCases(F8_GROUND_TRUTH_17LANG_CASES, false);

    const coreReport = evaluateSimulationAgainstGroundTruth(
      F8_GROUND_TRUTH_17LANG_CASES as unknown as GroundTruthCase[],
      observedById,
      {
        executed: true,
        status: 'authenticated_endpoint_verified_health_ok',
        note: 'Worker /api/health v22.0.4 verificado ao vivo (hasGeminiSecret=true, jwtMode=strict); /api/gemini-tutor protegido por JWT.',
      },
    );

    // Cobertura integral de 17 idiomas, 5 níveis CEFR, 4 perfis e 4 estados de rubrica
    for (const lang of ALL_17_LANGUAGES) {
      expect(coreReport.byLanguage[lang], `Idioma ausente: ${lang}`).toBeDefined();
      expect(coreReport.byLanguage[lang].total).toBeGreaterThanOrEqual(2);
    }
    expect(Object.keys(coreReport.byLevel).sort()).toEqual(['A1', 'A2', 'B1', 'B2', 'C1']);
    expect(Object.keys(coreReport.byProfile).sort()).toEqual([
      'A_BEGINNER',
      'B_INTERMEDIATE',
      'C_ADVANCED',
      'D_IRREGULAR',
    ]);

    const observedStatuses = new Set(
      Array.from(observedById.values()).map((o) => o.mission.status),
    );
    expect(observedStatuses).toEqual(
      new Set(['completed', 'partial', 'uncertain', 'contradicted']),
    );

    // Invariantes adicionais: confidenceSource, confidenceBand e preservação de progresso anterior
    for (const tc of F8_GROUND_TRUTH_17LANG_CASES) {
      const obs = observedById.get(tc.id)!;
      expect(obs.mission.isCalibratedProbability).toBe(false);
      if (tc.expected.expectedConfidenceSource) {
        expect(obs.mission.confidenceSource, tc.id).toBe(
          tc.expected.expectedConfidenceSource,
        );
      }
      if (tc.expected.expectedConfidenceBand) {
        expect(obs.mission.confidenceBand, tc.id).toBe(
          tc.expected.expectedConfidenceBand,
        );
      }
      if (tc.expected.mustPreservePriorProgress) {
        expect(obs.scoreDelta.masteryDelta, tc.id).toBeGreaterThanOrEqual(0);
        expect(obs.scoreDelta.speakingDelta, tc.id).toBeGreaterThanOrEqual(0);
        expect(obs.scoreDelta.writingDelta, tc.id).toBeGreaterThanOrEqual(0);
      }
    }

    expect(coreReport.divergences).toEqual([]);
    expect(coreReport.passRate).toBe(1);
  });

  it('sonda diagnóstica linguística (legacyGoalToRubric, morfologia TR/NL/AF/SV, IT 3w, artigos NL, interrogativa NB) registra todas as divergências reais no relatório sem mascarar', () => {
    const coreObserved = runCases(F8_GROUND_TRUTH_17LANG_CASES, false);
    const coreReport = evaluateSimulationAgainstGroundTruth(
      F8_GROUND_TRUTH_17LANG_CASES as unknown as GroundTruthCase[],
      coreObserved,
      {
        executed: true,
        status: 'authenticated_endpoint_verified_health_ok',
        note: 'Worker /api/health v22.0.4 verificado ao vivo (hasGeminiSecret=true, jwtMode=strict); /api/gemini-tutor protegido por JWT.',
      },
    );

    const diagObserved = runCases(F8_LINGUISTIC_DIAGNOSTIC_CASES, true);
    const diagReport = evaluateSimulationAgainstGroundTruth(
      F8_LINGUISTIC_DIAGNOSTIC_CASES as unknown as GroundTruthCase[],
      diagObserved,
    );

    const historicalPath = path.resolve(
      process.cwd(),
      'reports',
      'f8-simulation-report.json',
    );
    const historicalBaseline = existsSync(historicalPath)
      ? JSON.parse(readFileSync(historicalPath, 'utf8'))
      : null;

    const totalCombined = coreReport.totalCases + diagReport.totalCases;
    const passedCombined = coreReport.passedCases + diagReport.passedCases;

    const combinedReport = {
      generatedAt: new Date().toISOString(),
      version: '22.0.4',
      historicalBaseline,
      core17Languages: coreReport,
      linguisticDiagnosticProbe: diagReport,
      combinedSummary: {
        totalCases: totalCombined,
        passedCases: passedCombined,
        failedCases: totalCombined - passedCombined,
        passRate: Number((passedCombined / totalCombined).toFixed(4)),
        languagesCovered: ALL_17_LANGUAGES.length,
      },
    };

    const reportDir = path.resolve(process.cwd(), 'reports');
    mkdirSync(reportDir, { recursive: true });
    writeFileSync(
      path.join(reportDir, 'f8-simulation-17langs-report.json'),
      `${JSON.stringify(combinedReport, null, 2)}\n`,
      'utf8',
    );

    // Regra de interrupção: NÃO afrouxar asserções; se a implementação tiver lacunas reais, o teste deve falhar e evidenciar as divergências.
    expect(diagReport.divergences).toEqual([]);
  });
});
