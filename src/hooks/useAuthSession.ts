/**
 * @file src/hooks/useAuthSession.ts
 * @description Hook de sessão e autenticação do FluentBridge: login local/Supabase, cadastro, vinculação Google/senha sem perda de progresso, recuperação de senha, OAuth web/nativo, logout, exclusão LGPD e detecção de escola via URL (?escola=).
 * @exports useAuthSession, revokeGoogleCalendarBeforeAccountDelete
 */
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { isMasterAdminEmail } from '../config/appConfig';
import { getCachedCourseData, type LoadedCourseBundle } from '../data/courseLoader';
import { LANGUAGE_COURSES_META } from '../data/platformDefaults';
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
  clearPasswordRecoveryUrlParams,
  fetchCurrentSupabaseUser,
} from '../utils/supabaseAuth';
import {
  clearOAuthErrorFromUrl,
  deleteMyCloudAccount,
  getCloudAuthStatus,
  hasKnownCloudSession,
  parseOAuthRedirectError,
  registerNativeOAuthListener,
  requestPasswordReset,
  setActiveSupabaseConfig,
  signInWithSupabaseEmail,
  signInWithSupabaseGoogle,
  signOutSupabase,
  signUpWithSupabaseEmail,
  subscribeCloudAuthStatus,
  subscribeSupabaseAuthChanges,
  updateSupabaseUserPassword,
  type CloudAuthStatus,
  type SupabaseAuthUserInfo,
} from '../utils/cloudSync';
import { clearOfflineOutbox } from '../utils/offlineOutbox';
import { disconnectGoogleMeet } from '../utils/googleMeetClient';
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

function buildDefaultDialectByLanguage(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const course of LANGUAGE_COURSES_META) {
    if (course.dialects[0]?.code) {
      map[course.code] = course.dialects[0].code;
    }
  }
  return map;
}

/**
 * G03 — Revoga a conexão Google Calendar/Meet (Worker + R2) e limpa tokens efêmeros locais
 * antes de excluir a conta do usuário (idempotente com 1 retry automático).
 */
export async function revokeGoogleCalendarBeforeAccountDelete(
  user?: Pick<UserProfile, 'email' | 'googleCalendarEmail' | 'googleCalendarConnected'> | null,
  disconnectFn: typeof disconnectGoogleMeet = disconnectGoogleMeet,
): Promise<{ ok: boolean; error?: string }> {
  const email = (user?.googleCalendarEmail || user?.email || '').trim().toLowerCase();
  const clearLocalGoogleKeys = () => {
    if (typeof window === 'undefined') return;
    const localKeys = ['fb_google_meet_conn_v1'];
    if (email) localKeys.push(`fb_google_meet_conn_v1:${email}`);
    if (user?.email && user.email.trim().toLowerCase() !== email) {
      localKeys.push(`fb_google_meet_conn_v1:${user.email.trim().toLowerCase()}`);
    }
    for (const key of localKeys) {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Keep attempting independent local cleanup entries.
      }
    }
    try {
      window.sessionStorage.removeItem('fb_google_meet_token');
    } catch {
      // Local session cleanup is best effort; remote revocation status remains separate.
    }
  };

  if (!email) {
    clearLocalGoogleKeys();
    return { ok: true };
  }

  let res = await disconnectFn(email);
  if (!res.ok) {
    res = await disconnectFn(email);
  }
  clearLocalGoogleKeys();

  if (!res.ok) {
    return {
      ok: false,
      error:
        res.error ||
        'Não foi possível revogar a integração Google Calendar antes de excluir a conta. Tente novamente.',
    };
  }
  return { ok: true };
}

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
  const [oauthRedirectError, setOauthRedirectError] = useState<string | null>(null);
  const [showPasswordRecoveryModal, setShowPasswordRecoveryModal] = useState(false);
  const [cloudAuthStatus, setCloudAuthStatusState] = useState<CloudAuthStatus>(() =>
    getCloudAuthStatus(),
  );

  useEffect(() => {
    setActiveSupabaseConfig(
      isCloudConfigured
        ? {
            supabaseUrl: effectiveSupabase.url,
            supabaseAnonKey: effectiveSupabase.anonKey,
            geminiApiKey: '',
          }
        : undefined,
    );
  }, [isCloudConfigured, effectiveSupabase.url, effectiveSupabase.anonKey]);

  useEffect(() => {
    setCloudAuthStatusState(getCloudAuthStatus());
    return subscribeCloudAuthStatus(setCloudAuthStatusState);
  }, []);

  const clearOAuthRedirectError = () => setOauthRedirectError(null);

  useEffect(() => {
    const parsed = parseOAuthRedirectError();
    if (parsed) {
      setOauthRedirectError(parsed.friendlyMessagePt);
      clearOAuthErrorFromUrl();
    }
  }, []);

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

    const effectiveRole = knownExisting?.role ?? authUser.role ?? 'student';
    const computedTargetView: NavView =
      master || effectiveRole === 'teacher' || knownExisting?.isSchoolAdmin
        ? 'teacher'
        : 'learn';

    const hasGoogle =
      authUser.provider === 'google' ||
      Boolean(authUser.providers?.includes('google'));
    const hasEmail =
      authUser.provider === 'email' ||
      Boolean(authUser.providers?.includes('email'));
    const incomingProviders: Array<'google' | 'password'> = [];
    if (hasGoogle) incomingProviders.push('google');
    if (hasEmail) incomingProviders.push('password');
    if (incomingProviders.length === 0) incomingProviders.push('google');

    setState((prev) => {
      const existing = prev.users.find(
        (u) => u.email.toLowerCase() === normalizedEmail,
      );
      if (existing) {
        if (existing.blocked && !master) {
          return { ...prev, currentUserId: null };
        }
        const mergedProviders = Array.from(
          new Set<'google' | 'password'>([
            ...(existing.authProviders ?? []),
            ...incomingProviders,
            ...(existing.hasPasswordAuth || existing.password ? (['password'] as const) : []),
          ]),
        );
        return {
          ...prev,
          currentUserId: existing.id,
          users: prev.users.map((u) =>
            u.id === existing.id
              ? {
                  ...u,
                  role: master ? 'teacher' : u.role,
                  isMasterAdmin: u.isMasterAdmin || master,
                  blocked: master ? false : u.blocked,
                  isSchoolAdmin: u.isSchoolAdmin,
                  schoolId: u.schoolId,
                  classId: u.classId,
                  assignedTeacherId: u.assignedTeacherId,
                  xp: u.xp,
                  completedTopicIds: u.completedTopicIds,
                  vocab: u.vocab,
                  issuedCertificates: u.issuedCertificates,
                  authProviders: mergedProviders,
                }
              : u,
          ),
        };
      }
      const created: UserProfile = {
        id: `user-${Date.now()}`,
        name: authUser.name,
        email: authUser.email,
        password: '',
        authProviders: incomingProviders,
        hasPasswordAuth: incomingProviders.includes('password'),
        role: master ? 'teacher' : authUser.role ?? 'student',
        isMasterAdmin: master,
        avatarColor: AVATAR_COLORS[prev.users.length % AVATAR_COLORS.length],
        activeLanguage: 'en',
        dialectByLanguage: buildDefaultDialectByLanguage(),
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
        const displayName = knownExisting?.name ?? authUser.name;
        showToast(
          hasGoogle && !hasEmail
            ? `Conectado via Google como ${displayName}!`
            : `Conectado como ${displayName}!`,
        );
      }
    }
  };
  const applySupabaseAuthUserRef = useRef(applySupabaseAuthUser);
  applySupabaseAuthUserRef.current = applySupabaseAuthUser;

  // Subscribe to Supabase Web/Desktop auth state (captures OAuth #access_token / ?code redirects)
  useEffect(() => {
    if (!isCloudConfigured) return;
    const cfg: CloudConfig = {
      supabaseUrl: effectiveSupabase.url,
      supabaseAnonKey: effectiveSupabase.anonKey,
      geminiApiKey: '',
    };
    return subscribeSupabaseAuthChanges(
      cfg,
      (authUser, isSignInEvent) => {
        applySupabaseAuthUserRef.current(authUser, isSignInEvent);
      },
      () => {
        setShowPasswordRecoveryModal(true);
      },
    );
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
      applySupabaseAuthUserRef.current(authUser, true);
    });
  }, [isCloudConfigured, effectiveSupabase.url, effectiveSupabase.anonKey]);

  // Listen for native deep-link password recovery events
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onNativeRecovery = () => setShowPasswordRecoveryModal(true);
    window.addEventListener('fb-password-recovery', onNativeRecovery);
    return () => window.removeEventListener('fb-password-recovery', onNativeRecovery);
  }, []);

  const closePasswordRecoveryModal = () => {
    clearPasswordRecoveryUrlParams();
    setShowPasswordRecoveryModal(false);
  };

  const handleLogin = (
    userId: string,
    options?: { isLocalFallback?: boolean },
  ) => {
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
    const isAutomated =
      typeof navigator !== 'undefined' && navigator.webdriver === true;
    if (options?.isLocalFallback && isCloudConfigured && !isAutomated) {
      showToast(
        'Você entrou em modo local sem sessão na nuvem. Reconecte com Google ou e-mail da nuvem para usar Tutor IA, Vozes Neurais e Tradutor.',
      );
    }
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
      authProviders: ['password'],
      hasPasswordAuth: true,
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
      dialectByLanguage: buildDefaultDialectByLanguage(),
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
    const canLinkGoogleAccount = Boolean(
      existing &&
        (!existing.password ||
          (existing.authProviders?.includes('google') && !existing.hasPasswordAuth) ||
          existing.hasPasswordAuth === false),
    );

    if (
      existing &&
      !canLinkGoogleAccount &&
      !(master && verifyPassword('admin123', existing.password))
    ) {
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

    if (existing && canLinkGoogleAccount) {
      if (isCloudConfigured && hasKnownCloudSession()) {
        await updateSupabaseUserPassword(payload.password, state.cloudConfig).catch(
          () => undefined,
        );
      }
      const mergedProviders = Array.from(
        new Set<'google' | 'password'>([
          ...(existing.authProviders ?? ['google']),
          'password',
        ]),
      );
      const targetRole = master ? 'teacher' : existing.role;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === existing.id
            ? {
                ...u,
                name: u.name || payload.name,
                password: hashPassword(payload.password),
                hasPasswordAuth: true,
                authProviders: mergedProviders,
                role: targetRole,
                isMasterAdmin: u.isMasterAdmin || master,
                isSchoolAdmin: u.isSchoolAdmin,
                schoolId: u.schoolId,
                xp: u.xp,
              }
            : u,
        ),
        currentUserId: existing.id,
      }));
      setActiveView(
        master || targetRole === 'teacher' || existing.isSchoolAdmin
          ? 'teacher'
          : 'learn',
      );
      showToast(
        `Senha vinculada à conta Google (${existing.name || payload.name}) sem perda de progresso${remoteNotice}!`,
      );
      return { ok: true };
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
    const targetUser = state.users.find((u) => u.id === userId) ?? null;
    const revokeRes = await revokeGoogleCalendarBeforeAccountDelete(targetUser);
    if (!revokeRes.ok) {
      return { ok: false, error: revokeRes.error };
    }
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

  const handleRequestPasswordReset = async (
    email: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    if (!isCloudConfigured) {
      return { ok: false, error: 'Supabase não configurado.' };
    }
    return requestPasswordReset(email, state.cloudConfig);
  };

  const handleSetOrUpdatePassword = async (
    newPassword: string,
  ): Promise<{ ok: boolean; error?: string }> => {
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: 'A senha deve ter pelo menos 6 caracteres.' };
    }
    let sessionEmail: string | null = null;
    if (isCloudConfigured) {
      const res = await updateSupabaseUserPassword(newPassword, state.cloudConfig);
      if (!res.ok) {
        return res;
      }
      if (!state.currentUserId) {
        const supaUser = await fetchCurrentSupabaseUser(state.cloudConfig).catch(() => null);
        sessionEmail = supaUser?.email ? supaUser.email.toLowerCase() : null;
      }
    }
    clearPasswordRecoveryUrlParams();
    const hashed = hashPassword(newPassword);
    setState((prev) => {
      const targetId = prev.currentUserId;
      if (!targetId && !sessionEmail) return prev;
      return {
        ...prev,
        users: prev.users.map((u) =>
          (targetId && u.id === targetId) ||
          (sessionEmail && u.email.toLowerCase() === sessionEmail)
            ? {
                ...u,
                password: hashed,
                hasPasswordAuth: true,
                authProviders: Array.from(
                  new Set<'google' | 'password'>([
                    ...(u.authProviders ?? []),
                    'password',
                  ]),
                ),
              }
            : u,
        ),
      };
    });
    showToast('Senha atualizada com sucesso!');
    return { ok: true };
  };

  return {
    urlDetectedSchool,
    oauthRedirectError,
    clearOAuthRedirectError,
    showPasswordRecoveryModal,
    setShowPasswordRecoveryModal,
    closePasswordRecoveryModal,
    cloudAuthStatus,
    hasCloudSession: cloudAuthStatus === 'authenticated',
    applySupabaseAuthUser,
    handleLogin,
    handleRegister,
    handleEmailAuthLogin,
    handleGoogleLogin,
    handleLogout,
    handleDeleteOwnAccount,
    handleRequestPasswordReset,
    handleSetOrUpdatePassword,
  };
}
