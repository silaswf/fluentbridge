/**
 * @file src/utils/curriculum/exerciseMix.ts
 * @description F7 — Motor puro de mix de exercícios por nível CEFR (tabela 12.1). Sem injeção, sem efeitos colaterais, determinístico.
 * @exports CEFRLevel, ExerciseType, ExerciseMixLimits, ExerciseMixConfig, getExerciseMixConfig, countStepsByType, isInferredInjectedId, countInjectedSteps, detectMixViolations, injectionCandidates, UnitMixDiagnostic, computeMixDiagnostics
 */
import type { Topic, VocabCard } from '../../types/learning';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type ExerciseType =
  | 'vocab_intro'
  | 'tip'
  | 'listening'
  | 'reading'
  | 'fill_blank'
  | 'matching'
  | 'picture_choice'
  | 'word_bank'
  | 'spot_error'
  | 'speaking'
  | 'writing_free'
  | 'extensive_reading'
  | 'paraphrase'
  | 'dictation'
  | 'story'
  | 'dictation_story'; // categoria conjunta 12.1

export interface ExerciseMixLimits {
  min: number;
  max: number;
}

export type ExerciseMixConfig = Record<ExerciseType, ExerciseMixLimits>;

const INJECTED_SUFFIXES = [
  '-word-bank',
  '-spot-error',
  '-cohesive-vocab-cloze',
  '-cohesive-vocab-cloze-2',
  '-picture-choice',
  '-script',
  '-matching',
  '-paraphrase',
  '-speaking-2',
];

export function isInferredInjectedId(id: string): boolean {
  if (typeof id !== 'string' || id.length === 0) return false;
  return INJECTED_SUFFIXES.some((p) => id.endsWith(p));
}

// Tabela 12.1 (min-max por nível). Tipos não listados no nível = 0-0.
const MIX_TABLE: Record<CEFRLevel, Partial<Record<ExerciseType, [number, number]>>> = {
  A1: {
    vocab_intro: [1, 1],
    tip: [1, 2],
    listening: [1, 1],
    reading: [1, 1],
    fill_blank: [2, 2],
    matching: [1, 1],
    picture_choice: [1, 1],
    word_bank: [1, 1],
    spot_error: [0, 0],
    speaking: [1, 1],
    writing_free: [1, 1],
    extensive_reading: [0, 0],
    paraphrase: [0, 0],
    dictation: [0, 0],
    story: [0, 0],
  },
  A2: {
    vocab_intro: [1, 1],
    tip: [1, 2],
    listening: [1, 1],
    reading: [1, 1],
    fill_blank: [2, 2],
    matching: [1, 1],
    picture_choice: [0, 1],
    word_bank: [1, 1],
    spot_error: [1, 1],
    speaking: [1, 1],
    writing_free: [1, 1],
    extensive_reading: [0, 0],
    paraphrase: [0, 0],
    dictation: [0, 0],
    story: [0, 0],
  },
  B1: {
    vocab_intro: [1, 1],
    tip: [1, 2],
    listening: [1, 1],
    reading: [1, 1],
    fill_blank: [1, 1],
    matching: [0, 1],
    picture_choice: [0, 0],
    word_bank: [1, 1],
    spot_error: [1, 1],
    speaking: [1, 1],
    writing_free: [1, 1],
    extensive_reading: [1, 1],
    paraphrase: [0, 1],
    dictation: [0, 0],
    story: [0, 0],
  },
  B2: {
    vocab_intro: [1, 1],
    tip: [1, 2],
    listening: [1, 1],
    reading: [1, 1],
    fill_blank: [0, 1],
    matching: [0, 0],
    picture_choice: [0, 0],
    word_bank: [0, 1],
    spot_error: [1, 2],
    speaking: [1, 2],
    writing_free: [1, 1],
    extensive_reading: [1, 1],
    paraphrase: [1, 1],
    dictation: [0, 0],
    story: [0, 0],
  },
  C1: {
    vocab_intro: [1, 1],
    tip: [1, 2],
    listening: [1, 1],
    reading: [1, 1],
    fill_blank: [0, 1],
    matching: [0, 0],
    picture_choice: [0, 0],
    word_bank: [0, 0],
    spot_error: [1, 2],
    speaking: [2, 2],
    writing_free: [1, 2],
    extensive_reading: [1, 1],
    paraphrase: [1, 1],
    dictation: [0, 0],
    story: [0, 0],
  },
};

const ALL_TYPES: ExerciseType[] = [
  'vocab_intro',
  'tip',
  'listening',
  'reading',
  'fill_blank',
  'matching',
  'picture_choice',
  'word_bank',
  'spot_error',
  'speaking',
  'writing_free',
  'extensive_reading',
  'paraphrase',
  'dictation',
  'story',
  'dictation_story',
];

const COMBINED_DICTATION_STORY: Record<CEFRLevel, [number, number]> = {
  A1: [1, 1],
  A2: [1, 1],
  B1: [1, 1],
  B2: [0, 1],
  C1: [0, 1],
};

export function getExerciseMixConfig(level: CEFRLevel): ExerciseMixConfig {
  const row = MIX_TABLE[level] ?? {};
  const cfg = {} as ExerciseMixConfig;
  for (const t of ALL_TYPES) {
    const r = row[t];
    cfg[t] = r ? { min: r[0], max: r[1] } : { min: 0, max: 0 };
  }
  const c = COMBINED_DICTATION_STORY[level];
  cfg.dictation_story = { min: c[0], max: c[1] };
  return cfg;
}

export function countStepsByType(steps: Array<{ type: string }>): Record<ExerciseType, number> {
  const out = {} as Record<ExerciseType, number>;
  for (const t of ALL_TYPES) out[t] = 0;
  for (const s of steps) {
    const t = s.type as ExerciseType;
    if (out[t] !== undefined) out[t] += 1;
  }
  out.dictation_story = out.dictation + out.story;
  return out;
}

export interface MixViolation {
  type: ExerciseType;
  actual: number;
  min: number;
  max: number;
  kind: 'below_min' | 'above_max';
}

export function detectMixViolations(
  level: CEFRLevel,
  counts: Record<ExerciseType, number>,
): MixViolation[] {
  const cfg = getExerciseMixConfig(level);
  const out: MixViolation[] = [];
  for (const t of ALL_TYPES) {
    // dictation e story são validados em conjunto pela categoria dictation_story (Tabela 12.1).
    if (t === 'dictation' || t === 'story') continue;
    const c = counts[t] ?? 0;
    const { min, max } = cfg[t];
    if (c < min) out.push({ type: t, actual: c, min, max, kind: 'below_min' });
    if (c > max) out.push({ type: t, actual: c, min, max, kind: 'above_max' });
  }
  return out;
}

export interface PendingInjection {
  type: ExerciseType;
  deficit: number;
  reason: string;
}

export interface InjectionCandidate {
  type: ExerciseType;
  deficit: number;
}

const INJECTABLE_TYPES: ExerciseType[] = [
  'fill_blank',
  'matching',
  'picture_choice',
  'word_bank',
  'spot_error',
  'speaking',
  'paraphrase',
];

export function injectionCandidates(
  level: CEFRLevel,
  counts: Record<ExerciseType, number>,
): InjectionCandidate[] {
  const cfg = getExerciseMixConfig(level);
  const out: InjectionCandidate[] = [];
  for (const t of INJECTABLE_TYPES) {
    const c = counts[t] ?? 0;
    const { min, max } = cfg[t];
    // Para matching/speaking, só injeta quando abaixo do mínimo obrigatório (ex.: C1 speaking=2, A1/A2 matching=1).
    const target = t === 'matching' || t === 'speaking' ? min : max;
    if (target > 0 && c < target) {
      out.push({ type: t, deficit: target - c });
    }
    // tipos com target 0 não são candidatos
  }
  return out;
}

export function countInjectedSteps(steps: Array<{ id: string }>): number {
  let n = 0;
  for (const s of steps) if (isInferredInjectedId(s.id)) n += 1;
  return n;
}

export interface UnitMixDiagnostic {
  topicId: string;
  level: CEFRLevel;
  counts: Record<ExerciseType, number>;
  injectedCount: number;
  violations: MixViolation[];
  candidates: InjectionCandidate[];
  pendingInjections?: PendingInjection[];
}

const SAFE_MIX_INJECTION_TYPES = new Set<ExerciseType>([
  'fill_blank',
  'matching',
  'picture_choice',
  'word_bank',
  'spot_error',
  'speaking',
]);

export function computeMixDiagnostics(
  topics: Topic[],
  courseVocab?: VocabCard[],
): Record<string, UnitMixDiagnostic> {
  const vocabTopics = new Set<string>();
  if (courseVocab) {
    for (const card of courseVocab) {
      if (card.topicId) vocabTopics.add(card.topicId);
    }
  }
  const out: Record<string, UnitMixDiagnostic> = {};
  for (const t of topics) {
    const counts = countStepsByType(t.steps as Array<{ type: string }>);
    // LessonPlayer sintetiza vocab_intro no render quando o tópico possui cards em courseVocab.
    if (counts.vocab_intro === 0 && vocabTopics.has(t.id)) {
      counts.vocab_intro = 1;
    }
    const candidates = injectionCandidates(t.level as CEFRLevel, counts);
    const pendingInjections = candidates
      .filter((c) => !SAFE_MIX_INJECTION_TYPES.has(c.type))
      .map((c) => ({
        type: c.type,
        deficit: c.deficit,
        reason: 'no_safe_constructor',
      }));
    out[t.id] = {
      topicId: t.id,
      level: t.level as CEFRLevel,
      counts,
      injectedCount: countInjectedSteps(t.steps as Array<{ id: string }>),
      violations: detectMixViolations(t.level as CEFRLevel, counts),
      candidates,
      ...(pendingInjections.length > 0 ? { pendingInjections } : {}),
    };
  }
  return out;
}