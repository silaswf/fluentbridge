/**
 * @file src/data/__tests__/courseLoaderCache.test.ts
 * @description Testes de isolamento de cache por idioma e versão de política (F6/F7) em courseLoader.
 */
import { describe, expect, it } from 'vitest';
import {
  clearCourseCache,
  getCachedCourseData,
  getCourseCacheKey,
  loadLanguageCourseData,
} from '../courseLoader';
import {
  CURRICULUM_FLAGS,
  EXERCISE_MIX_ENABLED,
  IMMERSION_ENABLED,
} from '../../config/curriculumFlags';

describe('courseLoader cache policy isolation', () => {
  it('reuses the same bundle for the same language and policy', async () => {
    clearCourseCache();
    const first = await loadLanguageCourseData('en');
    const second = await loadLanguageCourseData('en');

    expect(second).toBe(first);
    expect(getCachedCourseData('en')).toBe(first);
  }, 30000);

  it('does not reuse an entry after the F7 allowlist changes', async () => {
    clearCourseCache();
    const first = await loadLanguageCourseData('en');
    const oldKey = getCourseCacheKey('en');

    EXERCISE_MIX_ENABLED.delete('en::A2');
    const newKey = getCourseCacheKey('en');

    expect(newKey).not.toBe(oldKey);
    expect(getCachedCourseData('en')).toBeNull();

    EXERCISE_MIX_ENABLED.add('en::A2');
    clearCourseCache();
    expect(await loadLanguageCourseData('en')).not.toBe(first);
  }, 30000);

  it('does not reuse an entry after the F6 allowlist changes', async () => {
    clearCourseCache();
    const first = await loadLanguageCourseData('en');
    const oldKey = getCourseCacheKey('en');

    IMMERSION_ENABLED.delete('en::B2');
    const newKey = getCourseCacheKey('en');

    expect(newKey).not.toBe(oldKey);
    expect(getCachedCourseData('en')).toBeNull();

    IMMERSION_ENABLED.add('en::B2');
    clearCourseCache();
    expect(await loadLanguageCourseData('en')).not.toBe(first);
  }, 30000);

  it('isolates different languages', () => {
    expect(getCourseCacheKey('en')).not.toBe(getCourseCacheKey('es'));
  });

  it('clears all cache entries', async () => {
    clearCourseCache();
    await loadLanguageCourseData('en');
    clearCourseCache();
    expect(getCachedCourseData('en')).toBeNull();
  }, 30000);

  it('keeps immersion enabled by default for B2/C1', () => {
    expect(CURRICULUM_FLAGS.immersion).toBe(true);
  }, 30000);
});