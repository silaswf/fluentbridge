/**
 * @file src/components/path/WeeklyStudyPlanCard.tsx
 * @description Card interativo do Plano de Estudos Semanal Adaptativo (Seg–Dom) com toggle de dias concluídos, navegação rápida para a view recomendada e geração com IA.
 * @exports WeeklyStudyPlanCard, WeeklyStudyPlanCardProps
 */
import { ArrowRight, CalendarDays, Check, Sparkles } from 'lucide-react';
import type { WeeklyStudyDay, WeeklyStudyPlan } from '../../types/learning';

export interface WeeklyStudyPlanCardProps {
  plan: WeeklyStudyPlan;
  onToggleDay: (dayIndex: number) => void;
  onNavigateView: (targetView: WeeklyStudyDay['targetView']) => void;
  onGenerateAi: () => void;
  isGenerating?: boolean;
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
}: WeeklyStudyPlanCardProps) {
  const completedCount = plan.days.filter((d) => d.completed).length;

  return (
    <section
      data-testid="weekly-study-plan-card"
      aria-label="Plano de Estudos Semanal Adaptativo"
      className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-2xs sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <CalendarDays className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
              Plano Semanal Adaptativo
            </h3>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                plan.source === 'ai'
                  ? 'bg-violet-100 text-violet-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {plan.source === 'ai' ? 'Personalizado por IA' : 'Adaptativo Local'}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
              {completedCount}/{plan.days.length} dias
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            {plan.focusSummaryPt}
          </p>
        </div>

        <button
          type="button"
          onClick={onGenerateAi}
          disabled={isGenerating}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-2xs transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{isGenerating ? 'Gerando...' : 'Gerar com IA'}</span>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
        {plan.days.map((day) => {
          const isDone = Boolean(day.completed);
          return (
            <div
              key={day.dayIndex}
              className={`flex flex-col justify-between rounded-xl border p-3 transition ${
                isDone
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-slate-200 bg-slate-50/60 hover:border-indigo-200 hover:bg-white'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-extrabold uppercase tracking-wide text-slate-800">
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
                        : 'border-slate-300 bg-white text-slate-400 hover:border-emerald-400 hover:text-emerald-600'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p
                  className={`text-xs font-semibold leading-snug ${
                    isDone ? 'text-emerald-900 line-through decoration-emerald-500/60' : 'text-slate-700'
                  }`}
                >
                  {day.focusTitlePt}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between gap-1 border-t border-slate-200/70 pt-2">
                <span className="text-[11px] font-bold text-slate-500">
                  {day.estimatedMinutes} min · {VIEW_LABEL_PT[day.targetView]}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateView(day.targetView)}
                  className="inline-flex items-center gap-0.5 rounded-lg bg-white px-2 py-1 text-[11px] font-extrabold text-indigo-700 ring-1 ring-indigo-200 transition hover:bg-indigo-50 cursor-pointer"
                >
                  <span>Ir</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
