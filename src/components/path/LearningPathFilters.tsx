/**
 * @file src/components/path/LearningPathFilters.tsx
 * @description Barra sticky de filtros CEFR, campo de busca instantânea (Web Worker), download offline de unidades e controle do painel lateral.
 * @exports LearningPathFilters
 */
import { useState } from 'react';
import { Bell, PanelRightClose, PanelRightOpen, Search, X } from 'lucide-react';
import type { CEFRLevel, LanguageCourse, Topic, UserProfile, VocabCard } from '../../types/learning';
import { tUi, type UiLocale } from '../../utils/i18n';
import { downloadNextUnitsOffline } from '../../utils/offlineUnitPack';
import {
  computeRetentionAlerts,
  scheduleNativeRetentionNotifications,
} from '../../utils/retentionNotifications';

const ALL_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];

interface LearningPathFiltersProps {
  activeCourse: LanguageCourse;
  currentUser: UserProfile;
  reviewedSubmissionsCount: number;
  topics: Topic[];
  filteredCount: number;
  moduleGroupsCount: number;
  completedTopicIds: string[];
  vocab: VocabCard[];
  activeDialect: string;
  dueVocabCount?: number;
  selectedLevel: 'ALL' | CEFRLevel;
  searchQuery: string;
  expandAllModules: boolean;
  isRightPanelOpen: boolean;
  downloadingOffline: boolean;
  offlineStatus: string;
  uiLocale: UiLocale;
  onSelectLevel: (level: 'ALL' | CEFRLevel) => void;
  onChangeSearchQuery: (value: string) => void;
  onToggleExpandAll: () => void;
  onToggleRightPanel: () => void;
  onToggleReminder?: () => void;
  onGoToReview?: () => void;
  onSetDownloadingOffline: (loading: boolean) => void;
  onSetOfflineStatus: (status: string) => void;
  onAddOfflineIds: (ids: string[]) => void;
}

export function LearningPathFilters({
  activeCourse,
  currentUser,
  reviewedSubmissionsCount,
  topics,
  filteredCount,
  moduleGroupsCount,
  completedTopicIds,
  vocab,
  activeDialect,
  dueVocabCount,
  selectedLevel,
  searchQuery,
  expandAllModules,
  isRightPanelOpen,
  downloadingOffline,
  offlineStatus,
  uiLocale,
  onSelectLevel,
  onChangeSearchQuery,
  onToggleExpandAll,
  onToggleRightPanel,
  onToggleReminder,
  onGoToReview,
  onSetDownloadingOffline,
  onSetOfflineStatus,
  onAddOfflineIds,
}: LearningPathFiltersProps) {
  const [retentionNoticeMsg, setRetentionNoticeMsg] = useState('');
  const [alertsExpanded, setAlertsExpanded] = useState(false);
  const retentionAlerts = computeRetentionAlerts(
    currentUser,
    reviewedSubmissionsCount,
    undefined,
    dueVocabCount,
  );

  return (
    <>
    <div className="lg:sticky lg:top-0 lg:z-20 -mx-1 rounded-2xl bg-[#F7F9FC]/95 px-2.5 py-2.5 backdrop-blur-xs space-y-2.5 dark:border dark:border-slate-800/80 dark:bg-[#0B1120]/95">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
            {tUi(uiLocale, 'trail.journeyTitle')} {activeCourse.namePt} ({filteredCount} {tUi(uiLocale, 'trail.unitsLabel')})
          </h2>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-600 dark:text-slate-300" />
          <input
            type="text"
            data-testid="learning-path-search-input"
            value={searchQuery}
            onChange={(e) => onChangeSearchQuery(e.target.value)}
            placeholder="Buscar unidade ou vocabulário..."
            className="w-full rounded-xl border border-slate-200 bg-white py-1.5 pr-8 pl-8 text-xs font-medium text-slate-800 placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-300"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearchQuery('')}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-slate-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div
        data-testid="cefr-filter-bar"
        className="flex flex-wrap items-center justify-between gap-2"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {(['ALL', ...ALL_LEVELS] as const).map((lvl) => {
            const lvlTopics = lvl === 'ALL' ? topics : topics.filter((t) => t.level === lvl);
            const done = lvlTopics.filter((t) => completedTopicIds.includes(t.id)).length;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  onSelectLevel(lvl);
                  globalThis.setTimeout(() => {
                    document
                      .querySelector('[data-testid="module-header-card"]')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }, 60);
                }}
                className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {lvl === 'ALL' ? tUi(uiLocale, 'trail.allLevels') : `${lvl} (${done}/${lvlTopics.length})`}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            data-testid="download-offline-pack-btn"
            disabled={downloadingOffline}
            onClick={() => {
              onSetDownloadingOffline(true);
              onSetOfflineStatus('Preparando pacote offline...');
              void downloadNextUnitsOffline(
                topics,
                vocab,
                completedTopicIds,
                activeDialect,
                3,
                (done, total, title) =>
                  onSetOfflineStatus(`Baixando ${done}/${total}: ${title}`),
              ).then(({ cachedTopicIds, audioCount }) => {
                onAddOfflineIds(cachedTopicIds);
                onSetOfflineStatus(
                  `${cachedTopicIds.length} unidades (${audioCount} áudios) salvas offline!`,
                );
                onSetDownloadingOffline(false);
              });
            }}
            className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60 cursor-pointer dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
            title="Baixar próximas 3 unidades para estudo offline"
          >
            <span>{downloadingOffline ? offlineStatus : tUi(uiLocale, 'trail.downloadOffline')}</span>
          </button>
          {moduleGroupsCount > 1 && (
            <button
              type="button"
              data-testid="toggle-all-modules-btn"
              onClick={onToggleExpandAll}
              className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100 cursor-pointer dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
            >
              {expandAllModules ? tUi(uiLocale, 'trail.onlyCurrent') : tUi(uiLocale, 'trail.expandAll')}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleRightPanel}
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            title={isRightPanelOpen ? 'Recolher painel lateral direito' : 'Expandir painel lateral direito'}
          >
            {isRightPanelOpen ? (
              <>
                <PanelRightClose className="h-3.5 w-3.5 text-blue-600 dark:text-blue-300" />
                <span>Recolher painel</span>
              </>
            ) : (
              <>
                <PanelRightOpen className="h-3.5 w-3.5 text-blue-600 dark:text-blue-300" />
                <span>Painel & Ranking</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>

      {retentionAlerts.length > 0 && (
        <div
          data-testid="retention-alerts-card"
          className="rounded-xl border border-indigo-200/70 bg-indigo-50/50 px-3 py-1.5 dark:border-indigo-800/60 dark:bg-indigo-950/40"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-indigo-950 dark:text-indigo-100">
              <Bell className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-300" />
              <span>{retentionAlerts[0].titlePt}</span>
              {retentionAlerts.length > 1 && (
                <button
                  type="button"
                  data-testid="expand-retention-alerts-btn"
                  onClick={() => setAlertsExpanded((v) => !v)}
                  className="inline-flex min-h-6 items-center rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-100 cursor-pointer dark:bg-slate-900 dark:text-indigo-200 dark:ring-indigo-700"
                >
                  {alertsExpanded
                    ? tUi(uiLocale, 'trail.hideAlerts')
                    : `+${retentionAlerts.length - 1} alerta(s) · ${tUi(uiLocale, 'trail.viewAllAlerts')}`}
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const nextEnabled = !currentUser.reminderEnabled;
                  onToggleReminder?.();
                  if (nextEnabled) {
                    void scheduleNativeRetentionNotifications(retentionAlerts).then((r) =>
                      setRetentionNoticeMsg(r.message),
                    );
                  } else {
                    setRetentionNoticeMsg('Lembrete desativado.');
                  }
                }}
                className="inline-flex min-h-7 items-center rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-700 cursor-pointer"
              >
                {onToggleReminder && currentUser.reminderEnabled
                  ? 'Lembrete ON'
                  : 'Ativar lembrete'}
              </button>
            </div>
          </div>
          {(retentionNoticeMsg || alertsExpanded) && (
            <p className="mt-1 text-[11px] text-indigo-900 dark:text-indigo-200">
              {retentionNoticeMsg || retentionAlerts[0].bodyPt}
            </p>
          )}
          {alertsExpanded && retentionAlerts.length > 1 && (
            <ul className="mt-2.5 space-y-1.5 border-t border-indigo-200/70 pt-2">
              {retentionAlerts.slice(1).map((al) => (
                <li
                  key={al.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/80 px-3 py-2 text-[11px] text-indigo-950 dark:bg-slate-900/80 dark:text-indigo-200"
                >
                  <div>
                    <p className="font-bold">{al.titlePt}</p>
                    <p className="text-indigo-800 dark:text-indigo-200">{al.bodyPt}</p>
                  </div>
                  {al.kind === 'srs_due' && onGoToReview && (
                    <button
                      type="button"
                      onClick={onGoToReview}
                      className="inline-flex min-h-6 items-center rounded-lg bg-indigo-600 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-indigo-700 cursor-pointer"
                    >
                      Revisar agora
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );
}
