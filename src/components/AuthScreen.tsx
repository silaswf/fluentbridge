/**
 * @file src/components/AuthScreen.tsx
 * @description Tela de Login e Cadastro Dark Sober: OAuth Google, e-mail/senha com hash local, seletor PT/EN/ES e vínculo por Turma, VIP ou Autônomo.
 * @exports AuthScreen
 */
import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  KeyRound,
  LogIn,
  MailCheck,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  ANDROID_APK_DOWNLOAD_URL,
  DEFAULT_SUPABASE_URL,
  DEFAULT_TEACHER_ACCESS_CODE,
  isMasterAdminEmail,
  MASTER_ADMIN_EMAIL,
  WINDOWS_DOWNLOAD_URL,
} from '../config/appConfig';
import {
  buildSchoolSsoAuthUrl,
  getSsoProviderLabel,
} from '../utils/ssoEnterpriseEngine';
import { verifyPassword } from '../utils/storage';
import {
  detectPreferredBrowserLocale,
  hasExplicitUiLocale,
  tUi,
  type UiLocale,
} from '../utils/i18n';
import type {
  ClassGroup,
  SchoolTenant,
  StudentEnrollmentType,
  UserProfile,
  UserRole,
} from '../types/learning';
import type { LegalDocumentType } from '../data/legalDocuments';
import {
  DEFAULT_SCHOOL_ID,
  findSchoolByInviteCode,
  resolveEntitySchoolId,
  resolveUserSchoolId,
} from '../utils/tenantEngine';
import { TrialMiniLessonModal } from './TrialMiniLessonModal';

interface AuthScreenProps {
  schoolName: string;
  teacherName: string;
  teacherAccessCode?: string;
  users: UserProfile[];
  classes: ClassGroup[];
  schools?: SchoolTenant[];
  urlDetectedSchool?: SchoolTenant | null;
  cloudConfigured: boolean;
  initialAuthError?: string | null;
  uiLocale?: UiLocale;
  onChangeUiLocale?: (locale: UiLocale) => void;
  onOpenDownloadModal?: () => void;
  onOpenCertificateVerify?: () => void;
  onOpenLegal?: (doc: LegalDocumentType) => void;
  onLogin: (userId: string, options?: { isLocalFallback?: boolean }) => void;
  onEmailAuthLogin?: (
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  onGoogleLogin: () => Promise<{ ok: boolean; error?: string }>;
  onRequestPasswordReset?: (
    email: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  onRegister: (payload: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    schoolId?: string;
    classId?: string;
    assignedTeacherId?: string;
    enrollmentType?: StudentEnrollmentType;
  }) => Promise<{ ok: boolean; error?: string }> | { ok: boolean; error?: string };
}

export function AuthScreen({
  schoolName,
  teacherName,
  teacherAccessCode,
  users,
  classes,
  schools,
  urlDetectedSchool,
  cloudConfigured,
  initialAuthError,
  uiLocale = 'pt',
  onChangeUiLocale,
  onOpenDownloadModal,
  onOpenCertificateVerify,
  onOpenLegal,
  onLogin,
  onEmailAuthLogin,
  onGoogleLogin,
  onRequestPasswordReset,
  onRegister,
}: AuthScreenProps) {
  const [showTrialModal, setShowTrialModal] = useState(false);
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [role, setRole] = useState<UserRole>('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [classCode, setClassCode] = useState(classes[0]?.code ?? '');
  const [studentLinkMode, setStudentLinkMode] = useState<StudentEnrollmentType>('independent');
  const [vipTeacherCode, setVipTeacherCode] = useState('');
  const [confirmNoTeacher, setConfirmNoTeacher] = useState(false);
  const [confirmAgeOrGuardian, setConfirmAgeOrGuardian] = useState(false);
  const [teacherCode, setTeacherCode] = useState('');
  const [schoolInviteCode, setSchoolInviteCode] = useState(
    urlDetectedSchool?.inviteCode ?? '',
  );
  const [error, setError] = useState('');
  const [recoverySuccess, setRecoverySuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (onEmailAuthLogin && cloudConfigured) {
      setIsSubmitting(true);
      const remoteRes = await onEmailAuthLogin(email.trim(), password);
      setIsSubmitting(false);
      if (remoteRes.ok) return;
      // SEG-NEW-04: Fail-closed — com Supabase configurado, nunca permite bypass de senha via estado local
      setError(
        remoteRes.error ||
          'E-mail ou senha inválidos. Verifique seus dados ou crie uma conta.',
      );
      return;
    }

    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        verifyPassword(password, u.password),
    );
    if (found) {
      if (found.blocked) {
        setError(
          found.blockedReason ||
            'Seu acesso está suspenso pelo administrador.',
        );
        return;
      }
      onLogin(found.id);
      return;
    }

    setError('E-mail ou senha inválidos. Verifique seus dados ou crie uma conta.');
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Preencha nome, e-mail e senha para criar sua conta.');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As duas senhas digitadas não coincidem.');
      return;
    }

    const masterEmail = isMasterAdminEmail(email);
    const normalizedRole: UserRole = masterEmail ? 'teacher' : role;

    const expectedTeacherCode = (
      teacherAccessCode?.trim() || DEFAULT_TEACHER_ACCESS_CODE
    ).toUpperCase();

    if (normalizedRole === 'teacher' && !masterEmail) {
      if (!expectedTeacherCode) {
        setError(
          'Cadastro docente por código está desativado. Solicite ao administrador que gere um código no Painel Admin.',
        );
        return;
      }
      if (teacherCode.trim().toUpperCase() !== expectedTeacherCode) {
        setError(
          'Código de Autorização Docente inválido. Solicite o código ao Prof. Silas ou cadastre-se como Aluno(a).',
        );
        return;
      }
    }

    let matchedClassId: string | undefined;
    let matchedTeacherId: string | undefined;
    let resolvedEnrollmentType: StudentEnrollmentType | undefined;
    let resolvedSchoolId: string | undefined = urlDetectedSchool?.id;

    if (schoolInviteCode.trim()) {
      const matchedSchool = findSchoolByInviteCode(schools, schoolInviteCode);
      if (!matchedSchool) {
        setError(
          `Código de escola "${schoolInviteCode.trim().toUpperCase()}" não encontrado.`,
        );
        return;
      }
      resolvedSchoolId = matchedSchool.id;
    }

    if (normalizedRole === 'student') {
      resolvedEnrollmentType = studentLinkMode;
      if (studentLinkMode === 'class') {
        if (!classCode.trim()) {
          setError('Informe o código da turma ou selecione "Aluno VIP" / "Sem vínculo".');
          return;
        }
        const matched = classes.find(
          (c) => c.code.toLowerCase() === classCode.trim().toLowerCase(),
        );
        if (!matched) {
          setError(
            `Código de turma "${classCode}" não encontrado. Use um código válido (ex: ${classes
              .map((c) => c.code)
              .join(', ')}) ou escolha outra opção.`,
          );
          return;
        }
        matchedClassId = matched.id;
        matchedTeacherId = matched.teacherId ?? users.find((u) => u.role === 'teacher')?.id;
        resolvedSchoolId = resolveEntitySchoolId(matched);
      } else if (studentLinkMode === 'vip') {
        const cleanVip = vipTeacherCode.trim().toUpperCase();
        if (!cleanVip) {
          setError('Informe o código de vinculação do professor (ex: PROF-SILAS).');
          return;
        }
        const matchedTeacher = users.find(
          (u) =>
            u.role === 'teacher' &&
            (u.teacherInviteCode ?? '').toUpperCase() === cleanVip,
        );
        if (!matchedTeacher) {
          setError(
            `Código de professor "${cleanVip}" não encontrado. Peça o código ao seu professor ou selecione uma turma.`,
          );
          return;
        }
        matchedTeacherId = matchedTeacher.id;
        resolvedSchoolId = resolveUserSchoolId(matchedTeacher);
      } else if (!confirmNoTeacher) {
        setError(
          'Confirme na caixa de seleção que entende as restrições de estudar sem professor vinculado.',
        );
        return;
      }
    }

    if (!confirmAgeOrGuardian) {
      setError(
        'Confirme que tem 18 anos ou mais, ou autorização expressa do responsável legal (LGPD Art. 14).',
      );
      return;
    }

    setIsSubmitting(true);
    const res = await onRegister({
      name: name.trim(),
      email: email.trim(),
      password,
      role: normalizedRole,
      schoolId: resolvedSchoolId ?? DEFAULT_SCHOOL_ID,
      classId: matchedClassId,
      assignedTeacherId: matchedTeacherId,
      enrollmentType: resolvedEnrollmentType,
    });
    setIsSubmitting(false);
    if (!res.ok && res.error) {
      setError(res.error);
    }
  };

  const handleEnterpriseSsoClick = () => {
    if (!urlDetectedSchool?.ssoConfig?.enabled) return;
    if (
      !cloudConfigured &&
      urlDetectedSchool.ssoConfig.provider !== 'oidc'
    ) {
      setError('SSO Corporativo requer conexão com a nuvem configurada.');
      return;
    }
    const redirectTo =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}${window.location.search}`
        : '/';
    const ssoUrl = buildSchoolSsoAuthUrl(
      urlDetectedSchool,
      DEFAULT_SUPABASE_URL,
      redirectTo,
    );
    if (typeof window !== 'undefined') {
      window.location.assign(ssoUrl);
    }
  };

  const handleGoogleButtonClick = async () => {
    setError('');
    if (!cloudConfigured) {
      setError('Login com Google requer conexão com a nuvem configurada.');
      return;
    }
    setIsSubmitting(true);
    const res = await onGoogleLogin();
    setIsSubmitting(false);
    if (!res.ok) {
      setError(
        res.error ??
          'Não foi possível iniciar o login com Google. Verifique os URLs autorizados no Supabase.',
      );
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setRecoverySuccess('');
    if (!email.trim()) {
      setError('Informe seu e-mail cadastrado para receber o link de recuperação.');
      return;
    }
    if (!onRequestPasswordReset) {
      setError('Recuperação de senha indisponível no modo offline.');
      return;
    }
    setIsSubmitting(true);
    const res = await onRequestPasswordReset(email.trim());
    setIsSubmitting(false);
    if (!res.ok) {
      setError(res.error ?? 'Não foi possível enviar o link de recuperação.');
      return;
    }
    setRecoverySuccess(
      `Enviamos um link de recuperação para ${email.trim()}. Verifique sua caixa de entrada e spam.`,
    );
  };

  const accentColor = urlDetectedSchool?.primaryColor?.trim() || undefined;
  const schoolLogoUrl = urlDetectedSchool?.logoUrl?.trim() || undefined;

  return (
    <div className="safe-top safe-bottom relative min-h-screen overflow-hidden bg-[#090D16] px-4 py-8 text-slate-100 sm:px-6 lg:flex lg:items-center lg:justify-center">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-blue-600/12 blur-3xl"
        style={accentColor ? { backgroundColor: `${accentColor}26` } : undefined}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left Compact Highlights */}
        <div
          className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/75 p-6 backdrop-blur-md sm:p-8 lg:col-span-5"
          style={accentColor ? { borderColor: `${accentColor}55` } : undefined}
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <img
                src={schoolLogoUrl || './icons/icon-192.png'}
                alt={urlDetectedSchool?.name ?? schoolName}
                data-testid={schoolLogoUrl ? 'auth-school-logo' : 'auth-brand-icon'}
                className="h-10 w-10 rounded-xl border border-white/15 bg-white/10 object-cover p-0.5 shadow-sm"
              />
              <div
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-bold tracking-wide text-blue-300"
                style={
                  accentColor
                    ? {
                        borderColor: `${accentColor}66`,
                        backgroundColor: `${accentColor}22`,
                        color: '#f8fafc',
                      }
                    : undefined
                }
              >
                <Sparkles className="h-3.5 w-3.5 text-blue-300" />
                <span>{schoolName} · CEFR A1–C1</span>
              </div>
            </div>

            <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              17 idiomas. 1 método completo.
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
              Mentoria de {teacherName} com IA e sincronização em nuvem.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-2xl border border-white/8 bg-slate-950/60 p-3.5">
                <p className="font-mono text-base font-extrabold text-white">17 Idiomas</p>
                <p className="mt-0.5 text-[11px] text-slate-400">2.550 unidades A1–C1</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-slate-950/60 p-3.5">
                <p className="font-mono text-base font-extrabold text-white">100 Simulados</p>
                <p className="mt-0.5 text-[11px] text-slate-400">25 formatos oficiais</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-slate-950/60 p-3.5">
                <p className="font-mono text-base font-extrabold text-white">65 Sotaques</p>
                <p className="mt-0.5 text-[11px] text-slate-400">Voz neural &amp; Tradutor</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-slate-950/60 p-3.5">
                <p className="font-mono text-base font-extrabold text-white">850 Cenários</p>
                <p className="mt-0.5 text-[11px] text-slate-400">Tutor IA + Prof. real</p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
            {onOpenDownloadModal && (
              <button
                type="button"
                data-testid="auth-download-app-btn"
                onClick={onOpenDownloadModal}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-bold text-slate-200 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <Download className="h-4 w-4 text-blue-400" />
                <span>Baixar App (Windows · Android · iOS)</span>
              </button>
            )}
            {onOpenCertificateVerify && (
              <button
                type="button"
                data-testid="auth-verify-cert-btn"
                onClick={onOpenCertificateVerify}
                className="inline-flex min-h-9 w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25 hover:text-white cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Validar Certificado (Público)</span>
              </button>
            )}
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Progresso sincronizado
              </span>
              <span>Turma · VIP · Autônomo</span>
            </div>
          </div>
        </div>

        {/* Right Auth Form (Dark Sober Card) */}
        <div className="flex flex-col justify-center rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-2xl sm:p-8 lg:col-span-7">
          {onChangeUiLocale && (
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              {uiLocale === 'pt' && !hasExplicitUiLocale() && detectPreferredBrowserLocale() === 'en' ? (
                <button
                  type="button"
                  data-testid="auth-switch-en-btn"
                  onClick={() => onChangeUiLocale('en')}
                  className="rounded-lg border border-blue-500/40 bg-blue-500/10 px-2.5 py-1 text-[11px] font-bold text-blue-300 hover:bg-blue-500/20 cursor-pointer"
                >
                  {tUi(uiLocale, 'auth.switchEnPrompt')}
                </button>
              ) : (
                <span />
              )}
              <div data-testid="auth-locale-switcher" className="flex items-center gap-1">
                {(['pt', 'en', 'es'] as UiLocale[]).map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => onChangeUiLocale(loc)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition cursor-pointer ${
                      uiLocale === loc
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>
          )}
          {/* OAuth Redirect Error Banner */}
          {initialAuthError && (
            <div
              data-testid="auth-oauth-error-banner"
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/40 bg-amber-950/60 p-3.5 text-xs leading-relaxed text-amber-100"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{initialAuthError}</span>
            </div>
          )}

          {/* Tabs */}
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-800 bg-slate-950/90 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
                setRecoverySuccess('');
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                mode === 'login' || mode === 'forgot'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LogIn className="h-4 w-4" />
              <span>{tUi(uiLocale, 'auth.loginTab')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
                setRecoverySuccess('');
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition cursor-pointer ${
                mode === 'register'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>{tUi(uiLocale, 'auth.registerTab')}</span>
            </button>
          </div>

          {/* Enterprise SSO Button (#74) */}
          {urlDetectedSchool?.ssoConfig?.enabled && (
            <div className="mt-5">
              <button
                type="button"
                data-testid="auth-enterprise-sso-btn"
                disabled={isSubmitting}
                onClick={handleEnterpriseSsoClick}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-600 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-500 disabled:opacity-60 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>
                  Entrar com SSO ({getSsoProviderLabel(urlDetectedSchool.ssoConfig.provider)}) ·{' '}
                  {urlDetectedSchool.name}
                </span>
              </button>
            </div>
          )}

          {/* Google Login Button */}
          <div className="mt-5">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => void handleGoogleButtonClick()}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-white dark:bg-slate-900 py-2.5 text-sm font-bold text-slate-900 shadow-xs transition hover:bg-slate-100 disabled:opacity-60 cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>Entrar com Google</span>
            </button>

            <div className="my-4 flex items-center gap-3 text-[11px] font-semibold text-slate-300">
              <div className="h-px flex-1 bg-slate-800" />
              <span>ou com e-mail</span>
              <div className="h-px flex-1 bg-slate-800" />
            </div>
          </div>

          {mode === 'login' ? (
            <form onSubmit={(e) => void handleLoginSubmit(e)} className="space-y-4">
              <div>
                <label htmlFor="auth-login-email" className="text-xs font-bold text-slate-300">E-mail</label>
                <input
                  id="auth-login-email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'auth-login-error' : undefined}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="auth-login-password" className="text-xs font-bold text-slate-300">Senha</label>
                  <button
                    type="button"
                    data-testid="auth-forgot-password-btn"
                    onClick={() => {
                      setMode('forgot');
                      setError('');
                      setRecoverySuccess('');
                    }}
                    className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 hover:underline cursor-pointer"
                  >
                    Esqueci minha senha
                  </button>
                </div>
                <input
                  id="auth-login-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'auth-login-error' : undefined}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                />
              </div>

              <label
                htmlFor="auth-reg-lgpd-age"
                className="flex items-start gap-2 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-300 cursor-pointer"
              >
                <input
                  id="auth-reg-lgpd-age"
                  data-testid="auth-reg-lgpd-age"
                  type="checkbox"
                  checked={confirmAgeOrGuardian}
                  onChange={(e) => setConfirmAgeOrGuardian(e.target.checked)}
                  className="mt-0.5 rounded"
                />
                <span>
                  Confirmo ter 18 anos ou mais, ou possuir autorização expressa de um responsável legal (LGPD Art. 14).
                </span>
              </label>

              {error && (
                <p
                  id="auth-login-error"
                  role="alert"
                  aria-live="assertive"
                  className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                <span>{isSubmitting ? 'Entrando...' : 'Entrar na plataforma'}</span>
              </button>
            </form>
          ) : mode === 'forgot' ? (
            <form onSubmit={(e) => void handleForgotPasswordSubmit(e)} className="space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5 text-xs text-slate-300">
                <p className="flex items-center gap-2 font-bold text-white">
                  <KeyRound className="h-4 w-4 text-blue-400" />
                  Recuperação de senha
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Informe seu e-mail cadastrado (funciona tanto para contas de e-mail/senha quanto para contas criadas via Google que queiram definir senha). Enviaremos um link seguro — confira também as pastas de spam e lixeira.
                </p>
              </div>

              <div>
                <label htmlFor="auth-forgot-email" className="text-xs font-bold text-slate-300">E-mail</label>
                <input
                  id="auth-forgot-email"
                  type="email"
                  autoComplete="email"
                  required
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'auth-forgot-error' : undefined}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@exemplo.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                />
              </div>

              <label
                htmlFor="auth-reg-lgpd-age"
                className="flex items-start gap-2 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-300 cursor-pointer"
              >
                <input
                  id="auth-reg-lgpd-age"
                  data-testid="auth-reg-lgpd-age"
                  type="checkbox"
                  checked={confirmAgeOrGuardian}
                  onChange={(e) => setConfirmAgeOrGuardian(e.target.checked)}
                  className="mt-0.5 rounded"
                />
                <span>
                  Confirmo ter 18 anos ou mais, ou possuir autorização expressa de um responsável legal (LGPD Art. 14).
                </span>
              </label>

              {error && (
                <p
                  id="auth-forgot-error"
                  role="alert"
                  aria-live="assertive"
                  className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-200"
                >
                  {error}
                </p>
              )}

              {recoverySuccess && (
                <p
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-2.5 text-xs font-medium text-emerald-200"
                >
                  <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{recoverySuccess}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
              >
                <KeyRound className="h-4 w-4" />
                <span>{isSubmitting ? 'Enviando...' : 'Enviar link de recuperação'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setRecoverySuccess('');
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-950/60 py-2.5 text-xs font-bold text-slate-300 transition hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Voltar para o login</span>
              </button>
            </form>
          ) : (
            <form onSubmit={(e) => void handleRegisterSubmit(e)} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRole('student');
                    setError('');
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-bold transition cursor-pointer ${
                    role === 'student'
                      ? 'border-blue-500 bg-blue-500/15 text-blue-300'
                      : 'border-slate-700/80 bg-slate-950/50 text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                  }`}
                >
                  <Users className="h-4 w-4" />
                  <span>Sou Aluno(a)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole('teacher');
                    setError('');
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl border p-2.5 text-xs font-bold transition cursor-pointer ${
                    role === 'teacher'
                      ? 'border-purple-500 bg-purple-500/15 text-purple-300'
                      : 'border-slate-700/80 bg-slate-950/50 text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                  }`}
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>Sou Professor(a)</span>
                </button>
              </div>

              <div>
                <label htmlFor="auth-reg-name" className="text-xs font-bold text-slate-300">Nome completo</label>
                <input
                  id="auth-reg-name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: João Pedro Silva"
                  className="mt-1 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="auth-reg-email" className="text-xs font-bold text-slate-300">E-mail</label>
                <input
                  id="auth-reg-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="mt-1 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
                {isMasterAdminEmail(email) && (
                  <p className="mt-1.5 flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-950/50 px-2.5 py-1.5 text-[11px] font-bold text-amber-200">
                    <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                    E-mail mestre ({MASTER_ADMIN_EMAIL}) — privilégio total Admin/Professor.
                  </p>
                )}
                <p className="mt-1.5 rounded-lg border border-blue-500/25 bg-blue-950/35 px-2.5 py-1.5 text-[11px] leading-relaxed text-blue-200">
                  Já entrou com Google? Use &quot;Entrar com Google&quot; ou &quot;Esqueci minha senha&quot; para definir uma senha com segurança.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="auth-reg-password" className="text-xs font-bold text-slate-300">
                    Senha (mín. 6 caracteres)
                  </label>
                  <input
                    id="auth-reg-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Crie uma senha"
                    className="mt-1 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="auth-reg-confirm-password" className="text-xs font-bold text-slate-300">
                    Confirmar senha
                  </label>
                  <input
                    id="auth-reg-confirm-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita a senha"
                    className="mt-1 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              {role === 'student' && !isMasterAdminEmail(email) && (
                <div className="space-y-2.5 rounded-2xl border border-slate-800 bg-slate-950/60 p-3.5">
                  <span className="block text-xs font-bold text-slate-300">
                    Vínculo Docente
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'class', label: 'Turma' },
                        { id: 'vip', label: 'Aluno VIP' },
                        { id: 'independent', label: 'Sem vínculo' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setStudentLinkMode(opt.id);
                          setError('');
                        }}
                        className={`rounded-xl py-2 text-[11px] font-bold transition cursor-pointer ${
                          studentLinkMode === opt.id
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'border border-slate-700/80 bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {studentLinkMode === 'class' && (
                    <div>
                      <label htmlFor="auth-reg-class-code" className="sr-only">
                        Código da turma
                      </label>
                      <input
                        id="auth-reg-class-code"
                        value={classCode}
                        onChange={(e) => setClassCode(e.target.value.toUpperCase())}
                        placeholder="Ex: TURMA-A1, TURMA-B1, VIP-2026"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900 px-3.5 py-2 font-mono text-sm uppercase text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                      />
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {classes.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setClassCode(c.code)}
                            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-300 hover:border-blue-500 hover:text-blue-300 cursor-pointer"
                          >
                            {c.code}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {studentLinkMode === 'vip' && (
                    <div>
                      <label htmlFor="auth-reg-vip-code" className="sr-only">
                        Código do professor VIP
                      </label>
                      <input
                        id="auth-reg-vip-code"
                        value={vipTeacherCode}
                        onChange={(e) => setVipTeacherCode(e.target.value.toUpperCase())}
                        placeholder="Código do Professor (ex: PROF-SILAS)"
                        className="w-full rounded-xl border border-indigo-500/40 bg-slate-900 px-3.5 py-2 font-mono text-sm uppercase text-white placeholder:text-slate-500 focus:border-indigo-400 focus:outline-none"
                      />
                    </div>
                  )}

                  {studentLinkMode === 'independent' && (
                    <div className="rounded-xl border border-amber-500/30 bg-amber-950/40 p-3 text-[11px] leading-relaxed text-amber-200">
                      <p className="font-bold text-amber-100">
                        Modo autônomo (sem professor vinculado)
                      </p>
                      <p className="mt-0.5 text-amber-200/90">
                        Acesso às 2.500+ unidades nos 17 idiomas e Tutor IA liberado; envios de Speaking/Writing para correção docente ficam bloqueados até você se vincular.
                      </p>
                      <label htmlFor="auth-reg-no-teacher" className="mt-2 flex items-start gap-2 font-semibold text-amber-100 cursor-pointer">
                        <input
                          id="auth-reg-no-teacher"
                          type="checkbox"
                          checked={confirmNoTeacher}
                          onChange={(e) => setConfirmNoTeacher(e.target.checked)}
                          className="mt-0.5 rounded"
                        />
                        <span>
                          Confirmo continuar sem atribuição a um professor.
                        </span>
                      </label>
                    </div>
                  )}
                </div>
              )}

              {role === 'teacher' && !isMasterAdminEmail(email) && (
                <div className="rounded-2xl border border-purple-500/30 bg-purple-950/40 p-3.5 space-y-2.5">
                  <div>
                    <label htmlFor="auth-reg-teacher-code" className="text-xs font-bold text-purple-200">
                      Código de Autorização Docente *
                    </label>
                    <input
                      id="auth-reg-teacher-code"
                      required
                      value={teacherCode}
                      onChange={(e) => setTeacherCode(e.target.value.toUpperCase())}
                      placeholder="Código de convite docente"
                      className="mt-2 w-full rounded-xl border border-purple-500/40 bg-slate-900 px-3.5 py-2 font-mono text-sm uppercase text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="auth-reg-teacher-school-code" className="text-xs font-bold text-purple-200">
                      Código da Escola (opcional)
                    </label>
                    <input
                      id="auth-reg-teacher-school-code"
                      value={schoolInviteCode}
                      onChange={(e) => setSchoolInviteCode(e.target.value.toUpperCase())}
                      placeholder="Ex: ESCOLA-FB"
                      className="mt-1.5 w-full rounded-xl border border-purple-500/30 bg-slate-900 px-3.5 py-2 font-mono text-xs uppercase text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {role === 'student' && !isMasterAdminEmail(email) && (schools?.length ?? 0) > 1 && (
                <div>
                  <label htmlFor="auth-reg-student-school-code" className="text-xs font-bold text-slate-300">
                    Código da Escola (opcional)
                  </label>
                  <input
                    id="auth-reg-student-school-code"
                    value={schoolInviteCode}
                    onChange={(e) => setSchoolInviteCode(e.target.value.toUpperCase())}
                    placeholder="Ex: ESCOLA-FB (preenchido automático por turma/VIP)"
                    className="mt-1 w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2 font-mono text-xs uppercase text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              )}

              <label
                htmlFor="auth-reg-lgpd-age"
                className="flex items-start gap-2 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-300 cursor-pointer"
              >
                <input
                  id="auth-reg-lgpd-age"
                  data-testid="auth-reg-lgpd-age"
                  type="checkbox"
                  checked={confirmAgeOrGuardian}
                  onChange={(e) => setConfirmAgeOrGuardian(e.target.checked)}
                  className="mt-0.5 rounded"
                />
                <span>
                  Confirmo ter 18 anos ou mais, ou possuir autorização expressa de um responsável legal (LGPD Art. 14).
                </span>
              </label>

              {error && (
                <p
                  id="auth-reg-error"
                  role="alert"
                  aria-live="assertive"
                  className="rounded-xl border border-rose-500/40 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-200"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500 disabled:opacity-60 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isSubmitting ? 'Criando conta...' : 'Criar conta e entrar'}</span>
              </button>
            </form>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-4 text-[11px] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-emerald-400" />
              Supabase Cloud Sync
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="./privacidade.html"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="auth-privacy-link"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('privacy');
                  }
                }}
                className="inline-flex min-h-[24px] items-center font-semibold text-blue-300 underline-offset-2 hover:text-blue-200 hover:underline"
              >
                Privacidade
              </a>
              <a
                href="./termos.html"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="auth-terms-link"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }
                }}
                className="inline-flex min-h-[24px] items-center font-semibold text-blue-300 underline-offset-2 hover:text-blue-200 hover:underline"
              >
                Termos
              </a>
              <span>CEFR A1–C1</span>
            </div>
          </div>

          <div
            data-testid="auth-quick-downloads"
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-[11px] text-slate-300"
          >
            <span className="font-semibold text-slate-300">Apps nativos:</span>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={WINDOWS_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="download-windows-link"
                className="inline-flex min-h-6 items-center rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 font-bold text-slate-100 hover:bg-slate-700"
              >
                Windows .exe
              </a>
              <a
                href={ANDROID_APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="download-android-link"
                className="inline-flex min-h-6 items-center rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 font-bold text-slate-100 hover:bg-slate-700"
              >
                Android .apk
              </a>
              {onOpenCertificateVerify && (
                <button
                  type="button"
                  data-testid="gateway-verify-cert-btn"
                  onClick={onOpenCertificateVerify}
                  className="inline-flex min-h-6 items-center rounded-lg border border-emerald-700/60 bg-emerald-950/60 px-2 py-1 font-bold text-emerald-200 hover:bg-emerald-900/70 cursor-pointer"
                >
                  Verificar Certificado
                </button>
              )}
              <button
                type="button"
                data-testid="auth-try-mini-lesson-btn"
                onClick={() => setShowTrialModal(true)}
                className="inline-flex min-h-6 items-center rounded-lg border border-indigo-600/70 bg-indigo-950/70 px-2 py-1 font-bold text-indigo-200 hover:bg-indigo-900/70 cursor-pointer"
              >
                Testar 1 min (+30 XP)
              </button>
            </div>
          </div>
        </div>
      </div>
      <TrialMiniLessonModal open={showTrialModal} onClose={() => setShowTrialModal(false)} />
    </div>
  );
}
