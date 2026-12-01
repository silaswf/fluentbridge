/**
 * @file src/utils/__tests__/fsrsEngine.test.ts
 * @description Testes unitários Vitest para o algoritmo FSRS: crescimento de intervalos, reset em 'again', cálculo de retrievability e impacto de targetRetention.
 * @exports fsrsEngineTests
 */
import { describe, expect, it } from 'vitest';
import type { VocabCard } from '../../types/learning';
import {
  computeRetrievability,
  predictNextIntervalsFSRS,
  reviewVocabCardFSRS,
} from '../fsrsEngine';

function makeSampleCard(overrides: Partial<VocabCard> = {}): VocabCard {
  return {
    id: 'card-fsrs-1',
    topicId: 'topic-1',
    languageCode: 'en',
    word: 'resilience',
    translation: 'resiliência',
    ipa: '/rɪˈzɪl.i.əns/',
    exampleEn: 'Urban resilience requires long-term planning.',
    examplePt: 'Resiliência urbana exige planejamento de longo prazo.',
    category: 'work',
    strength: 'weak',
    reviewCount: 0,
    ...overrides,
  };
}

describe('FSRS Engine (Eixo A)', () => {
  it('produces increasing intervals across consecutive good/easy reviews', () => {
    const t0 = new Date('2026-12-01T10:00:00.000Z');
    const c1 = reviewVocabCardFSRS(makeSampleCard(), 'good', 0.9, t0);
    expect(c1.intervalDays).toBeGreaterThanOrEqual(1);
    expect(c1.fsrsStability).toBeGreaterThan(0);

    const t1 = new Date(t0.getTime() + (c1.intervalDays ?? 1) * 86400000);
    const c2 = reviewVocabCardFSRS(c1, 'good', 0.9, t1);
    expect(c2.intervalDays!).toBeGreaterThan(c1.intervalDays!);
    expect(c2.fsrsStability!).toBeGreaterThan(c1.fsrsStability!);

    const t2 = new Date(t1.getTime() + (c2.intervalDays ?? 1) * 86400000);
    const c3 = reviewVocabCardFSRS(c2, 'easy', 0.9, t2);
    expect(c3.intervalDays!).toBeGreaterThan(c2.intervalDays!);
    expect(c3.strength).toBe('mastered');
  });

  it('resets interval and increments fsrsLapses on again rating', () => {
    const t0 = new Date('2026-12-01T10:00:00.000Z');
    const reviewed = reviewVocabCardFSRS(makeSampleCard(), 'easy', 0.9, t0);
    const lapsed = reviewVocabCardFSRS(reviewed, 'again', 0.9, t0);

    expect(lapsed.intervalDays).toBe(0);
    expect(lapsed.repetitions).toBe(0);
    expect(lapsed.fsrsLapses).toBe(1);
    expect(lapsed.strength).toBe('weak');
    expect(lapsed.fsrsStability!).toBeLessThan(reviewed.fsrsStability!);
  });

  it('generates shorter intervals for targetRetention 0.95 than for 0.85', () => {
    const matureCard = makeSampleCard({
      reviewCount: 3,
      repetitions: 3,
      intervalDays: 10,
      fsrsStability: 12,
      fsrsDifficulty: 4.5,
      strength: 'mastered',
    });

    const pred85 = predictNextIntervalsFSRS(matureCard, 0.85);
    const pred95 = predictNextIntervalsFSRS(matureCard, 0.95);

    expect(pred95.good.intervalDays).toBeLessThan(pred85.good.intervalDays);
    expect(pred95.easy.intervalDays).toBeLessThan(pred85.easy.intervalDays);
  });

  it('computes monotonically decreasing retrievability as elapsed days grow', () => {
    const r0 = computeRetrievability(0, 10);
    const r5 = computeRetrievability(5, 10);
    const r10 = computeRetrievability(10, 10);
    const r30 = computeRetrievability(30, 10);

    expect(r0).toBe(1);
    expect(r5).toBeGreaterThan(r10);
    expect(r10).toBeCloseTo(0.9, 1);
    expect(r10).toBeGreaterThan(r30);
  });
});
