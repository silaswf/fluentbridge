/**
 * @file src/components/community/NationalLeagueCard.tsx
 * @description Card da Liga Nacional Interescolar (Opt-In): exibe classificação sazonal entre escolas participantes ou explicação respeitosa de isolamento quando desativada.
 * @exports NationalLeagueCard
 */
import { Award, Globe2, Lock, Trophy } from 'lucide-react';
import type { SchoolTenant, UserProfile } from '../../types/learning';
import { buildNationalLeagueStandings } from '../../utils/nationalLeagueEngine';

interface NationalLeagueCardProps {
  schools?: SchoolTenant[];
  users: UserProfile[];
  currentSchoolId: string;
  currentSchoolName?: string;
}

const TROPHY_BADGE: Record<string, string> = {
  'Ouro Nacional': '🥇 Ouro Nacional',
  'Prata Nacional': '🥈 Prata Nacional',
  'Bronze Nacional': '🥉 Bronze Nacional',
};

export function NationalLeagueCard({
  schools = [],
  users,
  currentSchoolId,
  currentSchoolName,
}: NationalLeagueCardProps) {
  const currentSchool = schools.find((s) => s.id === currentSchoolId);
  const isOptedIn = currentSchool?.nationalLeagueOptIn === true;
  const standings = buildNationalLeagueStandings(schools, users, currentSchoolId);

  return (
    <section
      data-testid="national-league-card"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
              isOptedIn
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {isOptedIn ? (
              <>
                <Globe2 className="h-3.5 w-3.5" />
                <span>Liga Nacional Interescolar · Opt-In Ativo</span>
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" />
                <span>Liga Nacional Interescolar · Opt-In Desativado</span>
              </>
            )}
          </span>
          <h3 className="mt-2 font-display text-base font-extrabold text-slate-900">
            Desafios Interescolares Sazonais
          </h3>
        </div>
        {isOptedIn && (
          <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
            <Trophy className="h-3.5 w-3.5" />
            <span>{standings.length} escola(s) na temporada</span>
          </span>
        )}
      </div>

      {!isOptedIn ? (
        <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
          <p className="font-semibold text-slate-800">
            {currentSchoolName ? `${currentSchoolName} mantém` : 'Sua escola mantém'} o ranking 100% isolado por padrão.
          </p>
          <p className="mt-1">
            A Liga Nacional é totalmente opcional (opt-in). Caso a coordenação da escola opte por participar no painel administrativo, apenas médias coletivas semanais e troféus da instituição serão compartilhados — sem expor dados individuais dos alunos.
          </p>
        </div>
      ) : standings.length === 0 ? (
        <p className="mt-3 rounded-2xl bg-slate-50 p-4 text-xs text-slate-600">
          Sua escola ativou a Liga Nacional! Aguardando pontuação semanal para atualizar a tabela sazonal.
        </p>
      ) : (
        <div className="mt-4 space-y-2">
          {standings.map((entry) => (
            <div
              key={entry.schoolId}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${
                entry.isCurrentSchool
                  ? 'border-blue-300 bg-blue-50/70'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-mono text-xs font-extrabold text-slate-800 ring-1 ring-slate-200">
                  #{entry.rank}
                </span>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    {entry.schoolName}
                    {entry.isCurrentSchool && (
                      <span className="ml-2 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        Sua Escola
                      </span>
                    )}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {entry.activeStudentsCount} aluno(s) ativo(s) · {entry.totalXp} XP total
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {entry.trophy && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                    <Award className="h-3 w-3" />
                    <span>{TROPHY_BADGE[entry.trophy] ?? entry.trophy}</span>
                  </span>
                )}
                <div className="text-right">
                  <p className="font-mono text-sm font-extrabold text-blue-700">
                    {entry.weeklyXpAvg} XP/aluno
                  </p>
                  <p className="text-[10px] text-slate-500">
                    {entry.weeklyXpTotal} XP semanal
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
