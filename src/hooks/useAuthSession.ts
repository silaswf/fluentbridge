/**
 * @file src/hooks/useAuthSession.ts
 * @description Hook de sessão e autenticação do FluentBridge: login local/Supabase, cadastro, OAuth web/nativo, logout, exclusão LGPD e detecção de escola via URL (?escola=).
 * @exports useAuthSession
 */
import {
  useEffect,
  useMemo,
  useRef,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { isMasterAdminEmail } from '../config/appConfig';
import { getCachedCourseData, type LoadedCourseBundle } from '../data/courseLoader';
import type { NavView } from '../components/Sidebar';
import type {
  CloudConfig,
  LanguageCode,
  PlatformState,
  StudentEnrollmentType,
  Topic,
  UserProfile,
  UserRole,
} from '../types/learning';
import {
  deleteMyCloudAccount,
  registerNativeOAuthListener,
  signInWithSupabaseEmail,
  signInWithSupabaseGoogle,
  signOutSupabase,
  signUpWithSupabaseEmail,
  subscribeSupabaseAuthChanges,
  type SupabaseAuthUserInfo,
} from '../utils/cloudSync';
import { clearOfflineOutbox } from '../utils/offlineOutbox';
import {
  generateTeacherInviteCode,
  hashPassword,
  verifyPassword,
} from '../utils/storage';
import {
  DEFAULT_SCHOOL_ID,
  detectSchoolFromUrl,
  getEffectiveSchool,
} from '../utils/tenantEngine';

const AVATAR_COLORS = ['#1D4ED8', '#0F766E', '#B45309', '#6D28D9', '#BE123C'];

export interface UseAuthSessionOptions {
  state: PlatformState;
  setState: Dispatch<SetStateAction<PlatformState>>;
  isCloudConfigured: boolean;
  effectiveSupabase: { url: string; anonKey: string };
  activeLanguage: LanguageCode;
  loadedCourses: Partial<Record<LanguageCode, LoadedCourseBundle>>;
  setActiveView: Dispatch<SetStateAction<NavView>>;
  setActiveTopic: Dispatch<SetStateAction<Topic | null>>;
  setPathFilterLevel: Dispatch<SetStateAction<'ALL' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1'>>;
  setPendingOutboxCount: Dispatch<SetStateAction<number>>;
  setShowPrivacyModal: Dispatch<SetStateAction<boolean>>;
  onDeleteUser: (userId: string) => void;
  showToast: (msg: string) => void;
}

export function useAuthSession({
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
  onDeleteUser,
  showToast,
}: UseAuthSessionOptions) {
  const lastSupabaseAuthEmailRef = useRef<string | null>(null);

  const urlDetectedSchool = useMemo(
    () => detectSchoolFromUrl(state.schools),
    [state.schools],
  );

  const applySupabaseAuthUser = (
    authUser: SupabaseAuthUserInfo,
    notifyUser: boolean,
  ) => {
    if (!authUser.email) return;
    const normalizedEmail = authUser.email.toLowerCase();
    const master = isMasterAdminEmail(normalizedEmail);
    const knownExisting = state.users.find(
      (u) => u.email.toLowerCase() === normalizedEmail,
    );
    if (knownExisting?.blocked && !master) {
      void signOutSupabase(state.cloudConfig);
      setState((prev) => ({ ...prev, currentUserId: null }));
      showToast(
        knownExisting.blockedReason
          ? `Acesso suspenso: ${knownExisting.blockedReason}`
          : 'Seu acesso foi suspenso pelo administrador.',
      );
      return;
    }

    const computedTargetView: NavView =
      master || authUser.role === 'teacher' ? 'teacher' : 'learn';

    setState((prev) => {
      const existing = prev.users.find(
        (u) => u.email.toLowerCase() === normalizedEmail,
      );
      if (existing) {
        if (existing.blocked && !master) {
          return { ...prev, currentUserId: null };
        }
        return {
          ...prev,
          currentUserId: existing.id,
          users: prev.users.map((u) =>
            u.id === existing.id && master
              ? { ...u, role: 'teacher', isMasterAdmin: true, blocked: false }
              : u,
          ),
        };
      }
      const created: UserProfile = {
        id: `user-${Date.now()}`,
        name: authUser.name,
        email: authUser.email,
        password: '',
        role: master ? 'teacher' : authUser.role ?? 'student',
        isMasterAdmin: master,
        avatarColor: AVATAR_COLORS[prev.users.length % AVATAR_COLORS.length],
        activeLanguage: 'en',
        dialectByLanguage: {
          en: 'en-US',
          es: 'es-ES',
          fr: 'fr-FR',
          it: 'it-IT',
          de: 'de-DE',
          ru: 'ru-RU',
          ja: 'ja-JP',
          zh: 'zh-CN',
          ar: 'ar-SA',
          nl: 'nl-NL',
          af: 'af-ZA',
          sv: 'sv-SE',
          tr: 'tr-TR',
          he: 'he-IL',
          nb: 'nb-NO',
          da: 'da-DK',
        },
        accent: 'en-US',
        dailyGoalMinutes: 15,
        todayMinutes: 0,
        xp: 0,
        streakDays: 1,
        completedTopicIds: [],
        skillScores: { listening: 45, reading: 45, speaking: 40, writing: 45 },
        vocab: [...(getCachedCourseData('en')?.vocab ?? [])],
        issuedCertificates: [],
        dailyQuests: {
          lessonsCompletedToday: 0,
          vocabReviewedToday: 0,
          tutorSessionsToday: 0,
          claimedQuestIds: [],
        },
        createdAt: new Date().toISOString().slice(0, 10),
      };
      return {
        ...prev,
        users: [...prev.users, created],
        currentUserId: created.id,
      };
    });

    if (lastSupabaseAuthEmailRef.current !== normalizedEmail) {
      lastSupabaseAuthEmailRef.current = normalizedEmail;
      setActiveView(computedTargetView);
      if (notifyUser) {
        showToast(`Conectado via Google como ${authUser.name}!`);
      }
    }
  };

  // Subscribe to Supabase Web/Desktop auth state (captures OAuth #access_token / ?code redirects)
  useEffect(() => {
    if (!isCloudConfigured) return;
    const cfg: CloudConfig = {
      supabaseUrl: effectiveSupabase.url,
      supabaseAnonKey: effectiveSupabase.anonKey,
      geminiApiKey: '',
    };
    return subscribeSupabaseAuthChanges(cfg, (authUser, isSignInEvent) => {
      applySupabaseAuthUser(authUser, isSignInEvent);
    });
  }, [isCloudConfigured, effectiveSupabase.url, effectiveSupabase.anonKey]);

  // Native Android Chrome Custom Tabs OAuth callback listener
  useEffect(() => {
    if (!isCloudConfigured) return;
    const cfg: CloudConfig = {
      supabaseUrl: effectiveSupabase.url,
      supabaseAnonKey: effectiveSupabase.anonKey,
      geminiApiKey: '',
    };
    return registerNativeOAuthListener(cfg, (authUser) => {
      applySupabaseAuthUser(authUser, true);
    });
  }, [isCloudConfigured, effectiveSupabase.url, effectiveSupabase.anonKey]);

  const handleLogin = (userId: string) => {
    const target = state.users.find((u) => u.id === userId);
    if (target && !target.isMasterAdmin && !isMasterAdminEmail(target.email)) {
      const userSchool = getEffectiveSchool(
        state.schools,
        target.schoolId,
        state.schoolName,
      );
      if (userSchool.status === 'suspended') {
        showToast(
          `A escola "${userSchool.name}" está temporariamente suspensa. Contate a administração.`,
        );
        return;
      }
    }
    setState((prev) => ({ ...prev, currentUserId: userId }));
    setPathFilterLevel('ALL');
    setActiveView(target?.role === 'teacher' ? 'teacher' : 'learn');
  };

  const buildFreshUserProfile = (payload: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    schoolId?: string;
    classId?: string;
    assignedTeacherId?: string;
    enrollmentType?: StudentEnrollmentType;
  }): UserProfile => {
    const master = isMasterAdminEmail(payload.email);
    const effectiveRole: UserRole = master ? 'teacher' : payload.role;
    const id = `user-${Date.now()}`;
    return {
      id,
      schoolId: payload.schoolId?.trim() || DEFAULT_SCHOOL_ID,
      name: payload.name,
      email: payload.email,
      password: hashPassword(payload.password),
      role: effectiveRole,
      isMasterAdmin: master,
      classId: master ? undefined : payload.classId,
      assignedTeacherId:
        effectiveRole === 'student' ? payload.assignedTeacherId : undefined,
      enrollmentType:
        effectiveRole === 'student'
          ? payload.enrollmentType ??
            (payload.assignedTeacherId
              ? 'vip'
              : payload.classId
                ? 'class'
                : 'independent')
          : undefined,
      teacherInviteCode:
        effectiveRole === 'teacher'
          ? generateTeacherInviteCode(payload.name, id, payload.email)
          : undefined,
      unlinkedNoticePending: false,
      avatarColor: AVATAR_COLORS[state.users.length % AVATAR_COLORS.length],
      activeLanguage: 'en',
      dialectByLanguage: {
        en: 'en-US',
        es: 'es-ES',
        fr: 'fr-FR',
        it: 'it-IT',
        de: 'de-DE',
        ru: 'ru-RU',
        ja: 'ja-JP',
        zh: 'zh-CN',
      },
      accent: 'en-US',
      dailyGoalMinutes: 15,
      todayMinutes: 0,
      xp: 0,
      streakDays: 1,
      completedTopicIds: [],
      skillScores: { listening: 45, reading: 45, speaking: 40, writing: 45 },
      vocab: [
        ...(loadedCourses[activeLanguage]?.vocab ??
          getCachedCourseData('en')?.vocab ??
          []),
      ],
      issuedCertificates: [],
      dailyQuests: {
        lessonsCompletedToday: 0,
        vocabReviewedToday: 0,
        tutorSessionsToday: 0,
        claimedQuestIds: [],
      },
      createdAt: new Date().toISOString().slice(0, 10),
    };
  };

  const handleRegister = async (payload: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    schoolId?: string;
    classId?: string;
    assignedTeacherId?: string;
    enrollmentType?: StudentEnrollmentType;
  }): Promise<{ ok: boolean; error?: string }> => {
    const master = isMasterAdminEmail(payload.email);
    const existing = state.users.find(
      (u) => u.email.toLowerCase() === payload.email.toLowerCase(),
    );

    if (existing && !(master && verifyPassword('admin123', existing.password))) {
      return { ok: false, error: 'Este e-mail já está cadastrado.' };
    }

    let remoteNotice = '';
    if (isCloudConfigured) {
      const supaRes = await signUpWithSupabaseEmail(
        {
          name: payload.name,
          email: payload.email,
          password: payload.password,
          role: master ? 'teacher' : payload.role,
        },
        state.cloudConfig,
      );
      if (
        !supaRes.ok &&
        !supaRes.error?.toLowerCase().includes('already registered')
      ) {
        return { ok: false, error: supaRes.error };
      }
      if (supaRes.needsEmailConfirmation) {
        remoteNotice = ' (confirme seu e-mail para autenticação na nuvem)';
      }
    }

    if (existing && master) {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === existing.id
            ? {
                ...u,
                name: payload.name,
                password: hashPassword(payload.password),
                role: 'teacher',
                isMasterAdmin: true,
              }
            : u,
        ),
        currentUserId: existing.id,
      }));
      setActiveView('teacher');
      showToast(
        `Conta Admin Mestre atualizada para ${payload.name}${remoteNotice}!`,
      );
      return { ok: true };
    }

    const newUser = buildFreshUserProfile({
      ...payload,
      schoolId: payload.schoolId || urlDetectedSchool?.id || DEFAULT_SCHOOL_ID,
    });
    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      currentUserId: newUser.id,
    }));
    setActiveView(newUser.role === 'teacher' ? 'teacher' : 'learn');
    showToast(`Bem-vindo(a), ${newUser.name}${remoteNotice}!`);
    return { ok: true };
  };

  const handleEmailAuthLogin = async (
    email: string,
    password: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    if (!isCloudConfigured) {
      return { ok: false, error: 'Supabase não configurado.' };
    }
    const res = await signInWithSupabaseEmail(email, password, state.cloudConfig);
    if (!res.ok || !res.user) {
      return { ok: false, error: res.error };
    }

    const authUser = res.user;
    const master = isMasterAdminEmail(authUser.email);
    const existing = state.users.find(
      (u) => u.email.toLowerCase() === authUser.email.toLowerCase(),
    );

    if (existing) {
      if (existing.blocked && !master) {
        void signOutSupabase(state.cloudConfig);
        return {
          ok: false,
          error: existing.blockedReason
            ? `Seu acesso foi suspenso pelo administrador (${existing.blockedReason}).`
            : 'Seu acesso foi suspenso pelo administrador.',
        };
      }
      const targetRole = master ? 'teacher' : existing.role;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === existing.id
            ? {
                ...u,
                password: hashPassword(password),
                role: targetRole,
                isMasterAdmin: u.isMasterAdmin || master,
              }
            : u,
        ),
        currentUserId: existing.id,
      }));
      setActiveView(targetRole === 'teacher' ? 'teacher' : 'learn');
      return { ok: true };
    }

    const created = buildFreshUserProfile({
      name: authUser.name,
      email: authUser.email,
      password,
      role: authUser.role ?? 'student',
    });
    setState((prev) => ({
      ...prev,
      users: [...prev.users, created],
      currentUserId: created.id,
    }));
    setActiveView(created.role === 'teacher' ? 'teacher' : 'learn');
    showToast(`Bem-vindo(a) de volta, ${created.name}!`);
    return { ok: true };
  };

  const handleGoogleLogin = async (): Promise<{ ok: boolean; error?: string }> => {
    if (!isCloudConfigured) {
      return { ok: false, error: 'Supabase não configurado.' };
    }
    const res = await signInWithSupabaseGoogle(state.cloudConfig);
    if (!res.ok) return { ok: false, error: res.error };
    return { ok: true };
  };

  const handleLogout = () => {
    lastSupabaseAuthEmailRef.current = null;
    setActiveTopic(null);
    setState((prev) => ({ ...prev, currentUserId: null }));
    void signOutSupabase(state.cloudConfig);
    if (
      typeof window !== 'undefined' &&
      (window.location.hash.includes('access_token') ||
        window.location.search.includes('code='))
    ) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const handleDeleteOwnAccount = async (
    userId: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    const cloudRes = await deleteMyCloudAccount(state.cloudConfig);
    if (!cloudRes.ok) {
      return { ok: false, error: cloudRes.error };
    }
    await clearOfflineOutbox();
    setPendingOutboxCount(0);
    onDeleteUser(userId);
    setShowPrivacyModal(false);
    handleLogout();
    return { ok: true };
  };

  return {
    urlDetectedSchool,
    applySupabaseAuthUser,
    handleLogin,
    handleRegister,
    handleEmailAuthLogin,
    handleGoogleLogin,
    handleLogout,
    handleDeleteOwnAccount,
  };
}
