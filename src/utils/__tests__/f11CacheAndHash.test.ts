/**
 * @file src/utils/__tests__/f11CacheAndHash.test.ts
 * @description F11 — Testes de integridade de cache, hash dual-lane 64-bit sensível a conteúdo textual, invalidação por flags de política, eviction LRU e telemetria `loadMetrics`.
 * @exports none
 */
import { describe, expect, it } from 'vitest';
import type { Topic, VocabCard } from '../../types/learning';
import { CURRICULUM_FLAGS } from '../../config/curriculumFlags';
import {
  MAX_COURSE_CACHE_ENTRIES,
  clearCourseCache,
  computeBundleContentHash,
  getCourseCacheKey,
  getCourseCacheSize,
  loadLanguageCourseData,
} from '../../data/courseLoader';

function makeTopic(audioText: string, modelAnswer = 'Sample model answer for writing.'): Topic {
  return {
    id: 't-hash-1',
    languageCode: 'en',
    titlePt: 'Teste',
    titleEn: 'Test',
    subtitle: 'Sub',
    level: 'B1',
    estimatedMinutes: 10,
    icon: 'BookOpen',
    color: 'blue',
    conceptKey: 'hash_test',
    topicTipsSummary: [],
    steps: [
      {
        id: 's-l',
        type: 'listening',
        stageLabelPt: 'Listening',
        audioText,
        question: 'Q?',
        options: ['A', 'B'],
        correctIndex: 0,
        explanationPt: 'Ok',
      },
      {
        id: 's-w',
        type: 'writing_free',
        stageLabelPt: 'Writing',
        promptPt: 'Write',
        modelAnswer,
        minWords: 5,
      },
    ],
  } as unknown as Topic;
}

const SAMPLE_VOCAB: VocabCard[] = [
  {
    id: 'v-1',
    topicId: 't-hash-1',
    languageCode: 'en',
    word: 'bridge',
    translation: 'ponte',
    ipa: '/brɪdʒ/',
    exampleEn: 'Walk across the bridge.',
    examplePt: 'Atravesse a ponte.',
    category: 'Cidade',
    strength: 'weak',
    reviewCount: 0,
  },
];

describe('F11 — contentHash, cache keys, LRU & loadMetrics', () => {
  it('computes a stable 16-hex dual-lane FNV-1a hash sensitive to text and vocab changes', () => {
    const hBase = computeBundleContentHash([makeTopic('Hello world from Toronto.')], SAMPLE_VOCAB);
    const hRepeat = computeBundleContentHash([makeTopic('Hello world from Toronto.')], SAMPLE_VOCAB);
    const hDiffText = computeBundleContentHash([makeTopic('Hello world from Montreal.')], SAMPLE_VOCAB);
    const hDiffVocab = computeBundleContentHash(
      [makeTopic('Hello world from Toronto.')],
      [{ ...SAMPLE_VOCAB[0], word: 'river' }],
    );

    expect(hBase).toMatch(/^[0-9a-f]{16}$/);
    expect(hRepeat).toBe(hBase);
    expect(hDiffText).not.toBe(hBase);
    expect(hDiffVocab).not.toBe(hBase);
  });

  it('invalidates getCourseCacheKey when curriculum policy flags change', () => {
    const orig = CURRICULUM_FLAGS.textProfiles;
    const k1 = getCourseCacheKey('en');
    (CURRICULUM_FLAGS as { textProfiles: boolean }).textProfiles = !orig;
    const k2 = getCourseCacheKey('en');
    (CURRICULUM_FLAGS as { textProfiles: boolean }).textProfiles = orig;

    expect(k2).not.toBe(k1);
  });

  it('caps in-memory courseCache with LRU eviction (<= MAX_COURSE_CACHE_ENTRIES) and emits finite loadMetrics', async () => {
    clearCourseCache();
    const langs = ['ja', 'zh', 'ar', 'he', 'en'] as const;
    for (const lang of langs) {
      const bundle = await loadLanguageCourseData(lang);
      expect(bundle.contentHash).toMatch(/^[0-9a-f]{16}$/);
      expect(bundle.loadMetrics).toBeDefined();
      expect(bundle.loadMetrics!.planningMs).toBeGreaterThanOrEqual(0);
      expect(bundle.loadMetrics!.ledgerMs).toBeGreaterThanOrEqual(0);
      expect(bundle.loadMetrics!.totalLoadMs).toBeGreaterThanOrEqual(0);
    }
    expect(getCourseCacheSize()).toBeLessThanOrEqual(MAX_COURSE_CACHE_ENTRIES);
  }, 60_000);
});
