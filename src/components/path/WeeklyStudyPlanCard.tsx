/**
 * @file src/components/path/WeeklyStudyPlanCard.tsx
 * @description Card recolhível do Plano de Estudos Semanal Adaptativo (Seg–Dom) com toggle de dias concluídos, navegação rápida e geração com IA.
 * @exports WeeklyStudyPlanCard, WeeklyStudyPlanCardProps
 */
import { useState } from 'react';
import { ArrowRight, CalendarDays, Check, ChevronDown, ChevronUp, Sparkles, Target } from 'lucide-react';
import type { WeeklyStudyDay, WeeklyStudyPlan } from '../../types/learning';
import type { WeakestSkillRecommendation } from '../../utils/adaptiveInterleaving';

export interface WeeklyStudyPlanCardProps {
  plan: WeeklyStudyPlan;
  onToggleDay: (dayIndex: number) => void;
  onNavigateView: (targetView: WeeklyStudyDay['targetView']) => void;
  onGenerateAi: () => void;
  isGenerating?: boolean;
  defaultCollapsed?: boolean;
  weakestSkillRec?: WeakestSkillRecommendation | null;
}

const VIEW_LABEL_PT: Record<WeeklyStudyDay['targetView'], string> = {
  learn: 'Trilha',
  review: 'Revisão',
  tutor: 'Tutor IA',
  exams: 'Simulados',
  news: 'Notícias',
};

export function WeeklyStudyPlanCard({
  plan,
  onToggleDay,
  onNavigateView,
  onGenerateAi,
  isGenerating = false,
  defaultCollapsed = false,
  weakestSkillRec = null,
}: WeeklyStudyPlanCardProps) {
  const [expanded, setExpanded] = useState(!defaultCollapsed);
  const completedCount = plan.days.filter((d) => d.completed).length;

  return (
    <section
      data-testid="weekly-study-plan-card"
      aria-label="Plano de Estudos Semanal Adaptativo"
      className="rounded-2xl border border-slate-200 bg-white/95 p-3.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900 sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
              <CalendarDays className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              Plano Semanal Adaptativo
            </h3>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                plan.source === 'ai'
                  ? 'bg-violet-100 text-violet-700 dark:bg-violet-900/60 dark:text-violet-200'
                  : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200'
              }`}
            >
              {plan.source === 'ai' ? 'IA' : 'Adaptativo'}
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {completedCount}/{plan.days.length} dias
            </span>
          </div>
          {expanded && (
            <p className="pt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {plan.focusSummaryPt}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {expanded && (
            <button
              type="button"
              onClick={onGenerateAi}
              disabled={isGenerating}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1.5 text-xs font-extrabold text-white shadow-2xs transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isGenerating ? 'Gerando...' : 'Gerar com IA'}</span>
            </button>
          )}
          <button
            type="button"
            data-testid="toggle-weekly-plan-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <span>{expanded ? 'Recolher' : 'Ver semana'}</span>
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {expanded && weakestSkillRec && (
        <div
          data-testid="weakest-skill-recommendation"
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-100"
        >
          <div className="flex min-w-0 items-center gap-2">
            <Target className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span className="font-semibold">
              Foco prioritário: <strong>{weakestSkillRec.labelPt}</strong> ({weakestSkillRec.score}%) —{' '}
              {weakestSkillRec.actionPt}
            </span>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigateView(
                weakestSkillRec.skill === 'speaking'
                  ? 'tutor'
                  : weakestSkillRec.skill === 'writing'
                    ? 'exams'
                    : 'learn',
              )
            }
            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-700 cursor-pointer"
          >
            <span>Treinar</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      )}

      {expanded && (
        <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {plan.days.map((day) => {
            const isDone = Boolean(day.completed);
            return (
              <div
                key={day.dayIndex}
                className={`flex flex-col justify-between rounded-xl border p-2.5 transition ${
                  isDone
                    ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-slate-50/60 hover:border-indigo-200 hover:bg-white dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-indigo-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide text-slate-800 dark:text-slate-200">
                      {day.dayLabelPt}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleDay(day.dayIndex)}
                      aria-label={`Marcar ${day.dayLabelPt} como ${isDone ? 'pendente' : 'concluído'}`}
                      aria-pressed={isDone}
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-lg border transition cursor-pointer ${
                        isDone
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-slate-300 bg-white text-slate-500 hover:border-emerald-400 hover:text-emerald-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p
                    className={`text-xs font-semibold leading-snug ${
                      isDone
                        ? 'text-emerald-900 line-through decoration-emerald-500/60 dark:text-emerald-200'
                        : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {day.focusTitlePt}
                  </p>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-1 border-t border-slate-200/70 pt-2 dark:border-slate-700">
                  <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                    {day.estimatedMinutes}m · {VIEW_LABEL_PT[day.targetView]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigateView(day.targetView)}
                    className="inline-flex items-center gap-0.5 rounded-lg bg-white px-2 py-1 text-[10px] font-extrabold text-indigo-700 ring-1 ring-indigo-200 transition hover:bg-indigo-50 cursor-pointer dark:bg-slate-900 dark:text-indigo-300 dark:ring-indigo-700"
                  >
                    <span>Ir</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
