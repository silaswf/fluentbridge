/**
 * @file src/components/lesson/ExtensiveReadingStepView.tsx
 * @description F5 — `ExtensiveReadingStep` `extensive_reading`. Leitura autoral 3-5 parágrafos, `wordCount`, `glossary`, `targetWords`, 4 questões (`literal`, `inference`, `vocabInContext`, `purpose`). Não gera texto; `SkillBadge`, `DualAudioButtons`, WCAG/mobile/dark. `@file`.
 * @exports ExtensiveReadingStepView
 */
import { useState } from 'react';
import type { ExtensiveReadingStep, GlossWord, LanguageCode } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';
import { SkillBadge } from '../SkillBadge';

interface ExtensiveReadingStepViewProps {
  step: ExtensiveReadingStep;
  languageCode?: LanguageCode;
  checkedStatus: 'idle' | 'correct' | 'incorrect';
  selectedOption: number | null;
  onSelectOption: (idx: number | null) => void;
  onSetQuestionIndex: (idx: number) => void;
}

const KIND_LABEL: Record<string, string> = {
  literal: 'Literal',
  inference: 'Inferência',
  vocab_in_context: 'Vocabulário em contexto',
  vocabInContext: 'Vocabulário em contexto',
  purpose: 'Propósito',
};

export function ExtensiveReadingStepView({
  step,
  languageCode = 'en',
  checkedStatus,
  selectedOption,
  onSelectOption,
  onSetQuestionIndex,
}: ExtensiveReadingStepViewProps) {
  const [qIndex, setQIndex] = useState(0);
  const [glossOpen, setGlossOpen] = useState(false);
  const question = step.questions[qIndex];
  const paragraphs = step.paragraphs ?? (step.text ? [step.text] : []);
  const fullText = paragraphs.join(' ');

  const goToQuestion = (idx: number) => {
    setQIndex(idx);
    onSetQuestionIndex(idx);
    onSelectOption(null);
  };

  return (
    <div
      data-testid="extensive-reading-step"
      className="animate-fade-up space-y-4 rounded-3xl border border-emerald-200/80 bg-white p-6 shadow-xs dark:border-emerald-900/60 dark:bg-slate-900 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <SkillBadge kind="extensive_reading" />
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {step.wordCount} palavras
          </span>
          {step.level && (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {step.level}
            </span>
          )}
        </div>
        <DualAudioButtons text={fullText} languageCode={languageCode} showSpeedToggle size="sm" />
      </div>

      <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-100">
        {step.titlePt ?? step.title ?? 'Leitura extensiva'}
      </h2>
      {step.source && <p className="text-xs text-slate-500 dark:text-slate-400">Fonte: {step.source}</p>}

      <div className="space-y-3">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">{p}</p>
        ))}
      </div>

      {(step.targetWords?.length ?? 0) > 0 && (
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-3 dark:border-emerald-900 dark:bg-emerald-950/30">
          <p className="text-xs font-bold text-emerald-800 dark:text-emerald-200">Palavras-alvo</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {step.targetWords!.map((w) => (
              <span key={w} className="rounded-lg border border-emerald-200 bg-white px-2 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-200">{w}</span>
            ))}
          </div>
        </div>
      )}

      {(step.glossary?.length ?? 0) > 0 && (
        <div>
          <button type="button" onClick={() => setGlossOpen((v) => !v)} className="text-xs font-bold text-indigo-700 hover:underline dark:text-indigo-300">
            {glossOpen ? 'Ocultar glossário' : `Glossário (${step.glossary!.length})`}
          </button>
          {glossOpen && (
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {step.glossary!.map((g: GlossWord) => (
                <li key={g.word} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800">
                  <span className="font-bold text-slate-900 dark:text-slate-100">{g.word}</span>
                  <span className="text-slate-600 dark:text-slate-300"> — {g.translation}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {question && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/70" data-testid="extensive-reading-question">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
              {KIND_LABEL[question.kind ?? (qIndex === 0 ? 'literal' : qIndex === 1 ? 'inference' : qIndex === 2 ? 'vocab_in_context' : 'purpose')] ?? 'Questão'}
            </span>
            <span className="text-xs font-bold text-slate-500">Questão {qIndex + 1} de {step.questions.length}</span>
          </div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{question.prompt}</p>
          <div className="mt-3 space-y-2">
            {question.options.map((opt, i) => (
              <button
                key={`${qIndex}-${i}`}
                type="button"
                disabled={checkedStatus !== 'idle'}
                onClick={() => onSelectOption(i)}
                className={`w-full rounded-xl border px-3 py-2 text-left text-sm ${
                  selectedOption === i ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-white'
                } dark:border-slate-700 dark:bg-slate-900`}
              >
                {opt}
              </button>
            ))}
          </div>
          {checkedStatus !== 'idle' && <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">{question.explanation}</p>}
        </div>
      )}
      {step.questions.length > 1 && (
        <div className="flex items-center justify-between gap-2">
          <button type="button" disabled={qIndex === 0} onClick={() => goToQuestion(qIndex - 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold disabled:opacity-40">Anterior</button>
          <button type="button" disabled={qIndex + 1 >= step.questions.length} onClick={() => goToQuestion(qIndex + 1)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold disabled:opacity-40">Próxima questão</button>
        </div>
      )}
    </div>
  );
}
