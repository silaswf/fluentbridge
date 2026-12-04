/**
 * @file src/utils/__tests__/checkpointFlow.test.ts
 * @description F4 — Testes de persistência: `checkpointResults`, `completedCheckpoints`, `passed`, `attempts`, XP bônus só se `passed`, refazer não farma XP, `mergeCheckpointResults`, `checkpointGateMode`.
 */
import { describe, expect, it } from 'vitest';
import {
  applyCheckpointResult,
  checkpointPassed,
  mergeCheckpointResults,
} from '../curriculum/checkpointEngine';
import { CURRICULUM_FLAGS } from '../../config/curriculumFlags';

describe('F4 — checkpointFlow', () => {
  it('checkpointResults + completedCheckpoints; ignora score < pass; registra tentativa', () => {
    const current = { checkpointResults: {}, completedCheckpoints: [] };
    const fail = applyCheckpointResult(current, 'chk-1', 60, 'B2', { awardXp: 60 });
    expect(fail.passed).toBe(false);
    expect(fail.checkpointResults['chk-1'].passed).toBe(false);
    expect(fail.checkpointResults['chk-1'].scorePercent).toBe(60);
    expect(fail.completedCheckpoints).toEqual([]);
    expect(fail.xpBonus).toBe(0);

    const pass = applyCheckpointResult(fail, 'chk-1', 80, 'B2', { awardXp: 60 });
    expect(pass.passed).toBe(true);
    expect(pass.checkpointResults['chk-1'].passed).toBe(true);
    expect(pass.checkpointResults['chk-1'].attempts).toBe(2);
    expect(pass.completedCheckpoints).toContain('chk-1');
    expect(pass.xpBonus).toBe(60);
  });

  it('refazer não farma XP; idempotente por checkpointId', () => {
    const first = applyCheckpointResult({ checkpointResults: {}, completedCheckpoints: [] }, 'chk-1', 90, 'A1', { awardXp: 60 });
    expect(first.xpBonus).toBe(60);
    const second = applyCheckpointResult(first, 'chk-1', 95, 'A1', { awardXp: 60 });
    expect(second.xpBonus).toBe(0);
    expect(second.completedCheckpoints.filter((x) => x === 'chk-1').length).toBe(1);
    expect(second.checkpointResults['chk-1'].attempts).toBe(2);
  });

  it('mergeCheckpointResults: checkpoint aprovado vence; undefined não sobrescreve', () => {
    const a = { c1: { scorePercent: 70, passed: true, attempts: 1, completedAt: '2026-12-04' } };
    const b = { c1: { scorePercent: 90, passed: false, attempts: 3, completedAt: '2026-12-04' } };
    const merged = mergeCheckpointResults(a, b);
    expect(merged.c1.passed).toBe(true);
    expect(merged.c1.scorePercent).toBe(90);
    expect(merged.c1.attempts).toBe(3);
    expect(mergeCheckpointResults(a, undefined)).toEqual(a);
  });

  it('checkpointPassed threshold por nível; `checkpointGateMode` default soft', () => {
    expect(checkpointPassed(74, 'B1')).toBe(false);
    expect(checkpointPassed(75, 'B1')).toBe(true);
    expect(CURRICULUM_FLAGS.checkpointGateMode).toBe('soft');
    expect(CURRICULUM_FLAGS.cumulativeCheckpoints).toBe(true);
  });
});
