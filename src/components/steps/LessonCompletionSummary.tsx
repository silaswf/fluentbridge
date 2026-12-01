/**
 * @file src/components/steps/LessonCompletionSummary.tsx
 * @description Tela de resumo e celebração ao concluir todas as etapas de uma lição no LessonPlayer.
 * @exports LessonCompletionSummary
 */
import { Award, BookOpen, Zap } from 'lucide-react';
import type { Topic, VocabCard } from '../../types/learning';
import { SkillBadge } from '../SkillBadge';

interface LessonCompletionSummaryProps {
  topic: Topic;
  studentName: string;
  earnedXp: number;
  hearts: number;
  relaxedMode: boolean;
  topicVocab: VocabCard[];
  onClose: () => void;
  onGoToReview: () => void;
  onPracticeWithAI?: (topic: Topic) => void;
}

export function LessonCompletionSummary({
  topic,
  studentName,
  earnedXp,
  hearts,
  relaxedMode,
  topicVocab,
  onClose,
  onGoToReview,
  onPracticeWithAI,
}: LessonCompletionSummaryProps) {
  return (
    <div className="safe-top safe-bottom fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="animate-fade-up w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
          <Award className="h-9 w-9" />
        </div>

        <span className="mt-4 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          Lição concluída · {topic.level}
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
          Parabéns, {studentName}!
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Você completou <strong>{topic.titlePt}</strong> treinando as 4 habilidades e dicas do professor.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
            <p className="flex items-center justify-center gap-1.5 font-mono text-2xl font-extrabold text-blue-700">
              <Zap className="h-5 w-5" />+{earnedXp} XP
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-600">
              Experiência + Bônus Combo
            </p>
          </div>
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
            <p className="font-mono text-2xl font-extrabold text-indigo-700">
              {relaxedMode ? '∞ ❤️' : `${hearts}/5 ❤️`}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-600">
              Vidas restantes
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-1.5">
          {topicVocab.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-bold text-cyan-700">
              <BookOpen className="h-3 w-3" />+{topicVocab.length} palavras na Revisão
            </span>
          )}
          <SkillBadge kind="listening" compact />
          <SkillBadge kind="reading" compact />
          <SkillBadge kind="speaking" compact />
          <SkillBadge kind="writing" compact />
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToReview();
            }}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-100 cursor-pointer"
          >
            Revisar vocabulário (SRS)
          </button>
          {onPracticeWithAI && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onPracticeWithAI(topic);
              }}
              className="flex-1 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 cursor-pointer"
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
