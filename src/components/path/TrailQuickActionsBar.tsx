/**
 * @file src/components/path/TrailQuickActionsBar.tsx
 * @description Barra compacta de ações rápidas da Trilha de Aprendizado: Revisão Express 5 min, Trilhas Pro e filtros recolhíveis por foco/tag.
 * @exports TrailQuickActionsBar, TrailTrackFilter
 */
import { useState } from 'react';
import { ChevronDown, ChevronUp, SlidersHorizontal, Sparkles, Zap } from 'lucide-react';
import type { TrackTag } from '../../types/learning';

export type TrailTrackFilter = 'ALL' | Exclude<TrackTag, 'daily'>;

interface TrailQuickActionsBarProps {
  dueCount: number;
  streakFreezes?: number;
  selectedTrack: TrailTrackFilter;
  schoolName?: string;
  onSelectTrack: (track: TrailTrackFilter) => void;
  onOpenExpressReview: () => void;
  onOpenSpecializedTracks?: () => void;
}

const TRACK_FILTERS: Array<{ id: TrailTrackFilter; label: string }> = [
  { id: 'ALL', label: 'Todos' },
  { id: 'travel', label: 'Viagem' },
  { id: 'business', label: 'Negócios' },
  { id: 'exam', label: 'Exames' },
  { id: 'career', label: 'Carreira' },
];

export function TrailQuickActionsBar({
  dueCount,
  selectedTrack,
  onSelectTrack,
  onOpenExpressReview,
  onOpenSpecializedTracks,
}: TrailQuickActionsBarProps) {
  const [filtersOpen, setFiltersOpen] = useState(selectedTrack !== 'ALL');

  return (
    <div className="space-y-2 rounded-2xl border border-slate-200 bg-white/95 px-3 py-2 shadow-2xs dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            data-testid="express-review-btn"
            onClick={onOpenExpressReview}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 text-xs font-extrabold text-white shadow-2xs transition hover:brightness-105 cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Revisão Express 5 min</span>
            {dueCount > 0 && (
              <span className="ml-0.5 rounded-full bg-white/25 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                {dueCount}
              </span>
            )}
          </button>

          {onOpenSpecializedTracks && (
            <button
              type="button"
              data-testid="open-specialized-tracks-btn"
              onClick={onOpenSpecializedTracks}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-extrabold text-indigo-800 transition hover:bg-indigo-100 cursor-pointer dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-300" />
              <span>Trilhas Pro</span>
            </button>
          )}
        </div>

        <button
          type="button"
          data-testid="track-filters-toggle-btn"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>
            Foco{selectedTrack !== 'ALL' ? `: ${TRACK_FILTERS.find((t) => t.id === selectedTrack)?.label}` : ''}
          </span>
          {filtersOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {filtersOpen && (
        <div
          data-testid="track-tag-filter-bar"
          className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
        >
          {TRACK_FILTERS.map((tag) => {
            const active = selectedTrack === tag.id;
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => onSelectTrack(tag.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-2xs dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tag.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
