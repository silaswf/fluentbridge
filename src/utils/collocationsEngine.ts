/**
 * @file src/utils/collocationsEngine.ts
 * @description Motor de colocações, phrasal verbs e expressões idiomáticas com acervo curado e extração automática de cartões e tópicos.
 * @exports CollocationEntry, buildCollocationsNotebook
 */
import {
  CURATED_COLLOCATIONS,
  type CollocationEntry,
} from '../data/collocationsData';
import type { CEFRLevel, LanguageCode, Topic, VocabCard } from '../types/learning';

export type { CollocationEntry };

const PHRASAL_PARTICLES = new Set([
  'up', 'down', 'out', 'in', 'on', 'off', 'away', 'back', 'over', 'through',
  'into', 'onto', 'for', 'with', 'about', 'after', 'de', 'em', 'por', 'para',
  'con', 'a', 'en', 'auf', 'an', 'mit', 'zu', 'di', 'da', 'su',
]);

function normalizePhrase(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

function classifyExtractedPhrase(
  phrase: string,
  categoryHint?: string
): 'phrasal_verb' | 'idiom' | 'collocation' {
  const hint = (categoryHint ?? '').toLowerCase();
  if (hint.includes('phrasal')) return 'phrasal_verb';
  if (hint.includes('idiom') || hint.includes('slang')) return 'idiom';

  const tokens = phrase.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length >= 2 && tokens.some((t) => PHRASAL_PARTICLES.has(t))) {
    return 'phrasal_verb';
  }
  if (tokens.length >= 4) {
    return 'idiom';
  }
  return 'collocation';
}

function isMultiWordOrCompound(text: string): boolean {
  const cleaned = text.trim();
  if (!cleaned) return false;
  if (/\s+/.test(cleaned)) {
    return cleaned.split(/\s+/).filter(Boolean).length >= 2;
  }
  // Suporte a expressões compostas em idiomas CJK sem espaços (ex: 4+ caracteres)
  if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(cleaned) && cleaned.length >= 4) {
    return true;
  }
  return false;
}

export function buildCollocationsNotebook(
  languageCode: LanguageCode,
  vocabCards: VocabCard[],
  topics: Topic[]
): CollocationEntry[] {
  const results: CollocationEntry[] = [];
  const seen = new Set<string>();

  const curated = CURATED_COLLOCATIONS[languageCode] ?? [];
  for (const entry of curated) {
    const key = normalizePhrase(entry.phrase);
    if (!seen.has(key)) {
      seen.add(key);
      results.push(entry);
    }
  }

  const topicLevelById = new Map<string, CEFRLevel>();
  const matchingTopics = topics.filter(
    (t) => (t.languageCode ?? 'en') === languageCode
  );
  for (const t of matchingTopics) {
    topicLevelById.set(t.id, t.level);
  }

  const matchingCards = vocabCards.filter(
    (c) => (c.languageCode ?? 'en') === languageCode
  );

  let extractedIdx = 1;

  for (const card of matchingCards) {
    if (!isMultiWordOrCompound(card.word)) continue;
    const key = normalizePhrase(card.word);
    if (seen.has(key)) continue;
    seen.add(key);

    results.push({
      id: `ext-card-${languageCode}-${extractedIdx++}`,
      phrase: card.word.trim(),
      translationPt: card.translation.trim() || 'Expressão extraída do vocabulário',
      category: classifyExtractedPhrase(card.word, card.category),
      level: topicLevelById.get(card.topicId) ?? card.level ?? 'B1',
      exampleTarget: card.exampleEn.trim() || card.word.trim(),
      examplePt: card.examplePt.trim() || card.translation.trim(),
      source: 'extracted',
    });
  }

  for (const topic of matchingTopics) {
    for (const step of topic.steps) {
      if (step.type === 'matching') {
        for (const pair of step.pairs) {
          if (!isMultiWordOrCompound(pair.target)) continue;
          const key = normalizePhrase(pair.target);
          if (seen.has(key)) continue;
          seen.add(key);

          results.push({
            id: `ext-topic-${languageCode}-${extractedIdx++}`,
            phrase: pair.target.trim(),
            translationPt: pair.pt.trim(),
            category: classifyExtractedPhrase(pair.target),
            level: topic.level,
            exampleTarget: pair.target.trim(),
            examplePt: pair.pt.trim(),
            source: 'extracted',
          });
        }
      } else if (step.type === 'vocab_intro') {
        for (const card of step.cards) {
          if (!isMultiWordOrCompound(card.word)) continue;
          const key = normalizePhrase(card.word);
          if (seen.has(key)) continue;
          seen.add(key);

          results.push({
            id: `ext-intro-${languageCode}-${extractedIdx++}`,
            phrase: card.word.trim(),
            translationPt: card.translation.trim(),
            category: classifyExtractedPhrase(card.word, card.category),
            level: topic.level,
            exampleTarget: card.exampleEn.trim() || card.word.trim(),
            examplePt: card.examplePt.trim() || card.translation.trim(),
            source: 'extracted',
          });
        }
      }
    }
  }

  return results;
}
