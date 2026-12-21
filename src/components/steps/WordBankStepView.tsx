/**
 * @file src/components/steps/WordBankStepView.tsx
 * @description Renderiza etapa interativa Word Bank (montagem de frase com banco de palavras clicáveis, distractors, reordenação e verificação).
 * @exports WordBankStepView
 */
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  Puzzle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { CEFRLevel, LanguageCode, WordBankStep } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';
import { getStepUiStrings } from '../../utils/immersion';

interface WordBankStepViewProps {
  step: WordBankStep;
  languageCode?: LanguageCode;
  level?: CEFRLevel;
  onCompleted: () => void;
  onWrongAttempt?: () => void;
}

interface BankToken {
  idx: number;
  text: string;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function deterministicShuffle(tokens: string[], seedKey: string): BankToken[] {
  const list: BankToken[] = tokens.map((text, idx) => ({ idx, text }));
  let seed = hashSeed(seedKey);
  for (let i = list.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = list[i];
    list[i] = list[j];
    list[j] = tmp;
  }
  return list;
}

function normalizeSentence(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?;:。！？])/g, '$1')
    .toLowerCase();
}

export function WordBankStepView({
  step,
  languageCode = 'en',
  level,
  onCompleted,
  onWrongAttempt,
}: WordBankStepViewProps) {
  const bankTokens = useMemo(
    () =>
      deterministicShuffle(
        [...step.tokens, ...(step.distractors ?? [])],
        step.id || step.targetSentence,
      ),
    [step.id, step.targetSentence, step.tokens, step.distractors],
  );

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  useEffect(() => {
    setSelectedIds([]);
    setStatus('idle');
  }, [step.id]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const assembledTokens = useMemo(
    () =>
      selectedIds
        .map((id) => bankTokens.find((t) => t.idx === id))
        .filter((t): t is BankToken => Boolean(t)),
    [selectedIds, bankTokens],
  );

  const handleAddToken = (idx: number) => {
    if (status === 'correct' || selectedSet.has(idx)) return;
    setSelectedIds((prev) => [...prev, idx]);
    if (status === 'wrong') setStatus('idle');
  };

  const handleRemoveToken = (position: number) => {
    if (status === 'correct') return;
    setSelectedIds((prev) => prev.filter((_, i) => i !== position));
    if (status === 'wrong') setStatus('idle');
  };

  const handleMoveLeft = (position: number) => {
    if (status === 'correct' || position <= 0) return;
    setSelectedIds((prev) => {
      const next = [...prev];
      const tmp = next[position - 1];
      next[position - 1] = next[position];
      next[position] = tmp;
      return next;
    });
    if (status === 'wrong') setStatus('idle');
  };

  const handleClear = () => {
    if (status === 'correct') return;
    setSelectedIds([]);
    setStatus('idle');
  };

  const handleVerify = () => {
    if (status === 'correct' || assembledTokens.length === 0) return;
    const candidate = normalizeSentence(
      assembledTokens.map((t) => t.text).join(' '),
    );
    const expectedFromTokens = normalizeSentence(step.tokens.join(' '));
    const expectedFromTarget = normalizeSentence(step.targetSentence);

    if (candidate === expectedFromTokens || candidate === expectedFromTarget) {
      setStatus('correct');
      onCompleted();
    } else {
      setStatus('wrong');
      onWrongAttempt?.();
    }
  };

  return (
    <div
      data-testid="word-bank-step"
      className="animate-fade-up rounded-3xl border border-indigo-200/80 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
          <Puzzle className="h-3.5 w-3.5" />
          {step.stageLabelPt || 'Banco de Palavras · Monte a Frase'}
        </span>
        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          {getStepUiStrings(languageCode ?? 'en', level).wordBankInstruction}
        </span>
      </div>

      <h2 className="mt-3 font-display text-xl font-extrabold text-slate-900 dark:text-slate-100">
        {step.promptPt}
      </h2>

      {/* Área de resposta montada */}
      <div
        data-testid="word-bank-answer-area"
        dir={languageCode === 'ar' || languageCode === 'he' ? 'rtl' : 'ltr'}
        lang={languageCode ?? 'en'}
        className={`mt-4 min-h-[76px] rounded-2xl border-2 border-dashed p-3.5 transition ${
          status === 'correct'
            ? 'border-emerald-400 bg-emerald-50/60 dark:border-emerald-500 dark:bg-emerald-950/30'
            : status === 'wrong'
              ? 'border-rose-300 bg-rose-50/50 dark:border-rose-600 dark:bg-rose-950/20'
              : 'border-slate-300 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-800/60'
        }`}
      >
        {assembledTokens.length === 0 ? (
          <p className="py-3 text-center text-xs font-medium text-slate-400">
            Selecione os blocos abaixo para construir a frase...
          </p>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {assembledTokens.map((token, pos) => (
              <div
                key={`sel-${token.idx}`}
                className="inline-flex items-center rounded-xl border border-indigo-200 bg-white shadow-2xs dark:border-indigo-700 dark:bg-slate-900"
              >
                {pos > 0 && status !== 'correct' && (
                  <button
                    type="button"
                    onClick={() => handleMoveLeft(pos)}
                    title="Mover para a esquerda"
                    className="px-1.5 py-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-300"
                  >
                    <ArrowLeft className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="button"
                  disabled={status === 'correct'}
                  onClick={() => handleRemoveToken(pos)}
                  className="px-3 py-1.5 text-sm font-bold text-slate-800 hover:text-rose-600 disabled:cursor-default dark:text-slate-100"
                >
                  {token.text}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Banco de palavras embaralhadas */}
      <div className="mt-4 flex flex-wrap gap-2">
        {bankTokens.map((token) => {
          const isUsed = selectedSet.has(token.idx);
          return (
            <button
              key={`bank-${token.idx}`}
              type="button"
              disabled={isUsed || status === 'correct'}
              onClick={() => handleAddToken(token.idx)}
              className={`rounded-xl border px-3.5 py-2 text-sm font-bold transition cursor-pointer ${
                isUsed
                  ? 'border-slate-200 bg-slate-100 text-transparent select-none dark:border-slate-800 dark:bg-slate-800/40'
                  : 'border-slate-200 bg-white text-slate-800 shadow-2xs hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-500'
              }`}
            >
              {token.text}
            </button>
          );
        })}
      </div>

      {/* Ações */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleClear}
          disabled={selectedIds.length === 0 || status === 'correct'}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {getStepUiStrings(languageCode ?? 'en', level).wordBankClearBtn}
        </button>

        {status !== 'correct' && (
          <button
            type="button"
            onClick={handleVerify}
            disabled={assembledTokens.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-indigo-700 disabled:opacity-40"
          >
            {getStepUiStrings(languageCode ?? 'en', level).wordBankVerifyBtn}
          </button>
        )}
      </div>

      {/* Feedback */}
      {status === 'wrong' && (
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div>
            <p className="font-bold">{getStepUiStrings(languageCode ?? 'en', level).wordBankWrongMsg}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs opacity-90">
              <Lightbulb className="h-3.5 w-3.5 shrink-0" />
              {step.hintTip}
            </p>
          </div>
        </div>
      )}

      {status === 'correct' && (
        <div className="mt-4 space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-bold">{getStepUiStrings(languageCode ?? 'en', level).wordBankSuccessMsg}</p>
              <p className="mt-0.5 text-xs opacity-90">{step.explanation}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <DualAudioButtons
              text={step.targetSentence}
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
