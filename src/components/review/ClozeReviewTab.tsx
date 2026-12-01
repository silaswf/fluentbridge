/**
 * @file src/components/review/ClozeReviewTab.tsx
 * @description Aba de revisão Cloze contextual com preenchimento de lacuna, verificação imediata e avaliação SRS.
 * @exports ClozeReviewTab
 */
import { RotateCw } from 'lucide-react';
import type { Topic, VocabCard } from '../../types/learning';
import { buildClozePrompt, type SrsRating } from '../../utils/srsEngine';
import { AccentComparatorBar } from '../AccentComparatorBar';
import { DualAudioButtons } from '../DualAudioButtons';
import { SrsRatingButtons } from './FlashcardsTab';

interface ClozeReviewTabProps {
  activeCard: VocabCard;
  topicLangMap: Map<string, Topic['languageCode']>;
  clozeInput: string;
  clozeChecked: boolean | null;
  flipped: boolean;
  onChangeClozeInput: (value: string) => void;
  onCheckCloze: (ok: boolean) => void;
  onFlip: () => void;
  srsAlgorithm: 'sm2' | 'fsrs';
  fsrsTargetRetention: number;
  onRate: (rating: SrsRating) => void;
}

export function ClozeReviewTab({
  activeCard,
  topicLangMap,
  clozeInput,
  clozeChecked,
  flipped,
  onChangeClozeInput,
  onCheckCloze,
  onFlip,
  srsAlgorithm,
  fsrsTargetRetention,
  onRate,
}: ClozeReviewTabProps) {
  const cloze = buildClozePrompt(activeCard.exampleEn, activeCard.word);
  const resolvedLang =
    activeCard.languageCode ?? topicLangMap.get(activeCard.topicId) ?? 'en';

  return (
    <>
      <div className="my-5 space-y-4">
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
            Complete a lacuna ({activeCard.translation})
          </p>
          <p className="mt-2 font-display text-xl font-extrabold text-slate-900">
            “{cloze.maskedSentence}”
          </p>
          {activeCard.ipa && (
            <p className="mt-1 font-mono text-xs text-slate-500">
              Dica IPA: {activeCard.ipa}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            data-testid="cloze-answer-input"
            value={clozeInput}
            onChange={(e) => onChangeClozeInput(e.target.value)}
            placeholder="Digite a palavra ou expressão..."
            className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900 outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            data-testid="cloze-check-btn"
            onClick={() => {
              const ok =
                clozeInput.trim().toLowerCase() ===
                cloze.answer.trim().toLowerCase();
              onCheckCloze(ok);
            }}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
          >
            Verificar
          </button>
        </div>
        {clozeChecked !== null && (
          <p
            className={`rounded-xl px-3 py-2 text-xs font-bold ${
              clozeChecked
                ? 'bg-emerald-50 text-emerald-800'
                : 'bg-rose-50 text-rose-800'
            }`}
          >
            {clozeChecked
              ? `Perfeito! Resposta: "${cloze.answer}"`
              : `Esperado: "${cloze.answer}" — frase completa: "${activeCard.exampleEn}"`}
          </p>
        )}
      </div>

      {!flipped ? (
        <button
          type="button"
          onClick={onFlip}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-100 cursor-pointer"
        >
          <RotateCw className="h-4 w-4" />
          <span>Mostrar tradução e exemplo</span>
        </button>
      ) : (
        <div className="animate-fade-up space-y-4 border-t border-slate-100 pt-5">
          <div className="text-center">
            <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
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
