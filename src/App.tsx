/**
 * @file src/App.tsx
 * @description Orquestrador raiz do FluentBridge: compõe hooks de sessão, fluxo de aprendizagem, professor, admin, comunidade, atalhos e renderiza AppMainView e AppModalsLayer com lazy-loading.
 * @exports App
 */
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  DEFAULT_BACKEND_API_URL,
  getEffectiveGeminiKey,
  getEffectiveSupabaseConfig,
  isMasterAdminEmail,
} from './config/appConfig';
import { flushAnonymizedCohortSummary } from './utils/productAnalytics';
import { parseLtiLaunchFromUrl } from './utils/ltiEngine';
import {
  DEFAULT_PLATFORM_STATE,
  getActiveDialectMeta as getActiveDialect,
  getLanguageCourseMeta as getLanguageCourse,
} from './data/platformDefaults';
import {
  getCachedCourseData,
  loadLanguageCourseData,
  type LoadedCourseBundle,
} from './data/courseLoader';
import type { LegalDocumentType } from './data/legalDocuments';
import { PlatformPreferencesProvider } from './contexts/PlatformPreferencesContext';
import { AppDownloadGateway } from './components/AppDownloadGateway';
import { AppMainView } from './components/app/AppMainView';
import { AppModalsLayer } from './components/app/AppModalsLayer';
import { Sidebar, type NavView } from './components/Sidebar';
import type { TeacherTab } from './components/TeacherStudio';
import type { TrailCheckpointTarget } from './components/TrailCheckpointModal';
import { ViewSkeleton } from './components/ViewSkeleton';
import { useAdminHandlers } from './hooks/useAdminHandlers';
import { useAppPreferences } from './hooks/useAppPreferences';
import { useAuthSession } from './hooks/useAuthSession';
import { useCloudSyncController } from './hooks/useCloudSyncController';
import { useCommunityHandlers } from './hooks/useCommunityHandlers';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { useLearningFlow } from './hooks/useLearningFlow';
import { useTeacherHandlers } from './hooks/useTeacherHandlers';
import { useWebPushReminderSync } from './hooks/useWebPushReminderSync';
import type {
  CEFRLevel,
  CustomAssessment,
  LanguageCode,
  PlatformState,
  Topic,
  UserProfile,
  VocabCard,
} from './types/learning';
import { pushStateToCloud } from './utils/cloudSync';
import { incrementVectorClock } from './utils/crdtSyncEngine';
import { tUi } from './utils/i18n';
import { syncNativeWidgetSummary } from './utils/notifications';
import { getNextSlotOccurrence } from './utils/recurringScheduleEngine';
import {
  compactOfflineOutbox,
  flushProgressOutbox,
  getPendingOutboxCount,
} from './utils/offlineOutbox';
import { isRtlLanguage, isWebPlatform } from './utils/platform';
import { recordProductMetric } from './utils/productAnalytics';
import { recordStudyActivity } from './utils/streakEngine';
import { subscribeCommunityRealtime, syncRelationalFullState } from './utils/relationalSync';
import { isCardDue } from './utils/srsEngine';
import {
  loadPlatformState,
  mergeLoadedLanguageVocab,
  saveLastPracticedLanguage,
  savePlatformState,
} from './utils/storage';
import { reportClientError } from './utils/telemetry';
import {
  ensureSchoolsList,
  getEffectiveSchool,
  getSchoolTeachers,
  resolveUserSchoolId,
  scopePlatformStateForUser,
} from './utils/tenantEngine';
import { nextThemeMode } from './utils/theme';
import { getUnlockedVocabCards } from './utils/vocabUnlock';
import { applySchoolWhiteLabelBranding } from './utils/whiteLabelEngine';

const AuthScreen = lazy(() =>
  import('./components/AuthScreen').then((m) => ({ default: m.AuthScreen })),
);
const PasswordRecoveryModal = lazy(() =>
  import('./components/PasswordRecoveryModal').then((m) => ({
    default: m.PasswordRecoveryModal,
  })),
);
const PublicCertificateVerifyPage = lazy(() =>
  import('./components/PublicCertificateVerifyPage').then((m) => ({
    default: m.PublicCertificateVerifyPage,
  })),
);
const LegalDocumentModal = lazy(() =>
  import('./components/LegalDocumentModal').then((m) => ({
    default: m.LegalDocumentModal,
  })),
);

function readInitialPublicVerifyParam(): { active: boolean; code: string } {
  if (typeof window === 'undefined') return { active: false, code: '' };
  const pathname = window.location.pathname || '';
  const params = new URLSearchParams(window.location.search || '');
  const certParam = params.get('cert') || params.get('verificar') || '';
  if (pathname.startsWith('/verificar') || certParam.trim().length > 0) {
    return { active: true, code: certParam.trim() };
  }
  return { active: false, code: '' };
}

function readInitialDeepLinkView(): NavView {
  if (typeof window === 'undefined') return 'learn';
  const pathname = window.location.pathname || '';
  const params = new URLSearchParams(window.location.search || '');
  if (pathname.startsWith('/aula-fixa') || params.get('view') === 'live') {
    return 'live';
  }
  return 'learn';
}

export function App() {
  const [loadedCourses, setLoadedCourses] = useState<
    Partial<Record<LanguageCode, LoadedCourseBundle>>
  >({});
  const [state, setState] = useState<PlatformState>(() =>
    loadPlatformState(DEFAULT_PLATFORM_STATE, []),
  );
  const [activeView, setActiveView] = useState<NavView>(() =>
    readInitialDeepLinkView(),
  );
  const [teacherInitialTab, setTeacherInitialTab] =
    useState<TeacherTab>('corrections');
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const savedLearnScrollRef = useRef<number | null>(null);
  const prevActiveTopicRef = useRef<Topic | null>(null);
  const [tutorTargetTopic, setTutorTargetTopic] = useState<Topic | null>(null);
  const [showPlacementModal, setShowPlacementModal] = useState(false);
  const [showTeacherLinkModal, setShowTeacherLinkModal] = useState(false);
  const [dismissedWebGateway, setDismissedWebGateway] = useState<boolean>(true);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [legalDocModal, setLegalDocModal] = useState<LegalDocumentType | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showMicroLessonModal, setShowMicroLessonModal] = useState(false);
  const [showOnboarding60sModal, setShowOnboarding60sModal] = useState(false);
  const autoOnboardingShownForUserRef = useRef<string | null>(null);
  const [activeCheckpoint, setActiveCheckpoint] =
    useState<TrailCheckpointTarget | null>(null);
  const [publicVerifyRoute, setPublicVerifyRoute] = useState<{
    active: boolean;
    code: string;
  }>(() => readInitialPublicVerifyParam());
  const [pendingOutboxCount, setPendingOutboxCount] = useState(0);
  const [offlineSyncing, setOfflineSyncing] = useState(false);
  const [offlineLastError, setOfflineLastError] = useState<string | null>(null);
  const [pathFilterLevel, setPathFilterLevel] =
    useState<'ALL' | CEFRLevel>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const {
    themeMode,
    setThemeMode,
    uiLocale,
    setUiLocale,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    appUpdateInfo,
    setAppUpdateInfo,
  } = useAppPreferences();
  const [ptUiBannerDismissed, setPtUiBannerDismissed] = useState(false);
  const [cloudAuthBannerDismissed, setCloudAuthBannerDismissed] = useState(false);
  const [adminSchoolFilter, setAdminSchoolFilter] = useState<string>('ALL');
  const [showExpressReviewModal, setShowExpressReviewModal] = useState(false);
  const [showBadgesModal, setShowBadgesModal] = useState(false);
  const [showRetrospectiveModal, setShowRetrospectiveModal] = useState(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);
  const [activeAssessment, setActiveAssessment] =
    useState<CustomAssessment | null>(null);
  const [isGeneratingWeeklyPlan, setIsGeneratingWeeklyPlan] = useState(false);
  const [activeSpecializedVocab, setActiveSpecializedVocab] = useState<
    VocabCard[]
  >([]);
  const [realtimeConnected, setRealtimeConnected] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
      toastTimerRef.current = null;
    }, 3600);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const effectiveSupabase = useMemo(
    () => getEffectiveSupabaseConfig(state.cloudConfig),
    [state.cloudConfig],
  );
  const effectiveGeminiKey = useMemo(
    () => getEffectiveGeminiKey(state.cloudConfig.geminiApiKey),
    [state.cloudConfig.geminiApiKey],
  );
  const isCloudConfigured = Boolean(
    effectiveSupabase.url && effectiveSupabase.anonKey,
  );

  const currentUser = useMemo<UserProfile | null>(
    () => state.users.find((u) => u.id === state.currentUserId) ?? null,
    [state.users, state.currentUserId],
  );

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') return;
    if (
      !currentUser.onboarding60sCompleted &&
      currentUser.completedTopicIds.length === 0 &&
      currentUser.xp === 0 &&
      autoOnboardingShownForUserRef.current !== currentUser.id
    ) {
      autoOnboardingShownForUserRef.current = currentUser.id;
      setShowOnboarding60sModal(true);
    }
  }, [currentUser]);

  const currentUserId = currentUser?.id;
  useEffect(() => {
    if (!currentUserId || (typeof navigator !== 'undefined' && navigator.webdriver)) return;
    void flushAnonymizedCohortSummary(DEFAULT_BACKEND_API_URL);
  }, [currentUserId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const parsed = parseLtiLaunchFromUrl(window.location.search);
      if (parsed?.isLtiLaunch) {
        window.sessionStorage.setItem('fb_lti_launch_v1', JSON.stringify(parsed));
      }
    } catch {
      // ignore storage errors in restricted contexts
    }
  }, []);

  const activeLanguage: LanguageCode = currentUser?.activeLanguage ?? 'en';
  const activeCourse = useMemo(
    () => getLanguageCourse(activeLanguage),
    [activeLanguage],
  );

  const updateCurrentUser = (updater: (u: UserProfile) => UserProfile) => {
    if (!state.currentUserId) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === prev.currentUserId ? updater(u) : u,
      ),
    }));
  };

  const adminHandlers = useAdminHandlers({
    state,
    setState,
    currentUser,
    showToast,
  });

  const authSession = useAuthSession({
    state,
    setState,
    isCloudConfigured,
    effectiveSupabase,
    activeLanguage,
    loadedCourses,
    setActiveView,
    setActiveTopic,
    setPathFilterLevel,
    setPendingOutboxCount,
    setShowPrivacyModal,
    onDeleteUser: adminHandlers.handleDeleteUser,
    showToast,
  });

  const { autoSyncStatus, skipNextCloudPushRef, offlineConflict, resolveOfflineConflictChoice, dismissOfflineConflict } = useCloudSyncController({
    state,
    setState,
    isCloudConfigured,
    supabaseUrl: effectiveSupabase.url,
    supabaseAnonKey: effectiveSupabase.anonKey,
    defaultState: DEFAULT_PLATFORM_STATE,
    masterVocab:
      getCachedCourseData(
        (state.users.find((u) => u.id === state.currentUserId)?.activeLanguage ??
          'en') as LanguageCode,
      )?.vocab ?? [],
    onSupabaseUserHydrated: (authUser) =>
      authSession.applySupabaseAuthUser(authUser, false),
  });

  useKeyboardNavigation({ setShowShortcutsModal });
  useWebPushReminderSync(currentUser, state.liveSessions ?? []);

  useEffect(() => {
    savePlatformState(state);
    const activeU = state.users.find((u) => u.id === state.currentUserId);
    if (activeU) {
      const myCls = activeU.classId
        ? state.classes.find((c) => c.id === activeU.classId)
        : undefined;
      const nextOcc = getNextSlotOccurrence(
        activeU.recurringSchedule?.length
          ? activeU.recurringSchedule
          : myCls?.recurringSchedule,
      );
      syncNativeWidgetSummary(activeU.streakDays, nextOcc?.labelPt);
    }
  }, [state]);

  useEffect(() => {
    if (!isCloudConfigured) {
      setRealtimeConnected(false);
      return undefined;
    }
    return subscribeCommunityRealtime(() => {
      // Trigger a gentle refresh indicator when remote community changes arrive
    }, setRealtimeConnected);
  }, [isCloudConfigured]);

  useEffect(() => {
    let cancelled = false;
    void loadLanguageCourseData(activeLanguage).then((bundle) => {
      if (cancelled) return;
      setLoadedCourses((prev) =>
        prev[activeLanguage] ? prev : { ...prev, [activeLanguage]: bundle },
      );
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => ({
          ...u,
          vocab: mergeLoadedLanguageVocab(u.vocab, bundle.vocab, activeLanguage),
        })),
      }));
    });
    return () => {
      cancelled = true;
    };
  }, [activeLanguage]);

  const handleFlushOfflineOutbox = async () => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      showToast('Sem conexão: itens permanecerão na fila offline.');
      return;
    }
    compactOfflineOutbox();
    const res = await flushProgressOutbox({
      onTelemetry: async (item) => {
        return reportClientError(
          String(item.payload.message ?? 'Offline telemetry'),
          String(item.payload.route ?? '/'),
          undefined,
          { fromOutbox: true },
        );
      },
      onSyncProgressBatch: async () => {
        if (isCloudConfigured) {
          const pushRes = await pushStateToCloud(state);
          if (!pushRes.ok) return false;
          await syncRelationalFullState(
            state,
            effectiveSupabase.url,
            effectiveSupabase.anonKey,
          );
        }
        return true;
      },
    });
    setPendingOutboxCount(res.remaining);
    if (res.flushed > 0) {
      showToast(`${res.flushed} item(ns) da fila offline sincronizado(s)!`);
    }
  };

  const handleFlushOfflineOutboxRef = useRef(handleFlushOfflineOutbox);
  handleFlushOfflineOutboxRef.current = handleFlushOfflineOutbox;

  useEffect(() => {
    compactOfflineOutbox();
    void getPendingOutboxCount().then((count) => {
      setPendingOutboxCount(count);
      // AUD-P1-23: dispara flush automático ao reabrir o app já online com fila pendente
      if (count > 0 && typeof navigator !== 'undefined' && navigator.onLine) {
        void handleFlushOfflineOutboxRef.current();
      }
    });
    const onOnline = () => {
      void handleFlushOfflineOutboxRef.current();
    };
    window.addEventListener('online', onOnline);

    // AUD-P1-10: conecta ações da bandeja / Jump List do Desktop Electron
    const desktopBridge = (
      window as unknown as {
        fluentBridgeDesktop?: {
          onTrayAction?: (cb: (action: string) => void) => (() => void) | void;
        };
      }
    ).fluentBridgeDesktop;
    const unsubscribeTray = desktopBridge?.onTrayAction?.((action) => {
      if (action === 'continue-lesson') setActiveView('learn');
      else if (action === 'live-room') setActiveView('live');
      else if (action === 'settings') setShowSettingsModal(true);
    });

    const onQuotaExceeded = () => {
      showToast('Armazenamento local cheio. Sincronize na nuvem ou limpe o cache de áudio em Configurações.');
    };
    window.addEventListener('fb:storage-quota-exceeded', onQuotaExceeded);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('fb:storage-quota-exceeded', onQuotaExceeded);
      if (typeof unsubscribeTray === 'function') unsubscribeTray();
    };
  }, []);

  const activeDialect = currentUser
    ? getActiveDialect(
        activeLanguage,
        currentUser.dialectByLanguage,
        currentUser.accent,
      )
    : 'en-US';

  const isCurrentUserMaster = Boolean(
    currentUser &&
      (currentUser.isMasterAdmin || isMasterAdminEmail(currentUser.email)),
  );

  const effectiveSchool = useMemo(
    () =>
      getEffectiveSchool(
        state.schools,
        currentUser?.schoolId,
        state.schoolName,
      ),
    [state.schools, currentUser?.schoolId, state.schoolName],
  );
  const resolvedGeminiKey =
    effectiveSchool.geminiApiKey?.trim() || effectiveGeminiKey;

  useEffect(() => { applySchoolWhiteLabelBranding(effectiveSchool); }, [effectiveSchool]);

  useEffect(() => {
    savedLearnScrollRef.current = null;
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [activeView]);

  // UX-22: preserva e restaura a posição de scroll da Trilha ao entrar/sair do LessonPlayer
  useEffect(() => {
    const prev = prevActiveTopicRef.current;
    prevActiveTopicRef.current = activeTopic;
    if (typeof window === 'undefined') return;
    if (!prev && activeTopic && activeView === 'learn') {
      savedLearnScrollRef.current = window.scrollY;
      return;
    }
    if (prev && !activeTopic && activeView === 'learn' && savedLearnScrollRef.current !== null) {
      const targetY = savedLearnScrollRef.current;
      savedLearnScrollRef.current = null;
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    }
  }, [activeTopic, activeView]);

  const scopedState = useMemo(
    () =>
      scopePlatformStateForUser(
        state,
        currentUser,
        isCurrentUserMaster ? adminSchoolFilter : undefined,
      ),
    [state, currentUser, isCurrentUserMaster, adminSchoolFilter],
  );

  const courseTopics = useMemo(() => {
    const builtin = loadedCourses[activeLanguage]?.topics ?? [];
    const custom = scopedState.customTopics.filter(
      (t) => (t.languageCode ?? 'en') === activeLanguage,
    );
    return [...builtin, ...custom];
  }, [loadedCourses, activeLanguage, scopedState.customTopics]);

  const courseVocab = useMemo(() => {
    if (!currentUser) return [];
    const loadedLangVocab = loadedCourses[activeLanguage]?.vocab ?? [];
    if (loadedLangVocab.length > 0) {
      return mergeLoadedLanguageVocab(
        currentUser.vocab,
        loadedLangVocab,
        activeLanguage,
      ).filter((v) => (v.languageCode ?? 'en') === activeLanguage);
    }
    return currentUser.vocab.filter(
      (v) => (v.languageCode ?? 'en') === activeLanguage,
    );
  }, [currentUser, activeLanguage, loadedCourses]);

  const unlockedCourseVocab = useMemo(
    () => (currentUser ? getUnlockedVocabCards(courseVocab, currentUser) : []),
    [courseVocab, currentUser],
  );
  const savedVideoWords = useMemo(
    () => new Set(unlockedCourseVocab.map((v) => v.word.toLowerCase())),
    [unlockedCourseVocab],
  );
  const dueVocabCount = unlockedCourseVocab.filter((v) => isCardDue(v)).length;

  const learningFlow = useLearningFlow({
    state,
    setState,
    currentUser,
    updateCurrentUser,
    activeLanguage,
    activeCourse,
    loadedCourses,
    effectiveGeminiKey,
    setActiveView,
    onLaunchTopic: setActiveTopic,
    setPathFilterLevel,
    setShowPlacementModal,
    setShowTeacherLinkModal,
    setPendingOutboxCount,
    setIsGeneratingWeeklyPlan,
    showToast,
  });

  const teacherHandlers = useTeacherHandlers({
    state,
    setState,
    currentUser,
    activeLanguage,
    loadedCourses,
    courseTopics,
    skipNextCloudPushRef,
    setShowTeacherLinkModal,
    showToast,
  });

  const communityHandlers = useCommunityHandlers({
    setState,
    currentUser,
    updateCurrentUser,
    activeLanguage,
    showToast,
  });

  const handleOpenCertificateVerify = () => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.pathname = '/verificar';
      window.history.pushState({}, '', url.toString());
    }
    setPublicVerifyRoute({ active: true, code: '' });
  };

  if (publicVerifyRoute.active) {
    return (
      <Suspense fallback={<ViewSkeleton />}>
        <PublicCertificateVerifyPage
          initialCert={publicVerifyRoute.code}
          localUsers={state.users}
          onBackToApp={() => {
            if (typeof window !== 'undefined') {
              const url = new URL(window.location.href);
              url.searchParams.delete('cert');
              url.searchParams.delete('verificar');
              if (url.pathname.startsWith('/verificar')) {
                url.pathname = '/';
              }
              window.history.replaceState({}, '', url.toString());
            }
            setPublicVerifyRoute({ active: false, code: '' });
          }}
        />
      </Suspense>
    );
  }

  if (!currentUser) {
    if (!dismissedWebGateway && isWebPlatform()) {
      return (
        <Suspense fallback={<ViewSkeleton />}>
          <AppDownloadGateway
            mode="landing"
            schoolName={state.schoolName}
            uiLocale={uiLocale}
            onChangeUiLocale={setUiLocale}
            onContinueWeb={(remember) => {
              if (remember && typeof window !== 'undefined') {
                window.localStorage.setItem('fluentbridge_prefer_web', '1');
              }
              setDismissedWebGateway(true);
            }}
            onOpenCertificateVerify={handleOpenCertificateVerify}
            onOpenLegal={setLegalDocModal}
          />
          {legalDocModal && (
            <LegalDocumentModal
              docType={legalDocModal}
              onChangeDocType={setLegalDocModal}
              onClose={() => setLegalDocModal(null)}
            />
          )}
        </Suspense>
      );
    }
    return (
      <Suspense fallback={<ViewSkeleton />}>
        <AuthScreen
          schoolName={authSession.urlDetectedSchool?.name ?? state.schoolName}
          teacherName={state.teacherName}
          teacherAccessCode={state.teacherAccessCode}
          users={state.users}
          classes={state.classes}
          schools={ensureSchoolsList(state.schools, state.schoolName)}
          urlDetectedSchool={authSession.urlDetectedSchool}
          cloudConfigured={isCloudConfigured}
          uiLocale={uiLocale}
          onChangeUiLocale={setUiLocale}
          onOpenDownloadModal={() => setShowDownloadModal(true)}
          onOpenCertificateVerify={handleOpenCertificateVerify}
          onOpenLegal={setLegalDocModal}
          initialAuthError={authSession.oauthRedirectError}
          onRequestPasswordReset={authSession.handleRequestPasswordReset}
          onLogin={authSession.handleLogin}
          onEmailAuthLogin={authSession.handleEmailAuthLogin}
          onGoogleLogin={authSession.handleGoogleLogin}
          onRegister={authSession.handleRegister}
        />
        {authSession.showPasswordRecoveryModal && (
          <PasswordRecoveryModal
            open={authSession.showPasswordRecoveryModal}
            onSavePassword={authSession.handleSetOrUpdatePassword}
            onClose={authSession.closePasswordRecoveryModal}
          />
        )}
        {showDownloadModal && (
          <AppDownloadGateway
            mode="modal"
            schoolName={state.schoolName}
            uiLocale={uiLocale}
            onChangeUiLocale={setUiLocale}
            onContinueWeb={() => setShowDownloadModal(false)}
            onOpenCertificateVerify={() => {
              setShowDownloadModal(false);
              handleOpenCertificateVerify();
            }}
            onOpenLegal={setLegalDocModal}
            onClose={() => setShowDownloadModal(false)}
          />
        )}
        {legalDocModal && (
          <LegalDocumentModal
            docType={legalDocModal}
            onChangeDocType={setLegalDocModal}
            onClose={() => setLegalDocModal(null)}
          />
        )}
      </Suspense>
    );
  }

  const handleCycleTheme = () => {
    const next = nextThemeMode(themeMode);
    setThemeMode(next);
    updateCurrentUser((u) => ({ ...u, themeMode: next }));
    const label =
      next === 'dark' ? 'Escuro' : next === 'system' ? 'Automático' : 'Claro';
    showToast(`Tema alterado para ${label}`);
  };

  const pendingSubmissionsCount = scopedState.submissions.filter(
    (s) => s.status === 'pending',
  ).length;
  const reviewedForUser = scopedState.submissions.filter(
    (s) =>
      s.status === 'reviewed' &&
      (currentUser.role === 'teacher' || s.studentId === currentUser.id),
  );
  const userClassName = scopedState.classes.find(
    (c) => c.id === currentUser.classId,
  )?.name;
  const mySchoolId = resolveUserSchoolId(currentUser);
  const teachersList = getSchoolTeachers(scopedState.users, mySchoolId);
  const assignedTeacher = currentUser.assignedTeacherId
    ? teachersList.find((t) => t.id === currentUser.assignedTeacherId)
    : undefined;
  const hasLinkedTeacher =
    currentUser.role === 'teacher' ||
    Boolean(currentUser.assignedTeacherId || currentUser.classId);
  const classmates = scopedState.users.filter((u) => u.role === 'student');

  const sharedAppProps = {
    state,
    currentUser,
    effectiveSchool,
    activeLanguage,
    activeCourse,
    activeDialect,
    unlockedCourseVocab,
    uiLocale,
    setShowPlacementModal,
    setShowTeacherLinkModal,
    setShowExpressReviewModal,
    setShowBadgesModal,
    setShowRetrospectiveModal,
    setShowGoalModal,
    setActiveCheckpoint,
    setActiveAssessment,
    learningFlow,
    teacherHandlers,
  };

  return (
    <PlatformPreferencesProvider
      uiLocale={uiLocale}
      themeMode={themeMode}
      activeLanguage={activeLanguage}
    >
    <div
      className="flex min-h-screen flex-col bg-[#F7F9FC] lg:flex-row"
      style={
        {
          '--school-primary': effectiveSchool.primaryColor || '#116DFF',
        } as React.CSSProperties
      }
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        {tUi(uiLocale, 'a11y.skipToContent')}
      </a>
      <Sidebar
        activeView={activeView}
        onChangeView={setActiveView}
        schoolName={effectiveSchool.name}
        teacherName={state.teacherName}
        user={currentUser}
        activeCourse={activeCourse}
        activeDialect={activeDialect}
        topicsCount={courseTopics.length}
        vocabCount={unlockedCourseVocab.length}
        classNameLabel={userClassName}
        onChangeLanguage={learningFlow.handleChangeLanguage}
        onChangeDialect={learningFlow.handleChangeDialect}
        dueVocabCount={dueVocabCount}
        pendingSubmissionsCount={pendingSubmissionsCount}
        themeMode={themeMode}
        onCycleTheme={handleCycleTheme}
        uiLocale={uiLocale}
        onChangeUiLocale={setUiLocale}
        fontScale={fontScale}
        onChangeFontScale={setFontScale}
        onOpenDownloadModal={() => setShowDownloadModal(true)}
        onOpenUpdateModal={() => setShowUpdateModal(true)}
        onOpenPrivacyLgpd={() => setShowPrivacyModal(true)}
        onOpenLegal={setLegalDocModal}
        onOpenSettings={() => setShowSettingsModal(true)}
        onOpenBadges={() => setShowBadgesModal(true)}
        onOpenRetrospective={() => setShowRetrospectiveModal(true)}
        onOpenShortcuts={() => setShowShortcutsModal(true)}
        pendingOutboxCount={pendingOutboxCount}
        offlineSyncing={offlineSyncing}
        offlineLastError={offlineLastError}
        onFlushOutbox={() => {
          setOfflineSyncing(true);
          setOfflineLastError(null);
          void handleFlushOfflineOutbox()
            .catch((err) =>
              setOfflineLastError(
                err instanceof Error ? err.message : 'Erro ao sincronizar',
              ),
            )
            .finally(() => setOfflineSyncing(false));
        }}
        hasAppUpdate={Boolean(appUpdateInfo?.hasUpdate)}
        latestAppVersion={appUpdateInfo?.latestVersion}
        onLogout={authSession.handleLogout}
      />

      <main
        id="main-content"
        dir="ltr"
        data-content-dir={isRtlLanguage(activeLanguage) ? 'rtl' : 'ltr'}
        inert={Boolean(activeTopic)}
        className="safe-main-pb flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8 lg:pb-10"
      >
        {isCloudConfigured &&
          currentUser &&
          !(typeof navigator !== 'undefined' && navigator.webdriver === true) &&
          !cloudAuthBannerDismissed &&
          (authSession.cloudAuthStatus === 'unauthenticated' ||
            authSession.cloudAuthStatus === 'expired') && (
            <div
              data-testid="cloud-auth-reconnect-banner"
              role="status"
              className="mx-auto mb-4 flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-950"
            >
              <span className="font-semibold">
                {authSession.cloudAuthStatus === 'expired'
                  ? 'Sua sessão na nuvem expirou. Reconecte sua conta para usar Tutor IA, Vozes Neurais, Tradutor e Corretor IA.'
                  : 'Você está em modo local (sem sessão na nuvem). Conecte sua conta para ativar Tutor IA, Vozes Neurais, Tradutor e Corretor IA.'}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="cloud-auth-reconnect-google-btn"
                  onClick={() => void authSession.handleGoogleLogin()}
                  className="rounded-xl bg-amber-600 px-3 py-1.5 font-bold text-white hover:bg-amber-700 cursor-pointer"
                >
                  Reconectar com Google
                </button>
                <button
                  type="button"
                  data-testid="cloud-auth-reconnect-login-btn"
                  onClick={authSession.handleLogout}
                  className="rounded-xl border border-amber-300 bg-white px-3 py-1.5 font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
                >
                  Entrar novamente
                </button>
                <button
                  type="button"
                  aria-label="Fechar aviso de sessão na nuvem"
                  data-testid="cloud-auth-reconnect-dismiss-btn"
                  onClick={() => setCloudAuthBannerDismissed(true)}
                  className="rounded-lg px-2 py-1 font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
                >
                  ×
                </button>
              </div>
            </div>
          )}

        {activeCourse.code === 'pt' &&
          uiLocale !== 'en' &&
          !ptUiBannerDismissed && (
            <div
              data-testid="pt-course-en-ui-banner"
              className="mx-auto mb-4 flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-blue-950"
            >
              <span className="font-semibold">
                {tUi(uiLocale, 'ptBanner.title')}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="pt-course-switch-en-btn"
                  onClick={() => setUiLocale('en')}
                  className="rounded-xl bg-blue-600 px-3 py-1.5 font-bold text-white hover:bg-blue-700 cursor-pointer"
                >
                  {tUi(uiLocale, 'ptBanner.cta')}
                </button>
                <button
                  type="button"
                  onClick={() => setPtUiBannerDismissed(true)}
                  className="rounded-xl border border-blue-200 bg-white px-3 py-1.5 font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer"
                >
                  {tUi(uiLocale, 'ptBanner.dismiss')}
                </button>
              </div>
            </div>
          )}

        <AppMainView
          {...sharedAppProps}
          activeView={activeView}
          setActiveView={setActiveView}
          scopedState={scopedState}
          isCurrentUserMaster={isCurrentUserMaster}
          effectiveGeminiKey={resolvedGeminiKey}
          courseTopics={courseTopics}
          courseVocab={courseVocab}
          savedVideoWords={savedVideoWords}
          dueVocabCount={dueVocabCount}
          classmates={classmates}
          assignedTeacher={assignedTeacher}
          userClassName={userClassName}
          hasLinkedTeacher={hasLinkedTeacher}
          reviewedForUser={reviewedForUser}
          pathFilterLevel={pathFilterLevel}
          teacherInitialTab={teacherInitialTab}
          setTeacherInitialTab={setTeacherInitialTab}
          tutorTargetTopic={tutorTargetTopic}
          setTutorTargetTopic={setTutorTargetTopic}
          activeTopic={activeTopic}
          setActiveTopic={setActiveTopic}
          activeSpecializedVocab={activeSpecializedVocab}
          setActiveSpecializedVocab={setActiveSpecializedVocab}
          isGeneratingWeeklyPlan={isGeneratingWeeklyPlan}
          realtimeConnected={realtimeConnected}
          adminSchoolFilter={adminSchoolFilter}
          setAdminSchoolFilter={setAdminSchoolFilter}
          autoSyncStatus={autoSyncStatus}
          setShowMicroLessonModal={setShowMicroLessonModal}
          setShowOnboarding60sModal={setShowOnboarding60sModal}
          onOpenCertificateVerify={handleOpenCertificateVerify}
          onOpenSettings={() => setShowSettingsModal(true)}
          themeMode={themeMode}
          onChangeThemeMode={(mode) => {
            setThemeMode(mode);
            updateCurrentUser((u) => ({ ...u, themeMode: mode }));
          }}
          setUiLocale={setUiLocale}
          fontScale={fontScale}
          setFontScale={setFontScale}
          highContrast={highContrast}
          onToggleHighContrast={(enabled) => {
            setHighContrast(enabled);
            updateCurrentUser((u) => ({ ...u, highContrastMode: enabled }));
          }}
          authSession={authSession}
          updateCurrentUser={updateCurrentUser}
          adminHandlers={adminHandlers}
          communityHandlers={communityHandlers}
        />
      </main>

      <AppModalsLayer
        {...sharedAppProps}
        courseTopics={courseTopics}
        teachersList={teachersList}
        themeMode={themeMode}
        setUiLocale={setUiLocale}
        fontScale={fontScale}
        setFontScale={setFontScale}
        pendingOutboxCount={pendingOutboxCount}
        appUpdateInfo={appUpdateInfo}
        setAppUpdateInfo={setAppUpdateInfo}
        showPlacementModal={showPlacementModal}
        showExpressReviewModal={showExpressReviewModal}
        showTeacherLinkModal={showTeacherLinkModal}
        showDownloadModal={showDownloadModal}
        setShowDownloadModal={setShowDownloadModal}
        showUpdateModal={showUpdateModal}
        setShowUpdateModal={setShowUpdateModal}
        showBadgesModal={showBadgesModal}
        showRetrospectiveModal={showRetrospectiveModal}
        showShortcutsModal={showShortcutsModal}
        setShowShortcutsModal={setShowShortcutsModal}
        showSettingsModal={showSettingsModal}
        setShowSettingsModal={setShowSettingsModal}
        showPrivacyModal={showPrivacyModal}
        setShowPrivacyModal={setShowPrivacyModal}
        legalDocModal={legalDocModal}
        setLegalDocModal={setLegalDocModal}
        showGoalModal={showGoalModal}
        showMicroLessonModal={showMicroLessonModal}
        setShowMicroLessonModal={setShowMicroLessonModal}
        onCompleteMicroLesson={(xp) => {
          updateCurrentUser((u) => {
            const active = recordStudyActivity(u).user;
            return { ...active, xp: active.xp + xp };
          });
          setShowMicroLessonModal(false);
          showToast(`Micro-lição concluída! +${xp} XP`);
        }}
        showOnboarding60sModal={showOnboarding60sModal}
        setShowOnboarding60sModal={setShowOnboarding60sModal}
        onCompleteOnboarding60s={(payload) => {
          const now = Date.now();
          if (currentUser) {
            saveLastPracticedLanguage(
              currentUser.email || currentUser.id,
              payload.activeLanguage,
              now,
            );
          }
          updateCurrentUser((u) => ({
            ...u,
            learningGoal: payload.learningGoal,
            recommendedLevel: payload.recommendedLevel,
            recommendedLevelByLanguage: {
              ...(u.recommendedLevelByLanguage ?? {}),
              [payload.activeLanguage]: payload.recommendedLevel,
            },
            dailyGoalMinutes: payload.dailyGoalMinutes,
            activeLanguage: payload.activeLanguage,
            activeLanguageUpdatedAt: now,
            crdtVectorClock: incrementVectorClock(u.crdtVectorClock),
            onboarding60sCompleted: true,
          }));
          setShowOnboarding60sModal(false);
          showToast('Perfil e trilha configurados em 60s!');
        }}
        highContrast={highContrast}
        onToggleHighContrast={() => {
          const next = !highContrast;
          setHighContrast(next);
          updateCurrentUser((u) => ({ ...u, highContrastMode: next }));
        }}
        activeCheckpoint={activeCheckpoint}
        activeAssessment={activeAssessment}
        onCompleteExpressReview={(xp) => {
          recordProductMetric({ type: 'sm2_review_completed', count: 1 });
          updateCurrentUser((u) => {
            const active = recordStudyActivity(u).user;
            return { ...active, xp: active.xp + xp };
          });
          setShowExpressReviewModal(false);
          showToast(`Revisão Express concluída! +${xp} XP`);
        }}
        onCycleTheme={handleCycleTheme}
        onFlushOutbox={() => void handleFlushOfflineOutbox()}
        offlineConflict={offlineConflict}
        onResolveOfflineConflict={resolveOfflineConflictChoice}
        onDismissOfflineConflict={dismissOfflineConflict}
        authSession={authSession}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed right-5 bottom-20 z-50 flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl lg:bottom-6"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
    </PlatformPreferencesProvider>
  );
}

export default App;
