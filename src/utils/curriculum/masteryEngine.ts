/**
 * @file src/utils/curriculum/masteryEngine.ts
 * @description F3 — Motor de domínio puro: `scoreLesson`, `applyMastery`, `applyLessonMastery`, telemetria de lição, speaking `SPEAKING_PASS`, idempotência, migração `curriculumSchemaVersion` e merge por conceito. Sem efeitos colaterais.
 * @exports CEFR_SPEAKING_PASS, SPEAKING_PASS, ErrorTag, LessonTelemetry, LessonAttempt, LessonScore, LessonAttemptRecord, emptyTelemetry, recordAttempt, scoreLesson, applyMastery, applyLessonMastery, getMasteryByConcept, clampMastery, migrateCurriculumState, migrateCurriculumStateV0, mergeMasteryByConcept, thresholdForLevel, similarity, evaluateSpeaking, CURRICULUM_SCHEMA_VERSION
 */
import type { CEFRLevel, ErrorTag, LanguageCode, SkillType } from '../../types/learning';

export const CURRICULUM_SCHEMA_VERSION = 3;

export type { ErrorTag };

/** SPEAKING_PASS por nível (F3.4). */
export const SPEAKING_PASS: Record<CEFRLevel, number> = {
  A1: 0.5,
  A2: 0.55,
  B1: 0.6,
  B2: 0.7,
  C1: 0.75,
};

/** Alias documentado. */
export const CEFR_SPEAKING_PASS = SPEAKING_PASS;

export interface LessonTelemetry {
  total: number;
  correct: number;
  incorrect: number;
  hintsUsed: number;
  byStepType: Record<string, { total: number; correct: number }>;
  failedStepIds: string[];
  /** Tempo real em minutos (opcional; sem tempo, `rushed=false`). */
  minutesSpent?: number;
  /** `topic.estimatedMinutes` (opcional; sem estimativa, `rushed=false`). */
  estimatedMinutes?: number;
  /** Conceitos da unidade (`topic.conceptKey` + `prerequisiteConcepts`). */
  conceptKeys?: string[];
  /** F3.1 — `attempt(stepId,type,correct,usedHint)` bruto para `conceptDeltas` por etapa. */
  attempts?: LessonAttempt[];
}

export interface LessonAttempt {
  stepId: string;
  type: string;
  correct: boolean;
  usedHint?: boolean;
  /** F3.1 — `conceptKeys` da etapa (por tentativa); fallback para `conceptKeys` da unidade. */
  conceptKeys?: string[];
}

export interface LessonScore {
  accuracy: number;
  skillDelta: number;
  conceptDeltas: Record<string, number>;
  flags: { rushed: boolean; hintHeavy: boolean; failed: boolean };
}

export interface LessonAttemptRecord {
  id: string;
  lessonId: string;
  topicId: string;
  languageCode?: LanguageCode;
  at: string;
  accuracy: number;
  skillDelta: number;
  correct: number;
  incorrect: number;
  hintsUsed: number;
  conceptKeys: string[];
  failedStepIds: string[];
  practicedSkills?: SkillType[];
}

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

export function clampMastery(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return clamp(value, 0, 1);
}

export function emptyTelemetry(): LessonTelemetry {
  return { total: 0, correct: 0, incorrect: 0, hintsUsed: 0, byStepType: {}, failedStepIds: [] };
}

/** Registra uma tentativa; deduplica `failedStepIds`, preserva `byStepType`. */
export function recordAttempt(telemetry: LessonTelemetry, attempt: LessonAttempt): LessonTelemetry {
  const byStepType = { ...telemetry.byStepType };
  const prev = byStepType[attempt.type] ?? { total: 0, correct: 0 };
  byStepType[attempt.type] = {
    total: prev.total + 1,
    correct: prev.correct + (attempt.correct ? 1 : 0),
  };
  const failed = new Set(telemetry.failedStepIds);
  if (!attempt.correct) failed.add(attempt.stepId);
  return {
    ...telemetry,
    total: telemetry.total + 1,
    correct: telemetry.correct + (attempt.correct ? 1 : 0),
    incorrect: telemetry.incorrect + (attempt.correct ? 0 : 1),
    hintsUsed: telemetry.hintsUsed + (attempt.usedHint ? 1 : 0),
    byStepType,
    failedStepIds: [...failed],
    attempts: [...(telemetry.attempts ?? []), attempt],
  };
}

/** `attempt(stepId, type, correct, usedHint)` — alias puro. */
export function attempt(
  telemetry: LessonTelemetry,
  stepId: string,
  type: string,
  correct: boolean,
  usedHint = false,
): LessonTelemetry {
  return recordAttempt(telemetry, { stepId, type, correct, usedHint });
}

/** `scoreLesson(stats, level)` — delta derivado, clamp −2…+5, sem ganho fixo. */
export function scoreLesson(stats: LessonTelemetry, level: CEFRLevel): LessonScore {
  const total = Math.max(1, stats.total ?? 0);
  const correct = Math.max(0, stats.correct ?? 0);
  const accuracy = clamp(correct / total, 0, 1);

  let skillDelta = clamp(Math.round((accuracy - 0.6) * 10), -2, 5);
  if (accuracy < 0.4) skillDelta = -2;

  const hintsUsed = Math.max(0, stats.hintsUsed ?? 0);
  const hintHeavy = hintsUsed / total > 0.3;
  if (hintHeavy) skillDelta = clamp(skillDelta - 1, -2, 5);

  const estimatedMinutes = stats.estimatedMinutes ?? 0;
  const minutesSpent = stats.minutesSpent ?? 0;
  const rushed =
    estimatedMinutes > 0 && minutesSpent > 0 && minutesSpent < estimatedMinutes * 0.4;
  if (rushed) skillDelta = clamp(skillDelta - 1, -2, 5);

  const failed = accuracy < 0.4;
  // F3.1 — `conceptDeltas` por conceito, agregando `conceptKeys` **por tentativa** (`attempts`)
  // com fallback para `conceptKeys` da unidade. `+0.08` acerto / `−0.05` erro, escalado por ratio.
  const conceptStats = new Map<string, { total: number; correct: number }>();
  const bump = (key: string, ok: boolean) => {
    if (!key) return;
    const cur = conceptStats.get(key) ?? { total: 0, correct: 0 };
    cur.total += 1;
    if (ok) cur.correct += 1;
    conceptStats.set(key, cur);
  };
  const attempts = stats.attempts ?? [];
  let attemptsWithConcepts = 0;
  for (const a of attempts) {
    const keys = a.conceptKeys ?? [];
    if (keys.length === 0) continue;
    attemptsWithConcepts += 1;
    for (const key of keys) bump(key, a.correct);
  }
  const conceptKeys = stats.conceptKeys ?? [];
  if (attemptsWithConcepts === 0) {
    // Fallback unidade-level usando acurácia global.
    const globalCorrect = total > 0 ? correct / total : 0;
    for (const key of conceptKeys) {
      if (!key) continue;
      conceptStats.set(key, { total: 1, correct: globalCorrect });
    }
  } else {
    // Conceitos sem evidência por etapa recebem evidência global da unidade.
    const globalCorrect = total > 0 ? correct / total : 0;
    for (const key of conceptKeys) {
      if (!key || conceptStats.has(key)) continue;
      conceptStats.set(key, { total: 1, correct: globalCorrect });
    }
  }
  const conceptDeltas: Record<string, number> = {};
  for (const [key, cs] of conceptStats) {
    const t = cs.total || 1;
    const correctRatio = cs.correct / t;
    const errorRatio = (t - cs.correct) / t;
    conceptDeltas[key] = correctRatio * 0.08 + errorRatio * -0.05;
  }
  // `level` influencia calibração de limiares; não altera clamp nem idempotência.
  void level;

  return { accuracy, skillDelta, conceptDeltas, flags: { rushed, hintHeavy, failed } };
}

export function applyMastery(current: number, delta: number): number {
  return clampMastery((Number.isFinite(current) ? current : 0) + delta);
}

/** Aplica `conceptDeltas` a um mapa `masteryByConcept`, clamp 0..1. */
export function applyMasteryDeltas(
  mastery: Record<string, number>,
  deltas: Record<string, number>,
): Record<string, number> {
  const next = { ...mastery };
  for (const [key, delta] of Object.entries(deltas)) {
    if (!key || !Number.isFinite(delta)) continue;
    next[key] = applyMastery(next[key] ?? 0, delta);
  }
  return next;
}

export function getMasteryByConcept(
  mastery: Record<string, number> | undefined,
  conceptKey: string,
  fallbackSkillScore?: number,
): number {
  if (mastery && conceptKey in mastery) return clampMastery(mastery[conceptKey]);
  if (Number.isFinite(fallbackSkillScore)) return clampMastery((fallbackSkillScore ?? 0) / 100);
  return 0;
}

/** Merge por chave; `undefined` não sobrescreve; maior valor vence. */
export function mergeMasteryByConcept(
  a: Record<string, number> | undefined,
  b: Record<string, number> | undefined,
): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [key, value] of Object.entries(a ?? {})) {
    if (!key || !Number.isFinite(value)) continue;
    out[key] = clampMastery(value);
  }
  for (const [key, value] of Object.entries(b ?? {})) {
    if (!key || !Number.isFinite(value)) continue;
    out[key] = clampMastery(Math.max(out[key] ?? 0, value));
  }
  return out;
}

export interface ApplyLessonMasteryInput {
  stats: LessonTelemetry;
  level: CEFRLevel;
  conceptKeys: string[];
  practicedSkills?: SkillType[];
  lessonId: string;
  topicId: string;
  languageCode?: LanguageCode;
  at?: string;
  estimatedMinutes?: number;
  minutesSpent?: number;
}

export interface ApplyLessonMasteryState {
  skillScores: Record<SkillType, number>;
  masteryByConcept?: Record<string, number>;
  lessonAttemptLog?: LessonAttemptRecord[];
}

export interface ApplyLessonMasteryResult {
  state: ApplyLessonMasteryState;
  score: LessonScore;
  applied: boolean;
}

/** Aplica `scoreLesson` + `applyMastery`; idempotente por `lessonId` (dedupe `topicId + at`). */
/**
 * CUR-NEW-08 / ADP-NEW-07: Piso calibrado de domínio por conceito para lição aprovada (>= 60%, não apressada).
 * 60% -> 0.48 | 85% -> 0.6175 | 100% -> 0.70.
 */
export function computePassedLessonMasteryFloor(accuracy: number): number {
  if (!Number.isFinite(accuracy) || accuracy < 0.6) return 0;
  return clampMastery(0.48 + ((Math.min(1, accuracy) - 0.6) / 0.4) * 0.22);
}

export function applyLessonMastery(
  state: ApplyLessonMasteryState,
  input: ApplyLessonMasteryInput,
): ApplyLessonMasteryResult {
  const log = state.lessonAttemptLog ?? [];
  const lessonId = input.lessonId;
  if (log.some((entry) => entry.lessonId === lessonId || entry.id === lessonId)) {
    return { state, score: scoreLesson(input.stats, input.level), applied: false };
  }

  const stats: LessonTelemetry = {
    ...input.stats,
    conceptKeys: input.conceptKeys.length ? input.conceptKeys : input.stats.conceptKeys,
    estimatedMinutes: input.estimatedMinutes ?? input.stats.estimatedMinutes,
    minutesSpent: input.minutesSpent ?? input.stats.minutesSpent,
  };
  const score = scoreLesson(stats, input.level);
  const masteryByConcept = applyMasteryDeltas(
    state.masteryByConcept ?? {},
    score.conceptDeltas,
  );
  if (!score.flags.failed && !score.flags.rushed && score.accuracy >= 0.6) {
    const floor = computePassedLessonMasteryFloor(score.accuracy);
    for (const key of Object.keys(score.conceptDeltas)) {
      if (!key) continue;
      masteryByConcept[key] = Math.max(masteryByConcept[key] ?? 0, floor);
    }
  }

  // skillScores: só skills praticadas e delta !== 0.
  const nextSkillScores = { ...state.skillScores };
  for (const skill of input.practicedSkills ?? []) {
    if (score.skillDelta === 0) continue;
    nextSkillScores[skill] = clamp((nextSkillScores[skill] ?? 0) + score.skillDelta, 0, 100);
  }

  const at = input.at ?? new Date().toISOString();
  const record: LessonAttemptRecord = {
    id: lessonId,
    lessonId,
    topicId: input.topicId,
    languageCode: input.languageCode,
    at,
    accuracy: score.accuracy,
    skillDelta: score.skillDelta,
    correct: stats.correct,
    incorrect: stats.incorrect,
    hintsUsed: stats.hintsUsed,
    conceptKeys: input.conceptKeys,
    failedStepIds: stats.failedStepIds ?? [],
    practicedSkills: input.practicedSkills,
  };
  const lessonAttemptLog = [...log, record].slice(-200);

  return {
    state: { skillScores: nextSkillScores, masteryByConcept, lessonAttemptLog },
    score,
    applied: true,
  };
}

// ---------- Speaking ----------

export function thresholdForLevel(level: CEFRLevel): number {
  return SPEAKING_PASS[level] ?? 0.6;
}

/** Similaridade textual 0..1 (Jaccard sobre tokens normalizados + inclusão). */
export function similarity(a: string, b: string): number {
  const norm = (s: string) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f\u0591-\u05c7\u064b-\u065f\u0670\u0640]/g, '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const CJK_RE = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/;
  const tokenize = (s: string): string[] => {
    if (!s) return [];
    if (CJK_RE.test(s)) {
      const compact = s.replace(/\s+/g, '');
      if (compact.length <= 2) return Array.from(compact);
      const bigrams: string[] = [];
      for (let i = 0; i < compact.length - 1; i++) {
        bigrams.push(compact.slice(i, i + 2));
      }
      return bigrams;
    }
    return s.split(' ').filter(Boolean);
  };
  const na = norm(a);
  const nb = norm(b);
  if (!na && !nb) return 1;
  if (!na || !nb) return 0;
  if (na === nb) return 1;
  const ta = tokenize(na);
  const tb = tokenize(nb);
  if (ta.length === 0 || tb.length === 0) return 0;
  // AUD-P0-06: coeficiente Dice/F1 sobre multiconjunto (evita aprovação C1 dizendo só "the" e zera falso negativo CJK/AR/HE/JA)
  const countsB = new Map<string, number>();
  for (const t of tb) countsB.set(t, (countsB.get(t) ?? 0) + 1);
  let inter = 0;
  for (const t of ta) {
    const remaining = countsB.get(t) ?? 0;
    if (remaining > 0) {
      inter++;
      countsB.set(t, remaining - 1);
    }
  }
  return (2 * inter) / (ta.length + tb.length);
}

export interface SpeakingEvaluation {
  correct: boolean;
  score: number;
  threshold: number;
}

/** `correct` só com similaridade ≥ `SPEAKING_PASS[level]`; sem confiança/transcrição ⇒ incorrect. */
export function evaluateSpeaking(
  transcript: string,
  target: string,
  level: CEFRLevel,
  hasConfidence = true,
): SpeakingEvaluation {
  const threshold = thresholdForLevel(level);
  const clean = (transcript ?? '').trim();
  if (!hasConfidence || !clean) return { correct: false, score: 0, threshold };
  const score = similarity(clean, target ?? '');
  return { correct: score >= threshold, score, threshold };
}

// ---------- Migração ----------

export interface CurriculumMigrationInput {
  curriculumSchemaVersion?: number;
  masteryByConcept?: Record<string, number>;
  lessonAttemptLog?: LessonAttemptRecord[];
  skillScores?: Record<SkillType, number>;
}

/** Migração pura `v0 → v1`, nada é perdido; campos novos opcionais. */
export function migrateCurriculumState<T extends object>(state: T): T & {
  curriculumSchemaVersion: number;
  masteryByConcept: Record<string, number>;
  lessonAttemptLog: LessonAttemptRecord[];
} {
  const s = state as CurriculumMigrationInput & T;
  return {
    ...state,
    curriculumSchemaVersion: CURRICULUM_SCHEMA_VERSION,
    masteryByConcept: mergeMasteryByConcept({}, s.masteryByConcept ?? {}),
    lessonAttemptLog: [...(s.lessonAttemptLog ?? [])].slice(-200),
  };
}

/** Alias explícito para estado `v0`. */
export function migrateCurriculumStateV0<T extends object>(state: T): T & {
  curriculumSchemaVersion: number;
  masteryByConcept: Record<string, number>;
  lessonAttemptLog: LessonAttemptRecord[];
} {
  return migrateCurriculumState(state);
}
