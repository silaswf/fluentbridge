/**
 * @file src/utils/__tests__/lessonTelemetry.test.ts
 * @description F3 — Testes de telemetria de lição: `LessonTelemetry`, `recordAttempt`, `byStepType`, `failedStepIds`, `hintsUsed`, `conceptKeys`, sem `+7`, integração `applyLessonMastery`.
 */
import { describe, expect, it } from 'vitest';
import { applyLessonMastery, emptyTelemetry, recordAttempt, scoreLesson } from '../curriculum/masteryEngine';

describe('F3 — lessonTelemetry', () => {
  it('LessonTelemetry shape', () => {
    const t = emptyTelemetry();
    expect(t).toEqual({ total: 0, correct: 0, incorrect: 0, hintsUsed: 0, byStepType: {}, failedStepIds: [] });
  });

  it('byStepType + failedStepIds + hintsUsed', () => {
    let t = emptyTelemetry();
    t = recordAttempt(t, { stepId: 'm1', type: 'matching', correct: false, usedHint: true });
    t = recordAttempt(t, { stepId: 'm1', type: 'matching', correct: true });
    expect(t.byStepType.matching).toEqual({ total: 2, correct: 1 });
    expect(t.failedStepIds).toEqual(['m1']);
    expect(t.hintsUsed).toBe(1);
  });

  it('conceptKeys fluyem para `conceptDeltas` e `applyLessonMastery`', () => {
    const t = { ...emptyTelemetry(), total: 4, correct: 3, incorrect: 1, conceptKeys: ['concept_a'] };
    const score = scoreLesson(t, 'B1');
    expect(score.conceptDeltas.concept_a).toBeDefined();
    const applied = applyLessonMastery(
      { skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 } },
      { stats: t, level: 'B1', conceptKeys: ['concept_a'], practicedSkills: ['reading'], lessonId: 'x', topicId: 't' },
    );
    expect(applied.state.masteryByConcept!.concept_a).toBeGreaterThan(0);
    expect(applied.state.lessonAttemptLog![0].conceptKeys).toEqual(['concept_a']);
  });

  it('sem `+7` fixo: lição perfeita vs ruim produz deltas diferentes', () => {
    const good = applyLessonMastery(
      { skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 } },
      { stats: { ...emptyTelemetry(), total: 8, correct: 8 }, level: 'A1', conceptKeys: ['c'], practicedSkills: ['listening'], lessonId: 'good', topicId: 't' },
    );
    const bad = applyLessonMastery(
      { skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 } },
      { stats: { ...emptyTelemetry(), total: 8, correct: 1, incorrect: 7 }, level: 'A1', conceptKeys: ['c'], practicedSkills: ['listening'], lessonId: 'bad', topicId: 't' },
    );
    expect(good.score.skillDelta).not.toBe(7);
    expect(good.score.skillDelta).not.toBe(bad.score.skillDelta);
    expect(good.state.skillScores.listening).not.toBe(bad.state.skillScores.listening);
  });
});
