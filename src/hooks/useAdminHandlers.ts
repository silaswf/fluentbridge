/**
 * @file src/hooks/useAdminHandlers.ts
 * @description Hook de administração e coordenação multi-tenant: papéis, bloqueios, escolas, códigos de professor, comunicados, retenção de áudio e planos de assinatura.
 * @exports useAdminHandlers
 */
import type { Dispatch, SetStateAction } from 'react';
import { isMasterAdminEmail } from '../config/appConfig';
import type {
  BillingConfig,
  PlatformState,
  SchoolNotice,
  SchoolTenant,
  SubscriptionPlanId,
  UserProfile,
} from '../types/learning';
import {
  requestAdminUserPasswordReset,
  type AdminPasswordResetResult,
} from '../utils/adminAuthClient';
import { purgeExpiredSpeakingAudios } from '../utils/audioRetention';
import { hashPassword } from '../utils/storage';
import {
  bulkReassignStudentsInSchool,
  resolveUserSchoolId,
} from '../utils/tenantEngine';
import { useTenantSchoolActions } from './useTenantSchoolActions';

export interface UseAdminHandlersOptions {
  state: PlatformState;
  setState: Dispatch<SetStateAction<PlatformState>>;
  currentUser: UserProfile | null;
  showToast: (msg: string) => void;
}

export function useAdminHandlers({
  state,
  setState,
  currentUser,
  showToast,
}: UseAdminHandlersOptions) {
  const {
    createSchool: handleCreateSchool,
    toggleSchoolStatus: handleToggleSchoolStatus,
    updateSchoolBranding: handleUpdateSchoolBranding,
    importSchoolStudentsCsv: handleImportSchoolStudentsCsv,
    allocateUserSchool: handleAllocateUserSchool,
    reassignStudentTeacher: handleReassignStudentTeacher,
    toggleSchoolAdminRole: handleToggleSchoolAdminRole,
  } = useTenantSchoolActions({
    setState,
    showToast,
    actorEmail: currentUser?.email,
  });

  const handleBulkReassignStudents = (
    studentIds: string[],
    teacherId?: string,
    classId?: string,
  ) => {
    if (!currentUser) return;
    const schoolId = resolveUserSchoolId(currentUser);
    setState((prev) => ({
      ...prev,
      users: bulkReassignStudentsInSchool(
        prev.users,
        studentIds,
        schoolId,
        teacherId,
        classId,
        currentUser.name,
      ),
    }));
    showToast(`${studentIds.length} aluno(s) transferido(s) em lote!`);
  };

  const handleCreateSchoolNotice = (
    notice: Omit<SchoolNotice, 'id' | 'createdAt'>,
  ) => {
    const created: SchoolNotice = {
      ...notice,
      id: `notice-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      schoolNotices: [created, ...(prev.schoolNotices ?? [])],
    }));
    showToast('Comunicado publicado no mural da escola!');
  };

  const handleDeleteSchoolNotice = (noticeId: string) => {
    setState((prev) => ({
      ...prev,
      schoolNotices: (prev.schoolNotices ?? []).filter((n) => n.id !== noticeId),
    }));
    showToast('Comunicado removido.');
  };

  const handleToggleUserRole = (userId: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== userId) return u;
        if (u.isMasterAdmin || isMasterAdminEmail(u.email)) return u;
        return { ...u, role: u.role === 'teacher' ? 'student' : 'teacher' };
      }),
    }));
    showToast('Perfil de usuário atualizado!');
  };

  const handleMoveUserClass = (userId: string, classId?: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === userId ? { ...u, classId } : u)),
    }));
    showToast('Turma do usuário atualizada.');
  };

  const handleDeleteUser = (userId: string) => {
    setState((prev) => {
      const target = prev.users.find((u) => u.id === userId);
      const canDelete =
        target && !target.isMasterAdmin && !isMasterAdminEmail(target.email);
      return {
        ...prev,
        users: prev.users.filter(
          (u) =>
            u.id !== userId ||
            Boolean(u.isMasterAdmin || isMasterAdminEmail(u.email)),
        ),
        deletedUserIds: canDelete
          ? Array.from(new Set([...(prev.deletedUserIds ?? []), userId]))
          : prev.deletedUserIds,
      };
    });
    showToast('Usuário removido.');
  };

  const handleUpdateTeacherAccessCode = (nextCode: string) => {
    const cleaned = nextCode.trim().toUpperCase();
    if (!cleaned) return;
    setState((prev) => ({ ...prev, teacherAccessCode: cleaned }));
    showToast(`Código de cadastro de professor atualizado: ${cleaned}`);
  };

  const handleToggleBlockUser = (userId: string, reason?: string) => {
    let wasBlocked = false;
    let targetName = '';
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== userId) return u;
        if (u.isMasterAdmin || isMasterAdminEmail(u.email)) return u;
        wasBlocked = Boolean(u.blocked);
        targetName = u.name;
        return {
          ...u,
          blocked: !u.blocked,
          blockedReason: !u.blocked ? reason?.trim() || undefined : undefined,
        };
      }),
    }));
    if (targetName) {
      showToast(
        wasBlocked
          ? `Acesso de ${targetName} liberado!`
          : `Acesso de ${targetName} bloqueado.`,
      );
    }
  };

  const handleResetUserLocalPassword = (
    userId: string,
    newPassword: string,
  ) => {
    if (!newPassword.trim()) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, password: hashPassword(newPassword) } : u,
      ),
    }));
    showToast('Senha local do usuário redefinida!');
  };

  const handleResetUserCloudPassword = async (
    userId: string,
    newPassword: string,
  ): Promise<AdminPasswordResetResult> => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) {
      return {
        ok: false,
        mode: 'direct',
        cloudUpdated: false,
        error: 'Usuário não encontrado.',
      };
    }
    if (target.isMasterAdmin || isMasterAdminEmail(target.email)) {
      return {
        ok: false,
        mode: 'direct',
        cloudUpdated: false,
        reason: 'cannot_reset_admin_account',
        error: 'Contas de Administrador Mestre devem redefinir a própria senha pelo perfil.',
      };
    }
    const res = await requestAdminUserPasswordReset({
      mode: 'direct',
      email: target.email,
      newPassword,
      name: target.name,
      role: target.role,
    });
    if (res.ok && res.cloudUpdated) {
      const hashed = hashPassword(newPassword);
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === userId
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
      }));
      showToast(
        res.createdInAuth
          ? `Conta criada na nuvem e senha de ${target.name} definida com sucesso!`
          : `Senha de ${target.name} atualizada na nuvem e localmente!`,
      );
    }
    return res;
  };

  const handleSendUserPasswordResetEmail = async (
    userId: string,
  ): Promise<AdminPasswordResetResult> => {
    const target = state.users.find((u) => u.id === userId);
    if (!target) {
      return {
        ok: false,
        mode: 'email',
        cloudSent: false,
        error: 'Usuário não encontrado.',
      };
    }
    if (target.isMasterAdmin || isMasterAdminEmail(target.email)) {
      return {
        ok: false,
        mode: 'email',
        cloudSent: false,
        reason: 'cannot_reset_admin_account',
        error: 'Contas de Administrador Mestre devem redefinir a própria senha pelo perfil.',
      };
    }
    const res = await requestAdminUserPasswordReset({
      mode: 'email',
      email: target.email,
    });
    if (res.ok && res.cloudSent) {
      showToast(`E-mail de redefinição enviado para ${target.email}!`);
    }
    return res;
  };

  const handleUpdateTeacherInviteCode = (teacherId: string, code: string) => {
    const clean = code
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9-]/g, '');
    if (clean.length < 4) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === teacherId ? { ...u, teacherInviteCode: clean } : u,
      ),
    }));
    showToast(`Código VIP atualizado para ${clean}!`);
  };

  const handleRunAudioRetentionCleanup = async (): Promise<string> => {
    const res = await purgeExpiredSpeakingAudios(
      state.submissions,
      state.cloudConfig,
    );
    if (res.purgedCount === 0) {
      showToast('Nenhum áudio expirado (> 60 dias) encontrado.');
      return 'Nenhum áudio expirado encontrado.';
    }
    setState((prev) => ({
      ...prev,
      submissions: res.nextSubmissions,
    }));
    const msg = `${res.purgedCount} áudio(s) > 60 dias limpos (feedbacks escritos preservados).`;
    showToast(msg);
    return msg;
  };

  const handleUpdateBillingConfig = (billingConfig: BillingConfig) => {
    setState((prev) => ({ ...prev, billingConfig }));
    showToast(
      billingConfig.billingEnabled
        ? 'Motor de cobrança marcado como ativo.'
        : 'Modo 100% gratuito ativo para todos os usuários.',
    );
  };

  const handleUpdateUserSubscription = (
    userId: string,
    planId: SubscriptionPlanId,
  ) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId
          ? {
              ...u,
              subscription: {
                ...(u.subscription ?? {}),
                planId,
                status:
                  planId === 'free' || planId === 'school_grant'
                    ? 'lifetime_free'
                    : 'active',
                provider: 'manual',
                grantedByAdmin: true,
                updatedAt: new Date().toISOString(),
              },
            }
          : u,
      ),
    }));
    showToast(`Plano atualizado para "${planId}".`);
  };

  const handleUpdateSchoolEnterpriseConfig = (
    schoolId: string,
    patch: Partial<
      Pick<
        SchoolTenant,
        'ssoConfig' | 'ltiConfig' | 'billingAutomation' | 'nationalLeagueOptIn' | 'curriculumGateMode'
      >
    >,
  ) => {
    setState((prev) => ({
      ...prev,
      schools: (prev.schools ?? []).map((s) =>
        s.id === schoolId ? { ...s, ...patch } : s,
      ),
    }));
    showToast('Configurações Enterprise / Liga da escola atualizadas!');
  };

  return {
    handleCreateSchool,
    handleToggleSchoolStatus,
    handleUpdateSchoolBranding,
    handleImportSchoolStudentsCsv,
    handleAllocateUserSchool,
    handleReassignStudentTeacher,
    handleToggleSchoolAdminRole,
    handleBulkReassignStudents,
    handleCreateSchoolNotice,
    handleDeleteSchoolNotice,
    handleToggleUserRole,
    handleMoveUserClass,
    handleDeleteUser,
    handleUpdateTeacherAccessCode,
    handleToggleBlockUser,
    handleResetUserLocalPassword,
    handleResetUserCloudPassword,
    handleSendUserPasswordResetEmail,
    handleUpdateTeacherInviteCode,
    handleRunAudioRetentionCleanup,
    handleUpdateBillingConfig,
    handleUpdateUserSubscription,
    handleUpdateSchoolEnterpriseConfig,
  };
}
