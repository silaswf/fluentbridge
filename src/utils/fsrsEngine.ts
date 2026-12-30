/**
 * @file src/utils/fsrsEngine.ts
 * @description Algoritmo FSRS (Free Spaced Repetition Scheduler) para flashcards: calcula retrievability, estabilidade (fsrsStability), dificuldade (fsrsDifficulty), lapsos e intervalos dinâmicos por retenção desejada (0.85–0.95).
 * @exports clampDesiredRetention, computeRetrievability, reviewVocabCardFSRS, predictNextIntervalsFSRS
 */
import type { VocabCard } from '../types/learning';
import type { SrsRating } from './srsEngine';

const DAY_MS = 24 * 60 * 60 * 1000;
const FSRS_DECAY = -0.5;
const FSRS_FACTOR = 19 / 81;

const INITIAL_STABILITY: Record<SrsRating, number> = {
  again: 0.4,
  hard: 1.2,
  good: 3.1,
  easy: 6.8,
};

const INITIAL_DIFFICULTY: Record<SrsRating, number> = {
  again: 7.2,
  hard: 6.1,
  good: 5.0,
  easy: 3.6,
};

export function clampDesiredRetention(targetRetention?: number): number {
  if (typeof targetRetention !== 'number' || Number.isNaN(targetRetention)) {
    return 0.9;
  }
  return Math.min(0.95, Math.max(0.85, Number(targetRetention.toFixed(3))));
}

export function computeRetrievability(elapsedDays: number, stability: number): number {
  const safeStability = Math.max(0.1, stability);
  const safeElapsed = Math.max(0, elapsedDays);
  const r = Math.pow(1 + (FSRS_FACTOR * safeElapsed) / safeStability, FSRS_DECAY);
  return Math.min(1, Math.max(0, Number(r.toFixed(4))));
}

function nextIntervalFromStability(stability: number, desiredRetention: number): number {
  const r = clampDesiredRetention(desiredRetention);
  const raw = (stability / FSRS_FACTOR) * (Math.pow(r, 1 / FSRS_DECAY) - 1);
  return Math.max(1, Math.round(raw));
}

function clampDifficulty(d: number): number {
  return Math.min(10, Math.max(1, Number(d.toFixed(2))));
}

function formatIntervalLabel(intervalDays: number): string {
  if (intervalDays <= 0) return '10 min';
  if (intervalDays === 1) return '1 dia';
  return `${intervalDays} dias`;
}

export function reviewVocabCardFSRS(
  card: VocabCard,
  rating: SrsRating,
  targetRetention = 0.9,
  now: Date = new Date(),
): VocabCard {
  const retention = clampDesiredRetention(targetRetention);
  const isFirstReview =
    typeof card.fsrsStability !== 'number' ||
    card.fsrsStability <= 0 ||
    (card.reviewCount ?? 0) === 0;

  let nextStability: number;
  let nextDifficulty: number;
  let nextLapses = card.fsrsLapses ?? card.lapses ?? 0;
  let nextReps = card.repetitions ?? 0;
  let nextIntervalDays: number;

  if (isFirstReview) {
    nextStability = INITIAL_STABILITY[rating];
    nextDifficulty = INITIAL_DIFFICULTY[rating];
    if (rating === 'again') {
      nextLapses += 1;
      nextReps = 0;
      nextIntervalDays = 0;
    } else {
      nextReps = 1;
      nextIntervalDays = nextIntervalFromStability(nextStability, retention);
    }
  } else {
    const prevS = Math.max(0.2, card.fsrsStability!);
    const prevD = card.fsrsDifficulty ?? 5.0;
    const prevInterval = Math.max(1, card.intervalDays ?? prevS);
    // AUD-P2-08: usa dias reais decorridos desde a última revisão (quando disponível)
    let elapsedDays = prevInterval;
    if (card.nextReviewAt) {
      const nextMs = Date.parse(card.nextReviewAt);
      if (Number.isFinite(nextMs)) {
        const inferredLastMs = nextMs - prevInterval * 86_400_000;
        const deltaDays = (now.getTime() - inferredLastMs) / 86_400_000;
        if (Number.isFinite(deltaDays) && deltaDays >= 0) {
          elapsedDays = Math.max(0.1, deltaDays);
        }
      }
    }
    const retrievability = computeRetrievability(elapsedDays, prevS);

    // Mean-reverting difficulty update
    const ratingDelta =
      rating === 'again' ? 1.15 : rating === 'hard' ? 0.45 : rating === 'good' ? -0.15 : -0.65;
    nextDifficulty = clampDifficulty(0.9 * (prevD + ratingDelta) + 0.1 * INITIAL_DIFFICULTY.good);

    if (rating === 'again') {
      nextLapses += 1;
      nextReps = 0;
      nextStability = Number(
        Math.max(0.4, Math.min(prevS * 0.35, 1.5)).toFixed(2),
      );
      nextIntervalDays = 0;
    } else {
      nextReps += 1;
      const hardPenalty = rating === 'hard' ? 0.65 : 1;
      const easyBonus = rating === 'easy' ? 1.35 : 1;
      const growth =
        1 +
        Math.exp(1.15) *
          (11 - nextDifficulty) *
          Math.pow(prevS, -0.22) *
          (Math.exp((1 - retrievability) * 1.4) - 1) *
          hardPenalty *
          easyBonus;

      nextStability = Number(Math.max(prevS + 0.2, prevS * Math.max(1.15, growth)).toFixed(2));
      nextIntervalDays = nextIntervalFromStability(nextStability, retention);
    }
  }

  let nextStrength: VocabCard['strength'] = 'weak';
  if (rating !== 'again') {
    if (nextIntervalDays >= 10) {
      nextStrength = 'mastered';
    } else if (nextIntervalDays >= 3) {
      nextStrength = 'medium';
    }
  }

  const nextMs =
    nextIntervalDays <= 0
      ? now.getTime() + 10 * 60 * 1000
      : now.getTime() + nextIntervalDays * DAY_MS;

  return {
    ...card,
    strength: nextStrength,
    reviewCount: (card.reviewCount ?? 0) + 1,
    intervalDays: nextIntervalDays,
    repetitions: nextReps,
    lapses: nextLapses,
    fsrsStability: nextStability,
    fsrsDifficulty: nextDifficulty,
    fsrsLapses: nextLapses,
    nextReviewAt: new Date(nextMs).toISOString(),
  };
}

export function predictNextIntervalsFSRS(
  card: VocabCard,
  targetRetention = 0.9,
  now: Date = new Date(),
): Record<SrsRating, { intervalDays: number; label: string }> {
  const ratings: SrsRating[] = ['again', 'hard', 'good', 'easy'];
  const result = {} as Record<SrsRating, { intervalDays: number; label: string }>;

  for (const r of ratings) {
    const simulated = reviewVocabCardFSRS(card, r, targetRetention, now);
    const days = simulated.intervalDays ?? 0;
    result[r] = {
      intervalDays: days,
      label: formatIntervalLabel(days),
    };
  }

  return result;
}
