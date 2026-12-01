/**
 * @file src/components/community/CommunityClubCards.tsx
 * @description Cartões da Comunidade 3.0: Clube de Leitura do Jornal FluentBridge (com botão 1-clique para debater no fórum) e Gincana Cooperativa Entre Turmas isolada por schoolId.
 * @exports CommunityClubCards
 */
import { useMemo } from 'react';
import { MessageSquare, Newspaper, Trophy, Users } from 'lucide-react';
import type { ClassGroup, LanguageCode, PlatformState, UserProfile } from '../../types/learning';
import {
  buildWeeklyNewsReadingClub,
  computeInterclassChallenges,
  type NewsReadingClubTopic,
} from '../../utils/communityClubEngine';

interface CommunityClubCardsProps {
  languageCode: LanguageCode;
  schoolId: string;
  users: UserProfile[];
  classes: ClassGroup[];
  onDebateInForum: (topic: NewsReadingClubTopic) => void;
}

export function CommunityClubCards({
  languageCode,
  schoolId,
  users,
  classes,
  onDebateInForum,
}: CommunityClubCardsProps) {
  const clubTopic = useMemo(
    () => buildWeeklyNewsReadingClub(languageCode, schoolId),
    [languageCode, schoolId],
  );

  const interclassStandings = useMemo(() => {
    const minimalState = {
      users,
      classes,
      topics: [],
      schools: [],
      communityPosts: [],
    } as unknown as PlatformState;
    return computeInterclassChallenges(minimalState, languageCode, schoolId);
  }, [users, classes, languageCode, schoolId]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* #59 Clube de Leitura do Jornal FluentBridge */}
      <div
        data-testid="news-reading-club-card"
        className="flex flex-col justify-between gap-4 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50/90 to-indigo-50/70 p-5 shadow-2xs dark:border-blue-800/80 dark:from-blue-950/50 dark:to-slate-900"
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-extrabold text-blue-800 dark:bg-blue-900/70 dark:text-blue-200">
              <Newspaper className="h-3 w-3" /> Clube de Leitura · Jornal FluentBridge
            </span>
            <span className="font-mono text-[10px] font-bold text-blue-700 dark:text-blue-300">
              {clubTopic.weekKey}
            </span>
          </div>

          <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
            {clubTopic.headline}
          </h3>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {clubTopic.summary}
          </p>

          <ul className="space-y-1 rounded-2xl border border-blue-100 bg-white/80 p-3 text-[11px] text-slate-700 dark:border-blue-900/60 dark:bg-slate-900/70 dark:text-slate-300">
            {clubTopic.prompts.map((prompt, idx) => (
              <li key={idx} className="leading-relaxed">
                <strong className="text-blue-700 dark:text-blue-300">{idx + 1}.</strong> {prompt}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            data-testid="debate-club-in-forum-btn"
            onClick={() => onDebateInForum(clubTopic)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800 cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Debater no Fórum</span>
          </button>
        </div>
      </div>

      {/* #60 Gincana Cooperativa Entre Turmas */}
      <div
        data-testid="interclass-challenge-card"
        className="flex flex-col justify-between gap-3 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/90 to-teal-50/70 p-5 shadow-2xs dark:border-emerald-800/80 dark:from-emerald-950/50 dark:to-slate-900"
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-900 dark:bg-emerald-900/70 dark:text-emerald-200">
              <Users className="h-3 w-3" /> Gincana Cooperativa Entre Turmas
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              <Trophy className="h-3 w-3" /> Média XP/Aluno
            </span>
          </div>

          <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
            Ranking Cooperativo da Escola
          </h3>

          {interclassStandings.length === 0 ? (
            <p className="rounded-2xl border border-emerald-100 bg-white/80 p-4 text-xs text-slate-600 dark:border-emerald-900/60 dark:bg-slate-900/70 dark:text-slate-300">
              Nenhuma turma cadastrada nesta escola ainda. Quando houver turmas ativas, a média semanal de XP por aluno aparecerá aqui.
            </p>
          ) : (
            <div className="space-y-2">
              {interclassStandings.slice(0, 5).map((standing) => (
                <div
                  key={standing.classId}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-100 bg-white/90 px-3.5 py-2.5 dark:border-emerald-900/60 dark:bg-slate-900/80"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="text-base" aria-hidden="true">
                      {standing.badge}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-slate-900 dark:text-slate-100">
                        #{standing.rank} · {standing.className}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        Nível {standing.level} · {standing.studentCount}{' '}
                        {standing.studentCount === 1 ? 'aluno' : 'alunos'}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-mono text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      {standing.avgXpPerStudent} XP/aluno
                    </p>
                    <p className="font-mono text-[10px] text-slate-600 dark:text-slate-300">
                      Total: {standing.totalWeeklyXp} XP
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
