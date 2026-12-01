/**
 * @file src/utils/__tests__/searchWorkerClient.test.ts
 * @description Testes unitários para normalização NFD, ranqueamento de tópicos, filtragem/ordenação de vocabulário e fallback assíncrono sem Worker.
 * @exports none
 */
import { describe, expect, it } from 'vitest';
import type { VocabCard } from '../../types/learning';
import {
  normalizeSearchText,
  searchTopicsAsync,
  searchTopicsSync,
  searchVocabCardsAsync,
  searchVocabCardsSync,
  type SearchableTopicItem,
} from '../searchWorkerClient';

const SAMPLE_TOPICS: SearchableTopicItem[] = [
  {
    id: 't-airport',
    titlePt: 'Aeroporto e Embarque',
    titleEn: 'Airport & Boarding',
    subtitle: 'Check-in e bagagem',
    level: 'A2',
    vocabWords: ['boarding pass', 'luggage'],
  },
  {
    id: 't-cafe',
    titlePt: 'Café da Manhã',
    titleEn: 'Breakfast at the Café',
    subtitle: 'Pedidos no restaurante',
    level: 'A1',
    vocabWords: ['coffee', 'croissant'],
  },
  {
    id: 't-meeting',
    titlePt: 'Reunião Executiva',
    titleEn: 'Executive Meeting',
    subtitle: 'Apresentação de café corporativo',
    level: 'B2',
    vocabWords: ['agenda', 'deadline'],
  },
];

const SAMPLE_CARDS: VocabCard[] = [
  {
    id: 'c-1',
    topicId: 't-1',
    word: 'resilient',
    translation: 'resiliente',
    ipa: '/rɪˈzɪliənt/',
    exampleEn: 'Stay resilient.',
    examplePt: 'Mantenha-se resiliente.',
    category: 'adjectives',
    strength: 'weak',
    reviewCount: 1,
    nextReviewAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'c-2',
    topicId: 't-1',
    word: 'apple',
    translation: 'maçã',
    ipa: '/ˈæpəl/',
    exampleEn: 'Red apple.',
    examplePt: 'Maçã vermelha.',
    category: 'food',
    strength: 'mastered',
    reviewCount: 8,
    nextReviewAt: '2026-12-20T10:00:00.000Z',
  },
  {
    id: 'c-3',
    topicId: 't-2',
    word: 'café',
    translation: 'cafeteria',
    ipa: '/kæˈfeɪ/',
    exampleEn: 'Meet at the café.',
    examplePt: 'Encontre na cafeteria.',
    category: 'places',
    strength: 'medium',
    reviewCount: 3,
    nextReviewAt: '2026-11-30T10:00:00.000Z',
  },
];

describe('searchWorkerClient', () => {
  it('normaliza acentos e caixa com NFD', () => {
    expect(normalizeSearchText('  Café da Manhã — Ação! ')).toBe(
      'cafe da manha — acao!',
    );
  });

  it('ranqueia tópicos priorizando título/prefixo sobre subtítulo e vocabulário', () => {
    const cafeIds = searchTopicsSync(SAMPLE_TOPICS, 'cafe');
    expect(cafeIds[0]).toBe('t-cafe');
    expect(cafeIds).toContain('t-meeting');

    const vocabIds = searchTopicsSync(SAMPLE_TOPICS, 'luggage');
    expect(vocabIds).toEqual(['t-airport']);

    const limited = searchTopicsSync(SAMPLE_TOPICS, '', 2);
    expect(limited).toEqual(['t-airport', 't-cafe']);
  });

  it('filtra e ordena cartões de vocabulário por due, weak, mastered e alpha', () => {
    const nowMs = Date.parse('2026-12-01T12:00:00.000Z');
    expect(
      searchVocabCardsSync(SAMPLE_CARDS, { filter: 'due', sortBy: 'due' }, nowMs),
    ).toEqual(['c-3', 'c-1']);

    expect(
      searchVocabCardsSync(SAMPLE_CARDS, { filter: 'weak' }, nowMs),
    ).toEqual(['c-1']);

    expect(
      searchVocabCardsSync(SAMPLE_CARDS, { filter: 'mastered' }, nowMs),
    ).toEqual(['c-2']);

    expect(
      searchVocabCardsSync(
        SAMPLE_CARDS,
        { filter: 'all', sortBy: 'alpha', query: 'maca' },
        nowMs,
      ),
    ).toEqual(['c-2']);
  });

  it('executa busca assíncrona com fallback automático quando Worker não existe', async () => {
    const topicIds = await searchTopicsAsync(SAMPLE_TOPICS, 'aeroporto');
    expect(topicIds).toEqual(['t-airport']);

    const cardIds = await searchVocabCardsAsync(
      SAMPLE_CARDS,
      { query: 'cafe' },
      Date.parse('2026-12-01T12:00:00.000Z'),
    );
    expect(cardIds).toEqual(['c-3']);
  });
});
