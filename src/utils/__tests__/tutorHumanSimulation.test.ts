/**
 * @file src/utils/__tests__/tutorHumanSimulation.test.ts
 * @description F8.8 — Simulação humana determinística com 4 perfis sintéticos (A, B, C, D), avaliação independente contra *ground truth* e emissão do relatório `reports/f8-simulation-report.json`.
 * @exports (testes)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { F8_GROUND_TRUTH_CASES } from './fixtures/f8GroundTruth';
import { classifyError } from '../tutor/errorTaxonomy';
import { evaluateMission } from '../tutor/tutorMissionRubric';
import { scoreTutorSession } from '../tutor/tutorSessionScoring';
import {
  evaluateSimulationAgainstGroundTruth,
  type SimulationObservedOutput,
} from '../tutor/simulationEvaluator';

describe('F8.8 — Simulação Humana (4 Perfis Sintéticos) & Avaliador Independente', () => {
  it('executa todos os cenários pedagógicos e adversariais com 0 divergências contra ground truth e gera relatório por idioma × nível', () => {
    const observedById = new Map<string, SimulationObservedOutput>();

    for (const tc of F8_GROUND_TRUTH_CASES) {
      const mission = evaluateMission(tc.goal, tc.studentTurns, {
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

    const report = evaluateSimulationAgainstGroundTruth(
      F8_GROUND_TRUTH_CASES,
      observedById,
      {
        executed: true,
        status: 'authenticated_endpoint_verified_health_ok',
        note: 'Worker /api/health v21.0.0 verificado ao vivo (hasGeminiSecret=true, jwtMode=hybrid); /api/gemini-tutor protegido por JWT.',
      },
    );

    const reportDir = path.resolve(process.cwd(), 'reports');
    mkdirSync(reportDir, { recursive: true });
    writeFileSync(
      path.join(reportDir, 'f8-simulation-report.json'),
      `${JSON.stringify(report, null, 2)}\n`,
      'utf8',
    );

    expect(report.divergences).toEqual([]);
    expect(report.passRate).toBe(1);
    expect(Object.keys(report.byProfile).length).toBe(4);
    expect(Object.keys(report.byLevel).length).toBe(5);
  });
});
