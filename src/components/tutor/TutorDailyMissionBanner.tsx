/**
 * @file src/components/tutor/TutorDailyMissionBanner.tsx
 * @description Banner opcional da Missão Adaptativa do Dia no AITutor (Área F/H / Ciclo 12), alimentado exclusivamente por erros reais do mistakeBank e mastery < 0.6.
 * @exports TutorDailyMissionBanner
 */
import { Sparkles } from 'lucide-react';
import type { DailyTutorMission } from '../../utils/adaptiveInterleaving';

export function TutorDailyMissionBanner({
  mission,
  onStartMission,
}: {
  mission: DailyTutorMission | null;
  onStartMission: (prompt: string) => void;
}) {
  if (!mission) return null;
  return (
    <div
      data-testid="daily-adaptive-mission-card"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 px-4 py-3 text-xs dark:border-indigo-800 dark:bg-indigo-950/40"
    >
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="flex items-center gap-1.5 font-bold text-indigo-900 dark:text-indigo-200">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
          <span>{mission.titlePt}</span>
        </p>
        <p className="text-[11px] text-indigo-800/90 dark:text-indigo-300">
          {mission.descriptionPt}
        </p>
      </div>
      <button
        type="button"
        onClick={() => onStartMission(mission.focusPrompt)}
        className="shrink-0 rounded-xl bg-indigo-600 px-3 py-2 text-[11px] font-bold text-white transition hover:bg-indigo-700 cursor-pointer"
      >
        Praticar agora
      </button>
    </div>
  );
}
