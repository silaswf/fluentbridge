/**
 * @file src/components/review/FlashcardsTab.tsx
 * @description Aba de flashcards SRS com suporte a modo visual, escrita japonesa/hebraica, comparador de sotaques e botões de avaliação SM-2/FSRS.
 * @exports STRENGTH_META, SrsRatingButtons, FlashcardsTab
 */
import { RotateCw } from 'lucide-react';
import { resolveVisualConceptId } from '../../data/visualConcepts';
import type { LanguageCode, Topic, VocabCard } from '../../types/learning';
import { predictNextIntervalsFSRS } from '../../utils/fsrsEngine';
import { stripHebrewNiqqud, type HebrewScriptMode } from '../../utils/hebrewNiqqud';
import { toJapaneseKana, type JapaneseScriptMode } from '../../utils/japaneseKana';
import { previewNextIntervalLabel, type SrsRating } from '../../utils/srsEngine';
import { AccentComparatorBar } from '../AccentComparatorBar';
import { ConceptIllustration } from '../ConceptIllustration';
import { DualAudioButtons } from '../DualAudioButtons';

export const STRENGTH_META: Record<
  VocabCard['strength'],
  { label: string; badge: string }
> = {
  weak: {
    label: 'Precisa reforçar',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  medium: {
    label: 'Em progresso',
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  mastered: {
    label: 'Dominado',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

interface SrsRatingButtonsProps {
  card: VocabCard;
  srsAlgorithm: 'sm2' | 'fsrs';
  fsrsTargetRetention: number;
  onRate: (rating: SrsRating) => void;
}

export function SrsRatingButtons({
  card,
  srsAlgorithm,
  fsrsTargetRetention,
  onRate,
}: SrsRatingButtonsProps) {
  const fsrsPreview =
    srsAlgorithm === 'fsrs'
      ? predictNextIntervalsFSRS(card, fsrsTargetRetention)
      : null;
  const getIntervalLabel = (rating: SrsRating) =>
    fsrsPreview
      ? fsrsPreview[rating].label
      : previewNextIntervalLabel(card, rating);

  return (
    <div className="space-y-2">
      <p className="text-center text-xs font-semibold text-slate-500">
        Como você foi nessa palavra? (+5 XP ·{' '}
        {srsAlgorithm === 'fsrs'
          ? `FSRS ${Math.round(fsrsTargetRetention * 100)}%`
          : 'SM-2'}{' '}
        · Atalhos 1–4)
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => onRate('again')}
          className="rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 cursor-pointer"
        >
          <span>Errei</span>
          <span className="mt-0.5 block font-mono text-[10px] opacity-80">
            {getIntervalLabel('again')}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onRate('hard')}
          className="rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-xs font-bold text-amber-800 transition hover:bg-amber-100 cursor-pointer"
        >
          <span>Difícil</span>
          <span className="mt-0.5 block font-mono text-[10px] opacity-80">
            {getIntervalLabel('hard')}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onRate('good')}
          className="rounded-xl border border-blue-200 bg-blue-50 py-2.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100 cursor-pointer"
        >
          <span>Bom</span>
          <span className="mt-0.5 block font-mono text-[10px] opacity-80">
            {getIntervalLabel('good')}
          </span>
        </button>
        <button
          type="button"
          onClick={() => onRate('easy')}
          className="rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 cursor-pointer"
        >
          <span>Fácil</span>
          <span className="mt-0.5 block font-mono text-[10px] opacity-80">
            {getIntervalLabel('easy')}
          </span>
        </button>
      </div>
    </div>
  );
}

interface FlashcardsTabProps {
  activeCard: VocabCard;
  languageCode: LanguageCode;
  topicLangMap: Map<string, Topic['languageCode']>;
  visualMode: boolean;
  jaScriptMode: JapaneseScriptMode;
  heScriptMode: HebrewScriptMode;
  flipped: boolean;
  onFlip: () => void;
  srsAlgorithm: 'sm2' | 'fsrs';
  fsrsTargetRetention: number;
  onRate: (rating: SrsRating) => void;
}

export function FlashcardsTab({
  activeCard,
  languageCode,
  topicLangMap,
  visualMode,
  jaScriptMode,
  heScriptMode,
  flipped,
  onFlip,
  srsAlgorithm,
  fsrsTargetRetention,
  onRate,
}: FlashcardsTabProps) {
  const resolvedLang =
    activeCard.languageCode ?? topicLangMap.get(activeCard.topicId) ?? 'en';

  return (
    <>
      <div className="my-6 text-center">
        {visualMode && (
          <ConceptIllustration
            conceptId={
              activeCard.visualConceptId ||
              resolveVisualConceptId(
                activeCard.word,
                activeCard.translation,
                activeCard.category,
              )
            }
            imageUrl={activeCard.imageUrl}
            alt={activeCard.word}
            size="md"
            className="mx-auto mb-3"
          />
        )}
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          {languageCode === 'ja' && jaScriptMode === 'kana'
            ? toJapaneseKana(activeCard.word)
            : languageCode === 'he' && heScriptMode === 'modern'
              ? stripHebrewNiqqud(activeCard.word)
              : activeCard.word}
        </h2>
        <p className="mt-1.5 font-mono text-sm text-slate-600 dark:text-slate-300">
          {activeCard.ipa}
        </p>
      </div>

      {/* Contextual Example Sentence Preview (Front & Back) */}
      <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-wider text-slate-600 uppercase dark:text-slate-300">
            Frase de exemplo
          </p>
          <p className="mt-0.5 text-sm font-bold text-slate-800">
            “
            {languageCode === 'ja' && jaScriptMode === 'kana'
              ? toJapaneseKana(activeCard.exampleEn)
              : activeCard.exampleEn}
            ”
          </p>
          {flipped && (
            <p className="mt-0.5 text-xs text-slate-600">
              {activeCard.examplePt}
            </p>
          )}
        </div>
        <DualAudioButtons
          text={activeCard.exampleEn}
          languageCode={resolvedLang}
          size="xs"
        />
      </div>

      <AccentComparatorBar
        text={activeCard.exampleEn}
        languageCode={resolvedLang}
      />

      {!flipped ? (
        <button
          type="button"
          onClick={onFlip}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-100 cursor-pointer"
        >
          <RotateCw className="h-4 w-4" />
          <span>Mostrar tradução e exemplo</span>
        </button>
      ) : (
        <div className="animate-fade-up mt-4 space-y-4 border-t border-slate-100 pt-5">
          <div className="text-center">
            <p className="text-xs font-bold tracking-wider text-slate-600 uppercase dark:text-slate-300">
              Significado
            </p>
            <p className="mt-1 font-display text-xl font-bold text-emerald-700">
              {activeCard.translation}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
            <div>
              <p className="text-sm font-bold text-slate-900">
                “{activeCard.exampleEn}”
              </p>
              <p className="mt-0.5 text-xs text-slate-600">
                {activeCard.examplePt}
              </p>
            </div>
            <DualAudioButtons
              text={activeCard.exampleEn}
              languageCode={resolvedLang}
              size="xs"
            />
          </div>

          <AccentComparatorBar
            text={activeCard.exampleEn}
            languageCode={resolvedLang}
          />

          <SrsRatingButtons
            card={activeCard}
            srsAlgorithm={srsAlgorithm}
            fsrsTargetRetention={fsrsTargetRetention}
            onRate={onRate}
          />
        </div>
      )}
    </>
  );
}
