/**
 * @file src/utils/tutor/simulationEvaluator.ts
 * @description F8.8 — Avaliador independente de simulação humana: compara saídas observadas contra expectativas prévias (*ground truth*), registra divergências e gera relatório de qualidade por idioma, nível CEFR e perfil sintético.
 * @exports SimulationObservedOutput, SimulationDivergence, BucketStats, F8QualityReport, evaluateSimulationAgainstGroundTruth
 */
import type { CEFRLevel, LanguageCode } from '../../types/learning';
import type {
  GroundTruthCase,
  SyntheticProfileId,
} from '../__tests__/fixtures/f8GroundTruth';
import type { ErrorTag } from './errorTaxonomy';
import type { MissionEvaluationResult } from './tutorMissionRubric';
import type { TutorScoreDelta } from './tutorSessionScoring';

export interface SimulationObservedOutput {
  caseId: string;
  mission: MissionEvaluationResult;
  errorTags: ErrorTag[];
  scoreDelta: TutorScoreDelta;
}

export interface SimulationDivergence {
  caseId: string;
  languageCode: LanguageCode;
  level: CEFRLevel;
  profile: SyntheticProfileId;
  field: string;
  expected: unknown;
  actual: unknown;
}

export interface BucketStats {
  total: number;
  passed: number;
  failed: number;
  passRate: number;
}

export interface F8QualityReport {
  generatedAt: string;
  totalCases: number;
  passedCases: number;
  failedCases: number;
  passRate: number;
  divergences: SimulationDivergence[];
  byProfile: Record<string, BucketStats>;
  byLanguage: Record<string, BucketStats>;
  byLevel: Record<string, BucketStats>;
  realProviderProbe?: {
    executed: boolean;
    status: string;
    note: string;
  };
}

function recordBucket(
  map: Record<string, BucketStats>,
  key: string,
  passed: boolean,
): void {
  const cur = map[key] ?? { total: 0, passed: 0, failed: 0, passRate: 0 };
  cur.total += 1;
  if (passed) cur.passed += 1;
  else cur.failed += 1;
  cur.passRate = Number((cur.passed / cur.total).toFixed(4));
  map[key] = cur;
}

/**
 * Avalia os resultados observados da simulação contra o fixture externo de *ground truth*.
 * Nunca modifica nem ajusta critérios para fazer passar: qualquer divergência é registrada explicitamente.
 */
export function evaluateSimulationAgainstGroundTruth(
  cases: GroundTruthCase[],
  observedById: Map<string, SimulationObservedOutput>,
  realProviderProbe?: F8QualityReport['realProviderProbe'],
): F8QualityReport {
  const divergences: SimulationDivergence[] = [];
  const byProfile: Record<string, BucketStats> = {};
  const byLanguage: Record<string, BucketStats> = {};
  const byLevel: Record<string, BucketStats> = {};
  let passedCases = 0;

  for (const tc of cases) {
    const obs = observedById.get(tc.id);
    const caseDivs: SimulationDivergence[] = [];

    if (!obs) {
      caseDivs.push({
        caseId: tc.id,
        languageCode: tc.languageCode,
        level: tc.level,
        profile: tc.profile,
        field: 'observedOutput',
        expected: 'present',
        actual: 'missing',
      });
    } else {
      if (obs.mission.status !== tc.expected.missionStatus) {
        caseDivs.push({
          caseId: tc.id,
          languageCode: tc.languageCode,
          level: tc.level,
          profile: tc.profile,
          field: 'mission.status',
          expected: tc.expected.missionStatus,
          actual: obs.mission.status,
        });
      }
      if (obs.mission.completed !== tc.expected.missionCompleted) {
        caseDivs.push({
          caseId: tc.id,
          languageCode: tc.languageCode,
          level: tc.level,
          profile: tc.profile,
          field: 'mission.completed',
          expected: tc.expected.missionCompleted,
          actual: obs.mission.completed,
        });
      }
      if (obs.mission.isCalibratedProbability !== false) {
        caseDivs.push({
          caseId: tc.id,
          languageCode: tc.languageCode,
          level: tc.level,
          profile: tc.profile,
          field: 'mission.isCalibratedProbability',
          expected: false,
          actual: obs.mission.isCalibratedProbability,
        });
      }
      for (const reqTag of tc.expected.requiredErrorTags ?? []) {
        if (!obs.errorTags.includes(reqTag)) {
          caseDivs.push({
            caseId: tc.id,
            languageCode: tc.languageCode,
            level: tc.level,
            profile: tc.profile,
            field: 'errorTags.required',
            expected: reqTag,
            actual: obs.errorTags,
          });
        }
      }
      for (const forbTag of tc.expected.forbiddenErrorTags ?? []) {
        if (obs.errorTags.includes(forbTag)) {
          caseDivs.push({
            caseId: tc.id,
            languageCode: tc.languageCode,
            level: tc.level,
            profile: tc.profile,
            field: 'errorTags.forbidden',
            expected: `not ${forbTag}`,
            actual: obs.errorTags,
          });
        }
      }
      if (
        tc.expected.scoreProtectedNeutral !== undefined &&
        obs.scoreDelta.protectedNeutral !== tc.expected.scoreProtectedNeutral
      ) {
        caseDivs.push({
          caseId: tc.id,
          languageCode: tc.languageCode,
          level: tc.level,
          profile: tc.profile,
          field: 'scoreDelta.protectedNeutral',
          expected: tc.expected.scoreProtectedNeutral,
          actual: obs.scoreDelta.protectedNeutral,
        });
      }
      if (
        tc.expected.mustRejectRepetition &&
        !obs.scoreDelta.repetitionDetected
      ) {
        caseDivs.push({
          caseId: tc.id,
          languageCode: tc.languageCode,
          level: tc.level,
          profile: tc.profile,
          field: 'scoreDelta.repetitionDetected',
          expected: true,
          actual: obs.scoreDelta.repetitionDetected,
        });
      }
    }

    const ok = caseDivs.length === 0;
    if (ok) passedCases += 1;
    divergences.push(...caseDivs);
    recordBucket(byProfile, tc.profile, ok);
    recordBucket(byLanguage, tc.languageCode, ok);
    recordBucket(byLevel, tc.level, ok);
  }

  return {
    generatedAt: new Date().toISOString(),
    totalCases: cases.length,
    passedCases,
    failedCases: cases.length - passedCases,
    passRate: cases.length > 0 ? Number((passedCases / cases.length).toFixed(4)) : 1,
    divergences,
    byProfile,
    byLanguage,
    byLevel,
    ...(realProviderProbe ? { realProviderProbe } : {}),
  };
}
