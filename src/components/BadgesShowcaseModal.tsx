/**
 * @file src/components/BadgesShowcaseModal.tsx
 * @description Modal acessível de Galeria de Conquistas com filtro Todas/Desbloqueadas, barras de progresso por medalha e download de cartão PNG white-label.
 * @exports BadgesShowcaseModal, BadgesShowcaseModalProps
 */
import { useEffect, useMemo, useState } from 'react';
import { Award, Download, Lock, X } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import type { UserProfile } from '../types/learning';
import {
  computeUserBadges,
  renderBadgeShareCardPng,
  type BadgeTier,
  type UserBadge,
} from '../utils/badgesEngine';

export interface BadgesShowcaseModalProps {
  user: UserProfile;
  schoolName?: string;
  primaryColor?: string;
  onClose: () => void;
}

const TIER_STYLES: Record<BadgeTier, { label: string; pill: string }> = {
  bronze: {
    label: 'Bronze',
    pill: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  silver: {
    label: 'Prata',
    pill: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  gold: {
    label: 'Ouro',
    pill: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  },
  platinum: {
    label: 'Platina',
    pill: 'bg-violet-100 text-violet-800 border-violet-300',
  },
};

export function BadgesShowcaseModal({
  user,
  schoolName = 'FluentBridge Academy',
  primaryColor = '#4f46e5',
  onClose,
}: BadgesShowcaseModalProps) {
  const [filter, setFilter] = useState<'all' | 'unlocked'>('all');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const badges = useMemo(() => computeUserBadges(user), [user]);
  const unlockedCount = useMemo(
    () => badges.filter((b) => b.unlocked).length,
    [badges],
  );
  const visibleBadges = useMemo(
    () => (filter === 'unlocked' ? badges.filter((b) => b.unlocked) : badges),
    [badges, filter],
  );

  const handleDownloadCard = (badge: UserBadge) => {
    const dataUrl = renderBadgeShareCardPng({
      userName: user.name,
      schoolName,
      badgeTitle: badge.title,
      badgeSubtitle: badge.subtitle,
      xp: user.xp,
      streakDays: user.streakDays,
      primaryColor,
    });

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `conquista-${badge.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const { dialogRef, dialogProps } = useAccessibleModal({ open: true, onClose });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      data-testid="badges-showcase-modal"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-labelledby="badges-showcase-title"
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="badges-showcase-title"
                className="text-lg font-extrabold text-slate-900"
              >
                Galeria de Conquistas
              </h2>
              <p className="text-xs font-medium text-slate-500">
                {unlockedCount} de {badges.length} medalhas desbloqueadas
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Filtrar conquistas"
              className="flex items-center gap-1 rounded-xl bg-slate-100 p-1"
            >
              <button
                type="button"
                onClick={() => setFilter('all')}
                aria-pressed={filter === 'all'}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  filter === 'all'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Todas ({badges.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter('unlocked')}
                aria-pressed={filter === 'unlocked'}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
                  filter === 'unlocked'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Desbloqueadas ({unlockedCount})
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar galeria de conquistas"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {visibleBadges.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm font-bold text-slate-700">
                Nenhuma conquista desbloqueada ainda.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Conclua sua primeira lição ou mantenha uma ofensiva para liberar medalhas!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleBadges.map((badge) => {
                const pct = Math.min(
                  100,
                  Math.round((badge.progress / Math.max(1, badge.target)) * 100),
                );
                const tierStyle = TIER_STYLES[badge.tier];

                return (
                  <article
                    key={badge.id}
                    className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                      badge.unlocked
                        ? 'border-indigo-200 bg-white shadow-2xs'
                        : 'border-slate-200 bg-slate-50/70 opacity-85'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span
                          aria-hidden="true"
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl text-2xl ${
                            badge.unlocked
                              ? 'bg-indigo-50 ring-1 ring-indigo-200'
                              : 'bg-slate-200/70 grayscale'
                          }`}
                        >
                          {badge.icon}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold uppercase ${tierStyle.pill}`}
                        >
                          {!badge.unlocked && <Lock className="h-2.5 w-2.5" />}
                          {tierStyle.label}
                        </span>
                      </div>

                      <h3 className="mt-3 text-sm font-extrabold text-slate-900">
                        {badge.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {badge.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      <div>
                        <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-slate-500">
                          <span>Progresso</span>
                          <span>
                            {badge.progress}/{badge.target}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full transition-all ${
                              badge.unlocked
                                ? 'bg-emerald-500'
                                : 'bg-indigo-400'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      {badge.unlocked && (
                        <button
                          type="button"
                          onClick={() => handleDownloadCard(badge)}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-indigo-700 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Baixar Cartão PNG</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
