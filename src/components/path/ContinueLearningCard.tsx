/**
 * @file src/components/path/ContinueLearningCard.tsx
 * @description Card "Continuar de Onde Parei" na trilha: exibe tópico ativo/próximo, progresso de etapas, barra de meta diária em minutos reais e botão de retomada em 1 clique.
 * @exports ContinueLearningCard, ContinueLearningCardProps
 */
import {
  BookOpen,
  Briefcase,
  Clock,
  Coffee,
  Flame,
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
  todayMinutes,
  dailyGoalMinutes,
  onContinue,
}: ContinueLearningCardProps) {
  if (!activeTopic) return null;

  const safeGoal = Math.max(1, dailyGoalMinutes);
  const safeToday = Math.max(0, todayMinutes);
  const remainingMinutes = Math.max(0, safeGoal - safeToday);
  const goalPercent = Math.min(100, Math.round((safeToday / safeGoal) * 100));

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
      className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/80 p-4 shadow-2xs dark:border-indigo-800/80 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/60 sm:p-5"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:bg-indigo-900/70 dark:text-indigo-200">
              {isInProgress ? 'Em andamento' : 'Próxima lição recomendada'}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {activeTopic.level}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Etapa {Math.min(totalSteps, (stepProgress?.stepIdx ?? 0) + 1)} de {totalSteps} ({stepPercent}%)
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-2xs ring-1 ring-slate-200/70 dark:bg-slate-800 dark:ring-slate-700"
            >
              {renderTopicIcon(activeTopic.icon)}
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-base font-extrabold text-slate-900 dark:text-slate-100">
                {activeTopic.titlePt}
              </h3>
              <p className="truncate text-xs text-slate-600 dark:text-slate-300">
                {activeTopic.subtitle}
              </p>
            </div>
          </div>

          {/* Barra de Meta Diária em Minutos Reais */}
          <div className="space-y-1 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
                <Clock className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                Meta diária: {safeToday}/{safeGoal} min
              </span>
              <span className="inline-flex items-center gap-1 font-extrabold text-indigo-700 dark:text-indigo-300">
                <Flame className="h-3.5 w-3.5 text-amber-500" />
                {remainingMinutes > 0
                  ? `Faltam ${remainingMinutes} min hoje`
                  : 'Meta diária concluída!'}
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={goalPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progresso da meta diária em minutos"
              className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 transition-all duration-300"
                style={{ width: `${goalPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center sm:pl-2">
          <button
            type="button"
            onClick={() => onContinue(activeTopic)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-indigo-700 sm:w-auto cursor-pointer"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Retomar agora</span>
          </button>
        </div>
      </div>
    </section>
  );
}
