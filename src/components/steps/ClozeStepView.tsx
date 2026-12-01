/**
 * @file src/components/steps/ClozeStepView.tsx
 * @description Renderiza etapa de preenchimento de lacunas (fill_blank / cloze) com suporte a modo claro/escuro, atalhos 1-4, áudio opcional e callbacks de conclusão/erro.
 * @exports ClozeStepView
 */
import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { FillBlankStep, LanguageCode } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';

export interface ClozeStepViewProps {
  step: FillBlankStep;
  languageCode?: LanguageCode;
  selectedOption?: number | null;
  checkedStatus?: 'idle' | 'correct' | 'incorrect';
  onSelectOption?: (idx: number) => void;
  onCompleted?: () => void;
  onWrongAttempt?: () => void;
}

export function ClozeStepView({
  step,
  languageCode,
  selectedOption: controlledSelectedOption,
  checkedStatus: controlledCheckedStatus,
  onSelectOption,
  onCompleted,
  onWrongAttempt,
}: ClozeStepViewProps) {
  const [internalSelected, setInternalSelected] = useState<number | null>(null);
  const [internalStatus, setInternalStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  useEffect(() => {
    setInternalSelected(null);
    setInternalStatus('idle');
  }, [step.id]);

  const isControlled =
    controlledSelectedOption !== undefined ||
    controlledCheckedStatus !== undefined ||
    onSelectOption !== undefined;

  const selectedOption = isControlled
    ? (controlledSelectedOption ?? null)
    : internalSelected;
  const checkedStatus = isControlled
    ? (controlledCheckedStatus ?? 'idle')
    : internalStatus;

  const handleSelect = useCallback(
    (idx: number) => {
      if (checkedStatus !== 'idle') return;
      if (idx < 0 || idx >= step.options.length) return;
      if (isControlled) {
        onSelectOption?.(idx);
        return;
      }
      setInternalSelected(idx);
      const isRight = idx === step.correctIndex;
      setInternalStatus(isRight ? 'correct' : 'incorrect');
      if (isRight) {
        onCompleted?.();
      } else {
        onWrongAttempt?.();
      }
    },
    [checkedStatus, step.options.length, step.correctIndex, isControlled, onSelectOption, onCompleted, onWrongAttempt],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (checkedStatus !== 'idle') return;
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        if (idx < step.options.length) {
          e.preventDefault();
          handleSelect(idx);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [checkedStatus, step.options.length, handleSelect]);

  const completedSentence = `${step.sentenceBefore} ${
    selectedOption !== null ? step.options[selectedOption] : step.options[step.correctIndex] ?? ''
  } ${step.sentenceAfter}`.trim();

  return (
    <div
      data-testid="cloze-step-view"
      className="animate-fade-up space-y-5 rounded-3xl border border-violet-200/80 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {step.promptPt}
          </h2>
          {step.verbHint && (
            <p className="mt-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
              Foco gramatical: {step.verbHint}
            </p>
          )}
        </div>
        {languageCode && checkedStatus !== 'idle' && (
          <DualAudioButtons
            text={completedSentence}
            languageCode={languageCode}
            size="xs"
          />
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-base leading-relaxed font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
        <span>{step.sentenceBefore}</span>
        <span
          className={`mx-1 inline-block rounded-xl border-2 px-3 py-0.5 font-mono text-sm font-bold ${
            checkedStatus === 'correct'
              ? 'border-emerald-500 bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
              : checkedStatus === 'incorrect'
                ? 'border-rose-400 bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                : selectedOption !== null
                  ? 'border-violet-500 bg-violet-100 text-violet-900 dark:bg-violet-950/60 dark:text-violet-200'
                  : 'border-dashed border-slate-300 bg-white text-slate-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-500'
          }`}
        >
          {selectedOption !== null ? step.options[selectedOption] : '________'}
        </span>
        <span>{step.sentenceAfter}</span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {step.options.map((opt, idx) => {
          const isPicked = selectedOption === idx;
          const isRight = idx === step.correctIndex;
          let style =
            'border-slate-200 bg-white text-slate-900 hover:border-violet-400 hover:bg-violet-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-violet-500';
          if (checkedStatus === 'idle' && isPicked) {
            style =
              'border-violet-600 bg-violet-50 text-violet-900 ring-2 ring-violet-200 dark:border-violet-400 dark:bg-violet-950/50 dark:text-violet-100 dark:ring-violet-800';
          } else if (checkedStatus !== 'idle') {
            if (isRight) {
              style =
                'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200';
            } else if (isPicked && !isRight) {
              style =
                'border-rose-400 bg-rose-50 text-rose-900 animate-shake dark:bg-rose-950/40 dark:text-rose-200';
            }
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={checkedStatus !== 'idle'}
              onClick={() => handleSelect(idx)}
              className={`flex items-center justify-between gap-2 rounded-2xl border p-3.5 text-center font-mono text-sm font-bold transition cursor-pointer disabled:cursor-default ${style}`}
            >
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] text-slate-500 dark:bg-slate-700 dark:text-slate-300">
                {idx + 1}
              </span>
              <span className="flex-1 text-center">{opt}</span>
              {checkedStatus !== 'idle' && isRight ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              ) : checkedStatus !== 'idle' && isPicked && !isRight ? (
                <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
              ) : (
                <span className="w-4 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
