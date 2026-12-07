/**
 * @file src/components/tutor/TutorMissionsBar.tsx
 * @description Barra de missões interativas do cenário de roleplay com contagem automática e selo de +15 XP.
 * @exports TutorMissionsBar
 */
import { CheckCircle2, Zap } from 'lucide-react';
import type { MissionEvaluationResult } from '../../utils/tutor/tutorMissionRubric';

interface TutorMissionsBarProps {
  goalsPt: string[];
  missionStates: boolean[];
  missionDetails?: MissionEvaluationResult[];
  onToggleMission: (index: number, currentDone: boolean) => void;
}

export function TutorMissionsBar({
  goalsPt,
  missionStates,
  missionDetails,
  onToggleMission,
}: TutorMissionsBarProps) {
  if (goalsPt.length === 0) return null;

  const completedMissionCount = missionStates.filter(Boolean).length;
  const allMissionsDone = completedMissionCount === goalsPt.length;

  return (
    <div
      data-testid="roleplay-missions-checklist"
      className="border-b border-slate-200/80 bg-indigo-50/50 px-4 py-2.5 dark:border-slate-700 dark:bg-slate-800/50 sm:px-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
          Missões do Cenário ({completedMissionCount}/{goalsPt.length})
        </span>
        {allMissionsDone && (
          <span
            data-testid="roleplay-missions-xp-badge"
            className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300"
          >
            <Zap className="h-3 w-3" />
            Missões completas! +15 XP
          </span>
        )}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {goalsPt.map((goal, idx) => {
          const done = missionStates[idx];
          const detail = missionDetails?.[idx];
          const status = detail?.status;
          return (
            <button
              key={idx}
              type="button"
              title={detail?.reason}
              onClick={() => onToggleMission(idx, done)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                done
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : status === 'contradicted'
                    ? 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-200'
                    : status === 'partial'
                      ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500'
              }`}
            >
              <CheckCircle2
                className={`h-3.5 w-3.5 shrink-0 ${
                  done
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-300 dark:text-slate-600'
                }`}
              />
              <span>{goal}</span>
              {detail && (
                <span
                  data-testid={`mission-status-${idx}`}
                  className="rounded-md bg-white/70 px-1.5 py-0.2 font-mono text-[9px] uppercase text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {detail.status} · {detail.confidenceBand}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
