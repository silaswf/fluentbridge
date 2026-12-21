/**
 * @file src/utils/__tests__/exerciseMix.test.ts
 * @description F7 — motor puro de mix de exercícios (Etapa 2).
 */
import { describe, it, expect } from 'vitest';
import {
  getExerciseMixConfig,
  countStepsByType,
  detectMixViolations,
  injectionCandidates,
  isInferredInjectedId,
  countInjectedSteps,
  computeMixDiagnostics,
} from '../curriculum/exerciseMix';

describe('exerciseMix', () => {
  it('tabela: A1 fill_blank 2, picture_choice 1, paraphrase 0', () => {
    const cfg = getExerciseMixConfig('A1');
    expect(cfg.fill_blank).toEqual({ min: 2, max: 2 });
    expect(cfg.picture_choice).toEqual({ min: 1, max: 1 });
    expect(cfg.paraphrase).toEqual({ min: 0, max: 0 });
  });
  it('detectMixViolations: valida dictation_story combinado sem falsos positivos em dictation/story isolados', () => {
    const onlyDict = countStepsByType([{ type: 'dictation' }]);
    const onlyStory = countStepsByType([{ type: 'story' }]);
    const both = countStepsByType([{ type: 'dictation' }, { type: 'story' }]);
    const none = countStepsByType([]);
    expect(detectMixViolations('A1', onlyDict).some((v) => v.type === 'dictation' || v.type === 'story' || v.type === 'dictation_story')).toBe(false);
    expect(detectMixViolations('A1', onlyStory).some((v) => v.type === 'dictation' || v.type === 'story' || v.type === 'dictation_story')).toBe(false);
    expect(detectMixViolations('A1', both).some((v) => v.type === 'dictation_story' && v.kind === 'above_max')).toBe(true);
    expect(detectMixViolations('A1', none).some((v) => v.type === 'dictation_story' && v.kind === 'below_min')).toBe(true);
  });
  it('tabela: B2 paraphrase min 1 max 1, matching 0', () => {
    const cfg = getExerciseMixConfig('B2');
    expect(cfg.paraphrase).toEqual({ min: 1, max: 1 });
    expect(cfg.matching).toEqual({ min: 0, max: 0 });
  });
  it('tabela: C1 speaking min 2 max 2, word_bank 0', () => {
    const cfg = getExerciseMixConfig('C1');
    expect(cfg.speaking).toEqual({ min: 2, max: 2 });
    expect(cfg.word_bank).toEqual({ min: 0, max: 0 });
  });
  it('countStepsByType conta por step (matching 1 independente de pairs)', () => {
    const steps = [
      { type: 'matching', pairs: [1, 2, 3] },
      { type: 'fill_blank' },
      { type: 'fill_blank' },
    ];
    const c = countStepsByType(steps);
    expect(c.matching).toBe(1);
    expect(c.fill_blank).toBe(2);
  });
  it('detectMixViolations: above_max fill_blank', () => {
    const counts = countStepsByType([{ type: 'fill_blank' }, { type: 'fill_blank' }, { type: 'fill_blank' }]);
    const v = detectMixViolations('A1', counts);
    expect(v.some((x) => x.type === 'fill_blank' && x.kind === 'above_max')).toBe(true);
  });
  it('detectMixViolations: below_min extensive_reading em B1', () => {
    const counts = countStepsByType([{ type: 'reading' }]);
    const v = detectMixViolations('B1', counts);
    expect(v.some((x) => x.type === 'extensive_reading' && x.kind === 'below_min')).toBe(true);
  });
  it('injectionCandidates: paraphrase em B1 quando 0', () => {
    const counts = countStepsByType([]);
    const c = injectionCandidates('B1', counts);
    expect(c.some((x) => x.type === 'paraphrase')).toBe(true);
  });
  it('isInferredInjectedId: prefixos conhecidos', () => {
    expect(isInferredInjectedId('u1-cohesive-vocab-cloze')).toBe(true);
    expect(isInferredInjectedId('u1-picture-choice')).toBe(true);
    expect(isInferredInjectedId('u1-word-bank')).toBe(true);
    expect(isInferredInjectedId('u1-spot-error')).toBe(true);
    expect(isInferredInjectedId('u1-script')).toBe(true);
    expect(isInferredInjectedId('u1-fill-blank-1')).toBe(false);
    expect(isInferredInjectedId('')).toBe(false);
  });
  it('countInjectedSteps conta por prefixo', () => {
    const steps = [{ id: 'a-cohesive-vocab-cloze' }, { id: 'b-tip' }];
    expect(countInjectedSteps(steps)).toBe(1);
  });
  it('determinismo: mesma entrada => mesma saída', () => {
    const steps = [{ type: 'fill_blank' }, { type: 'reading' }];
    const a = countStepsByType(steps);
    const b = countStepsByType(steps);
    expect(a).toEqual(b);
    expect(detectMixViolations('A1', a)).toEqual(detectMixViolations('A1', b));
  });
  it('paraphrase: 0 em A1/A2, permitido B1+', () => {
    expect(getExerciseMixConfig('A1').paraphrase.max).toBe(0);
    expect(getExerciseMixConfig('A2').paraphrase.max).toBe(0);
    expect(getExerciseMixConfig('B1').paraphrase.max).toBe(1);
  });
  it('tipos zero permitidos: spot_error A1 0-0', () => {
    expect(getExerciseMixConfig('A1').spot_error).toEqual({ min: 0, max: 0 });
  });
});


import type { Topic } from '../../types/learning';

describe('pendingInjections (Subetapa 4)', () => {
  it('registra pendencia de paraphrase quando ha deficit', () => {
    const topics = [{ id: 't1', level: 'B1', steps: [] }] as unknown as Topic[];
    const d = computeMixDiagnostics(topics);
    expect(d.t1.pendingInjections).toBeDefined();
    expect(d.t1.pendingInjections!.some((p) => p.type === 'paraphrase')).toBe(true);
  });

  it('nao registra pendencia para tipos atendidos', () => {
    const topics = [{ id: 't2', level: 'B1', steps: [{ id: 'p1', type: 'paraphrase' }] }] as unknown as Topic[];
    const d = computeMixDiagnostics(topics);
    expect((d.t2.pendingInjections || []).some((p) => p.type === 'paraphrase')).toBe(false);
  });

  it('nao duplica pendencias com violacoes', () => {
    const topics = [{ id: 't3', level: 'B1', steps: [] }] as unknown as Topic[];
    const d = computeMixDiagnostics(topics);
    const pendingTypes = (d.t3.pendingInjections || []).map((p) => p.type);
    const violationTypes = d.t3.violations.map((v) => v.type);
    expect(pendingTypes.some((t) => violationTypes.includes(t))).toBe(false);
  });

  it('e puro, deterministico e nao muta a entrada', () => {
    const topics = [{ id: 't4', level: 'B2', steps: [{ id: 'x', type: 'reading' }] }] as unknown as Topic[];
    const before = JSON.stringify(topics);
    const d1 = computeMixDiagnostics(topics);
    const d2 = computeMixDiagnostics(topics);
    expect(JSON.stringify(d1)).toBe(JSON.stringify(d2));
    expect(JSON.stringify(topics)).toBe(before);
  });

  it('mantem compatibilidade quando nao ha pendencias', () => {
    const topics = [{ id: 't5', level: 'A1', steps: [{ id: 'v', type: 'vocab_intro' }] }] as unknown as Topic[];
    const d = computeMixDiagnostics(topics);
    expect(d.t5.pendingInjections).toBeUndefined();
    expect(d.t5.violations).toBeDefined();
  });
});
