/**
 * @file src/utils/curriculum/vocabLedger.ts
 * @description F1 — Ledger de vocabulário: uma palavra tem um dono por idioma, repetições viram reciclagem marcada e o `vocab_intro` exibe no máximo o teto de itens novos do nível.
 * @exports NEW_ITEM_CAP, MIN_RECYCLE_GAP, VocabularyLedger, buildVocabularyLedger, getVocabIntroCards, getNewWordsForTopic
 */
import type { CEFRLevel, LanguageCode, Topic, VocabCard } from '../../types/learning';
import { normalizeWordKey } from './text';

export const NEW_ITEM_CAP: Record<CEFRLevel, number> = {
  A1: 6,
  A2: 6,
  B1: 7,
  B2: 8,
  C1: 9,
};

export const MIN_RECYCLE_GAP: Record<CEFRLevel, number> = {
  A1: 4,
  A2: 4,
  B1: 5,
  B2: 6,
  C1: 6,
};

export interface LedgerOwner {
  word: string;
  topicId: string;
  titlePt: string;
  level: CEFRLevel;
  orderIndex: number;
}

export interface LedgerRecycle {
  word: string;
  topicId: string;
  ownerTopicId: string;
  ownerTitlePt: string;
  distance: number;
  /** Reciclagem a menos de MIN_RECYCLE_GAP unidades do dono. */
  tooSoon: boolean;
  /** Card dono que excedeu o teto de itens novos e ficou apenas como prática. */
  overflow: boolean;
}

export interface VocabularyLedger {
  languageCode: LanguageCode;
  /** Chave normalizada da palavra → unidade dona. */
  owners: Record<string, LedgerOwner>;
  recycled: LedgerRecycle[];
  newWordsPerTopic: Record<string, string[]>;
  deferredRecycles: LedgerRecycle[];
  violations: string[];
}

export interface VocabularyLedgerResult {
  cards: VocabCard[];
  ledger: VocabularyLedger;
}

function groupCardsByTopic(vocab: VocabCard[]): Map<string, VocabCard[]> {
  const byTopic = new Map<string, VocabCard[]>();
  for (const card of vocab) {
    const list = byTopic.get(card.topicId) ?? [];
    list.push(card);
    byTopic.set(card.topicId, list);
  }
  return byTopic;
}

/**
 * Percorre as unidades na ordem planejada e atribui dono/reciclagem a cada card.
 * Nunca remove cards: repetidos e excedentes continuam na unidade para prática/SRS.
 */
export function buildVocabularyLedger(
  languageCode: LanguageCode,
  topics: Topic[],
  vocab: VocabCard[],
): VocabularyLedgerResult {
  const byTopic = groupCardsByTopic(vocab);
  const cards: VocabCard[] = [];
  const owners: Record<string, LedgerOwner> = {};
  const recycled: LedgerRecycle[] = [];
  const deferredRecycles: LedgerRecycle[] = [];
  const newWordsPerTopic: Record<string, string[]> = {};
  const violations: string[] = [];
  const topicOrderIndex = new Map(topics.map((topic, index) => [topic.id, index]));

  topics.forEach((topic, topicIndex) => {
    const unitCards = byTopic.get(topic.id) ?? [];
    const cap = NEW_ITEM_CAP[topic.level] ?? NEW_ITEM_CAP.B1;
    const minGap = MIN_RECYCLE_GAP[topic.level] ?? MIN_RECYCLE_GAP.B1;
    const newWords: string[] = [];

    for (const original of unitCards) {
      const key = normalizeWordKey(original.word);
      if (!key) {
        violations.push(`Card sem palavra na unidade ${topic.id} (${original.id}).`);
        cards.push({ ...original });
        continue;
      }

      const owner = owners[key];
      if (!owner) {
        const isOverflow = newWords.length >= cap;
        const nextCard: VocabCard = { ...original, isRecycled: isOverflow };
        if (isOverflow) {
          nextCard.recycledFromTitle = topic.titlePt;
          recycled.push({
            word: original.word,
            topicId: topic.id,
            ownerTopicId: topic.id,
            ownerTitlePt: topic.titlePt,
            distance: 0,
            tooSoon: false,
            overflow: true,
          });
        } else {
          newWords.push(original.word);
        }

        owners[key] = {
          word: original.word,
          topicId: topic.id,
          titlePt: topic.titlePt,
          level: topic.level,
          orderIndex: topicIndex,
        };
        cards.push(nextCard);
        continue;
      }

      const ownerIndex = topicOrderIndex.get(owner.topicId) ?? 0;
      const distance = owner.topicId === topic.id ? 0 : Math.abs(topicIndex - ownerIndex);
      const tooSoon = distance > 0 && distance < minGap;
      const recycle: LedgerRecycle = {
        word: original.word,
        topicId: topic.id,
        ownerTopicId: owner.topicId,
        ownerTitlePt: owner.titlePt,
        distance,
        tooSoon,
        overflow: false,
      };
      recycled.push(recycle);
      if (tooSoon) deferredRecycles.push(recycle);

      cards.push({
        ...original,
        isRecycled: true,
        recycledFromTitle: owner.titlePt,
        strength: original.strength === 'mastered' ? 'mastered' : 'weak',
      });
    }

    if (newWords.length > cap) {
      violations.push(`Unidade ${topic.id} excedeu o teto de novos itens (${newWords.length}/${cap}).`);
    }
    newWordsPerTopic[topic.id] = newWords;
  });

  return {
    cards,
    ledger: {
      languageCode,
      owners,
      recycled,
      newWordsPerTopic,
      deferredRecycles,
      violations,
    },
  };
}

/**
 * Cards que entram no `vocab_intro`: apenas donos dentro do teto do nível.
 * Unidades de pura revisão (sem donos) não recebem `vocab_intro`; os cards
 * continuam na unidade e no SRS.
 */
export function getVocabIntroCards(level: CEFRLevel, cards: VocabCard[]): VocabCard[] {
  const cap = NEW_ITEM_CAP[level] ?? NEW_ITEM_CAP.B1;
  return cards.filter((card) => !card.isRecycled).slice(0, cap);
}

export function getNewWordsForTopic(
  ledger: VocabularyLedger | undefined,
  topicId: string,
): string[] {
  return ledger?.newWordsPerTopic[topicId] ?? [];
}
