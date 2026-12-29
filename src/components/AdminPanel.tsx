/**
 * @file src/components/AdminPanel.tsx
 * @description Painel Admin Mestre: controle de usuários, bloqueios, código docente, diagnóstico de 17 vozes neurais, cotas R2 em tempo real, retenção de áudio e telemetria.
 * @exports AdminPanel
 */
import { Suspense, lazy, useEffect, useState } from 'react';
import { Crown, ShieldAlert, Sparkles } from 'lucide-react';
import {
  DEFAULT_BACKEND_API_URL,
  DEFAULT_TEACHER_ACCESS_CODE,
  getEffectiveSupabaseConfig,
  isMasterAdminEmail,
} from '../config/appConfig';
import type {
  BillingConfig,
  ClassGroup,
  PlatformState,
  SchoolTenant,
  SubscriptionPlanId,
  UserProfile,
} from '../types/learning';
import {
  fetchBillingPlansStatus,
  type BillingPlansApiResponse,
} from '../utils/subscriptionEngine';
import {
  getSecurityAuditStatus,
  type SecurityAuditStatus,
} from '../utils/relationalSync';
import {
  fetchAdminQuotas,
  fetchTelemetryLogs,
  runSyntheticHealthChecks,
  type AdminQuotaSnapshot,
  type SyntheticHealthResult,
  type TelemetryErrorLog,
} from '../utils/telemetry';
import type { AdminPasswordResetResult } from '../utils/adminAuthClient';
import type { ParsedStudentCsvRow } from '../utils/qrCodeSvg';
import { ConfirmDialog } from './ConfirmDialog';
import { usePlatformPreferences } from '../contexts/PlatformPreferencesContext';
import { tUi } from '../utils/i18n';
import { AdminHealthAndRetentionSection } from './admin/AdminHealthAndRetentionSection';
import { AdminSchoolCodesCard } from './admin/AdminSchoolCodesCard';
import { AdminUsersTab } from './admin/AdminUsersTab';
import { AdminVoicesTab } from './admin/AdminVoicesTab';
import { AuditAndLatencyPanel } from './admin/AuditAndLatencyPanel';
import { QuotasAndBillingPanel } from './admin/QuotasAndBillingPanel';
import { SchoolsManagementPanel } from './admin/SchoolsManagementPanel';
import { WorkerAuditPanel } from './admin/WorkerAuditPanel';

const SecurityCompliancePanel = lazy(() =>
  import('./admin/SecurityCompliancePanel').then((m) => ({
    default: m.SecurityCompliancePanel,
  })),
);

interface AdminPanelProps {
  state: PlatformState;
  allUsersCount?: number;
  schools?: SchoolTenant[];
  classesAll?: ClassGroup[];
  usersAll?: UserProfile[];
  adminSchoolFilter?: string;
  onChangeAdminSchoolFilter?: (schoolId: string) => void;
  onCreateSchool?: (payload: {
    name: string;
    inviteCode?: string;
    ownerEmail: string;
    ownerName?: string;
    primaryColor?: string;
  }) => void;
  onToggleSchoolStatus?: (schoolId: string) => void;
  onUpdateSchoolBranding?: (
    schoolId: string,
    branding: {
      name?: string;
      primaryColor?: string;
      logoUrl?: string;
      geminiApiKey?: string;
    },
  ) => void;
  onImportSchoolStudents?: (
    schoolId: string,
    rows: ParsedStudentCsvRow[],
  ) => void;
  onUpdateSchoolEnterpriseConfig?: (
    schoolId: string,
    patch: Partial<
      Pick<
        SchoolTenant,
        'ssoConfig' | 'ltiConfig' | 'billingAutomation' | 'nationalLeagueOptIn'
      >
    >,
  ) => void;
  onToggleSchoolAdminRole?: (userId: string) => void;
  onAllocateUserSchool?: (userId: string, targetSchoolId: string) => void;
  currentUser: UserProfile;
  totalBuiltinTopicsCount: number;
  autoSyncStatus?: {
    state: 'idle' | 'syncing' | 'synced' | 'error';
    message?: string;
    updatedAt?: string;
  };
  onUpdateTeacherAccessCode: (nextCode: string) => void;
  onUpdateTeacherInviteCode: (teacherId: string, nextCode: string) => void;
  onLinkStudentToTeacher: (studentId: string, teacherId: string, mode: 'vip' | 'class') => void;
  onUnlinkStudentFromTeacher: (
    studentId: string,
    initiatedBy: 'teacher' | 'admin' | 'student',
  ) => void;
  onToggleBlockUser: (userId: string, reason?: string) => void;
  onToggleUserRole: (userId: string) => void;
  onMoveUserClass: (userId: string, classId?: string) => void;
  onResetUserLocalPassword: (userId: string, newPassword: string) => void;
  onResetUserCloudPassword?: (
    userId: string,
    newPassword: string,
  ) => Promise<AdminPasswordResetResult>;
  onSendUserPasswordResetEmail?: (
    userId: string,
  ) => Promise<AdminPasswordResetResult>;
  onDeleteUser: (userId: string) => void;
  onGoToTeacherStudio: () => void;
  onRunAudioRetentionCleanup?: () => Promise<string>;
  onUpdateBillingConfig?: (cfg: BillingConfig) => void;
  onUpdateUserSubscription?: (userId: string, planId: SubscriptionPlanId) => void;
}

export function AdminPanel({
  state,
  schools = [],
  classesAll,
  usersAll,
  adminSchoolFilter = 'ALL',
  onChangeAdminSchoolFilter,
  onCreateSchool,
  onToggleSchoolStatus,
  onUpdateSchoolBranding,
  onImportSchoolStudents,
  onUpdateSchoolEnterpriseConfig,
  onToggleSchoolAdminRole,
  onAllocateUserSchool,
  currentUser,
  totalBuiltinTopicsCount,
  autoSyncStatus,
  onUpdateTeacherAccessCode,
  onUpdateTeacherInviteCode,
  onLinkStudentToTeacher,
  onUnlinkStudentFromTeacher,
  onToggleBlockUser,
  onToggleUserRole,
  onMoveUserClass,
  onResetUserLocalPassword,
  onResetUserCloudPassword,
  onSendUserPasswordResetEmail,
  onDeleteUser,
  onGoToTeacherStudio,
  onRunAudioRetentionCleanup,
  onUpdateBillingConfig,
  onUpdateUserSubscription,
}: AdminPanelProps) {
  const { uiLocale } = usePlatformPreferences();
  const isMaster =
    Boolean(currentUser.isMasterAdmin) || isMasterAdminEmail(currentUser.email);

  const activeTeacherCode = (
    state.teacherAccessCode?.trim() || DEFAULT_TEACHER_ACCESS_CODE
  ).toUpperCase();

  const [activeTab, setActiveTab] = useState<'schools' | 'users' | 'voices_quotas' | 'security'>('schools');
  const [secStatus, setSecStatus] = useState<SecurityAuditStatus | null>(null);
  const [healthChecks, setHealthChecks] = useState<SyntheticHealthResult[]>([]);
  const [runningHealthCheck, setRunningHealthCheck] = useState(false);
  const [workerHealth, setWorkerHealth] = useState<{
    version?: string;
    languagesCount?: number;
    accentCount?: number;
    hasAi?: boolean;
    hasGemini?: boolean;
    hasAzureSpeech?: boolean;
    hasR2?: boolean;
  } | null>(null);
  const [quotasSnapshot, setQuotasSnapshot] = useState<AdminQuotaSnapshot | null>(null);
  const [loadingQuotas, setLoadingQuotas] = useState(false);
  const [billingStatus, setBillingStatus] = useState<BillingPlansApiResponse | null>(null);
  const [telemetryLogs, setTelemetryLogs] = useState<TelemetryErrorLog[]>([]);
  const [pendingConfirm, setPendingConfirm] = useState<{
    title: string;
    description: string;
    warningBox?: string;
    confirmLabel: string;
    tone: 'danger' | 'warning' | 'primary';
    action: () => void;
  } | null>(null);

  useEffect(() => {
    void getSecurityAuditStatus(state.cloudConfig).then(setSecStatus);
  }, [state.cloudConfig]);

  useEffect(() => {
    const base = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
    if (!base || typeof fetch === 'undefined') return;
    fetch(`${base}/api/health`)
      .then((r) => (r.ok ? r.json() : null))
      .then(
        (
          data: {
            version?: string;
            accentCount?: number;
            supportedLanguages?: string[];
            hasAiBinding?: boolean;
            hasGeminiSecret?: boolean;
            hasAzureSpeech?: boolean;
            hasR2Bucket?: boolean;
          } | null,
        ) => {
          if (data) {
            setWorkerHealth({
              version: data.version,
              languagesCount: data.supportedLanguages?.length ?? 17,
              accentCount: data.accentCount ?? 65,
              hasAi: Boolean(data.hasAiBinding),
              hasGemini: Boolean(data.hasGeminiSecret),
              hasAzureSpeech: Boolean(data.hasAzureSpeech),
              hasR2: Boolean(data.hasR2Bucket),
            });
          }
        },
      )
      .catch(() => undefined);
    void fetchTelemetryLogs().then(setTelemetryLogs);
    void fetchAdminQuotas(7).then(setQuotasSnapshot);
    void fetchBillingPlansStatus().then(setBillingStatus);
  }, []);

  if (!isMaster) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-xs">
        <ShieldAlert className="mx-auto h-10 w-10 text-rose-600" />
        <h1 className="mt-3 font-display text-xl font-extrabold text-slate-900">
          Acesso restrito ao Administrador Mestre
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Apenas a conta mestre ({currentUser.email} não autorizado) pode acessar controles administrativos globais.
        </p>
      </div>
    );
  }

  const teachersCount = state.users.filter((u) => u.role === 'teacher').length;
  const studentsCount = state.users.filter((u) => u.role === 'student').length;
  const unlinkedCount = state.users.filter(
    (u) => u.role === 'student' && !u.assignedTeacherId && !u.classId,
  ).length;
  const blockedCount = state.users.filter((u) => Boolean(u.blocked)).length;
  const supaCfg = getEffectiveSupabaseConfig(state.cloudConfig);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
            <Crown className="h-3.5 w-3.5 text-amber-600" />
            Administração Mestre · {currentUser.email}
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
            {tUi(uiLocale, 'admin.panelTitle')}
          </h1>
          <p className="mt-0.5 text-sm text-slate-600">
            {tUi(uiLocale, 'admin.panelSubtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToTeacherStudio}
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-blue-600" />
          <span>Ir para Modo Professor</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-slate-900">
            {state.users.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">Usuários totais</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-blue-600">
            {studentsCount}
          </p>
          <p className="text-xs font-semibold text-slate-500">Alunos</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-indigo-600">
            {teachersCount}
          </p>
          <p className="text-xs font-semibold text-slate-500">Professores</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-rose-600">
            {blockedCount}
          </p>
          <p className="text-xs font-semibold text-slate-500">Bloqueados</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-emerald-600">
            {totalBuiltinTopicsCount + state.customTopics.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">Unidades totais</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-amber-600">
            {state.submissions.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">Submissões</p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Seções do Painel Administrativo"
        className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
      >
        {(
          [
            { id: 'schools', label: 'Escolas & Códigos', testId: 'admin-tab-schools' },
            { id: 'users', label: `Usuários & Acessos (${state.users.length})`, testId: 'admin-tab-users' },
            { id: 'voices_quotas', label: 'Vozes, Cotas & Planos', testId: 'admin-tab-voices' },
            { id: 'security', label: 'Segurança, Worker & Saúde', testId: 'admin-tab-security' },
          ] as const
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={tab.testId}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'schools' && (
        <div className="space-y-6">
          <SchoolsManagementPanel
            schools={schools}
            users={usersAll ?? state.users}
            classes={classesAll ?? state.classes}
            adminSchoolFilter={adminSchoolFilter}
            onChangeAdminSchoolFilter={onChangeAdminSchoolFilter}
            onCreateSchool={onCreateSchool}
            onToggleSchoolStatus={onToggleSchoolStatus}
            onUpdateSchoolBranding={onUpdateSchoolBranding}
            onImportSchoolStudents={onImportSchoolStudents}
            onUpdateSchoolEnterpriseConfig={onUpdateSchoolEnterpriseConfig}
          />
          <AdminSchoolCodesCard
            activeTeacherCode={activeTeacherCode}
            onUpdateTeacherAccessCode={onUpdateTeacherAccessCode}
          />
        </div>
      )}

      {activeTab === 'users' && (
        <AdminUsersTab
          state={state}
          schools={schools}
          classesAll={classesAll}
          usersAll={usersAll}
          studentsCount={studentsCount}
          teachersCount={teachersCount}
          unlinkedCount={unlinkedCount}
          blockedCount={blockedCount}
          onAllocateUserSchool={onAllocateUserSchool}
          onLinkStudentToTeacher={onLinkStudentToTeacher}
          onUnlinkStudentFromTeacher={onUnlinkStudentFromTeacher}
          onUpdateTeacherInviteCode={onUpdateTeacherInviteCode}
          onMoveUserClass={onMoveUserClass}
          onToggleUserRole={onToggleUserRole}
          onToggleSchoolAdminRole={onToggleSchoolAdminRole}
          onUpdateUserSubscription={onUpdateUserSubscription}
          onToggleBlockUser={onToggleBlockUser}
          onResetUserLocalPassword={onResetUserLocalPassword}
          onResetUserCloudPassword={onResetUserCloudPassword}
          onSendUserPasswordResetEmail={onSendUserPasswordResetEmail}
          onDeleteUser={onDeleteUser}
          onRequestConfirm={setPendingConfirm}
        />
      )}

      {activeTab === 'voices_quotas' && (
        <div className="space-y-6">
          <AdminVoicesTab
            supabaseUrl={supaCfg.url}
            autoSyncState={autoSyncStatus?.state}
            workerHealth={workerHealth}
            azureQuotaSummary={quotasSnapshot?.azureQuotaSummary ?? null}
          />
          <QuotasAndBillingPanel
            quotasSnapshot={quotasSnapshot}
            loadingQuotas={loadingQuotas}
            onRefreshQuotas={() => {
              setLoadingQuotas(true);
              void fetchAdminQuotas(7)
                .then(setQuotasSnapshot)
                .finally(() => setLoadingQuotas(false));
            }}
            billingConfig={state.billingConfig}
            billingStatus={billingStatus}
            onUpdateBillingConfig={onUpdateBillingConfig}
            onRequestConfirm={(pending) =>
              setPendingConfirm({
                ...pending,
                tone: pending.tone ?? 'warning',
              })
            }
          />
        </div>
      )}

      {activeTab === 'security' && (
        <div className="space-y-6">
          <WorkerAuditPanel />
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-500">
                Carregando painel de governança e segurança…
              </div>
            }
          >
            <SecurityCompliancePanel
              secStatus={secStatus}
              auditLogs={state.auditLogs}
            />
          </Suspense>
          <AuditAndLatencyPanel
            auditLogs={state.auditLogs}
            quotasSnapshot={quotasSnapshot}
          />
          <AdminHealthAndRetentionSection
            submissions={state.submissions}
            secStatus={secStatus}
            hasR2={workerHealth?.hasR2}
            healthChecks={healthChecks}
            runningHealthCheck={runningHealthCheck}
            telemetryLogs={telemetryLogs}
            onRunAudioRetentionCleanup={onRunAudioRetentionCleanup}
            onRunHealthCheck={() => {
              setRunningHealthCheck(true);
              void runSyntheticHealthChecks()
                .then(setHealthChecks)
                .finally(() => setRunningHealthCheck(false));
            }}
            onRefreshTelemetry={() => void fetchTelemetryLogs().then(setTelemetryLogs)}
            onRequestConfirm={setPendingConfirm}
          />
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingConfirm)}
        title={pendingConfirm?.title ?? ''}
        description={pendingConfirm?.description ?? ''}
        warningBox={pendingConfirm?.warningBox}
        confirmLabel={pendingConfirm?.confirmLabel ?? 'Confirmar'}
        tone={pendingConfirm?.tone ?? 'warning'}
        onConfirm={() => {
          pendingConfirm?.action();
          setPendingConfirm(null);
        }}
        onCancel={() => setPendingConfirm(null)}
      />
    </div>
  );
}
