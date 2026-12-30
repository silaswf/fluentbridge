/**
 * @file src/components/student/Progress360Dashboard.tsx
 * @description Painel Progresso 360° do aluno (Ciclo 4 #73): horas de estudo, evolução CEFR por idioma, retenção SM-2/FSRS, WPM médio de fala, histórico de simulados e atalhos de micro-aula 3 min e onboarding 60s.
 * @exports Progress360Dashboard, Progress360DashboardProps
 */
import {
  Award,
  BookOpen,
  Brain,
  Clock,
  Flame,
  GraduationCap,
  Mic,
  Sparkles,
  Timer,
  TrendingUp,
} from 'lucide-react';
import { getLanguageCourseMeta, LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import type { CEFRLevel, LanguageCode, UserProfile } from '../../types/learning';
import { PronunciationTrajectoryChart } from './PronunciationTrajectoryChart';

export interface Progress360DashboardProps {
  user: UserProfile;
  onStartMicroLesson?: () => void;
  onStartOnboarding60s?: () => void;
}

const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

function resolveCefrProgressPercent(level: CEFRLevel | undefined, completedCount: number): number {
  const baseIdx = level ? Math.max(0, CEFR_ORDER.indexOf(level)) : 0;
  const levelBase = (baseIdx / CEFR_ORDER.length) * 100;
  const unitBonus = Math.min(20, Math.round((completedCount / 30) * 20));
  return Math.min(100, Math.round(levelBase + unitBonus));
}

export function Progress360Dashboard({
  user,
  onStartMicroLesson,
  onStartOnboarding60s,
}: Progress360DashboardProps) {
  // Tempo real/estimado de estudo sem inflar com XP sintético
  const totalStudyMinutes =
    user.completedTopicIds.length * 12 + user.todayMinutes;
  const studyHoursLabel = (totalStudyMinutes / 60).toFixed(1);

  // SM-2 / FSRS vocabulary retention (null quando não há cards estudados)
  const totalVocab = user.vocab.length;
  const masteredCount = user.vocab.filter((v) => v.strength === 'mastered').length;
  const mediumCount = user.vocab.filter((v) => v.strength === 'medium').length;
  const weakCount = user.vocab.filter((v) => v.strength === 'weak').length;
  const retentionPercent: number | null =
    totalVocab > 0
      ? Math.round(((masteredCount + mediumCount * 0.6) / totalVocab) * 100)
      : null;
  const srsLabel = (user.srsAlgorithm ?? 'sm2').toUpperCase();

  // Speaking pronunciation average (scoped to activeLanguage — no fabricated WPM)
  const pronHistory = (user.pronunciationHistory ?? []).filter(
    (item) => !item.languageCode || item.languageCode === user.activeLanguage,
  );
  const avgPronScore =
    pronHistory.length > 0
      ? Math.round(
          pronHistory.reduce((acc, item) => acc + item.score, 0) /
            pronHistory.length,
        )
      : null;

  // Active languages with progress
  const studiedCodes = Array.from(
    new Set<LanguageCode>([
      user.activeLanguage,
      ...((Object.keys(user.xpByLanguage ?? {}) as LanguageCode[]) ?? []),
      ...((Object.keys(user.recommendedLevelByLanguage ?? {}) as LanguageCode[]) ?? []),
    ]),
  ).filter((code) => LANGUAGE_COURSES_META.some((m) => m.code === code));

  const examAttempts = [...(user.examAttempts ?? [])].sort((a, b) =>
    b.completedAt.localeCompare(a.completedAt),
  );

  return (
    <div data-testid="progress-360-dashboard" className="space-y-6">
      {/* Top Action Banner: Micro-lesson 3 min & Onboarding 60s */}
      <div className="rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 p-6 text-white shadow-md">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Meu Progresso 360°</span>
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              Visão Completa da Sua Fluência
            </h2>
            <p className="mt-1 text-xs text-blue-100">
              Acompanhe horas de estudo, evolução CEFR por idioma, retenção de memória e histórico de simulados.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {onStartMicroLesson && (
              <button
                type="button"
                data-testid="progress360-microlesson-btn"
                onClick={onStartMicroLesson}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-emerald-600 cursor-pointer"
              >
                <Timer className="h-4 w-4" />
                <span>Micro-aula 3 min</span>
              </button>
            )}
            {onStartOnboarding60s && (
              <button
                type="button"
                data-testid="progress360-onboarding60s-btn"
                onClick={onStartOnboarding60s}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2.5 text-xs font-extrabold text-white ring-1 ring-white/25 transition hover:bg-white/25 cursor-pointer"
              >
                <GraduationCap className="h-4 w-4" />
                <span>Onboarding 60s</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Horas de Estudo</span>
            <Clock className="h-4 w-4 text-blue-600" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {studyHoursLabel}h
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {user.todayMinutes}/{user.dailyGoalMinutes} min hoje · {user.completedTopicIds.length} lições
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Retenção ({srsLabel})</span>
            <Brain className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {retentionPercent !== null ? `${retentionPercent}%` : '—'}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {totalVocab > 0
              ? `${masteredCount} dominadas · ${mediumCount} médias · ${weakCount} fracas`
              : 'Revise palavras para medir sua retenção'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Precisão Speaking</span>
            <Mic className="h-4 w-4 text-rose-600" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {avgPronScore !== null ? (
              <>
                {avgPronScore}
                <span className="text-sm font-bold">%</span>
              </>
            ) : (
              '—'
            )}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {avgPronScore !== null
              ? `Média em ${pronHistory.length} gravação(ões)`
              : 'Grave um áudio para medir'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>Ofensiva &amp; XP</span>
            <Flame className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {user.streakDays}d · {user.xp} XP
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            {user.issuedCertificates.length} certificado(s) emitido(s)
          </p>
        </div>
      </div>

      {/* CEFR Progress per Language + Exam History */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              <TrendingUp className="h-4.5 w-4.5 text-blue-600" />
              <span>Evolução CEFR por Idioma</span>
            </h3>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {studiedCodes.length} idioma(s)
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {studiedCodes.map((code) => {
              const meta = getLanguageCourseMeta(code);
              const langXp =
                user.xpByLanguage?.[code] ??
                (code === user.activeLanguage ? user.xp : 0);
              const langLevel: CEFRLevel =
                user.recommendedLevelByLanguage?.[code] ??
                (code === user.activeLanguage
                  ? (user.recommendedLevel ?? 'A1')
                  : 'A1');
              const langCompleted = (user.completedTopicIds ?? []).filter((id) =>
                id.startsWith(`${code}-`),
              ).length;
              const pct = resolveCefrProgressPercent(langLevel, langCompleted);

              return (
                <div
                  key={code}
                  className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100">
                      <span className="text-base">{meta.flag}</span>
                      <span>{meta.namePt}</span>
                      {code === user.activeLanguage && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                          Ativo
                        </span>
                      )}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        {langXp} XP
                      </span>
                      <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                        CEFR {langLevel}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
              <Award className="h-4.5 w-4.5 text-amber-500" />
              <span>Histórico de Simulados Oficiais</span>
            </h3>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {examAttempts.length} tentativa(s)
            </span>
          </div>

          {examAttempts.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center dark:border-slate-700 dark:bg-slate-800/40">
              <BookOpen className="mx-auto h-6 w-6 text-slate-400" />
              <p className="mt-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Você ainda não concluiu simulados oficiais.
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Acesse &ldquo;Simulados Oficiais&rdquo; no menu para testar seu nível TOEFL, IELTS, DELE ou JLPT.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5 pr-1">
              {examAttempts.slice(0, 10).map((attempt) => {
                const langMeta = getLanguageCourseMeta(attempt.languageCode);
                return (
                  <div
                    key={attempt.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/60"
                  >
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        {langMeta.flag} {attempt.examTypeId.toUpperCase()} ·{' '}
                        {attempt.officialScoreLabel}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {new Date(attempt.completedAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                        attempt.passed
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                      }`}
                    >
                      {attempt.rawPercent}% · {attempt.passed ? 'Aprovado' : 'Em evolução'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* 90-Day Pronunciation Trajectory & Attention Phonemes */}
      <PronunciationTrajectoryChart
        history={pronHistory}
        languageCode={user.activeLanguage}
        highContrastMode={user.highContrastMode}
      />
    </div>
  );
}
