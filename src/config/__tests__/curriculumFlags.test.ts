/**
 * @file src/config/__tests__/curriculumFlags.test.ts
 * @description Testes das flags e allowlists granulares de currículo (F6 Immersion e F7 Exercise Mix).
 */
import { describe, expect, it } from 'vitest';
import {
  CURRICULUM_FLAGS,
  EXERCISE_MIX_ENABLED,
  IMMERSION_ENABLED,
  getExerciseMixPolicyVersion,
  isExerciseMixEnabled,
  isImmersionEnabled,
} from '../curriculumFlags';
import type { CEFRLevel, LanguageCode } from '../../types/learning';

const LANGUAGES: LanguageCode[] = [
  'en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh', 'ar', 'nl',
  'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt',
];

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

const PRODUCTION_A1 = new Set(LANGUAGES.map((lang) => `${lang}::A1`));

describe('curriculumFlags activation helpers', () => {
  it('keeps F7 enabled only for A1 in all 17 languages', () => {
    expect(CURRICULUM_FLAGS.exerciseMix).toBe(true);
    expect(CURRICULUM_FLAGS.immersion).toBe(false);
    expect(EXERCISE_MIX_ENABLED.size).toBe(17);
    expect(EXERCISE_MIX_ENABLED).toEqual(PRODUCTION_A1);

    for (const lang of LANGUAGES) {
      expect(isExerciseMixEnabled(lang, 'A1')).toBe(true);
      for (const level of ['A2', 'B1', 'B2', 'C1'] as CEFRLevel[]) {
        expect(isExerciseMixEnabled(lang, level)).toBe(false);
      }
      for (const level of LEVELS) {
        expect(isImmersionEnabled(lang, level)).toBe(false);
      }
    }
  });

  it('keeps F6 disabled for all combinations', () => {
    expect(IMMERSION_ENABLED.size).toBe(0);
    for (const lang of LANGUAGES) {
      for (const level of LEVELS) {
        expect(isImmersionEnabled(lang, level)).toBe(false);
      }
    }
  });

  it('returns false when the global flag is disabled even with an allowlist entry', () => {
    const originalExerciseMix = CURRICULUM_FLAGS.exerciseMix;
    const originalAllowlist = new Set(EXERCISE_MIX_ENABLED);

    CURRICULUM_FLAGS.exerciseMix = false;
    EXERCISE_MIX_ENABLED.clear();
    EXERCISE_MIX_ENABLED.add('en::A1');

    expect(isExerciseMixEnabled('en', 'A1')).toBe(false);

    CURRICULUM_FLAGS.exerciseMix = originalExerciseMix;
    EXERCISE_MIX_ENABLED.clear();
    for (const item of originalAllowlist) EXERCISE_MIX_ENABLED.add(item);
  });

  it('returns true only for explicitly authorized combinations when the global flag is enabled', () => {
    const originalExerciseMix = CURRICULUM_FLAGS.exerciseMix;
    const originalImmersion = CURRICULUM_FLAGS.immersion;
    const originalAllowlist = new Set(EXERCISE_MIX_ENABLED);
    const originalImmersionAllowlist = new Set(IMMERSION_ENABLED);

    CURRICULUM_FLAGS.exerciseMix = true;
    CURRICULUM_FLAGS.immersion = true;
    EXERCISE_MIX_ENABLED.clear();
    EXERCISE_MIX_ENABLED.add('en::A1');
    IMMERSION_ENABLED.clear();
    IMMERSION_ENABLED.add('en::B2');

    expect(isExerciseMixEnabled('en', 'A1')).toBe(true);
    expect(isExerciseMixEnabled('en', 'A2')).toBe(false);
    expect(isImmersionEnabled('en', 'B2')).toBe(true);
    expect(isImmersionEnabled('en', 'A1')).toBe(false);

    CURRICULUM_FLAGS.exerciseMix = originalExerciseMix;
    CURRICULUM_FLAGS.immersion = originalImmersion;
    EXERCISE_MIX_ENABLED.clear();
    for (const item of originalAllowlist) EXERCISE_MIX_ENABLED.add(item);
    IMMERSION_ENABLED.clear();
    for (const item of originalImmersionAllowlist) IMMERSION_ENABLED.add(item);
  });

  it('keeps F6 and F7 independent', () => {
    const originalExerciseMix = CURRICULUM_FLAGS.exerciseMix;
    const originalImmersion = CURRICULUM_FLAGS.immersion;
    const originalAllowlist = new Set(EXERCISE_MIX_ENABLED);
    const originalImmersionAllowlist = new Set(IMMERSION_ENABLED);

    CURRICULUM_FLAGS.exerciseMix = true;
    CURRICULUM_FLAGS.immersion = false;
    EXERCISE_MIX_ENABLED.clear();
    EXERCISE_MIX_ENABLED.add('es::A1');

    expect(isExerciseMixEnabled('es', 'A1')).toBe(true);
    expect(isImmersionEnabled('es', 'B2')).toBe(false);

    CURRICULUM_FLAGS.exerciseMix = false;
    CURRICULUM_FLAGS.immersion = true;
    IMMERSION_ENABLED.clear();
    IMMERSION_ENABLED.add('es::B2');

    expect(isExerciseMixEnabled('es', 'A1')).toBe(false);
    expect(isImmersionEnabled('es', 'B2')).toBe(true);

    CURRICULUM_FLAGS.exerciseMix = originalExerciseMix;
    CURRICULUM_FLAGS.immersion = originalImmersion;
    EXERCISE_MIX_ENABLED.clear();
    for (const item of originalAllowlist) EXERCISE_MIX_ENABLED.add(item);
    IMMERSION_ENABLED.clear();
    for (const item of originalImmersionAllowlist) IMMERSION_ENABLED.add(item);
  });

  it('restricts F6 to B2 and C1 even when the allowlist contains other levels', () => {
    const originalImmersion = CURRICULUM_FLAGS.immersion;
    const originalImmersionAllowlist = new Set(IMMERSION_ENABLED);
    CURRICULUM_FLAGS.immersion = true;
    IMMERSION_ENABLED.clear();

    for (const level of ['A1', 'A2', 'B1'] as CEFRLevel[]) {
      IMMERSION_ENABLED.add(`en::${level}`);
      expect(isImmersionEnabled('en', level)).toBe(false);
    }

    for (const level of ['B2', 'C1'] as CEFRLevel[]) {
      IMMERSION_ENABLED.add(`en::${level}`);
      expect(isImmersionEnabled('en', level)).toBe(true);
    }

    CURRICULUM_FLAGS.immersion = originalImmersion;
    IMMERSION_ENABLED.clear();
    for (const item of originalImmersionAllowlist) IMMERSION_ENABLED.add(item);
  });

  it('allows F7 for all CEFR levels when authorized', () => {
    const originalExerciseMix = CURRICULUM_FLAGS.exerciseMix;
    const originalAllowlist = new Set(EXERCISE_MIX_ENABLED);
    CURRICULUM_FLAGS.exerciseMix = true;
    EXERCISE_MIX_ENABLED.clear();

    for (const level of LEVELS) {
      EXERCISE_MIX_ENABLED.add(`en::${level}`);
      expect(isExerciseMixEnabled('en', level)).toBe(true);
    }

    CURRICULUM_FLAGS.exerciseMix = originalExerciseMix;
    EXERCISE_MIX_ENABLED.clear();
    for (const item of originalAllowlist) EXERCISE_MIX_ENABLED.add(item);
  });

  it('covers all 17 supported languages with A1 enabled and other levels disabled', () => {
    expect(LANGUAGES).toHaveLength(17);
    for (const lang of LANGUAGES) {
      expect(isExerciseMixEnabled(lang, 'A1')).toBe(true);
      for (const level of ['A2', 'B1', 'B2', 'C1'] as CEFRLevel[]) {
        expect(isExerciseMixEnabled(lang, level)).toBe(false);
      }
      for (const level of LEVELS) {
        expect(isImmersionEnabled(lang, level)).toBe(false);
      }
    }
  });

  it('exposes the production F7 policy version', () => {
    const version = getExerciseMixPolicyVersion();
    expect(version).toContain('f7-v1:on:');
    for (const lang of LANGUAGES) {
      expect(version).toContain(`${lang}::A1`);
    }
  });
});
