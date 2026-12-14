/**
 * @file src/components/drills/L1InterferencePanel.tsx
 * @description Painel interativo de drills de interferência L1→L2 (falsos cognatos, armadilhas de preposição e sintaxe) para falantes de português.
 * @exports L1InterferencePanel
 */
import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { LanguageCode, SkillType } from '../../types/learning';
import {
  INTERFERENCE_CATEGORY_LABELS,
  getL1InterferenceDrills,
  type InterferenceCategory,
} from '../../utils/l1InterferenceEngine';
import { DualAudioButtons } from '../DualAudioButtons';

interface L1InterferencePanelProps {
  languageCode: LanguageCode;
  onRecordMistake?: (payload: {
    topicId: string;
    topicTitle: string;
    skill: SkillType | 'grammar' | 'vocab';
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
  }) => void;
  onEarnXp?: (xp: number) => void;
}

const CATEGORY_FILTERS: Array<{ id: 'all' | InterferenceCategory; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'false_friend', label: 'Falsos Cognatos' },
  { id: 'preposition_trap', label: 'Armadilhas de Preposição' },
  { id: 'syntax_interference', label: 'Interferência Sintática' },
];

export function L1InterferencePanel({
  languageCode,
  onRecordMistake,
  onEarnXp,
}: L1InterferencePanelProps) {
  const [category, setCategory] = useState<'all' | InterferenceCategory>('all');
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [awardedIds, setAwardedIds] = useState<Set<string>>(() => new Set());

  const drills = useMemo(
    () => getL1InterferenceDrills(languageCode, category),
    [languageCode, category],
  );

  useEffect(() => {
    setIdx(0);
    setSelected(null);
  }, [languageCode, category]);

  const current = drills[idx % Math.max(1, drills.length)];
  if (!current) return null;

  const fullSentence = `${current.sentenceBefore}${current.options[current.correctIndex]}${current.sentenceAfter}`;

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      if (!awardedIds.has(current.id)) {
        setAwardedIds((prev) => new Set(prev).add(current.id));
        onEarnXp?.(5);
      }
    } else {
      setStreak(0);
      onRecordMistake?.({
        topicId: current.id,
        topicTitle: `Interferência L1→L2 · ${INTERFERENCE_CATEGORY_LABELS[current.category]}`,
        skill: 'grammar',
        prompt: `${current.sentenceBefore}___${current.sentenceAfter}`,
        studentAnswer: current.options[optIdx],
        expectedAnswer: current.options[current.correctIndex],
        explanation: current.explanationPt,
      });
    }
  };

  const handleNext = () => {
    setSelected(null);
    setIdx((prev) => (prev + 1) % drills.length);
  };

  return (
    <div data-testid="l1-interference-panel" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
        <div>
          <h3 className="flex items-center gap-1.5 font-display text-base font-extrabold text-amber-950">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <span>Treino Anti-Interferência (Português → Idioma Alvo)</span>
          </h3>
          <p className="text-xs text-amber-900/80">
            Neutralize falsos cognatos, preposições literais e calques sintáticos do português.
          </p>
        </div>

        <span className="inline-flex items-center gap-1 rounded-xl bg-white dark:bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-slate-800 ring-1 ring-amber-200">
          <Flame className="h-3.5 w-3.5 text-amber-500" />
          {streak} seq · {score} acertos
        </span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORY_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setCategory(f.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              category === f.id
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white dark:bg-slate-900 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900">
            {current.level} · {INTERFERENCE_CATEGORY_LABELS[current.category]} ·{' '}
            {(idx % drills.length) + 1}/{drills.length}
          </span>
          <button
            type="button"
            onClick={() => {
              setIdx(0);
              setSelected(null);
              setScore(0);
              setStreak(0);
            }}
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>

        <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2 text-xs text-rose-900">
          <strong>Armadilha comum (L1):</strong> {current.ptTrap}
        </div>

        <p className="mt-3 text-xs font-semibold text-slate-500">{current.promptPt}</p>
        <p className="mt-2 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
          {current.sentenceBefore}
          <span className="mx-1 inline-block rounded-lg border-b-2 border-amber-400 bg-amber-50 px-2.5 py-0.5 text-amber-800">
            {selected !== null ? current.options[current.correctIndex] : '______'}
          </span>
          {current.sentenceAfter}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {current.options.map((opt, optIdx) => {
            const isCorrect = optIdx === current.correctIndex;
            const isPicked = selected === optIdx;
            let cls =
              'border-slate-200 bg-slate-50 text-slate-800 hover:border-amber-300 hover:bg-amber-50/50';
            if (selected !== null) {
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
                key={`${current.id}-${opt}`}
                type="button"
                disabled={selected !== null}
                onClick={() => handleSelect(optIdx)}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-bold transition cursor-pointer ${cls}`}
              >
                <span>{opt}</span>
                {selected !== null && isCorrect && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {selected !== null && isPicked && !isCorrect && (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-4 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-700">
                <strong className="text-slate-900">Explicação:</strong>{' '}
                {current.explanationPt}
              </p>
              <DualAudioButtons
                text={fullSentence}
                languageCode={languageCode}
                size="xs"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer"
              >
                Próximo desafio →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
