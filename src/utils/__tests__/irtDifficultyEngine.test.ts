/**
 * @file src/utils/__tests__/irtDifficultyEngine.test.ts
 * @description Testes unitários para o motor adaptativo IRT/CAT (estimativa 1PL/Rasch, resolução de tiers, metadados WCAG AA e persistência local).
 * @exports none
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  cefrLevelToDifficulty,
  estimateNextTheta,
  getIrtTierMeta,
  loadIrtProfile,
  recordIrtOutcome,
  resolveAdaptiveDifficultyTier,
  saveIrtProfile,
} from '../irtDifficultyEngine';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
  };
}

describe('irtDifficultyEngine', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', createMemoryStorage());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('estima próximo theta com modelo 1PL/Rasch e aplica clamp em [-2.0, 2.0]', () => {
    const up = estimateNextTheta(0, 0, true);
    const down = estimateNextTheta(0, 0, false);
    expect(up).toBeGreaterThan(0);
    expect(down).toBeLessThan(0);
    expect(up).toBeCloseTo(-down, 4);

    // Acertar item muito difícil rende ganho maior que acertar item muito fácil
    const hardGain = estimateNextTheta(0, 1.5, true) - 0;
    const easyGain = estimateNextTheta(0, -1.5, true) - 0;
    expect(hardGain).toBeGreaterThan(easyGain);

    // Clamp nos extremos
    expect(estimateNextTheta(2.0, 2.0, true)).toBeLessThanOrEqual(2.0);
    expect(estimateNextTheta(-2.0, -2.0, false)).toBeGreaterThanOrEqual(-2.0);
  });

  it('resolve tiers adaptativos nos limiares -0.5 e 0.6', () => {
    expect(resolveAdaptiveDifficultyTier(-0.51)).toBe('supportive');
    expect(resolveAdaptiveDifficultyTier(-0.5)).toBe('standard');
    expect(resolveAdaptiveDifficultyTier(0)).toBe('standard');
    expect(resolveAdaptiveDifficultyTier(0.6)).toBe('standard');
    expect(resolveAdaptiveDifficultyTier(0.61)).toBe('challenging');
  });

  it('fornece metadados completos com classes Light e Dark WCAG AA', () => {
    for (const tier of ['supportive', 'standard', 'challenging'] as const) {
      const meta = getIrtTierMeta(tier);
      expect(meta.labelPt.length).toBeGreaterThan(0);
      expect(meta.labelEn.length).toBeGreaterThan(0);
      expect(meta.labelEs.length).toBeGreaterThan(0);
      expect(meta.descriptionPt.length).toBeGreaterThan(0);
      expect(meta.badgeClass).toContain('dark:');
    }
  });

  it('persiste e carrega perfis por usuário e idioma de forma isolada', () => {
    const initial = loadIrtProfile('stu-1', 'en');
    expect(initial.theta).toBe(0);
    expect(initial.attempts).toBe(0);

    saveIrtProfile('stu-1', 'en', {
      theta: 0.75,
      attempts: 4,
      streakCorrect: 3,
      lastUpdated: '2026-12-01T12:00:00.000Z',
    });

    expect(loadIrtProfile('stu-1', 'en').theta).toBe(0.75);
    expect(loadIrtProfile('stu-1', 'es').theta).toBe(0);
    expect(loadIrtProfile('stu-2', 'en').theta).toBe(0);
  });

  it('registra resultados com recordIrtOutcome e atualiza streak e attempts', () => {
    expect(cefrLevelToDifficulty('A1')).toBeLessThan(cefrLevelToDifficulty('C1'));

    const afterHit = recordIrtOutcome('stu-9', 'fr', 'B1', true);
    expect(afterHit.attempts).toBe(1);
    expect(afterHit.streakCorrect).toBe(1);
    expect(afterHit.theta).toBeGreaterThan(0);

    const afterMiss = recordIrtOutcome('stu-9', 'fr', 'B1', false);
    expect(afterMiss.attempts).toBe(2);
    expect(afterMiss.streakCorrect).toBe(0);
    expect(afterMiss.theta).toBeLessThan(afterHit.theta);
  });
});
