/**
 * @file src/utils/__tests__/wordBankCjk.test.ts
 * @description F7 A1 word_bank regression tests for Japanese and Chinese (all 30+30 A1 topics + distractors).
 */
import { describe, expect, it } from 'vitest';
import { clearCourseCache, loadLanguageCourseData } from '../../data/courseLoader';
import { buildWordBankStep } from '../courseCohesion';

describe('word_bank CJK A1', () => {
  it('generates valid Japanese word_bank with distractors for all 30 A1 topics', async () => {
    clearCourseCache();
    const bundle = await loadLanguageCourseData('ja');
    const a1Topics = bundle.topics.filter((t: any) => t.level === 'A1');
    expect(a1Topics).toHaveLength(30);
    for (const topic of a1Topics) {
      const unitVocab = bundle.vocab.filter((c) => c.topicId === topic.id);
      const step = buildWordBankStep(topic, unitVocab, topic.steps, 'ja')!;
      expect(step).not.toBeNull();
      expect(step.type).toBe('word_bank');
      expect(step.tokens.length).toBeGreaterThanOrEqual(4);
      expect(step.tokens.length).toBeLessThanOrEqual(16);
      expect((step.distractors ?? []).length).toBeGreaterThan(0);
      expect(new Set(step.distractors ?? []).size).toBe((step.distractors ?? []).length);
      expect((step.distractors ?? []).every((d: string) => !step.tokens.includes(d))).toBe(true);
      const normalizedTarget = step.targetSentence.replace(/[^\p{L}\p{N}]/gu, '');
      expect(step.tokens.join('')).toBe(normalizedTarget);
    }
    clearCourseCache();
  }, 180000);

  it('generates valid Chinese word_bank with distractors for all 30 A1 topics', async () => {
    clearCourseCache();
    const bundle = await loadLanguageCourseData('zh');
    const a1Topics = bundle.topics.filter((t: any) => t.level === 'A1');
    expect(a1Topics).toHaveLength(30);
    for (const topic of a1Topics) {
      const unitVocab = bundle.vocab.filter((c) => c.topicId === topic.id);
      const step = buildWordBankStep(topic, unitVocab, topic.steps, 'zh')!;
      expect(step).not.toBeNull();
      expect(step.type).toBe('word_bank');
      expect(step.tokens.length).toBeGreaterThanOrEqual(4);
      expect(step.tokens.length).toBeLessThanOrEqual(16);
      expect((step.distractors ?? []).length).toBeGreaterThan(0);
      expect(new Set(step.distractors ?? []).size).toBe((step.distractors ?? []).length);
      expect((step.distractors ?? []).every((d: string) => !step.tokens.includes(d))).toBe(true);
      const normalizedTarget = step.targetSentence.replace(/[^\p{L}\p{N}]/gu, '');
      expect(step.tokens.join('')).toBe(normalizedTarget);
    }
    clearCourseCache();
  }, 180000);

  it('is deterministic for Japanese and Chinese', async () => {
    for (const lang of ['ja', 'zh'] as const) {
      clearCourseCache();
      const bundle = await loadLanguageCourseData(lang);
      const topic = bundle.topics.find((t: any) => t.level === 'A1')!;
      const unitVocab = bundle.vocab.filter((c) => c.topicId === topic.id);
      const first = buildWordBankStep(topic, unitVocab, topic.steps, lang);
      const second = buildWordBankStep(topic, unitVocab, topic.steps, lang);
      expect(JSON.stringify(first)).toBe(JSON.stringify(second));
      clearCourseCache();
    }
  }, 180000);

  it('returns null for CJK when Intl.Segmenter is unavailable', async () => {
    clearCourseCache();
    const bundle = await loadLanguageCourseData('ja');
    const topic = bundle.topics.find((t: any) => t.level === 'A1')!;
    const unitVocab = bundle.vocab.filter((c) => c.topicId === topic.id);
    const original = (globalThis as any).Intl.Segmenter;
    try {
      delete (globalThis as any).Intl.Segmenter;
      expect(buildWordBankStep(topic, unitVocab, topic.steps, 'ja')).toBeNull();
    } finally {
      (globalThis as any).Intl.Segmenter = original;
      clearCourseCache();
    }
  }, 180000);
});
