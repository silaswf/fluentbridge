/**
 * @file src/components/MicroLessonModal.tsx
 * @description Modal interativo de Micro-lição de 3 minutos com 4 desafios adaptativos, explicação imediata e recompensa de +25 XP.
 * @exports MicroLessonModal, MicroLessonModalProps
 */
import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import type { LanguageCode, MistakeEntry, VocabCard } from '../types/learning';
import { generateMicroLesson } from '../utils/microLessonEngine';
import { speakText } from '../utils/speech';

export interface MicroLessonModalProps {
  open?: boolean;
  languageCode: LanguageCode;
  mistakeBank?: MistakeEntry[];
  newsArticlesReadIds?: string[];
  vocab?: VocabCard[];
  onComplete: (xpEarned: number) => void;
  onClose: () => void;
}

export function MicroLessonModal({
  open = true,
  languageCode,
  mistakeBank = [],
  newsArticlesReadIds = [],
  vocab = [],
  onComplete,
  onClose,
}: MicroLessonModalProps) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });
  const plan = useMemo(
    () =>
      generateMicroLesson({
        languageCode,
        mistakeBank,
        newsArticlesReadIds,
        vocab,
      }),
    [languageCode, mistakeBank, newsArticlesReadIds, vocab],
  );

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!open) return null;

  const total = plan.challenges.length;
  const current = plan.challenges[stepIdx];

  const handleSelect = (optIdx: number) => {
    if (selectedIdx !== null || !current) return;
    setSelectedIdx(optIdx);
    if (optIdx === current.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (stepIdx + 1 < total) {
      setStepIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
      const earned =
        correctCount > 0 ? Math.round((correctCount / Math.max(1, total)) * plan.xpReward) : 0;
      onComplete(earned);
    }
  };

  const progressPct = finished
    ? 100
    : Math.round(((stepIdx + (selectedIdx !== null ? 1 : 0)) / Math.max(1, total)) * 100);

  return (
    <div
      data-testid="micro-lesson-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label="Micro-lição 3 minutos"
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
              <Timer className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-extrabold leading-tight">
                {plan.titlePt}
              </h2>
              <p className="text-[11px] text-indigo-100">
                {total} desafios rápidos · +{plan.xpReward} XP ao concluir
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar micro-lição"
            className="rounded-xl p-1.5 text-white/80 hover:bg-white/20 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {finished ? (
            <div className="space-y-4 py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <Trophy className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold text-slate-900">
                  Micro-lição concluída!
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Você acertou <strong>{correctCount}</strong> de{' '}
                  <strong>{total}</strong> desafios.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-extrabold text-amber-800">
                <Sparkles className="h-4 w-4 text-amber-600" />
                <span>+{plan.xpReward} XP creditados</span>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  data-testid="micro-lesson-finish-btn"
                  onClick={onClose}
                  className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 cursor-pointer"
                >
                  Voltar à trilha
                </button>
              </div>
            </div>
          ) : current ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700">
                  {current.sourceLabelPt} · {stepIdx + 1}/{total}
                </span>
                {current.audioText && (
                  <button
                    type="button"
                    onClick={() =>
                      speakText(current.audioText!, { langCode: languageCode })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-indigo-600" />
                    <span>Ouvir</span>
                  </button>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {current.promptPt}
                </p>
                {current.contextText && (
                  <p className="mt-1 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
                    {current.contextText}
                  </p>
                )}
                <p className="mt-2 font-display text-lg font-extrabold text-slate-900">
                  {current.question}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {current.options.map((opt, idx) => {
                  const isCorrect = idx === current.correctIndex;
                  const isPicked = selectedIdx === idx;
                  let cls =
                    'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/50';
                  if (selectedIdx !== null) {
                    if (isCorrect) {
                      cls = 'border-emerald-400 bg-emerald-50 text-emerald-900';
                    } else if (isPicked) {
                      cls = 'border-rose-400 bg-rose-50 text-rose-900';
                    } else {
                      cls = 'border-slate-200 bg-slate-50 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={`${current.id}-${idx}`}
                      type="button"
                      data-testid={`micro-lesson-option-${idx}`}
                      disabled={selectedIdx !== null}
                      onClick={() => handleSelect(idx)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-bold transition cursor-pointer ${cls}`}
                    >
                      <span>{opt}</span>
                      {selectedIdx !== null && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {selectedIdx !== null && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedIdx !== null && (
                <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p
                    data-testid="micro-lesson-explanation"
                    className="text-xs font-medium text-slate-700"
                  >
                    <strong className="text-slate-900">Explicação:</strong>{' '}
                    {current.explanationPt}
                  </p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      data-testid="micro-lesson-next-btn"
                      onClick={handleNext}
                      className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
                    >
                      {stepIdx + 1 < total
                        ? 'Próximo desafio →'
                        : `Concluir (+${plan.xpReward} XP)`}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
