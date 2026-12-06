/**
 * @file src/components/steps/ParaphraseStepView.tsx
 * @description Renderiza etapa interativa de Paráfrase (F7/B1+): aluno reescreve a frase mantendo o sentido antes de revelar modelAnswer.
 * @exports ParaphraseStepView, evaluateParaphraseAnswer
 */
import { useEffect, useState } from 'react';
import { CheckCircle2, Lightbulb, PenLine, XCircle } from 'lucide-react';
import type { CEFRLevel, LanguageCode, ParaphraseStep } from '../../types/learning';
import { getStepUiStrings } from '../../utils/immersion';

interface ParaphraseStepViewProps {
  step: ParaphraseStep;
  languageCode?: LanguageCode;
  level?: CEFRLevel;
  onCompleted: () => void;
  onWrongAttempt?: () => void;
}

function stripCombiningMarks(s: string): string {
  return s.replace(/[\u0591-\u05C7\u064B-\u065F\u0670]/g, '');
}

export function evaluateParaphraseAnswer(
  answer: string,
  step: ParaphraseStep,
  languageCode?: LanguageCode,
  level?: CEFRLevel,
): { valid: boolean; reason?: string } {
  const ui = getStepUiStrings(languageCode ?? 'en', level);
  const clean = answer.trim();
  if (!clean) {
    return { valid: false, reason: ui.paraphraseErrEmpty };
  }
  const isCjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(step.sourceSentence);
  const tokens = clean.split(/\s+/).filter(Boolean);
  if (isCjk ? clean.length < 4 : tokens.length < 2) {
    return { valid: false, reason: ui.paraphraseErrShort };
  }
  const norm = (s: string) => {
    const base = stripCombiningMarks(s)
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, '');
    return isCjk ? base.replace(/\s+/g, '') : base.replace(/\s+/g, ' ');
  };
  const isLongEnoughForCopyCheck =
    step.sourceSentence.trim().split(/\s+/).length >= 3 ||
    norm(step.sourceSentence).length >= 6;
  if (norm(clean) === norm(step.sourceSentence) && isLongEnoughForCopyCheck) {
    return { valid: false, reason: ui.paraphraseErrCopy };
  }
  if (Array.isArray(step.acceptedKeywords) && step.acceptedKeywords.length > 0) {
    const cleanNorm = stripCombiningMarks(clean).toLowerCase();
    const matched = step.acceptedKeywords.some((kw) => {
      if (!kw) return false;
      const kwNorm = stripCombiningMarks(kw).toLowerCase().trim();
      return kwNorm.length > 0 && cleanNorm.includes(kwNorm);
    });
    if (!matched) {
      return { valid: false, reason: ui.paraphraseErrKeyword };
    }
  }
  return { valid: true };
}

export function ParaphraseStepView({
  step,
  languageCode,
  level,
  onCompleted,
  onWrongAttempt,
}: ParaphraseStepViewProps) {
  const ui = getStepUiStrings(languageCode ?? 'en', level);
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setAnswer('');
    setStatus('idle');
    setFeedback(null);
  }, [step.id]);

  const handleSubmit = () => {
    if (status === 'correct') return;
    const result = evaluateParaphraseAnswer(answer, step, languageCode, level);
    if (result.valid) {
      setStatus('correct');
      setFeedback(null);
      onCompleted();
    } else {
      setStatus('wrong');
      setFeedback(result.reason ?? ui.paraphraseErrCopy);
      onWrongAttempt?.();
    }
  };

  return (
    <div
      data-testid="paraphrase-step"
      className="animate-fade-up rounded-3xl border border-indigo-200/80 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
          <PenLine className="h-3.5 w-3.5" />
          {ui.paraphraseBadge}
        </span>
      </div>

      <h2 className="mt-3 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
        {step.promptPt}
      </h2>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{step.sourceSentence}</p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{step.targetMeaning}</p>
      </div>

      <textarea
        data-testid="paraphrase-input"
        aria-label={step.promptPt}
        value={answer}
        onChange={(e) => {
          setAnswer(e.target.value);
          if (status === 'wrong') {
            setStatus('idle');
            setFeedback(null);
          }
        }}
        disabled={status === 'correct'}
        rows={3}
        placeholder={ui.paraphrasePlaceholder}
        className="mt-4 w-full rounded-2xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-indigo-900"
      />

      {status === 'wrong' && feedback && (
        <div
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <XCircle className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {status !== 'correct' ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            data-testid="paraphrase-verify-btn"
            onClick={handleSubmit}
            disabled={answer.trim().length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
          >
            {ui.paraphraseVerifyBtn}
          </button>
          {step.hintTip && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              {step.hintTip}
            </span>
          )}
        </div>
      ) : (
        <div
          role="status"
          data-testid="paraphrase-model-reveal"
          className="mt-4 space-y-1.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200"
        >
          <div className="flex items-center gap-1.5 font-bold">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{ui.paraphraseSuccessHeading}</span>
          </div>
          <p className="font-semibold">{step.modelAnswer}</p>
          {step.explanation && <p className="text-emerald-800/90 dark:text-emerald-300">{step.explanation}</p>}
        </div>
      )}
    </div>
  );
}
