/**
 * @file src/utils/vocabUnlock.ts
 * @description Controla desbloqueio progressivo de vocabulário e metadados das etapas dentro do LessonPlayer.
 * @exports getUnlockedVocabCards, LessonStageKey, getStepStageMeta
 */
import type { LessonStep, UserProfile, VocabCard } from '../types/learning';

/**
 * Progressive Duolingo/Busuu-style vocabulary unlocking:
 * A card enters the student's active SRS review deck only after:
 * 1) The student completes or advances past that unit's Vocabulary stage (`learnedVocabIds`), OR
 * 2) The student has completed the unit (`completedTopicIds`), OR
 * 3) The card already has review history (`reviewCount > 0`).
 */
export function getUnlockedVocabCards(
  courseVocab: VocabCard[],
  user: Pick<UserProfile, 'completedTopicIds' | 'learnedVocabIds' | 'placementSkippedTopicIds'>,
): VocabCard[] {
  const completedSet = new Set(user.completedTopicIds ?? []);
  const learnedSet = new Set(user.learnedVocabIds ?? []);
  const skippedSet = new Set(user.placementSkippedTopicIds ?? []);

  const unlocked = courseVocab.filter(
    (card) =>
      learnedSet.has(card.id) ||
      card.reviewCount > 0 ||
      (completedSet.has(card.topicId) && !skippedSet.has(card.topicId)),
  );

  // F1/SRS dedupe: uma palavra aparece uma única vez no deck SRS, priorizando o card dono (!isRecycled)
  // ou o card que já possui histórico real de revisão (`reviewCount > 0`).
  const byWordKey = new Map<string, VocabCard>();
  for (const card of unlocked) {
    const key = card.word.trim().toLowerCase();
    if (!key) continue;
    const existing = byWordKey.get(key);
    if (!existing) {
      byWordKey.set(key, card);
      continue;
    }
    const existingScore =
      (!existing.isRecycled ? 2 : 0) + (existing.reviewCount > 0 ? 1 : 0);
    const candidateScore =
      (!card.isRecycled ? 2 : 0) + (card.reviewCount > 0 ? 1 : 0);
    if (candidateScore > existingScore) {
      byWordKey.set(key, card);
    }
  }
  return Array.from(byWordKey.values());
}

export type LessonStageKey =
  | 'vocab'
  | 'script'
  | 'tips'
  | 'listening'
  | 'reading'
  | 'practice'
  | 'speaking'
  | 'writing';

export function getStepStageMeta(step: LessonStep): {
  key: LessonStageKey;
  label: string;
} {
  switch (step.type) {
    case 'vocab_intro':
      return { key: 'vocab', label: 'Vocabulário' };
    case 'script_phonics':
      return { key: 'script', label: step.stageLabelPt ?? 'Letras & Sons' };
    case 'tip':
      return { key: 'tips', label: 'Dicas' };
    case 'listening':
    case 'dictation':
    case 'minimal_pairs':
      return { key: 'listening', label: 'Listening' };
    case 'reading':
    case 'story':
      return { key: 'reading', label: 'Reading' };
    case 'matching':
    case 'fill_blank':
      return { key: 'practice', label: 'Prática' };
    case 'speaking':
      return { key: 'speaking', label: 'Speaking' };
    case 'writing_builder':
    case 'writing_free':
      return { key: 'writing', label: 'Writing' };
    case 'picture_choice':
      return { key: 'practice', label: step.stageLabelPt ?? 'Visual' };
    case 'word_bank':
      return { key: 'practice', label: step.stageLabelPt ?? 'Ordem das Palavras' };
    case 'spot_error':
      return { key: 'practice', label: step.stageLabelPt ?? 'Caça ao Erro' };
    case 'extensive_reading':
      return { key: 'reading', label: 'Leitura Extensiva' };
    case 'paraphrase':
      return { key: 'writing', label: 'Paráfrase' };
  }
}
