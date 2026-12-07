/**
 * @file src/utils/tutor/tutorSessionScoring.ts
 * @description F8.5 — Pontuação baseada em evidência para sessões do Tutor IA (substitui +4/+3 fixo), protegendo o aluno contra penalizações indevidas em `uncertain`/`contradicted` e bloqueando ganho por repetição mecânica.
 * @exports TutorSessionSummary, TutorScoreDelta, scoreTutorSession
 */
import type { CEFRLevel } from '../../types/learning';
import type { MissionEvalStatus } from './tutorMissionRubric';

export interface TutorSessionSummary {
  xpEarned: number;
  studentTurns: string[];
  missionStatuses: MissionEvalStatus[];
  targetWordsUsedCount?: number;
  confirmedErrorCount?: number;
  conceptKey?: string;
  sessionId?: string;
  level?: CEFRLevel;
  isBonusOnly?: boolean;
  /** F9 — drill offline concluído: XP proporcional aos acertos, sem evidência de domínio/skill (prática, não avaliação). */
  offlineDrill?: boolean;
}

export interface TutorScoreDelta {
  xpEarned: number;
  speakingDelta: number;
  writingDelta: number;
  masteryDelta: number;
  repetitionDetected: boolean;
  protectedNeutral: boolean;
}

const LEVEL_MULTIPLIER: Record<CEFRLevel, number> = {
  A1: 0.85,
  A2: 0.95,
  B1: 1.0,
  B2: 1.1,
  C1: 1.2,
};

function hasRepeatedCjkChunk(text: string): boolean {
  const cjk = text.replace(/[^\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/g, '');
  if (cjk.length < 8) return false;
  for (let len = 2; len <= 4; len += 1) {
    const counts = new Map<string, number>();
    for (let i = 0; i <= cjk.length - len; i += len) {
      const sub = cjk.slice(i, i + len);
      counts.set(sub, (counts.get(sub) ?? 0) + 1);
    }
    const maxCount = Math.max(0, ...counts.values());
    if (maxCount >= 3 && maxCount * len >= cjk.length * 0.6) {
      return true;
    }
  }
  return false;
}

function detectMechanicalRepetition(turns: string[]): boolean {
  const clean = turns.map((t) => t.trim().toLowerCase()).filter(Boolean);
  if (clean.length === 0) return false;
  const uniqueTurns = new Set(clean);
  if (clean.length >= 2 && uniqueTurns.size < clean.length) {
    return true;
  }
  // Turnos compostos majoritariamente por repetição da mesma palavra (>= 4 palavras ou CJK repetido)
  return clean.some((t) => {
    if (hasRepeatedCjkChunk(t)) return true;
    const words = t.replace(/[.,!?;:"'()[\]{}]/g, ' ').split(/\s+/).filter(Boolean);
    if (words.length < 4) return false;
    const freq = new Map<string, number>();
    for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);
    const maxFreq = Math.max(...freq.values());
    return maxFreq >= 3 && maxFreq / words.length >= 0.45;
  });
}

/**
 * Calcula deltas de XP, Speaking, Writing e Domínio (`masteryByConcept`) a partir de evidência real:
 * 1. `uncertain` é estritamente neutro (`0` delta de domínio/skill).
 * 2. `contradicted` nunca zera ou reduz progresso anterior (`masteryDelta >= 0`, `speakingDelta >= 0`).
 * 3. `partial` preserva progresso acumulado e concede crédito moderado por turnos comunicativos reais.
 * 4. Repetição mecânica de palavras/turnos nunca gera bônus extra.
 */
export function scoreTutorSession(
  summary: TutorSessionSummary,
  level: CEFRLevel = 'B1',
): TutorScoreDelta {
  const turns = (summary.studentTurns ?? []).map((t) => t.trim()).filter(Boolean);
  const repetitionDetected = detectMechanicalRepetition(turns);

  if (summary.offlineDrill) {
    return {
      xpEarned: Math.max(0, Math.min(25, Math.round(summary.xpEarned))),
      speakingDelta: 0,
      writingDelta: 0,
      masteryDelta: 0,
      repetitionDetected: false,
      protectedNeutral: false,
    };
  }

  if (turns.length === 0 || repetitionDetected) {
    return {
      xpEarned: Math.min(summary.xpEarned, repetitionDetected ? 5 : 0),
      speakingDelta: 0,
      writingDelta: 0,
      masteryDelta: 0,
      repetitionDetected,
      protectedNeutral: true,
    };
  }

  const statuses = summary.missionStatuses ?? [];
  const completedCount = statuses.filter((s) => s === 'completed').length;
  const partialCount = statuses.filter((s) => s === 'partial').length;
  const allUncertainOrEmpty =
    statuses.length === 0 || statuses.every((s) => s === 'uncertain');
  const hasContradictedOnly =
    statuses.length > 0 &&
    completedCount === 0 &&
    partialCount === 0 &&
    statuses.some((s) => s === 'contradicted');

  if (allUncertainOrEmpty) {
    return {
      xpEarned: Math.max(0, Math.min(summary.xpEarned, 10)),
      speakingDelta: 0,
      writingDelta: 0,
      masteryDelta: 0,
      repetitionDetected: false,
      protectedNeutral: true,
    };
  }

  if (hasContradictedOnly) {
    // Contradicted nunca remove nem zera progresso anterior; apenas não concede bônus da missão.
    return {
      xpEarned: Math.max(0, Math.min(summary.xpEarned, 10)),
      speakingDelta: 0,
      writingDelta: 0,
      masteryDelta: 0,
      repetitionDetected: false,
      protectedNeutral: true,
    };
  }

  const mult = LEVEL_MULTIPLIER[level] ?? 1;
  const turnEvidence = Math.min(1, turns.length / 4);
  const completionRatio =
    (completedCount + partialCount * 0.5) / Math.max(1, statuses.length);
  const vocabBonus = Math.min(0.15, (summary.targetWordsUsedCount ?? 0) * 0.04);

  const rawSkill = (completionRatio * 3.2 + turnEvidence * 1.3 + vocabBonus * 4) * mult;
  const speakingDelta = Math.max(1, Math.min(6, Math.round(rawSkill)));
  const writingDelta = Math.max(1, Math.min(5, Math.round(rawSkill * 0.8)));
  const masteryDelta = Number(
    Math.min(0.14, (completionRatio * 0.09 + turnEvidence * 0.03) * mult).toFixed(3),
  );

  return {
    xpEarned: Math.max(10, summary.xpEarned),
    speakingDelta,
    writingDelta,
    masteryDelta,
    repetitionDetected: false,
    protectedNeutral: false,
  };
}
