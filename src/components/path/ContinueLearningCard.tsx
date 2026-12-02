/**
 * @file src/components/path/ContinueLearningCard.tsx
 * @description Card compacto "Continuar de Onde Parei" na trilha: exibe tópico ativo/próximo, progresso de etapas e botão de retomada em 1 clique.
 * @exports ContinueLearningCard, ContinueLearningCardProps
 */
import {
  BookOpen,
  Briefcase,
  Coffee,
  Globe,
  HeartPulse,
  Home,
  Plane,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import type { Topic } from '../../types/learning';

const TOPIC_ICON_COMPONENTS = {
  Home,
  Coffee,
  Briefcase,
  Plane,
  Globe,
  HeartPulse,
  Users,
  Sparkles,
  BookOpen,
} as const;

function renderTopicIcon(iconName?: string) {
  const IconComp =
    (iconName &&
      TOPIC_ICON_COMPONENTS[iconName as keyof typeof TOPIC_ICON_COMPONENTS]) ||
    BookOpen;
  return <IconComp className="h-5 w-5 text-indigo-600 dark:text-indigo-300" />;
}

export interface ContinueLearningCardProps {
  activeTopic: Topic | null;
  stepProgress?: {
    stepIdx: number;
    completedSteps: number[];
    totalSteps?: number;
  } | null;
  todayMinutes: number;
  dailyGoalMinutes: number;
  onContinue: (topic: Topic) => void;
}

export function ContinueLearningCard({
  activeTopic,
  stepProgress,
  todayMinutes: _todayMinutes,
  dailyGoalMinutes: _dailyGoalMinutes,
  onContinue,
}: ContinueLearningCardProps) {
  if (!activeTopic) return null;

  const totalSteps = Math.max(
    1,
    stepProgress?.totalSteps ?? activeTopic.steps?.length ?? 1,
  );
  const completedStepsCount = stepProgress?.completedSteps?.length ?? 0;
  const isInProgress = completedStepsCount > 0 || (stepProgress?.stepIdx ?? 0) > 0;
  const stepPercent = Math.min(
    100,
    Math.round((completedStepsCount / totalSteps) * 100),
  );

  return (
    <section
      data-testid="continue-learning-card"
      aria-label="Continuar de onde parei"
      className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/80 p-3.5 shadow-2xs dark:border-indigo-800/80 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/60"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-2xs ring-1 ring-slate-200/70 dark:bg-slate-800 dark:ring-slate-700"
          >
            {renderTopicIcon(activeTopic.icon)}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-extrabold text-indigo-700 dark:bg-indigo-900/70 dark:text-indigo-200">
                {isInProgress ? 'Em andamento' : 'Próxima lição'}
              </span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {activeTopic.level}
              </span>
              <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                Etapa {Math.min(totalSteps, (stepProgress?.stepIdx ?? 0) + 1)}/{totalSteps} ({stepPercent}%)
              </span>
            </div>
            <h3 className="mt-0.5 truncate text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {activeTopic.titlePt}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onContinue(activeTopic)}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-indigo-700 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Retomar agora</span>
        </button>
      </div>
    </section>
  );
}
