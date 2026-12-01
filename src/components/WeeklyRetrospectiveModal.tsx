/**
 * @file src/components/WeeklyRetrospectiveModal.tsx
 * @description Modal "Retrospectiva da Semana" com cartões de XP, unidades, vocabulário, minutos, simulados e foco da próxima semana em modo claro e escuro.
 * @exports WeeklyRetrospectiveModal
 */
import { useEffect } from 'react';
import {
  Award,
  BookOpen,
  CalendarRange,
  Clock,
  Flame,
  Minus,
  Target,
  TrendingDown,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import type { LanguageCode, UserProfile } from '../types/learning';
import { buildWeeklyRetrospective } from '../utils/retrospectiveEngine';

interface WeeklyRetrospectiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  languageCode?: LanguageCode;
}

export function WeeklyRetrospectiveModal({
  isOpen,
  onClose,
  user,
  languageCode,
}: WeeklyRetrospectiveModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeLang = languageCode ?? user.activeLanguage;
  const retro = buildWeeklyRetrospective(user, activeLang);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="weekly-retrospective-title"
        data-testid="weekly-retrospective-modal"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
              <CalendarRange className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="weekly-retrospective-title"
                className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100"
              >
                Retrospectiva da Semana
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Resumo de evolução em {activeLang.toUpperCase()} · {user.name}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar retrospectiva"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-3.5 dark:border-indigo-800/70 dark:bg-indigo-950/40">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
              <Zap className="h-3.5 w-3.5" />
              <span>XP na semana</span>
            </div>
            <p className="mt-1 font-mono text-2xl font-black text-indigo-950 dark:text-indigo-100">
              {retro.weeklyXp}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 dark:border-emerald-800/70 dark:bg-emerald-950/40">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <Award className="h-3.5 w-3.5" />
              <span>Unidades concluídas</span>
            </div>
            <p className="mt-1 font-mono text-2xl font-black text-emerald-950 dark:text-emerald-100">
              {retro.completedUnits}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 dark:border-amber-800/70 dark:bg-amber-950/40">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              <span>Minutos estudados</span>
            </div>
            <p className="mt-1 font-mono text-2xl font-black text-amber-950 dark:text-amber-100">
              {retro.studiedMinutes} min
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Vocabulário</span>
            </div>
            <p className="mt-1 font-mono text-lg font-black text-slate-900 dark:text-slate-100">
              {retro.masteredVocab} dominadas
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {retro.reviewedVocab} revisadas no SRS
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              <span>Ofensiva atual</span>
            </div>
            <p className="mt-1 font-mono text-lg font-black text-slate-900 dark:text-slate-100">
              {retro.streakDays} dias
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Consistência semanal
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/70">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {retro.mockExamTrend === 'up' ? (
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : retro.mockExamTrend === 'down' ? (
                <TrendingDown className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
              ) : (
                <Minus className="h-3.5 w-3.5 text-slate-400" />
              )}
              <span>Simulados</span>
            </div>
            <p className="mt-1 font-mono text-lg font-black text-slate-900 dark:text-slate-100">
              {retro.mockExamAverage !== null ? `${retro.mockExamAverage}%` : '—'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {retro.mockExamCount > 0
                ? `${retro.mockExamCount} tentativa(s)`
                : 'Nenhum simulado ainda'}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-violet-200 bg-violet-50/80 p-4 dark:border-violet-800 dark:bg-violet-950/50">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-violet-800 dark:text-violet-300">
            <Target className="h-4 w-4" />
            <span>Foco recomendado para a próxima semana</span>
          </div>
          <p className="mt-1.5 text-sm font-extrabold text-violet-950 dark:text-violet-100">
            {retro.nextWeekFocusTitle}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-violet-800 dark:text-violet-200">
            {retro.nextWeekFocusDetail}
          </p>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 cursor-pointer"
          >
            Fechar resumo
          </button>
        </div>
      </div>
    </div>
  );
}
