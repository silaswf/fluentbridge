/**
 * @file src/components/steps/LessonCompletionSummary.tsx
 * @description Tela acessível de resumo ao finalizar uma lição no LessonPlayer, diferenciando aprovação (>=60%) de prática pendente de retry (<60%).
 * @exports LessonCompletionSummary
 */
import { Award, BookOpen, RotateCcw, Zap } from 'lucide-react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import type { Topic, VocabCard } from '../../types/learning';
import { SkillBadge } from '../SkillBadge';

interface LessonCompletionSummaryProps {
  topic: Topic;
  studentName: string;
  earnedXp: number;
  hearts: number;
  relaxedMode: boolean;
  topicVocab: VocabCard[];
  passed?: boolean;
  accuracyPct?: number;
  onClose: () => void;
  onGoToReview: () => void;
  onPracticeWithAI?: (topic: Topic) => void;
  onRetry?: () => void;
}

export function LessonCompletionSummary({
  topic,
  studentName,
  earnedXp,
  hearts,
  relaxedMode,
  topicVocab,
  passed = true,
  accuracyPct,
  onClose,
  onGoToReview,
  onPracticeWithAI,
  onRetry,
}: LessonCompletionSummaryProps) {
  const { dialogRef: modalRef } = useAccessibleModal<HTMLDivElement>({ open: true, onClose });

  return (
    <div className="safe-top safe-bottom fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-completion-title"
        className="animate-fade-up w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${
            passed
              ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300'
              : 'bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300'
          }`}
        >
          {passed ? <Award className="h-9 w-9" /> : <RotateCcw className="h-9 w-9" />}
        </div>

        <span
          className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-bold ${
            passed
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
          }`}
        >
          {passed
            ? `Lição concluída · ${topic.level}`
            : `Prática registrada · ${topic.level}${typeof accuracyPct === 'number' ? ` (${accuracyPct}%)` : ''}`}
        </span>
        <h2
          id="lesson-completion-title"
          className="mt-2 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100"
        >
          {passed ? `Parabéns, ${studentName}!` : `Continue praticando, ${studentName}!`}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {passed ? (
            <>
              Você completou <strong>{topic.titlePt}</strong> treinando as 4 habilidades e dicas do professor.
            </>
          ) : (
            <>
              Você atingiu menos de 60% de acerto em <strong>{topic.titlePt}</strong>. A unidade ainda não foi marcada como concluída — tente novamente para desbloquear o vocabulário.
            </>
          )}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-900/50 dark:bg-blue-950/30">
            <p className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-blue-700 dark:text-blue-300">
              <Zap className="h-5 w-5" />+{earnedXp} XP
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              {passed ? 'Experiência + Bônus Combo' : 'Experiência da prática'}
            </p>
          </div>
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <p className="font-mono text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">
              {relaxedMode ? '∞ ❤️' : `${hearts}/5 ❤️`}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
              Vidas restantes
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-1.5">
          {passed && topicVocab.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-bold text-cyan-700 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300">
              <BookOpen className="h-3 w-3" />+{topicVocab.length} palavras na Revisão
            </span>
          )}
          <SkillBadge kind="listening" compact />
          <SkillBadge kind="reading" compact />
          <SkillBadge kind="speaking" compact />
          <SkillBadge kind="writing" compact />
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          {!passed && onRetry && (
            <button
              type="button"
              data-testid="lesson-retry-btn"
              onClick={onRetry}
              className="flex-1 rounded-xl bg-amber-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700 cursor-pointer"
            >
              Tentar novamente
            </button>
          )}
          {passed && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToReview();
              }}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              Revisar vocabulário (SRS)
            </button>
          )}
          {onPracticeWithAI && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onPracticeWithAI(topic);
              }}
              className="flex-1 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200 cursor-pointer"
            >
              Conversar com IA (10 modos)
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 cursor-pointer"
          >
            Voltar para a Trilha
          </button>
        </div>
      </div>
    </div>
  );
}
