/**
 * @file src/components/steps/LessonMainBanners.tsx
 * @description Cabeçalho contextual do conteúdo principal da lição (badge de habilidade, indicador de imersão, dica rápida do professor e gaveta de vocabulário da unidade).
 * @exports LessonMainBanners
 */
import { Lightbulb } from 'lucide-react';
import type { LessonStep, Topic, VocabCard } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';
import { SkillBadge } from '../SkillBadge';

interface LessonMainBannersProps {
  currentStep: LessonStep;
  topic: Topic;
  topicVocab: VocabCard[];
  isImmersion: boolean;
  immersionBadgeLabel: string;
  showHint: boolean;
  activeHint: string | null;
  showVocabDrawer: boolean;
  jaText: (s: string) => string;
  onCloseVocabDrawer: () => void;
}

export function LessonMainBanners({
  currentStep,
  topic,
  topicVocab,
  isImmersion,
  immersionBadgeLabel,
  showHint,
  activeHint,
  showVocabDrawer,
  jaText,
  onCloseVocabDrawer,
}: LessonMainBannersProps) {
    const badgeKind =
    currentStep.type === 'vocab_intro'
      ? 'vocab_intro'
      : currentStep.type === 'tip'
        ? 'tip'
        : currentStep.type === 'paraphrase'
          ? 'writing'
          : currentStep.type === 'writing_builder' || currentStep.type === 'writing_free'
            ? 'writing'
            : currentStep.type;

  return (
    <>
      <div className="flex items-center justify-between">
        <SkillBadge kind={badgeKind} />
        <div className="flex items-center gap-2">
          {isImmersion && (
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-200">
              {immersionBadgeLabel}
            </span>
          )}
          <span className="font-mono text-xs font-semibold text-slate-400">
            {isImmersion ? topic.level : `Nível ${topic.level}`}
          </span>
        </div>
      </div>

      {showHint && activeHint && (
        <div className="animate-fade-up rounded-2xl border border-amber-300 bg-amber-50 p-4 shadow-2xs">
          <div className="flex items-start gap-2.5">
            <Lightbulb className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600" />
            <div className="text-xs leading-relaxed text-amber-950">
              <p className="font-bold">Dica rápida do professor:</p>
              <p className="mt-0.5">{activeHint}</p>
            </div>
          </div>
        </div>
      )}

      {showVocabDrawer && topicVocab.length > 0 && (
        <div className="animate-fade-up rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <p className="text-xs font-extrabold uppercase tracking-wider text-cyan-900">
              Vocabulário da Unidade ({topicVocab.length} expressões)
            </p>
            <button
              type="button"
              onClick={onCloseVocabDrawer}
              className="text-xs font-bold text-cyan-800 hover:underline cursor-pointer"
            >
              Fechar
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {topicVocab.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-cyan-200/80 bg-white px-3 py-2 text-xs"
              >
                <div>
                  <span className="font-bold text-slate-900">{jaText(c.word)}</span>
                  <span className="ml-1.5 text-emerald-700">→ {c.translation}</span>
                </div>
                <DualAudioButtons text={c.word} languageCode={topic.languageCode} size="xs" />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
