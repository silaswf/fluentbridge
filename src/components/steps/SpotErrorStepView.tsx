/**
 * @file src/components/steps/SpotErrorStepView.tsx
 * @description Renderiza etapa interativa Spot the Error (identificação e correção gramatical/lexical com destaque visual do segmento).
 * @exports SpotErrorStepView
 */
import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  XCircle,
} from 'lucide-react';
import type { CEFRLevel, LanguageCode, SpotErrorStep } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';
import { getStepUiStrings } from '../../utils/immersion';

interface SpotErrorStepViewProps {
  step: SpotErrorStep;
  languageCode?: LanguageCode;
  level?: CEFRLevel;
  onCompleted: () => void;
  onWrongAttempt?: () => void;
}

function findSegmentWithUnicodeBoundary(sentence: string, segment: string): number {
  if (!segment) return -1;
  const escaped = segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  try {
    const re = new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${escaped}(?![\\p{L}\\p{M}\\p{N}])`, 'iu');
    const m = sentence.match(re);
    if (m && typeof m.index === 'number') return m.index;
  } catch {
    // Fallback below if regex lookbehind unavailable
  }
  return sentence.toLowerCase().indexOf(segment.toLowerCase());
}

function renderSentenceWithHighlight(
  sentence: string,
  errorSegment: string,
  correctedSegment: string,
  isResolved: boolean,
) {
  const idx = findSegmentWithUnicodeBoundary(sentence, errorSegment);
  if (idx === -1) {
    return (
      <span>
        {sentence}{' '}
        {isResolved && (
          <span className="ml-1 inline-block rounded-lg bg-emerald-100 px-2 py-0.5 font-extrabold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
            → {correctedSegment}
          </span>
        )}
      </span>
    );
  }

  const before = sentence.slice(0, idx);
  const match = sentence.slice(idx, idx + errorSegment.length);
  const after = sentence.slice(idx + errorSegment.length);

  return (
    <span>
      {before}
      {isResolved ? (
        <span className="inline-flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-rose-100 px-1.5 py-0.5 text-rose-700 line-through decoration-2 dark:bg-rose-950/60 dark:text-rose-300">
            {match}
          </span>
          <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-extrabold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
            {correctedSegment}
          </span>
        </span>
      ) : (
        <span className="rounded-md border-b-2 border-amber-400 bg-amber-50/80 px-1 font-bold text-slate-900 dark:bg-amber-950/40 dark:text-amber-100">
          {match}
        </span>
      )}
      {after}
    </span>
  );
}

export function SpotErrorStepView({
  step,
  languageCode = 'en',
  level,
  onCompleted,
  onWrongAttempt,
}: SpotErrorStepViewProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);

  useEffect(() => {
    setSelectedIndex(null);
    setIsCompleted(false);
    setWrongIndices([]);
  }, [step.id]);

  const handleSelect = useCallback(
    (idx: number) => {
      if (isCompleted || idx < 0 || idx >= step.options.length) return;
      setSelectedIndex(idx);
      if (idx === step.correctIndex) {
        setIsCompleted(true);
        onCompleted();
      } else {
        setWrongIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
        onWrongAttempt?.();
      }
    },
    [isCompleted, step.options.length, step.correctIndex, onCompleted, onWrongAttempt],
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
      if (isCompleted) return;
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
  }, [isCompleted, step.options.length, handleSelect]);

  const escapedError = step.errorSegment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const correctedSentence = step.sentenceWithError.replace(
    new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${escapedError}(?![\\p{L}\\p{M}\\p{N}])`, 'iu'),
    step.correctedSegment,
  );

  return (
    <div
      data-testid="spot-error-step"
      className="animate-fade-up rounded-3xl border border-amber-200/80 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200">
          <AlertTriangle className="h-3.5 w-3.5" />
          {step.stageLabelPt || 'Caça ao Erro · Correção'}
        </span>
        <span className="text-[11px] font-semibold text-slate-400">
          Atalho: teclas 1–{step.options.length}
        </span>
      </div>

      <h2 className="mt-3 font-display text-xl font-extrabold text-slate-900 dark:text-slate-100">
        {step.promptPt}
      </h2>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/90 p-4 text-base leading-relaxed font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100">
        {renderSentenceWithHighlight(
          step.sentenceWithError,
          step.errorSegment,
          step.correctedSegment,
          isCompleted,
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {step.options.map((opt, idx) => {
          const isCorrectOpt = idx === step.correctIndex;
          const isWrongAttempted = wrongIndices.includes(idx);
          const isSelected = selectedIndex === idx;

          let cardClass =
            'border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-amber-500';
          if (isCompleted && isCorrectOpt) {
            cardClass =
              'border-emerald-400 bg-emerald-50/80 ring-2 ring-emerald-200 dark:border-emerald-500 dark:bg-emerald-950/40 dark:ring-emerald-800';
          } else if (isWrongAttempted || (isSelected && !isCorrectOpt)) {
            cardClass =
              'border-rose-300 bg-rose-50/70 text-rose-800 dark:border-rose-700 dark:bg-rose-950/30 dark:text-rose-200';
          }

          return (
            <button
              key={`${opt}-${idx}`}
              type="button"
              disabled={isCompleted || isWrongAttempted}
              onClick={() => handleSelect(idx)}
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition cursor-pointer disabled:cursor-default ${cardClass}`}
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-xs font-extrabold text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                {idx + 1}
              </span>
              <span className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                {opt}
              </span>
            </button>
          );
        })}
      </div>

      {!isCompleted && wrongIndices.length > 0 && (
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div>
            <p className="font-bold">{getStepUiStrings(languageCode ?? 'en', level).spotErrorWrongMsg}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs opacity-90">
              <Lightbulb className="h-3.5 w-3.5 shrink-0" />
              {step.hintTip}
            </p>
          </div>
        </div>
      )}

      {isCompleted && (
        <div className="mt-4 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-bold">
                {getStepUiStrings(languageCode ?? 'en', level).spotErrorSuccessMsg} (“{step.errorSegment}” → “{step.correctedSegment}”)
              </p>
              <p className="mt-0.5 text-xs opacity-90">{step.explanation}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <DualAudioButtons
              text={correctedSentence}
              languageCode={languageCode}
              showSlow
              size="sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
