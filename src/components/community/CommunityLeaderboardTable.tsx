/**
 * @file src/components/community/CommunityLeaderboardTable.tsx
 * @description Tabela de placar semanal por idioma na Comunidade com avatares acessíveis, ofensiva e XP semanal.
 * @exports CommunityLeaderboardTable
 */
import { Flame } from 'lucide-react';
import type { LanguageCourse } from '../../types/learning';
import type { computeLanguageLeaderboard } from '../../utils/communityEngine';
import { getAccessibleAvatarColor } from '../../utils/theme';

type LeaderboardEntry = ReturnType<typeof computeLanguageLeaderboard>[number];

interface CommunityLeaderboardTableProps {
  activeCourse: LanguageCourse;
  leaderboard: LeaderboardEntry[];
}

export function CommunityLeaderboardTable({
  activeCourse,
  leaderboard,
}: CommunityLeaderboardTableProps) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
          Placar Semanal · {activeCourse.flag} {activeCourse.namePt}
        </h3>
      </div>
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {leaderboard.map((entry, idx) => (
          <div
            key={entry.id}
            className={`flex items-center justify-between gap-3 px-5 py-3 ${
              entry.isCurrentUser ? 'bg-blue-50/70 dark:bg-blue-950/30' : ''
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold ${
                  idx === 0
                    ? 'bg-yellow-100 text-yellow-800'
                    : idx === 1
                      ? 'bg-slate-200 text-slate-800'
                      : idx === 2
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {idx + 1}
              </span>
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
                style={{ backgroundColor: getAccessibleAvatarColor(entry.avatarColor) }}
              >
                {entry.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                  {entry.name} {entry.isCurrentUser && '(Você)'}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  {entry.league.badge} {entry.league.namePt}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 dark:text-orange-300">
                <Flame className="h-3.5 w-3.5" />
                {entry.streakDays}d
              </span>
              <span className="rounded-xl bg-slate-100 px-2.5 py-1 font-mono text-xs font-extrabold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                {entry.weeklyXp} XP
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
