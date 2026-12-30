/**
 * @file src/utils/__tests__/applyExerciseMix.test.ts
 * @description F7 Etapa 3B Subetapa 2/3 — testes direcionados de applyExerciseMixInjections e buildPictureChoiceStep.
 */
import { describe, expect, it } from 'vitest';
import { applyExerciseMixInjections, buildPictureChoiceStep } from '../courseCohesion';
import type { LessonStep, Topic, VocabCard, WordBankStep } from '../../types/learning';

function makeCards(): VocabCard[] {
  return [
    { id: 'c1', topicId: 't1', languageCode: 'en' as const, word: 'apple', translation: 'maçã', ipa: '/æp.əl/', exampleEn: 'I eat an apple every day.', examplePt: 'Eu como uma maçã todos os dias.', category: 'Food', strength: 'weak' as const, reviewCount: 0, visualConceptId: 'concept-a', imageUrl: 'a.png' },
    { id: 'c2', topicId: 't1', languageCode: 'en' as const, word: 'banana', translation: 'banana', ipa: '/bəˈnæn.ə/', exampleEn: 'She likes a banana for breakfast.', examplePt: 'Ela gosta de banana no café.', category: 'Food', strength: 'weak' as const, reviewCount: 0, visualConceptId: 'concept-b', imageUrl: 'b.png' },
    { id: 'c3', topicId: 't1', languageCode: 'en' as const, word: 'orange', translation: 'laranja', ipa: '/ˈɒr.ɪndʒ/', exampleEn: 'He peels an orange after lunch.', examplePt: 'Ele descasca uma laranja após o almoço.', category: 'Food', strength: 'weak' as const, reviewCount: 0, visualConceptId: 'concept-c', imageUrl: 'c.png' },
    { id: 'c4', topicId: 't1', languageCode: 'en' as const, word: 'grape', translation: 'uva', ipa: '/ɡreɪp/', exampleEn: 'We buy fresh grapes at the market.', examplePt: 'Compramos uvas frescas no mercado.', category: 'Food', strength: 'weak' as const, reviewCount: 0, visualConceptId: 'concept-d', imageUrl: 'd.png' },
    { id: 'c5', topicId: 't1', languageCode: 'en' as const, word: 'melon', translation: 'melão', ipa: '/ˈmel.ən/', exampleEn: 'They cut a ripe melon for dessert.', examplePt: 'Eles cortam um melão maduro para a sobremesa.', category: 'Food', strength: 'weak' as const, reviewCount: 0, visualConceptId: 'concept-e', imageUrl: 'e.png' },
  ];
}

function makeTopic(overrides: Omit<Partial<Topic>, 'steps'> & { steps?: Array<Record<string, unknown>> } = {}): Topic {
  const cards = makeCards();
  return {
    id: 't1',
    titlePt: 'Frutas',
    titleEn: 'Fruits',
    subtitle: 'sub',
    level: 'A1',
    estimatedMinutes: 10,
    icon: 'i',
    color: 'c',
    topicTipsSummary: [],
    steps: [
      { id: 't1-vocab', type: 'vocab_intro', cards },
      { id: 't1-reading', type: 'reading', text: 'I eat an apple every day.' },
    ] as unknown as LessonStep[],
    ...overrides,
  } as Topic;
}

describe('applyExerciseMixInjections', () => {
  it('is pure and deterministic', () => {
    const topic = makeTopic();
    const before = JSON.stringify(topic);
    const out1 = applyExerciseMixInjections('en', [topic]);
    const out2 = applyExerciseMixInjections('en', [topic]);
    expect(JSON.stringify(out1)).toBe(JSON.stringify(out2));
    expect(JSON.stringify(topic)).toBe(before);
  });

  it('preserves authored steps', () => {
    const topic = makeTopic();
    const out = applyExerciseMixInjections('en', [topic])[0];
    expect(out.steps.some((s) => s.id === 't1-vocab')).toBe(true);
    expect(out.steps.some((s) => s.id === 't1-reading')).toBe(true);
  });

  it('does not inject spot_error on A1 because max is 0', () => {
    const topic = makeTopic();
    const out = applyExerciseMixInjections('en', [topic])[0];
    expect(out.steps.some((s) => s.type === 'spot_error')).toBe(false);
  });

  it('does not insert a second injected exercise of the same type', () => {
    const topic = makeTopic({
      steps: [
        { id: 't1-vocab', type: 'vocab_intro', cards: makeCards() },
        { id: 't1-word-bank', type: 'word_bank' },
      ],
    });
    const out = applyExerciseMixInjections('en', [topic])[0];
    expect(out.steps.filter((s) => s.id === 't1-word-bank').length).toBe(1);
    expect(out.steps.filter((s) => s.type === 'word_bank').length).toBe(1);
  });

  it('preserves an authorial exercise that shares a type with an injectable', () => {
    const topic = makeTopic({
      steps: [
        { id: 't1-vocab', type: 'vocab_intro', cards: makeCards() },
        { id: 'authorial-word-bank', type: 'word_bank' },
      ],
    });
    const out = applyExerciseMixInjections('en', [topic])[0];
    expect(out.steps.some((s) => s.id === 'authorial-word-bank')).toBe(true);
  });

  it('injects picture_choice, 2nd fill_blank (cohesive cloze) and word_bank with distractors from courseVocab even when vocab_intro is absent', () => {
    const cards = makeCards();
    const topic = makeTopic({
      steps: [
        { id: 't1-reading', type: 'reading', text: 'I eat an apple every day.' },
        { id: 't1-fill-1', type: 'fill_blank', promptPt: 'Complete', before: 'I eat an ', after: '.', options: ['apple', 'banana', 'orange', 'grape'], correctIndex: 0, explanation: 'apple' },
        { id: 't1-speak', type: 'speaking', targetSentence: 'I eat an apple every day.', translationPt: 'Eu como uma maçã todos os dias.' },
      ],
    });
    const out = applyExerciseMixInjections('en', [topic], cards)[0];
    expect(out.steps.some((s) => s.type === 'picture_choice')).toBe(true);
    expect(out.steps.filter((s) => s.type === 'fill_blank').length).toBe(2);
    expect(out.steps.some((s) => s.id.endsWith('-cohesive-vocab-cloze'))).toBe(true);
    const wb = out.steps.find((s): s is WordBankStep => s.type === 'word_bank');
    expect(wb).toBeDefined();
    expect((wb?.distractors ?? []).length).toBeGreaterThan(0);
  });
});

describe('buildPictureChoiceStep', () => {
  it('selects four distinct visual concepts and sets target/correctIndex', () => {
    const topic = makeTopic();
    const cards = makeCards().map((c) => ({ ...c }));
    const visual = cards.map((card) => ({ ...card, visualConceptId: card.visualConceptId }));
    const step = buildPictureChoiceStep(topic, topic.steps, visual);
    expect(step).not.toBeNull();
    expect(step?.options.length).toBe(4);
    expect(step?.correctIndex).toBeGreaterThanOrEqual(0);
    expect(step?.correctIndex).toBeLessThan(4);
    expect(step?.options[step!.correctIndex]?.label).toBe('apple');
    expect(step?.targetWord).toBe('apple');
    expect(new Set(step?.options.map((o) => o.conceptId)).size).toBe(4);
  });

  it('is deterministic', () => {
    const topic = makeTopic();
    const cards = makeCards();
    const visual = cards.map((c) => ({ ...c }));
    const a = buildPictureChoiceStep(topic, topic.steps, visual);
    const b = buildPictureChoiceStep(topic, topic.steps, visual);
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });
});
