/**
 * @file src/components/Sidebar.tsx
 * @description Navegação lateral responsiva e barra mobile inferior com seletor de 17 idiomas, badges de XP/ofensiva e acesso a todos os módulos.
 * @exports NavView, Sidebar
 */
import { useState } from 'react';
import {
  Award,
  Bot,
  BrainCircuit,
  CalendarRange,
  Compass,
  FileCheck2,
  Flame,
  GraduationCap,
  Headphones,
  Keyboard,
  Languages,
  Lightbulb,
  LogOut,
  Monitor,
  Moon,
  Newspaper,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShieldAlert,
  Snowflake,
  Sparkles,
  Sun,
  Trophy,
  User,
  Users,
  Video,
  Zap,
} from 'lucide-react';
import { isMasterAdminEmail } from '../config/appConfig';
import { SPECIALIZED_UNITS_PER_LANGUAGE } from '../data/specializedTracks/constants';
import type { LegalDocumentType } from '../data/legalDocuments';
import type { LanguageCode, LanguageCourse, UserProfile } from '../types/learning';
import type { ThemeMode } from '../utils/theme';
import type { FontScale } from '../utils/accessibility';
import { getAccentDisplayMeta } from '../utils/accentPreference';
import { tUi, type UiLocale } from '../utils/i18n';
import { OfflineSyncBadge } from './OfflineSyncBadge';
import { AccentBadge } from './common/AccentBadge';
import { PomodoroFocusWidget } from './PomodoroFocusWidget';
import { LanguageSwitcherModal } from './sidebar/LanguageSwitcherModal';
import { MobileBottomNav } from './sidebar/MobileBottomNav';
import { SidebarNavItems, type NavItemDescriptor } from './sidebar/SidebarNavItems';

export type NavView =
  | 'learn'
  | 'tracks'
  | 'tutor'
  | 'translator'
  | 'review'
  | 'exams'
  | 'community'
  | 'live'
  | 'immersion'
  | 'news'
  | 'tips'
  | 'certificates'
  | 'student_area'
  | 'teacher'
  | 'admin';

interface SidebarProps {
  activeView: NavView;
  onChangeView: (view: NavView) => void;
  schoolName: string;
  teacherName: string;
  user: UserProfile;
  activeCourse: LanguageCourse;
  activeDialect: string;
  topicsCount: number;
  vocabCount: number;
  classNameLabel?: string;
  onChangeLanguage: (code: LanguageCode) => void;
  onChangeDialect: (dialectCode: string) => void;
  dueVocabCount: number;
  pendingSubmissionsCount: number;
  themeMode: ThemeMode;
  onCycleTheme: () => void;
  onOpenDownloadModal?: () => void;
  onOpenUpdateModal?: () => void;
  onOpenPrivacyLgpd?: () => void;
  onOpenLegal?: (doc: LegalDocumentType) => void;
  onOpenSettings?: () => void;
  onOpenBadges?: () => void;
  onOpenRetrospective?: () => void;
  onOpenShortcuts?: () => void;
  pendingOutboxCount?: number;
  offlineSyncing?: boolean;
  offlineLastError?: string | null;
  onFlushOutbox?: () => void;
  hasAppUpdate?: boolean;
  latestAppVersion?: string;
  uiLocale?: UiLocale;
  onChangeUiLocale?: (loc: UiLocale) => void;
  fontScale?: FontScale;
  onChangeFontScale?: (scale: FontScale) => void;
  onLogout: () => void;
}

export function Sidebar({
  activeView,
  onChangeView,
  schoolName,
  teacherName,
  user,
  activeCourse,
  activeDialect,
  topicsCount,
  vocabCount,
  classNameLabel,
  onChangeLanguage,
  onChangeDialect,
  dueVocabCount,
  pendingSubmissionsCount,
  themeMode,
  onCycleTheme,
  onOpenDownloadModal,
  onOpenUpdateModal,
  onOpenPrivacyLgpd,
  onOpenLegal,
  onOpenSettings,
  onOpenBadges,
  onOpenRetrospective,
  onOpenShortcuts,
  pendingOutboxCount = 0,
  offlineSyncing = false,
  offlineLastError = null,
  onFlushOutbox,
  hasAppUpdate,
  latestAppVersion,
  uiLocale = 'pt',
  onChangeUiLocale,
  fontScale = 'md',
  onChangeFontScale,
  onLogout,
}: SidebarProps) {
  const ThemeIcon =
    themeMode === 'dark' ? Moon : themeMode === 'system' ? Monitor : Sun;
  const themeLabel =
    themeMode === 'dark' ? 'Escuro' : themeMode === 'system' ? 'Auto' : 'Claro';

  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('fluentbridge_sidebar_collapsed') === '1';
  });

  const toggleCollapsed = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('fluentbridge_sidebar_collapsed', next ? '1' : '0');
      }
      return next;
    });
  };

  const isMaster =
    Boolean(user.isMasterAdmin) || isMasterAdminEmail(user.email);

  const navItems: NavItemDescriptor[] = [
    {
      id: 'learn',
      label: `${tUi(uiLocale, 'nav.learn')} (${topicsCount})`,
      shortLabel: uiLocale === 'pt' ? 'Trilha' : tUi(uiLocale, 'nav.learn'),
      Icon: Compass,
    },
    {
      id: 'tracks',
      label: `Trilhas Especializadas (${SPECIALIZED_UNITS_PER_LANGUAGE})`,
      shortLabel: 'Trilhas Pro',
      Icon: Sparkles,
    },
    {
      id: 'tutor',
      label: tUi(uiLocale, 'nav.tutor'),
      shortLabel: uiLocale === 'pt' ? 'Tutor IA' : 'AI Tutor',
      Icon: Bot,
    },
    {
      id: 'review',
      label: `${tUi(uiLocale, 'nav.review')} (${vocabCount})`,
      shortLabel: uiLocale === 'pt' ? 'Revisão' : 'Review',
      Icon: BrainCircuit,
      badge: dueVocabCount > 0 ? dueVocabCount : undefined,
      badgeColor: 'bg-indigo-100 text-indigo-700',
    },
    {
      id: 'exams',
      label: tUi(uiLocale, 'nav.exams'),
      shortLabel: uiLocale === 'pt' ? 'Simulados' : 'Exams',
      Icon: FileCheck2,
    },
    {
      id: 'community',
      label: tUi(uiLocale, 'nav.community'),
      shortLabel: 'Comunidade',
      Icon: Users,
    },
    {
      id: 'live',
      label: tUi(uiLocale, 'nav.live'),
      shortLabel: 'Ao Vivo',
      Icon: Video,
    },
    {
      id: 'immersion',
      label: tUi(uiLocale, 'nav.immersion'),
      shortLabel: 'Imersão',
      Icon: Headphones,
    },
    {
      id: 'news',
      label: uiLocale === 'pt' ? 'Jornal Diário' : 'Daily News',
      shortLabel: 'Jornal',
      Icon: Newspaper,
    },
    {
      id: 'tips',
      label: tUi(uiLocale, 'nav.tips'),
      shortLabel: 'Guias',
      Icon: Lightbulb,
    },
    {
      id: 'translator',
      label: tUi(uiLocale, 'nav.translator'),
      shortLabel: tUi(uiLocale, 'nav.translator'),
      Icon: Languages,
    },
    {
      id: 'certificates',
      label: tUi(uiLocale, 'nav.certificates'),
      shortLabel: 'Certs',
      Icon: Award,
      badge:
        user.issuedCertificates.length > 0
          ? user.issuedCertificates.length
          : undefined,
      badgeColor: 'bg-emerald-100 text-emerald-700',
    },
    ...(user.role === 'student'
      ? [
          {
            id: 'student_area' as NavView,
            label: 'Área do Aluno',
            shortLabel: 'Meu Perfil',
            Icon: User,
          },
        ]
      : []),
    ...(user.role === 'teacher'
      ? [
          {
            id: 'teacher' as NavView,
            label: tUi(uiLocale, 'nav.teacher'),
            shortLabel: 'Professor',
            Icon: GraduationCap,
            badge:
              pendingSubmissionsCount > 0 ? pendingSubmissionsCount : undefined,
            badgeColor: 'bg-amber-100 text-amber-800',
          },
        ]
      : []),
    ...(isMaster
      ? [
          {
            id: 'admin' as NavView,
            label: tUi(uiLocale, 'nav.admin'),
            shortLabel: 'Admin',
            Icon: ShieldAlert,
          },
        ]
      : []),
  ];

  const cycleMobileDialect = () => {
    if (activeCourse.dialects.length < 2) return;
    const idx = activeCourse.dialects.findIndex((d) => d.code === activeDialect);
    const next = activeCourse.dialects[(idx + 1) % activeCourse.dialects.length];
    onChangeDialect(next.code);
  };

  const activeDialectMeta = getAccentDisplayMeta(activeCourse.code, activeDialect);
  const activeDialectObj = {
    code: activeDialectMeta.code,
    flag: activeDialectMeta.flag,
    label: activeDialectMeta.shortLabel,
    regionPt: activeDialectMeta.regionPt,
  };

  return (
    <>
      {/* Desktop Left Sidebar (UX-07: compactada para caber sem scroll em 1440×900) */}
      <aside
        className={`hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:border-r lg:border-slate-200/80 lg:bg-white lg:py-3 transition-all duration-200 ${
          isCollapsed ? 'lg:w-20 lg:px-2' : 'lg:w-68 lg:px-3.5'
        }`}
      >
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between gap-2 px-0.5'}`}>
          {!isCollapsed && (
            <div className="flex min-w-0 items-center gap-2">
              <img
                src="./icons/icon-192.png"
                alt={schoolName}
                className="h-8 w-8 shrink-0 rounded-lg object-cover shadow-sm shadow-blue-600/25"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-extrabold tracking-tight text-slate-900">
                  {schoolName}
                </p>
                <p className="truncate text-[10px] font-medium text-slate-500">
                  {teacherName} · Multi-Idiomas
                </p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={toggleCollapsed}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 cursor-pointer"
            title={isCollapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
            aria-label={isCollapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
          >
            {isCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Multi-Language Course Switcher (Collapsible Dropdown) */}
        {!isCollapsed && (
          <LanguageSwitcherModal
            activeCourse={activeCourse}
            onChangeLanguage={onChangeLanguage}
          />
        )}

        {/* Logged-in User Card + Compact Streak/XP Strip */}
        {!isCollapsed && (
          <div className="mt-2 rounded-xl border border-slate-200/90 bg-slate-50/70 p-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: user.avatarColor }}
                >
                  {user.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-bold leading-tight text-slate-900">
                    {user.name}
                  </p>
                  <p className="truncate text-[10px] font-medium text-slate-500">
                    {isMaster
                      ? 'Admin Mestre'
                      : user.isSchoolAdmin
                        ? 'Coordenador(a)'
                        : user.role === 'teacher'
                          ? 'Professor(a)'
                          : classNameLabel ?? 'Aluno(a)'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                title="Trocar conta / Sair"
                aria-label="Trocar conta ou sair"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-1.5 text-[11px]">
              <span className="inline-flex items-center gap-1 font-mono font-bold text-slate-800">
                <Flame className="h-3.5 w-3.5 text-orange-500" />
                <span>{user.streakDays}d</span>
                <span
                  title="Proteções de Ofensiva (Streak Freeze)"
                  className="ml-1 inline-flex items-center gap-0.5 text-[10px] font-semibold text-sky-700"
                >
                  <Snowflake className="h-2.5 w-2.5" />
                  {user.streakFreezes ?? 1}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono font-bold text-blue-700">
                <Zap className="h-3.5 w-3.5 text-blue-600" />
                <span>{user.xp} XP</span>
              </span>
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <SidebarNavItems
          navItems={navItems}
          activeView={activeView}
          isCollapsed={isCollapsed}
          onChangeView={onChangeView}
        />

        {/* Compact Settings & Quick Theme Footer */}
        {!isCollapsed ? (
          <div className="mt-2 space-y-1.5 border-t border-slate-200/70 pt-2.5">
            <OfflineSyncBadge
              pendingCount={pendingOutboxCount}
              isSyncing={offlineSyncing}
              lastError={offlineLastError}
              onSyncNow={onFlushOutbox}
              className="w-full justify-between"
            />
            <PomodoroFocusWidget />
            {(onOpenRetrospective || onOpenShortcuts || onOpenBadges) && (
              <div className="grid grid-cols-3 gap-1">
                {onOpenRetrospective && (
                  <button
                    type="button"
                    data-testid="open-retrospective-btn"
                    onClick={onOpenRetrospective}
                    title="Resumo Semanal"
                    className="flex items-center justify-center gap-1 rounded-lg border border-indigo-200/80 bg-indigo-50/80 px-1.5 py-1.5 text-[10px] font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 cursor-pointer"
                  >
                    <CalendarRange className="h-3 w-3 shrink-0" />
                    <span className="truncate">Resumo</span>
                  </button>
                )}
                {onOpenShortcuts && (
                  <button
                    type="button"
                    data-testid="open-shortcuts-btn"
                    onClick={onOpenShortcuts}
                    title="Atalhos de teclado (?)"
                    className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1.5 text-[10px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                  >
                    <Keyboard className="h-3 w-3 shrink-0" />
                    <span className="truncate">Atalhos</span>
                  </button>
                )}
                {onOpenBadges && (
                  <button
                    type="button"
                    data-testid="open-badges-btn"
                    onClick={onOpenBadges}
                    title="Conquistas & Medalhas"
                    className="flex items-center justify-center gap-1 rounded-lg border border-amber-200/80 bg-amber-50/80 px-1.5 py-1.5 text-[10px] font-bold text-amber-900 hover:bg-amber-100 cursor-pointer"
                  >
                    <Trophy className="h-3 w-3 shrink-0 text-amber-600" />
                    <span className="truncate">Medalhas</span>
                  </button>
                )}
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="open-settings-btn"
                onClick={onOpenSettings}
                className="flex min-w-0 flex-1 items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 px-2.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <Settings className="h-3.5 w-3.5 shrink-0 text-blue-600" />
                  <span className="truncate">{tUi(uiLocale, 'nav.settings')}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  <AccentBadge
                    label={activeDialectObj.label}
                    regionPt={activeDialectObj.regionPt}
                  />
                  {(hasAppUpdate || pendingOutboxCount > 0) && (
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={onCycleTheme}
                title={`Tema: ${themeLabel}`}
                aria-label={`Tema: ${themeLabel}`}
                className="flex h-[34px] shrink-0 items-center gap-1 rounded-xl border border-slate-200/80 bg-white px-2 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ThemeIcon className="h-3.5 w-3.5 text-blue-600" />
                <span className="hidden xl:inline">{themeLabel}</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
              <a
                href="./privacidade.html"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="sidebar-privacy-link"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('privacy');
                  }
                }}
                className="font-semibold text-slate-600 underline-offset-2 hover:text-blue-700 hover:underline dark:text-slate-300 dark:hover:text-blue-300"
              >
                Privacidade
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="./termos.html"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="sidebar-terms-link"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }
                }}
                className="font-semibold text-slate-600 underline-offset-2 hover:text-blue-700 hover:underline dark:text-slate-300 dark:hover:text-blue-300"
              >
                Termos
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center gap-2 border-t border-slate-200/70 pt-4">
            <button
              type="button"
              data-testid="open-settings-btn"
              onClick={onOpenSettings}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer"
              title={tUi(uiLocale, 'nav.settings')}
            >
              <Settings className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onCycleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 cursor-pointer"
              title={`Tema: ${themeLabel}`}
            >
              <ThemeIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:text-rose-600 cursor-pointer"
              title="Sair"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>

      <MobileBottomNav
        activeView={activeView}
        onChangeView={onChangeView}
        user={user}
        activeCourse={activeCourse}
        activeDialectObj={activeDialectObj}
        onChangeLanguage={onChangeLanguage}
        onCycleMobileDialect={cycleMobileDialect}
        navItems={navItems}
        ThemeIcon={ThemeIcon}
        themeLabel={themeLabel}
        onCycleTheme={onCycleTheme}
        onOpenDownloadModal={onOpenDownloadModal}
        onOpenUpdateModal={onOpenUpdateModal}
        onOpenPrivacyLgpd={onOpenPrivacyLgpd}
        onOpenLegal={onOpenLegal}
        onOpenSettings={onOpenSettings}
        onOpenBadges={onOpenBadges}
        pendingOutboxCount={pendingOutboxCount}
        offlineSyncing={offlineSyncing}
        offlineLastError={offlineLastError}
        onFlushOutbox={onFlushOutbox}
        hasAppUpdate={hasAppUpdate}
        latestAppVersion={latestAppVersion}
        uiLocale={uiLocale}
        onChangeUiLocale={onChangeUiLocale}
        fontScale={fontScale}
        onChangeFontScale={onChangeFontScale}
      />
    </>
  );
}
