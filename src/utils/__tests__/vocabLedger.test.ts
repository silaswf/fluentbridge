/**
 * @file src/utils/__tests__/vocabLedger.test.ts
 * @description F1 — Testes do ledger de vocabulário: dono único por idioma, reciclagem marcada, teto de novos no `vocab_intro`, determinismo e invariante de ≥3 cards.
 */
import { describe, expect, it } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import { LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import type { CEFRLevel, Topic, VocabCard } from '../../types/learning';
import {
  MIN_RECYCLE_GAP,
  NEW_ITEM_CAP,
  buildVocabularyLedger,
  getVocabIntroCards,
} from '../curriculum/vocabLedger';
import { normalizeWordKey } from '../curriculum/text';

const CODES = LANGUAGE_COURSES_META.map((course) => course.code);

function syntheticTopic(id: string, titlePt: string, level: CEFRLevel = 'A1'): Topic {
  return {
    id,
    languageCode: 'en',
    titlePt,
    titleEn: titlePt,
    subtitle: titlePt,
    level,
    estimatedMinutes: 10,
    icon: 'Sparkles',
    color: 'blue',
    topicTipsSummary: [],
    steps: [],
  };
}

function syntheticCard(id: string, topicId: string, word: string): VocabCard {
  return {
    id,
    topicId,
    languageCode: 'en',
    word,
    translation: `pt-${word}`,
    ipa: '',
    exampleEn: `Example with ${word}.`,
    examplePt: `Exemplo com ${word}.`,
    category: 'geral',
    strength: 'weak',
    reviewCount: 0,
  };
}

describe('F1 — ledger de vocabulário (dono único, teto e reciclagem)', () => {
  it('marca repetições cross-topic, limita o intro e mantém ≥3 cards nos 17 idiomas', async () => {
    for (const code of CODES) {
      const bundle = await loadLanguageCourseData(code);
      expect(bundle.topics.length, code).toBeGreaterThanOrEqual(140);
      expect(bundle.ledger, `${code}: ledger ausente`).toBeDefined();

      const owners = bundle.ledger!.owners;
      const ownerTopics = new Map<string, string>();
      for (const [word, owner] of Object.entries(owners)) {
        expect(ownerTopics.has(word), `${code}: palavra com dois donos (${word})`).toBe(false);
        ownerTopics.set(word, owner.topicId);
      }

      const cardsByTopic = new Map<string, VocabCard[]>();
      for (const card of bundle.vocab) {
        const list = cardsByTopic.get(card.topicId) ?? [];
        list.push(card);
        cardsByTopic.set(card.topicId, list);
      }

      for (const topic of bundle.topics) {
        const cards = cardsByTopic.get(topic.id) ?? [];
        expect(cards.length, `${code}/${topic.id}: menos de 3 cards`).toBeGreaterThanOrEqual(3);

        const intro = getVocabIntroCards(topic.level, cards);
        expect(
          intro.length,
          `${code}/${topic.id}: intro acima do teto (${intro.length})`,
        ).toBeLessThanOrEqual(NEW_ITEM_CAP[topic.level]);
        for (const card of intro) {
          expect(card.isRecycled, `${code}/${topic.id}: reciclado no intro (${card.word})`).toBeFalsy();
        }

        for (const card of cards) {
          const key = normalizeWordKey(card.word);
          const ownerTopic = owners[key]?.topicId;
          if (ownerTopic && ownerTopic !== card.topicId) {
            expect(
              card.isRecycled,
              `${code}/${topic.id}: repetição sem isRecycled (${card.word})`,
            ).toBe(true);
            expect(card.recycledFromTitle).toBeTruthy();
          }
        }
      }

      const replay = buildVocabularyLedger(code, bundle.topics, bundle.vocab);
      const projection = (cards: VocabCard[]) =>
        new Map(cards.map((card) => [card.id, [card.isRecycled ?? false, card.recycledFromTitle ?? '']]));
      expect(projection(replay.cards), `${code}: ledger não determinístico`).toEqual(
        projection(bundle.vocab),
      );
    }
  }, 240000);

  it('reciclagem imediata fica em deferredRecycles e fora do intro', () => {
    const topics = [syntheticTopic('a1-1', 'Unidade 1'), syntheticTopic('a1-2', 'Unidade 2')];
    const cards = [
      syntheticCard('c1', 'a1-1', 'hello'),
      syntheticCard('c2', 'a1-2', 'hello'),
      syntheticCard('c3', 'a1-2', 'world'),
    ];
    const { cards: result, ledger } = buildVocabularyLedger('en', topics, cards);
    const second = result.filter((card) => card.topicId === 'a1-2');
    expect(second.find((card) => card.id === 'c2')?.isRecycled).toBe(true);
    expect(second.find((card) => card.id === 'c2')?.recycledFromTitle).toBe('Unidade 1');
    expect(ledger.deferredRecycles.some((entry) => entry.word === 'hello')).toBe(true);
    expect(getVocabIntroCards('A1', second).map((card) => card.id)).toEqual(['c3']);
  });

  it('aplica o teto de novos e mantém os excedentes na unidade', () => {
    const topics = [syntheticTopic('a1-1', 'Unidade cheia')];
    const cards = Array.from({ length: NEW_ITEM_CAP.A1 + 4 }, (_, index) =>
      syntheticCard(`c${index}`, 'a1-1', `word${index}`),
    );
    const { cards: result, ledger } = buildVocabularyLedger('en', topics, cards);
    const intro = getVocabIntroCards('A1', result);
    expect(intro.length).toBe(NEW_ITEM_CAP.A1);
    expect(result.length).toBe(cards.length);
    expect(ledger.newWordsPerTopic['a1-1'].length).toBe(NEW_ITEM_CAP.A1);
    expect(result.filter((card) => card.isRecycled)).toHaveLength(4);
  });

  it('respeita o gap por nível (A1 4, B1 5, C1 6)', () => {
    expect(MIN_RECYCLE_GAP).toEqual({ A1: 4, A2: 4, B1: 5, B2: 6, C1: 6 });
  });
});
