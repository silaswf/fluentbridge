/**
 * @file src/components/sidebar/MobileBottomNav.tsx
 * @description Cabeçalho mobile, barra inferior de navegação rápida e gaveta "Mais" com configurações, idioma da interface e sincronização.
 * @exports MobileBottomNav
 */
import { useEffect, useState } from 'react';
import {
  Download,
  Flame,
  Menu,
  RefreshCw,
  Settings,
  ShieldCheck,
  Trophy,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { LegalDocumentType } from '../../data/legalDocuments';
import { LANGUAGE_COURSES_META as LANGUAGE_COURSES } from '../../data/platformDefaults';
import type { LanguageCode, LanguageCourse, UserProfile } from '../../types/learning';
import type { FontScale } from '../../utils/accessibility';
import { tUi, type UiLocale } from '../../utils/i18n';
import { OfflineSyncBadge } from '../OfflineSyncBadge';
import type { NavView } from '../Sidebar';
import { LANGUAGE_BADGE_META } from './LanguageSwitcherModal';
import type { NavItemDescriptor } from './SidebarNavItems';

interface MobileBottomNavProps {
  activeView: NavView;
  onChangeView: (view: NavView) => void;
  user: UserProfile;
  activeCourse: LanguageCourse;
  activeDialectObj: {
    code: string;
    flag: string;
    label: string;
    regionPt: string;
  };
  onChangeLanguage: (code: LanguageCode) => void;
  onCycleMobileDialect: () => void;
  navItems: NavItemDescriptor[];
  ThemeIcon: LucideIcon;
  themeLabel: string;
  onCycleTheme: () => void;
  onOpenDownloadModal?: () => void;
  onOpenUpdateModal?: () => void;
  onOpenPrivacyLgpd?: () => void;
  onOpenLegal?: (doc: LegalDocumentType) => void;
  onOpenSettings?: () => void;
  onOpenBadges?: () => void;
  pendingOutboxCount: number;
  offlineSyncing: boolean;
  offlineLastError: string | null;
  onFlushOutbox?: () => void;
  hasAppUpdate?: boolean;
  latestAppVersion?: string;
  uiLocale: UiLocale;
  onChangeUiLocale?: (loc: UiLocale) => void;
  fontScale: FontScale;
  onChangeFontScale?: (scale: FontScale) => void;
}

export function MobileBottomNav({
  activeView,
  onChangeView,
  user,
  activeCourse,
  activeDialectObj,
  onChangeLanguage,
  onCycleMobileDialect,
  navItems,
  ThemeIcon,
  themeLabel,
  onCycleTheme,
  onOpenDownloadModal,
  onOpenUpdateModal,
  onOpenPrivacyLgpd,
  onOpenLegal,
  onOpenSettings,
  onOpenBadges,
  pendingOutboxCount,
  offlineSyncing,
  offlineLastError,
  onFlushOutbox,
  hasAppUpdate,
  latestAppVersion,
  uiLocale,
  onChangeUiLocale,
  fontScale,
  onChangeFontScale,
}: MobileBottomNavProps) {
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  useEffect(() => {
    if (!mobileMoreOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMoreOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMoreOpen]);

  return (
    <>
      {/* Mobile Top Header */}
      <header className="safe-pt-3 sticky top-0 z-30 flex min-w-0 items-center justify-between gap-1.5 overflow-x-hidden border-b border-slate-200/80 bg-white/95 px-2.5 pb-2.5 backdrop-blur-sm sm:px-3 lg:hidden dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex min-w-0 shrink items-center gap-1.5 sm:gap-2">
          <div
            className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white min-[380px]:flex sm:h-8 sm:w-8 sm:text-xs"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <select
            value={activeCourse.code}
            onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
            className="max-w-[108px] min-w-0 truncate rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1 text-xs font-bold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:max-w-[122px] sm:px-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            aria-label="Selecionar idioma"
          >
            {LANGUAGE_COURSES.map((c) => {
              const badge = LANGUAGE_BADGE_META[c.code]?.symbol ?? c.code.toUpperCase();
              return (
                <option key={c.code} value={c.code}>
                  {badge} · {c.namePt}
                </option>
              );
            })}
          </select>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          {activeDialectObj && (
            <button
              type="button"
              onClick={onCycleMobileDialect}
              className="rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1 text-[11px] font-semibold text-slate-700 sm:px-2"
            >
              {activeDialectObj.flag}
            </button>
          )}
          <span className="inline-flex items-center gap-0.5 rounded-full bg-orange-50 px-1.5 py-1 text-[10px] font-bold text-orange-600 sm:gap-1 sm:px-2 sm:text-[11px]">
            <Flame className="h-3 w-3" />
            {user.streakDays}
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-blue-50 px-1.5 py-1 text-[10px] font-bold text-blue-700 sm:gap-1 sm:px-2 sm:text-[11px]">
            <Zap className="h-3 w-3" />
            {user.xp}
          </span>
          <button
            type="button"
            onClick={onCycleTheme}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500"
            title={`Tema: ${themeLabel}`}
            aria-label="Alternar tema"
          >
            <ThemeIcon className="h-3.5 w-3.5" />
          </button>
          {onOpenSettings && (
            <button
              type="button"
              data-testid="open-settings-btn-mobile"
              onClick={onOpenSettings}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600"
              title={tUi(uiLocale, 'nav.settings')}
              aria-label={tUi(uiLocale, 'nav.settings')}
            >
              <Settings className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Mobile Bottom Tab Bar (4 hábitos principais incl. Revisão + Menu Mais) */}
      <nav
        className="safe-pb-nav fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-1 pt-1.5 backdrop-blur-sm lg:hidden"
        aria-label="Navegação mobile"
      >
        {navItems
          .filter((item) => ['learn', 'review', 'tutor', 'exams'].includes(item.id))
          .map(({ id, shortLabel, Icon, badge }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                type="button"
                data-testid={`mobile-nav-${id}`}
                onClick={() => {
                  setMobileMoreOpen(false);
                  onChangeView(id);
                }}
                className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
                  active ? 'text-blue-600' : 'text-slate-500'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span className="truncate">{shortLabel}</span>
                {badge !== undefined && (
                  <span className="absolute top-0.5 right-2 rounded-full bg-amber-500 px-1 text-[9px] font-bold text-white">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        <button
          type="button"
          data-testid="mobile-more-trigger"
          onClick={() => setMobileMoreOpen((v) => !v)}
          className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-semibold ${
            mobileMoreOpen || ['community', 'live', 'immersion', 'tips', 'certificates', 'teacher', 'admin'].includes(activeView)
              ? 'text-blue-600'
              : 'text-slate-500'
          }`}
        >
          {mobileMoreOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          <span className="truncate">{tUi(uiLocale, 'nav.more')}</span>
        </button>
      </nav>

      {mobileMoreOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-slate-950/50 backdrop-blur-2xs lg:hidden"
          onClick={() => setMobileMoreOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={tUi(uiLocale, 'nav.moreModules')}
            data-testid="mobile-more-sheet"
            className="safe-bottom max-h-[85vh] w-full overflow-y-auto rounded-t-3xl border-t border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {tUi(uiLocale, 'nav.moreModules')}
              </p>
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setMobileMoreOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {navItems
                .filter((item) => !['learn', 'review', 'tutor', 'exams'].includes(item.id))
                .map(({ id, label, Icon, badge }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onChangeView(id);
                      setMobileMoreOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      activeView === id
                        ? 'border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </span>
                    {badge !== undefined && (
                      <span className="rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] text-white">
                        {badge}
                      </span>
                    )}
                  </button>
                ))}
            </div>

            {/* Seção de largura total (fora do grid de 2 colunas) */}
            <div className="mt-4 space-y-2.5 border-t border-slate-200/80 pt-4">
              <OfflineSyncBadge
                pendingCount={pendingOutboxCount}
                isSyncing={offlineSyncing}
                lastError={offlineLastError}
                onSyncNow={onFlushOutbox}
                className="w-full justify-between"
              />
              {onOpenBadges && (
                <button
                  type="button"
                  data-testid="open-badges-btn-mobile"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    onOpenBadges();
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-bold text-amber-900"
                >
                  <span className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-amber-600" />
                    <span>Conquistas &amp; Medalhas</span>
                  </span>
                </button>
              )}
              {onOpenSettings && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    onOpenSettings();
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <Settings className="h-4 w-4 text-blue-600" />
                    <span>{tUi(uiLocale, 'settings.title')}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {activeDialectObj.flag} {activeDialectObj.label}
                  </span>
                </button>
              )}

              {(onChangeUiLocale || onChangeFontScale) && (
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 space-y-2">
                  {onChangeUiLocale && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-600">
                        {tUi(uiLocale, 'a11y.uiLang')}
                      </span>
                      <div className="flex gap-1">
                        {(['pt', 'en', 'es'] as const).map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => onChangeUiLocale(loc)}
                            className={`rounded-md px-2.5 py-1 text-[10px] font-bold uppercase cursor-pointer ${
                              uiLocale === loc
                                ? 'bg-blue-600 text-white'
                                : 'bg-white text-slate-600 ring-1 ring-slate-200'
                            }`}
                          >
                            {loc}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {onChangeFontScale && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-600">
                        {tUi(uiLocale, 'a11y.fontScale')}
                      </span>
                      <div className="flex gap-1">
                        {(
                          [
                            { id: 'sm', label: 'A-' },
                            { id: 'md', label: 'A' },
                            { id: 'lg', label: 'A+' },
                            { id: 'xl', label: 'A++' },
                          ] as const
                        ).map((sc) => (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={() => onChangeFontScale(sc.id)}
                            className={`rounded-md px-2 py-1 text-[10px] font-bold cursor-pointer ${
                              fontScale === sc.id
                                ? 'bg-slate-900 text-white'
                                : 'bg-white text-slate-600 ring-1 ring-slate-200'
                            }`}
                          >
                            {sc.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                {onOpenUpdateModal && (
                  <button
                    type="button"
                    data-testid="mobile-update-app-btn"
                    onClick={() => {
                      setMobileMoreOpen(false);
                      onOpenUpdateModal();
                    }}
                    className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-bold text-emerald-800"
                  >
                    <span className="flex items-center gap-2">
                      <RefreshCw className="h-4 w-4" />
                      <span>{tUi(uiLocale, 'nav.updateApp')}</span>
                    </span>
                    {hasAppUpdate && latestAppVersion && (
                      <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] text-white">
                        v{latestAppVersion}
                      </span>
                    )}
                  </button>
                )}

                {onOpenPrivacyLgpd && (
                  <button
                    type="button"
                    data-testid="mobile-privacy-lgpd-btn"
                    onClick={() => {
                      setMobileMoreOpen(false);
                      onOpenPrivacyLgpd();
                    }}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-700"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>{tUi(uiLocale, 'settings.lgpd')}</span>
                  </button>
                )}
              </div>

              {pendingOutboxCount > 0 && onFlushOutbox && (
                <button
                  type="button"
                  data-testid="mobile-flush-outbox-btn"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    onFlushOutbox();
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs font-bold text-amber-800"
                >
                  <span>{tUi(uiLocale, 'settings.syncOffline')}</span>
                  <span className="rounded-full bg-amber-600 px-2 py-0.5 font-mono text-[10px] text-white">
                    {pendingOutboxCount}
                  </span>
                </button>
              )}

              {onOpenDownloadModal && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMoreOpen(false);
                    onOpenDownloadModal();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-bold text-blue-700"
                >
                  <Download className="h-4 w-4" />
                  <span>{tUi(uiLocale, 'nav.downloadApp')}</span>
                </button>
              )}

              <div className="flex items-center justify-center gap-3 pt-1 text-[11px] text-slate-600 dark:text-slate-300">
                <a
                  href="./privacidade.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="mobile-privacy-link"
                  onClick={(e) => {
                    if (onOpenLegal) {
                      e.preventDefault();
                      setMobileMoreOpen(false);
                      onOpenLegal('privacy');
                    }
                  }}
                  className="inline-flex min-h-[24px] items-center font-semibold underline-offset-2 hover:text-blue-700 hover:underline dark:hover:text-blue-300"
                >
                  Política de Privacidade
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="./termos.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="mobile-terms-link"
                  onClick={(e) => {
                    if (onOpenLegal) {
                      e.preventDefault();
                      setMobileMoreOpen(false);
                      onOpenLegal('terms');
                    }
                  }}
                  className="inline-flex min-h-[24px] items-center font-semibold underline-offset-2 hover:text-blue-700 hover:underline dark:hover:text-blue-300"
                >
                  Termos de Serviço
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
