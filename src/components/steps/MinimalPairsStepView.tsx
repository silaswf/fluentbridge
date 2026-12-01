/**
 * @file src/components/steps/MinimalPairsStepView.tsx
 * @description Renderiza etapa de contraste fonético (minimal_pairs) com áudio lento/normal, IPA, atalhos 1-4 e suporte a modo claro/escuro.
 * @exports MinimalPairsStepView
 */
import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { LanguageCode, MinimalPairsStep } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';

export interface MinimalPairsStepViewProps {
  step: MinimalPairsStep;
  languageCode?: LanguageCode;
  selectedOption?: number | null;
  checkedStatus?: 'idle' | 'correct' | 'incorrect';
  onSelectOption?: (idx: number) => void;
  onCompleted?: () => void;
  onWrongAttempt?: () => void;
}

export function MinimalPairsStepView({
  step,
  languageCode,
  selectedOption: controlledSelectedOption,
  checkedStatus: controlledCheckedStatus,
  onSelectOption,
  onCompleted,
  onWrongAttempt,
}: MinimalPairsStepViewProps) {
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

  return (
    <div
      data-testid="minimal-pairs-step-view"
      className="animate-fade-up space-y-5 rounded-3xl border border-rose-200/80 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 sm:p-7"
    >
      <div>
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
          {step.promptPt}
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Ouça a palavra com atenção e identifique qual som foi pronunciado (contraste fonético).
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
        <DualAudioButtons
          text={step.targetWord}
          languageCode={languageCode}
          showSlow
          size="md"
        />
        <span className="font-mono text-xs font-bold text-rose-800 dark:text-rose-200">
          {step.targetIpa} vs {step.contrastIpa}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {step.options.map((opt, idx) => {
          const isPicked = selectedOption === idx;
          const isRight = idx === step.correctIndex;
          let style =
            'border-slate-200 bg-white hover:border-rose-400 hover:bg-rose-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-rose-500';
          if (checkedStatus === 'idle' && isPicked) {
            style =
              'border-rose-600 bg-rose-50 text-rose-950 ring-2 ring-rose-200 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-100 dark:ring-rose-800';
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
              className={`relative rounded-2xl border p-4 text-left transition cursor-pointer disabled:cursor-default ${style}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {opt.word}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {opt.ipa}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {opt.meaningPt}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 font-mono text-[11px] font-bold text-slate-500 dark:bg-slate-700 dark:text-slate-300">
                    {idx + 1}
                  </span>
                  {checkedStatus !== 'idle' && isRight && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  )}
                  {checkedStatus !== 'idle' && isPicked && !isRight && (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
