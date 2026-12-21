/**
 * @file src/utils/__tests__/masteryEngine.test.ts
 * @description F3 — Testes do motor de domínio: `scoreLesson`, `applyMastery`, `applyLessonMastery`, idempotência, `masteryByConcept`, `SPEAKING_PASS`, migração `v0` e merge.
 */
import { describe, expect, it } from 'vitest';
import {
  applyLessonMastery,
  applyMastery,
  applyMasteryDeltas,
  CURRICULUM_SCHEMA_VERSION,
  emptyTelemetry,
  evaluateSpeaking,
  getMasteryByConcept,
  mergeMasteryByConcept,
  migrateCurriculumState,
  recordAttempt,
  scoreLesson,
  similarity,
  SPEAKING_PASS,
  thresholdForLevel,
} from '../curriculum/masteryEngine';

function stats(partial: Partial<Parameters<typeof scoreLesson>[0]>): Parameters<typeof scoreLesson>[0] {
  return { ...emptyTelemetry(), ...partial };
}

describe('F3 — masteryEngine', () => {
  it('10/10 ⇒ delta +4..+5', () => {
    const s = scoreLesson(stats({ total: 10, correct: 10, incorrect: 0 }), 'A1');
    expect(s.accuracy).toBe(1);
    expect(s.skillDelta).toBeGreaterThanOrEqual(4);
    expect(s.skillDelta).toBeLessThanOrEqual(5);
    expect(s.flags.failed).toBe(false);
  });

  it('5/10 ⇒ ~-1; 2/10 ⇒ -2 + failed', () => {
    expect(scoreLesson(stats({ total: 10, correct: 5, incorrect: 5 }), 'B1').skillDelta).toBe(-1);
    const low = scoreLesson(stats({ total: 10, correct: 2, incorrect: 8 }), 'B1');
    expect(low.skillDelta).toBe(-2);
    expect(low.flags.failed).toBe(true);
    expect(low.accuracy).toBe(0.2);
  });

  it('hints/rushed aplicam penalidade; clamp −2…+5', () => {
    const perfect = scoreLesson(stats({ total: 10, correct: 10, incorrect: 0 }), 'A1');
    const hinted = scoreLesson(stats({ total: 10, correct: 10, incorrect: 0, hintsUsed: 4 }), 'A1');
    expect(hinted.skillDelta).toBe(perfect.skillDelta - 1);
    expect(hinted.flags.hintHeavy).toBe(true);
    const rushed = scoreLesson(stats({ total: 10, correct: 10, incorrect: 0, estimatedMinutes: 10, minutesSpent: 2 }), 'A1');
    expect(rushed.flags.rushed).toBe(true);
    expect(rushed.skillDelta).toBeLessThan(perfect.skillDelta);
    expect(perfect.skillDelta).toBeLessThanOrEqual(5);
    expect(lowClamp()).toBe(-2);
  });
  function lowClamp() { return scoreLesson(stats({ total: 10, correct: 0, incorrect: 10, hintsUsed: 9, estimatedMinutes: 10, minutesSpent: 1 }), 'A1').skillDelta; }

  it('masteryByConcept clamp 0..1; fallback skillScores/100', () => {
    expect(applyMastery(0.95, 0.5)).toBe(1);
    expect(applyMastery(0.05, -0.5)).toBe(0);
    expect(applyMasteryDeltas({ a: 0.5 }, { a: 0.08, b: -0.05 })).toEqual({ a: 0.58, b: 0 });
    expect(getMasteryByConcept({ x: 0.7 }, 'x')).toBe(0.7);
    expect(getMasteryByConcept(undefined, 'x', 80)).toBe(0.8);
  });

  it('applyLessonMastery: skills só praticadas, delta !== 0; cap 200; idempotência por lessonId', () => {
    const state = { skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 }, masteryByConcept: {}, lessonAttemptLog: [] };
    const input = {
      stats: stats({ total: 10, correct: 10, incorrect: 0 }),
      level: 'A1' as const,
      conceptKeys: ['concept_x'],
      practicedSkills: ['listening' as const],
      lessonId: 'lesson-1',
      topicId: 't1',
      at: '2026-12-04T00:00:00Z',
    };
    const first = applyLessonMastery(state, input);
    expect(first.applied).toBe(true);
    expect(first.state.skillScores.listening).toBe(50 + first.score.skillDelta);
    expect(first.state.skillScores.reading).toBe(50);
    expect(first.state.masteryByConcept!.concept_x).toBeGreaterThan(0);
    const log = first.state.lessonAttemptLog!;
    expect(log.length).toBe(1);
    expect(log[0].id).toBe('lesson-1');

    const second = applyLessonMastery(first.state, input);
    expect(second.applied).toBe(false);
    expect(second.state).toBe(first.state);
    expect(second.state.lessonAttemptLog!.length).toBe(1);
  });

  it('cap 200 FIFO', () => {
    let state: Parameters<typeof applyLessonMastery>[0] = {
      skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 },
      masteryByConcept: {},
      lessonAttemptLog: [],
    };
    for (let i = 0; i < 210; i += 1) {
      state = applyLessonMastery(state, { stats: stats({ total: 1, correct: 1 }), level: 'A1', conceptKeys: ['c'], practicedSkills: [], lessonId: `l${i}`, topicId: 't', at: `2026-12-04T00:00:${String(i % 60).padStart(2, '0')}Z` }).state;
    }
    expect(state.lessonAttemptLog!.length).toBe(200);
    expect(state.lessonAttemptLog![199].id).toBe('l209');
  });

  it('mergeMasteryByConcept por chave; undefined não sobrescreve; maior vence', () => {
    expect(mergeMasteryByConcept({ a: 0.4, b: 0.2 }, { a: 0.6, c: 0.3 })).toEqual({ a: 0.6, b: 0.2, c: 0.3 });
    expect(mergeMasteryByConcept({ a: 0.4 }, undefined)).toEqual({ a: 0.4 });
  });

  it('migração v0 → v1 pura, nada perdido', () => {
    const v0 = { id: 'u', skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 }, completedTopicIds: ['a'] };
    const migrated = migrateCurriculumState(v0);
    expect(migrated.curriculumSchemaVersion).toBe(CURRICULUM_SCHEMA_VERSION);
    expect(migrated.masteryByConcept).toEqual({});
    expect(migrated.lessonAttemptLog).toEqual([]);
    expect(migrated.completedTopicIds).toEqual(['a']);
    expect((migrated as { id?: string }).id).toBe('u');
  });
});

describe('F3 — Speaking real', () => {
  it('SPEAKING_PASS por nível; identificador idêntico pass; "uh" fail; limiar por nível', () => {
    expect(SPEAKING_PASS).toEqual({ A1: 0.5, A2: 0.55, B1: 0.6, B2: 0.7, C1: 0.75 });
    expect(thresholdForLevel('A1')).toBe(0.5);
    expect(thresholdForLevel('C1')).toBe(0.75);
    expect(similarity('hello world', 'hello world')).toBe(1);
    expect(evaluateSpeaking('hello world', 'hello world', 'A1').correct).toBe(true);
    expect(evaluateSpeaking('uh', 'hello world', 'A1').correct).toBe(false);
    expect(evaluateSpeaking('', 'hello world', 'A1').correct).toBe(false);
    expect(evaluateSpeaking('hello world', 'hello world', 'C1').correct).toBe(true);
    expect(evaluateSpeaking('hello world', 'hello world', 'C1', false).correct).toBe(false); // STT sem confiança
  });

  it('modo acessível por texto digitado usa mesmo limiar', () => {
    expect(evaluateSpeaking('Bonjour', 'Bonjour', 'A1').correct).toBe(true);
    expect(evaluateSpeaking('Bonj', 'Bonjour', 'A1').score).toBeLessThan(0.5);
  });
});

describe('F3 — telemetria', () => {
  it('recordAttempt agrega total/correct/incorrect/hints/byStepType/failedStepIds', () => {
    let t = emptyTelemetry();
    t = recordAttempt(t, { stepId: 's1', type: 'listening', correct: true, usedHint: true });
    t = recordAttempt(t, { stepId: 's2', type: 'listening', correct: false });
    t = recordAttempt(t, { stepId: 's1', type: 'reading', correct: false });
    expect(t.total).toBe(3);
    expect(t.correct).toBe(1);
    expect(t.incorrect).toBe(2);
    expect(t.hintsUsed).toBe(1);
    expect(t.byStepType.listening).toEqual({ total: 2, correct: 1 });
    expect(t.failedStepIds.sort()).toEqual(['s1', 's2']);
  });
});
