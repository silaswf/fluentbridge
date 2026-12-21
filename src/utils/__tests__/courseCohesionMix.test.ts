/**
 * @file src/utils/__tests__/courseCohesionMix.test.ts
 * @description F7 Etapa 3A — diagnóstico observacional do mix.
 */
import { describe, expect, it, vi } from 'vitest';
import { computeMixDiagnostics } from '../curriculum/exerciseMix';
import { CURRICULUM_FLAGS, EXERCISE_MIX_ENABLED } from '../../config/curriculumFlags';
import { loadLanguageCourseData, clearCourseCache, type LoadedCourseBundle } from '../../data/courseLoader';
import * as courseCohesion from '../courseCohesion';
import type { LessonStep, Topic, WordBankStep } from '../../types/learning';

function makeTopic(id: string, level: string, steps: Array<Record<string, unknown>>): Topic {
  return { id, level, steps } as unknown as Topic;
}

describe('computeMixDiagnostics (Etapa 3A)', () => {
  it('calcula campos e determinismo', () => {
    const topics = [
      makeTopic('t1', 'A1', [
        { id: 's1', type: 'vocab_intro' },
        { id: 's2', type: 'extensive_reading' },
        { id: 't1-cohesive-vocab-cloze', type: 'fill_blank' },
      ]),
    ];
    const before = JSON.stringify(topics);
    const d1 = computeMixDiagnostics(topics);
    const d2 = computeMixDiagnostics(topics);
    expect(JSON.stringify(d1)).toBe(JSON.stringify(d2));
    expect(d1.t1.counts.extensive_reading).toBe(1);
    expect(d1.t1.injectedCount).toBe(1);
    expect(JSON.stringify(topics)).toBe(before);
  });

  it('IDs desconhecidos tratados como autorais', () => {
    const topics = [makeTopic('t2', 'B1', [{ id: 'unknown-step', type: 'reading' }])];
    const d = computeMixDiagnostics(topics);
    expect(d.t2.injectedCount).toBe(0);
  });

  it('extensive_reading entra nas violações', () => {
    const topics = [makeTopic('t3', 'A1', [{ id: 'x', type: 'extensive_reading' }])];
    const d = computeMixDiagnostics(topics);
    expect(d.t3.violations.some((v) => v.type === 'extensive_reading' && v.kind === 'above_max')).toBe(true);
  });
});

describe('injected ids (Etapa 3A)', () => {
  it('conta os quatro padrões conhecidos', () => {
    const topics = [
      makeTopic('t4', 'A1', [
        { id: 'u-word-bank', type: 'word_bank' },
        { id: 'u-spot-error', type: 'spot_error' },
        { id: 'u-cohesive-vocab-cloze', type: 'fill_blank' },
        { id: 'u-picture-choice', type: 'picture_choice' },
        { id: 'u-tip', type: 'tip' },
      ]),
    ];
    const d = computeMixDiagnostics(topics);
    expect(d.t4.injectedCount).toBe(4);
  });
});

describe('bundle compatibility (Etapa 3A)', () => {
  it('LoadedCourseBundle aceita mixDiagnostics opcional', () => {
    const bundle: Partial<LoadedCourseBundle> = { topics: [], vocab: [] };
    expect(bundle.mixDiagnostics).toBeUndefined();
    bundle.mixDiagnostics = computeMixDiagnostics([]);
    expect(typeof bundle.mixDiagnostics).toBe('object');
  });
});

function restoreAllowlist(snapshot: Set<string>) {
  EXERCISE_MIX_ENABLED.clear();
  for (const item of snapshot) EXERCISE_MIX_ENABLED.add(item);
}

describe('integração real flag true (Etapa 3A)', () => {
  it('anexa mixDiagnostics após mergeExtensiveReading', async () => {
    const original = CURRICULUM_FLAGS.exerciseMix;
    const snap = new Set(EXERCISE_MIX_ENABLED);
    clearCourseCache();
    CURRICULUM_FLAGS.exerciseMix = true;
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) EXERCISE_MIX_ENABLED.add(`en::${level}`);
    try {
      const bundle = await loadLanguageCourseData('en');
      expect(bundle.mixDiagnostics).toBeDefined();
      const diagnostics = bundle.mixDiagnostics!;
      const hasExtensive = bundle.topics.some((t) =>
        (diagnostics[t.id]?.counts?.extensive_reading ?? 0) > 0,
      );
      expect(hasExtensive).toBe(true);
    } finally {
      CURRICULUM_FLAGS.exerciseMix = original;
      restoreAllowlist(snap);
      clearCourseCache();
    }
  }, 180000);
});
describe('integração real flag false (Subetapa 3)', () => {
  it('preserva equivalência exata com o comportamento padrão', async () => {
    const original = CURRICULUM_FLAGS.exerciseMix;
    clearCourseCache();
    CURRICULUM_FLAGS.exerciseMix = false;
    try {
      const first = await loadLanguageCourseData('en');
      clearCourseCache();
      const second = await loadLanguageCourseData('en');
      expect(JSON.stringify(first.topics)).toBe(JSON.stringify(second.topics));
      expect(JSON.stringify(first.vocab)).toBe(JSON.stringify(second.vocab));
      expect(first.modules).toEqual(second.modules);
      expect(first.mixDiagnostics).toBeUndefined();
      expect(first.topics.length).toBeGreaterThanOrEqual(140);
    } finally {
      CURRICULUM_FLAGS.exerciseMix = original;
      clearCourseCache();
    }
  }, 180000);
});

describe('integração real flag true (Subetapa 3)', () => {
  it('aplica a nova política após mergeExtensiveReading e injeta picture_choice, cloze e word_bank com distractors em A1', async () => {
    const original = CURRICULUM_FLAGS.exerciseMix;
    const snap = new Set(EXERCISE_MIX_ENABLED);
    clearCourseCache();
    CURRICULUM_FLAGS.exerciseMix = true;
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) EXERCISE_MIX_ENABLED.add(`en::${level}`);
    try {
      const bundle = await loadLanguageCourseData('en');
      expect(bundle.mixDiagnostics).toBeDefined();
      expect(bundle.topics.length).toBeGreaterThanOrEqual(140);
      const diagnostics = bundle.mixDiagnostics!;
      const hasExtensive = bundle.topics.some((t) =>
        (diagnostics[t.id]?.counts?.extensive_reading ?? 0) > 0,
      );
      expect(hasExtensive).toBe(true);

      const a1Topics = bundle.topics.filter((t) => t.level === 'A1');
      expect(a1Topics.filter((t) => t.steps.some((s) => s.type === 'picture_choice')).length).toBe(a1Topics.length);
      expect(a1Topics.filter((t) => t.steps.some((s) => s.id.endsWith('-cohesive-vocab-cloze'))).length).toBe(a1Topics.length);
      expect(a1Topics.every((t) => {
        const wb = t.steps.find((s): s is WordBankStep => s.type === 'word_bank');
        return Boolean(wb && (wb.distractors?.length ?? 0) > 0);
      })).toBe(true);

      const hasDuplicateInjectedIds = bundle.topics.some((t) => {
        const ids = t.steps.map((s) => s.id);
        return new Set(ids).size !== ids.length;
      });
      expect(hasDuplicateInjectedIds).toBe(false);
    } finally {
      CURRICULUM_FLAGS.exerciseMix = original;
      restoreAllowlist(snap);
      clearCourseCache();
    }
  }, 180000);

  it('preserva script_phonics em idiomas não-latinos com a nova política', async () => {
    const original = CURRICULUM_FLAGS.exerciseMix;
    const snap = new Set(EXERCISE_MIX_ENABLED);
    clearCourseCache();
    CURRICULUM_FLAGS.exerciseMix = true;
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) EXERCISE_MIX_ENABLED.add(`ja::${level}`);
    try {
      const bundle = await loadLanguageCourseData('ja');
      const withScript = bundle.topics.filter((t) =>
        t.steps.some((s) => s.type === 'script_phonics'),
      );
      expect(withScript.length).toBeGreaterThanOrEqual(10);
    } finally {
      CURRICULUM_FLAGS.exerciseMix = original;
      restoreAllowlist(snap);
      clearCourseCache();
    }
  }, 180000);

  it('executa applyExerciseMixInjections quando exerciseMix=true', async () => {
    const original = CURRICULUM_FLAGS.exerciseMix;
    const snap = new Set(EXERCISE_MIX_ENABLED);
    clearCourseCache();
    CURRICULUM_FLAGS.exerciseMix = true;
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) EXERCISE_MIX_ENABLED.add(`en::${level}`);
    const spy = vi.spyOn(courseCohesion, 'applyExerciseMixInjections');
    try {
      await loadLanguageCourseData('en');
      expect(spy).toHaveBeenCalled();
    } finally {
      spy.mockRestore();
      CURRICULUM_FLAGS.exerciseMix = original;
      restoreAllowlist(snap);
      clearCourseCache();
    }
  }, 180000);

  it('nao executa os quatro blocos antigos de injecao quando exerciseMix=true', () => {
    const original = CURRICULUM_FLAGS.exerciseMix;
    const snap = new Set(EXERCISE_MIX_ENABLED);
    CURRICULUM_FLAGS.exerciseMix = true;
    EXERCISE_MIX_ENABLED.add('en::A1');
    try {
      const topic = { id: 't-old-policy', titlePt: 'T', titleEn: 'T', subtitle: 's', level: 'A1', estimatedMinutes: 5, icon: 'i', color: 'c', topicTipsSummary: [], steps: [{ id: 't-old-policy-vocab', type: 'vocab_intro', cards: [] }] as unknown as LessonStep[] } as Topic;
      const result = courseCohesion.enrichCourseCohesion('en', [topic], []);
      const ids = result.topics.flatMap((t) => t.steps.map((s) => s.id));
      expect(ids.some((id) => id.endsWith('-cohesive-vocab-cloze'))).toBe(false);
      expect(ids.some((id) => id.endsWith('-picture-choice'))).toBe(false);
      expect(ids.some((id) => id.endsWith('-word-bank'))).toBe(false);
      expect(ids.some((id) => id.endsWith('-spot-error'))).toBe(false);
    } finally {
      CURRICULUM_FLAGS.exerciseMix = original;
      restoreAllowlist(snap);
      clearCourseCache();
    }
  });
});