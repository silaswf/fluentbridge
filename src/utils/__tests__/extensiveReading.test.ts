/**
 * @file src/utils/__tests__/extensiveReading.test.ts
 * @description F5 `ExtensiveReadingStep` `extensive_reading`. `wordCount` ±2%, `targetWords`, `correctIndex`, 4 questões, `collectPracticedSkills`, `applyExtensiveReadingValidation`, não gera texto. `@file`.
 */
import { describe, expect, it } from 'vitest';
import type { ExtensiveReadingStep, Topic } from '../../types/learning';
import { applyExtensiveReadingValidation } from '../curriculum/textProfile';
import { collectPracticedSkills, evaluateStepAnswer } from '../../components/steps/lessonCheckUtils';

const words = Array.from({ length: 200 }, (_, i) => `word${i}`).join(' ');
const targetWords = ['word0', 'word1', 'word2', 'word3', 'word4'];
const extStep: ExtensiveReadingStep = {
  id: 'ext1',
  type: 'extensive_reading',
  title: 'Title',
  titlePt: 'Título',
  source: 'authoral',
  level: 'B1',
  paragraphs: [words, words, words],
  wordCount: 600,
  glossary: Array.from({ length: 8 }, (_, i) => ({ word: `w${i}`, translation: `t${i}` })),
  targetWords,
  questions: [
    { prompt: 'literal', options: ['a', 'b', 'c'], correctIndex: 0, explanation: 'e', kind: 'literal' },
    { prompt: 'inference', options: ['a', 'b', 'c'], correctIndex: 1, explanation: 'e', kind: 'inference' },
    { prompt: 'vocab', options: ['a', 'b', 'c'], correctIndex: 2, explanation: 'e', kind: 'vocab_in_context' },
    { prompt: 'purpose', options: ['a', 'b', 'c'], correctIndex: 0, explanation: 'e', kind: 'purpose' },
  ],
};

const topic = { id: 't', titlePt: 'x', level: 'B1', languageCode: 'en', steps: [extStep], conceptKey: 'c', prerequisiteConcepts: [] } as unknown as Topic;

describe('F5 — extensive_reading', () => {
  it('render type; `collectPracticedSkills` reading; `evaluateStepAnswer`.', () => {
    expect(extStep.type).toBe('extensive_reading');
    expect(collectPracticedSkills([extStep])).toEqual(['reading']);
    const out = evaluateStepAnswer({ step: extStep, topic, selectedOption: 0, dictationText: '', pickedIndices: [0], builderBank: [] });
    expect(out.handled).toBe(true);
    expect(out.correct).toBe(true);
  });

  it('`applyExtensiveReadingValidation` wordCount ±2%, targetWords, correctIndex, 4 questões.', () => {
    expect(applyExtensiveReadingValidation(topic).ok).toBe(true);
    const badWordCount = { ...extStep, wordCount: 1 };
    expect(applyExtensiveReadingValidation({ ...topic, steps: [badWordCount] }).ok).toBe(false);
    const badTarget = { ...extStep, targetWords: ['absent-word'] };
    expect(applyExtensiveReadingValidation({ ...topic, steps: [badTarget] }).ok).toBe(false);
    const badIndex = { ...extStep, questions: extStep.questions.map((q, i) => (i === 0 ? { ...q, correctIndex: 99 } : q)) };
    expect(applyExtensiveReadingValidation({ ...topic, steps: [badIndex] }).ok).toBe(false);
  });
});
