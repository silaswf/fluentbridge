/**
 * @file src/utils/placementEngine.ts
 * @description Motor adaptativo CAT (Computerized Adaptive Testing) de nivelamento em 15 questões nos 17 idiomas e gerador de plano de domínio/pulo opcional (F10). Desde o C8.3 (CUR-06), itens opcionais de listening (skill/audioText) entram em slots dedicados e podem ser pulados sem penalidade (modo sem áudio), sem alterar a estimativa dos demais itens.
 * @exports PlacementQuestion, PlacementAnswerRecord, LevelBreakdown, AdaptivePlacementSummary, PlacementMasteryPlan, ADAPTIVE_LEVELS, TOTAL_PLACEMENT_QUESTIONS, INITIAL_PLACEMENT_LEVEL, getNextAdaptiveLevel, pickNextPlacementQuestion, computeAdaptivePlacementResult, computePlacementMasteryPlan
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';
import { shuffleOptionsWithAnswer } from './deterministicShuffle';

export interface PlacementQuestion {
  id: string;
  languageCode: LanguageCode;
  level: CEFRLevel;
  prompt: string;
  options: string[];
  correctIndex: number;
  topicNote: string;
  /** C8.3 (CUR-06) — habilidade predominante do item; ausente em itens legados (leitura/gramática). */
  skill?: 'reading' | 'listening' | 'language_use';
  /** C8.3 (CUR-06) — roteiro em áudio (TTS) para itens de listening; nunca exibido como texto ao aluno. */
  audioText?: string;
}

export interface PlacementAnswerRecord {
  question: PlacementQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface LevelBreakdown {
  level: CEFRLevel;
  answered: number;
  correct: number;
}

export interface AdaptivePlacementSummary {
  recommendedLevel: CEFRLevel;
  correctCount: number;
  totalQuestions: number;
  abilityScore: number;
  highestMasteredLevel: CEFRLevel;
  breakdownByLevel: LevelBreakdown[];
}

export const ADAPTIVE_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
export const TOTAL_PLACEMENT_QUESTIONS = 15;
export const INITIAL_PLACEMENT_LEVEL: CEFRLevel = 'B1';

const LEVEL_NUMERIC: Record<CEFRLevel, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
};

export function getNextAdaptiveLevel(
  currentLevel: CEFRLevel,
  isCorrect: boolean,
): CEFRLevel {
  const idx = ADAPTIVE_LEVELS.indexOf(currentLevel);
  const safeIdx = idx === -1 ? 2 : idx;
  const nextIdx = isCorrect
    ? Math.min(ADAPTIVE_LEVELS.length - 1, safeIdx + 1)
    : Math.max(0, safeIdx - 1);
  return ADAPTIVE_LEVELS[nextIdx];
}

export function pickNextPlacementQuestion(
  bank: PlacementQuestion[],
  targetLevel: CEFRLevel,
  answeredIds: Set<string>,
  stepSeed = 0,
  options?: { skill?: 'listening'; excludeListening?: boolean },
): PlacementQuestion | null {
  const remainingAll = bank.filter((q) => !answeredIds.has(q.id));
  if (remainingAll.length === 0) return null;
  let pool = remainingAll;
  if (options?.excludeListening) {
    pool = remainingAll.filter((q) => q.skill !== 'listening');
  } else if (options?.skill === 'listening') {
    const listening = remainingAll.filter((q) => q.skill === 'listening');
    if (listening.length > 0) pool = listening;
  }
  if (pool.length === 0) pool = remainingAll;
  const remaining = pool;

  const targetIdx = ADAPTIVE_LEVELS.indexOf(targetLevel);
  const levelOrder = [...ADAPTIVE_LEVELS].sort(
    (a, b) =>
      Math.abs(ADAPTIVE_LEVELS.indexOf(a) - targetIdx) -
      Math.abs(ADAPTIVE_LEVELS.indexOf(b) - targetIdx),
  );

  for (const lvl of levelOrder) {
    const candidates = remaining.filter((q) => q.level === lvl);
    if (candidates.length > 0) {
      const pickIdx = Math.abs(stepSeed) % candidates.length;
      const picked = candidates[pickIdx];
      const shuffled = shuffleOptionsWithAnswer(
        picked.options,
        picked.correctIndex,
        `place:${picked.id}:${stepSeed}`,
      );
      return {
        ...picked,
        options: shuffled.options,
        correctIndex: shuffled.correctIndex,
      };
    }
  }

  const fallback = remaining[0];
  const shuffled = shuffleOptionsWithAnswer(
    fallback.options,
    fallback.correctIndex,
    `place:${fallback.id}:${stepSeed}`,
  );
  return {
    ...fallback,
    options: shuffled.options,
    correctIndex: shuffled.correctIndex,
  };
}

export function computeAdaptivePlacementResult(
  records: PlacementAnswerRecord[],
): AdaptivePlacementSummary {
  const breakdownMap: Record<CEFRLevel, { answered: number; correct: number }> = {
    A1: { answered: 0, correct: 0 },
    A2: { answered: 0, correct: 0 },
    B1: { answered: 0, correct: 0 },
    B2: { answered: 0, correct: 0 },
    C1: { answered: 0, correct: 0 },
  };

  if (records.length === 0) {
    return {
      recommendedLevel: 'A1',
      correctCount: 0,
      totalQuestions: 0,
      abilityScore: 1,
      highestMasteredLevel: 'A1',
      breakdownByLevel: ADAPTIVE_LEVELS.map((level) => ({
        level,
        answered: 0,
        correct: 0,
      })),
    };
  }

  let weightedSum = 0;
  let weightTotal = 0;
  let correctCount = 0;

  records.forEach((rec, index) => {
    const lvl = rec.question.level;
    const d = LEVEL_NUMERIC[lvl] ?? 3;
    breakdownMap[lvl].answered += 1;
    if (rec.isCorrect) {
      breakdownMap[lvl].correct += 1;
      correctCount += 1;
    }

    // Converges to L + 0.25 when a student passes level L and misses L + 1
    const stepOutcome = rec.isCorrect ? d + 0.25 : Math.max(1, d - 0.75);
    // Weight later questions higher once the adaptive staircase has converged
    const weight = index >= 5 ? 1.5 : 1.0;
    weightedSum += stepOutcome * weight;
    weightTotal += weight;
  });

  const abilityScore = Number((weightedSum / Math.max(1, weightTotal)).toFixed(2));

  let recommendedLevel: CEFRLevel;
  if (abilityScore >= 4.65) {
    recommendedLevel = 'C1';
  } else if (abilityScore >= 3.75) {
    recommendedLevel = 'B2';
  } else if (abilityScore >= 2.75) {
    recommendedLevel = 'B1';
  } else if (abilityScore >= 1.75) {
    recommendedLevel = 'A2';
  } else {
    recommendedLevel = 'A1';
  }

  let highestMasteredLevel: CEFRLevel = 'A1';
  for (const lvl of ADAPTIVE_LEVELS) {
    const stats = breakdownMap[lvl];
    if (stats.correct >= 2 || (stats.answered === 1 && stats.correct === 1)) {
      highestMasteredLevel = lvl;
    }
  }

  return {
    recommendedLevel,
    correctCount,
    totalQuestions: records.length,
    abilityScore,
    highestMasteredLevel,
    breakdownByLevel: ADAPTIVE_LEVELS.map((level) => ({
      level,
      answered: breakdownMap[level].answered,
      correct: breakdownMap[level].correct,
    })),
  };
}

export interface PlacementMasteryPlan {
  masterySeeds: Record<string, number>;
  skippableTopicIds: string[];
  skippableLevels: CEFRLevel[];
}

export function computePlacementMasteryPlan(
  recommendedLevel: CEFRLevel,
  summary: Pick<AdaptivePlacementSummary, 'breakdownByLevel'> | undefined,
  topics: Array<{
    id: string;
    level: CEFRLevel;
    languageCode?: LanguageCode;
    conceptKey?: string;
    isCustom?: boolean;
  }>,
  languageCode: LanguageCode,
): PlacementMasteryPlan {
  const recIdx = ADAPTIVE_LEVELS.indexOf(recommendedLevel);
  const masteredTestedLevels = new Set<CEFRLevel>();
  for (const b of summary?.breakdownByLevel ?? []) {
    if (b.answered > 0 && b.correct / b.answered >= 0.65) {
      masteredTestedLevels.add(b.level);
    }
  }

  const masterySeeds: Record<string, number> = {};
  const skippableTopicIds: string[] = [];
  const skippableLevelSet = new Set<CEFRLevel>();

  for (const t of topics) {
    if (t.isCustom) continue;
    if ((t.languageCode ?? 'en') !== languageCode) continue;
    const tIdx = ADAPTIVE_LEVELS.indexOf(t.level);
    const isLowerLevel = recIdx > 0 && tIdx >= 0 && tIdx < recIdx;
    if (isLowerLevel) {
      skippableTopicIds.push(t.id);
      skippableLevelSet.add(t.level);
    }
    if (t.conceptKey && (isLowerLevel || masteredTestedLevels.has(t.level))) {
      const seed = isLowerLevel ? 0.75 : 0.62;
      const prev = masterySeeds[t.conceptKey] ?? 0;
      if (seed > prev) masterySeeds[t.conceptKey] = seed;
    }
  }

  return {
    masterySeeds,
    skippableTopicIds,
    skippableLevels: ADAPTIVE_LEVELS.filter((lvl) => skippableLevelSet.has(lvl)),
  };
}
