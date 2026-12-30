/**
 * @file src/components/admin/AdminUsersTab.tsx
 * @description Controle global de usuários, acessos, bloqueios, alocação em escolas/turmas, planos, senhas e exportação CSV no Painel Admin.
 * @exports AdminUsersTab
 */
import { useState } from 'react';
import {
  Download,
  Lock,
  Mail,
  Search,
  ShieldCheck,
  Trash2,
  Unlock,
  Users,
} from 'lucide-react';
import { isMasterAdminEmail } from '../../config/appConfig';
import { sanitizeCsvCell } from '../../utils/classReportCsv';
import type { AdminPasswordResetResult } from '../../utils/adminAuthClient';
import { getAccessibleAvatarColor } from '../../utils/theme';
import type {
  ClassGroup,
  PlatformState,
  SchoolTenant,
  SubscriptionPlanId,
  UserProfile,
} from '../../types/learning';
import {
  getEffectiveSchool,
  getSchoolClasses,
  getSchoolTeachers,
  resolveUserSchoolId,
} from '../../utils/tenantEngine';
import { SUBSCRIPTION_PLANS } from '../../utils/subscriptionEngine';
import { getTeacherDisplayName } from '../../utils/teacherDisplay';

interface AdminUsersTabProps {
  state: PlatformState;
  schools: SchoolTenant[];
  classesAll?: ClassGroup[];
  usersAll?: UserProfile[];
  studentsCount: number;
  teachersCount: number;
  unlinkedCount: number;
  blockedCount: number;
  onAllocateUserSchool?: (userId: string, targetSchoolId: string) => void;
  onLinkStudentToTeacher: (studentId: string, teacherId: string, mode: 'vip' | 'class') => void;
  onUnlinkStudentFromTeacher: (
    studentId: string,
    initiatedBy: 'teacher' | 'admin' | 'student',
  ) => void;
  onUpdateTeacherInviteCode: (teacherId: string, nextCode: string) => void;
  onMoveUserClass: (userId: string, classId?: string) => void;
  onToggleUserRole: (userId: string) => void;
  onToggleSchoolAdminRole?: (userId: string) => void;
  onUpdateUserSubscription?: (userId: string, planId: SubscriptionPlanId) => void;
  onToggleBlockUser: (userId: string, reason?: string) => void;
  onResetUserLocalPassword: (userId: string, newPassword: string) => void;
  onResetUserCloudPassword?: (
    userId: string,
    newPassword: string,
  ) => Promise<AdminPasswordResetResult>;
  onSendUserPasswordResetEmail?: (
    userId: string,
  ) => Promise<AdminPasswordResetResult>;
  onDeleteUser: (userId: string) => void;
  onRequestConfirm: (pending: {
    title: string;
    description: string;
    warningBox?: string;
    confirmLabel: string;
    tone: 'danger' | 'warning' | 'primary';
    action: () => void;
  }) => void;
}

export function AdminUsersTab({
  state,
  schools,
  classesAll,
  usersAll,
  studentsCount,
  teachersCount,
  unlinkedCount,
  blockedCount,
  onAllocateUserSchool,
  onLinkStudentToTeacher,
  onUnlinkStudentFromTeacher,
  onUpdateTeacherInviteCode,
  onMoveUserClass,
  onToggleUserRole,
  onToggleSchoolAdminRole,
  onUpdateUserSubscription,
  onToggleBlockUser,
  onResetUserLocalPassword,
  onResetUserCloudPassword,
  onSendUserPasswordResetEmail,
  onDeleteUser,
  onRequestConfirm,
}: AdminUsersTabProps) {
  const [search, setSearch] = useState('');
  const [pwFeedback, setPwFeedback] = useState<{
    tone: 'success' | 'warning' | 'error';
    text: string;
  } | null>(null);
  const [pwBusyUserId, setPwBusyUserId] = useState<string | null>(null);
  const [filter, setFilter] = useState<
    'all' | 'students' | 'teachers' | 'unlinked' | 'blocked'
  >('all');
  const [pwDraftByUser, setPwDraftByUser] = useState<Record<string, string>>({});
  const [inviteDraftByTeacher, setInviteDraftByTeacher] = useState<Record<string, string>>({});

  const filteredUsers = state.users.filter((u) => {
    if (filter === 'students' && u.role !== 'student') return false;
    if (filter === 'teachers' && u.role !== 'teacher') return false;
    if (
      filter === 'unlinked' &&
      !(u.role === 'student' && !u.assignedTeacherId && !u.classId)
    ) {
      return false;
    }
    if (filter === 'blocked' && !u.blocked) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  return (
    <section className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
            <Users className="h-5 w-5 text-blue-600" />
            <span>Controle de Usuários, Acessos e Bloqueios</span>
          </h2>
          <p className="text-xs text-slate-500">
            Bloqueie/libere contas instantaneamente, troque turmas, promova professores ou redefina senhas na nuvem (direto ou por e-mail de recuperação).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: `Todos (${state.users.length})` },
              { id: 'students', label: `Alunos (${studentsCount})` },
              { id: 'teachers', label: `Professores (${teachersCount})` },
              { id: 'unlinked', label: `Sem Professor (${unlinkedCount})` },
              { id: 'blocked', label: `Bloqueados (${blockedCount})` },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                filter === opt.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {opt.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              const header = 'Nome,Email,Papel,XP,Unidades,Turma,Bloqueado';
              const rows = filteredUsers.map((u) => {
                const clsName = state.classes.find((c) => c.id === u.classId)?.name ?? '';
                return [
                  u.name,
                  u.email,
                  u.role,
                  u.xp,
                  u.completedTopicIds.length,
                  clsName,
                  u.blocked ? 'Sim' : 'Nao',
                ]
                  .map((v) => sanitizeCsvCell(v))
                  .join(',');
              });
              const blob = new Blob([[header, ...rows].join('\n')], {
                type: 'text/csv;charset=utf-8;',
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `fluentbridge-usuarios-${new Date().toISOString().slice(0, 10)}.csv`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100 cursor-pointer"
          >
            <Download className="h-3 w-3" />
            <span>Exportar CSV</span>
          </button>
        </div>
      </div>

      <div className="relative mt-4">
        <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar usuário por nome ou e-mail..."
          className="w-full rounded-xl border border-slate-200 py-2.5 pr-4 pl-10 text-xs"
        />
      </div>

      <div className="mt-4 space-y-3">
        {filteredUsers.map((u) => {
          const isSelfMaster =
            Boolean(u.isMasterAdmin) || isMasterAdminEmail(u.email);
          return (
            <div
              key={u.id}
              className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 lg:flex-row lg:items-center ${
                u.blocked
                  ? 'border-rose-300 bg-rose-50/50'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white"
                  style={{ backgroundColor: getAccessibleAvatarColor(u.avatarColor) }}
                >
                  {u.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate font-display text-sm font-bold text-slate-900">
                      {u.name}
                    </p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        u.role === 'teacher'
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {isSelfMaster
                        ? 'Admin Mestre'
                        : u.role === 'teacher'
                          ? 'Professor'
                          : 'Aluno'}
                    </span>
                    {u.blocked && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                        <Lock className="h-2.5 w-2.5" />
                        Acesso Bloqueado
                      </span>
                    )}
                  </div>
                  <p className="truncate text-xs text-slate-500">
                    {u.email} · {u.xp} XP · {u.completedTopicIds.length} unidades ·{' '}
                    <strong className="text-slate-700">
                      {getEffectiveSchool(schools, resolveUserSchoolId(u), state.schoolName).name}
                    </strong>
                  </p>
                </div>
              </div>

              {!isSelfMaster ? (
                <div className="flex flex-wrap items-center gap-2">
                  {onAllocateUserSchool && schools.length > 0 && (
                    <select
                      value={resolveUserSchoolId(u)}
                      onChange={(e) => {
                        const targetSchoolId = e.target.value;
                        if (targetSchoolId === resolveUserSchoolId(u)) return;
                        const targetSchoolName = getEffectiveSchool(
                          schools,
                          targetSchoolId,
                          state.schoolName,
                        ).name;
                        onRequestConfirm({
                          tone: 'warning',
                          title: `Mover ${u.name} para "${targetSchoolName}"?`,
                          description:
                            'O usuário passará a enxergar apenas dados desta escola. Vínculos anteriores com professor ou turma de outra escola serão removidos automaticamente.',
                          confirmLabel: 'Confirmar alocação',
                          action: () => onAllocateUserSchool(u.id, targetSchoolId),
                        });
                      }}
                      className="rounded-xl border border-blue-200 bg-blue-50/70 px-2.5 py-1.5 text-xs font-semibold text-blue-950"
                      aria-label={`Escola de ${u.name}`}
                    >
                      {schools.map((sc) => (
                        <option key={sc.id} value={sc.id}>
                          Escola: {sc.name}
                        </option>
                      ))}
                    </select>
                  )}

                  {u.role === 'student' && (
                    <select
                      value={u.assignedTeacherId ?? ''}
                      onChange={(e) => {
                        const nextTeacherId = e.target.value;
                        const allUsers = usersAll ?? state.users;
                        const nextTeacherObj = allUsers.find((t) => t.id === nextTeacherId);
                        const nextTeacherName = nextTeacherObj
                          ? getTeacherDisplayName(nextTeacherObj, state.teacherName)
                          : undefined;
                        onRequestConfirm({
                          tone: nextTeacherId ? 'primary' : 'warning',
                          title: nextTeacherId
                            ? `Vincular ${u.name} a ${nextTeacherName ?? 'professor'}?`
                            : `Remover professor de ${u.name}?`,
                          description: nextTeacherId
                            ? `O aluno passará a ser acompanhado por ${nextTeacherName ?? 'este professor'} (modo VIP).`
                            : 'O aluno ficará sem professor vinculado e receberá aviso no próximo login.',
                          warningBox: nextTeacherId
                            ? undefined
                            : 'Sem professor vinculado, atividades com validação docente (Speaking/Writing para professor e tarefas VIP) ficarão restritas até nova vinculação.',
                          confirmLabel: nextTeacherId
                            ? 'Confirmar vinculação'
                            : 'Confirmar desvinculação',
                          action: () => {
                            if (nextTeacherId) {
                              onLinkStudentToTeacher(u.id, nextTeacherId, 'vip');
                            } else {
                              onUnlinkStudentFromTeacher(u.id, 'admin');
                            }
                          },
                        });
                      }}
                      className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-2.5 py-1.5 text-xs font-semibold text-indigo-900"
                      aria-label={`Professor responsável de ${u.name}`}
                    >
                      <option value="">Sem professor (VIP)</option>
                      {getSchoolTeachers(usersAll ?? state.users, resolveUserSchoolId(u)).map(
                        (t) => (
                          <option key={t.id} value={t.id}>
                            Prof. {getTeacherDisplayName(t, state.teacherName)}
                          </option>
                        ),
                      )}
                    </select>
                  )}

                  {u.role === 'teacher' && (
                    <div className="flex items-center gap-1 rounded-xl border border-purple-200 bg-purple-50/70 px-2 py-1">
                      <span className="text-[10px] font-bold text-purple-800">VIP:</span>
                      <input
                        type="text"
                        value={inviteDraftByTeacher[u.id] ?? u.teacherInviteCode ?? ''}
                        onChange={(e) =>
                          setInviteDraftByTeacher((prev) => ({
                            ...prev,
                            [u.id]: e.target.value.toUpperCase(),
                          }))
                        }
                        className="w-24 rounded-lg border border-purple-200 bg-white dark:bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] uppercase"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const nextCode = (
                            inviteDraftByTeacher[u.id] ??
                            u.teacherInviteCode ??
                            ''
                          ).trim();
                          if (nextCode) onUpdateTeacherInviteCode(u.id, nextCode);
                        }}
                        className="rounded-lg bg-purple-700 px-2 py-0.5 text-[10px] font-bold text-white hover:bg-purple-800 cursor-pointer"
                      >
                        OK
                      </button>
                    </div>
                  )}

                  <select
                    value={u.classId ?? ''}
                    onChange={(e) => onMoveUserClass(u.id, e.target.value || undefined)}
                    className="rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                    aria-label={`Turma de ${u.name}`}
                  >
                    <option value="">Sem turma</option>
                    {getSchoolClasses(classesAll ?? state.classes, resolveUserSchoolId(u)).map(
                      (c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ),
                    )}
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      onRequestConfirm({
                        tone: 'warning',
                        title: `Alterar papel de ${u.name}?`,
                        description:
                          u.role === 'teacher'
                            ? 'O usuário passará a ter perfil de Aluno.'
                            : 'O usuário passará a ter acesso ao Estúdio do Professor.',
                        confirmLabel: 'Confirmar alteração',
                        action: () => onToggleUserRole(u.id),
                      })
                    }
                    className="rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    {u.role === 'teacher' ? 'Tornar Aluno' : 'Promover Professor'}
                  </button>

                  {u.role === 'teacher' && onToggleSchoolAdminRole && (
                    <button
                      type="button"
                      onClick={() => onToggleSchoolAdminRole(u.id)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer ${
                        u.isSchoolAdmin
                          ? 'border-indigo-300 bg-indigo-100 text-indigo-900'
                          : 'border-slate-200 bg-white dark:bg-slate-900 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {u.isSchoolAdmin ? 'Coordenador ✓' : 'Tornar Coordenador'}
                    </button>
                  )}

                  {onUpdateUserSubscription && (
                    <select
                      value={
                        u.subscription?.planId ??
                        (u.assignedTeacherId || u.classId ? 'school_grant' : 'free')
                      }
                      onChange={(e) =>
                        onUpdateUserSubscription(u.id, e.target.value as SubscriptionPlanId)
                      }
                      className="rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                      aria-label={`Plano de ${u.name}`}
                    >
                      {SUBSCRIPTION_PLANS.map((p) => (
                        <option key={p.id} value={p.id}>
                          Plano: {p.badgePt}
                        </option>
                      ))}
                    </select>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      onRequestConfirm({
                        tone: u.blocked ? 'primary' : 'danger',
                        title: u.blocked
                          ? `Liberar acesso de ${u.name}?`
                          : `Bloquear acesso de ${u.name}?`,
                        description: u.blocked
                          ? 'O usuário poderá fazer login normalmente novamente.'
                          : 'O usuário será impedido de entrar na plataforma até ser liberado.',
                        confirmLabel: u.blocked ? 'Sim, liberar' : 'Sim, bloquear',
                        action: () =>
                          onToggleBlockUser(
                            u.id,
                            u.blocked ? undefined : 'Suspenso pelo administrador',
                          ),
                      })
                    }
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                      u.blocked
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                    }`}
                  >
                    {u.blocked ? (
                      <>
                        <Unlock className="h-3.5 w-3.5" />
                        <span>Liberar</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        <span>Bloquear</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center gap-1">
                    <input
                      type="password"
                      aria-label={`Nova senha para ${u.name}`}
                      value={pwDraftByUser[u.id] ?? ''}
                      onChange={(e) =>
                        setPwDraftByUser((prev) => ({ ...prev, [u.id]: e.target.value }))
                      }
                      placeholder="Nova senha"
                      className="w-24 rounded-xl border border-slate-200 px-2 py-1.5 text-[11px]"
                    />
                    <button
                      type="button"
                      data-testid="admin-reset-password-direct-btn"
                      disabled={pwBusyUserId === u.id}
                      onClick={async () => {
                        const nextPw = (pwDraftByUser[u.id] ?? '').trim();
                        if (nextPw.length < 6) {
                          setPwFeedback({
                            tone: 'warning',
                            text: `A nova senha de ${u.name} deve ter no mínimo 6 caracteres.`,
                          });
                          return;
                        }
                        if (onResetUserCloudPassword) {
                          setPwBusyUserId(u.id);
                          setPwFeedback(null);
                          try {
                            const res = await onResetUserCloudPassword(u.id, nextPw);
                            if (res.ok && res.cloudUpdated) {
                              setPwDraftByUser((prev) => ({ ...prev, [u.id]: '' }));
                              setPwFeedback({
                                tone: 'success',
                                text: res.createdInAuth
                                  ? `Conta de ${u.name} criada no Supabase Auth e senha definida com sucesso.`
                                  : `Senha de ${u.name} atualizada na nuvem e localmente com sucesso.`,
                              });
                            } else {
                              setPwFeedback({
                                tone:
                                  res.reason === 'service_role_not_configured'
                                    ? 'warning'
                                    : 'error',
                                text:
                                  res.error ??
                                  `Não foi possível atualizar a senha de ${u.name} na nuvem.`,
                              });
                            }
                          } finally {
                            setPwBusyUserId(null);
                          }
                          return;
                        }
                        onResetUserLocalPassword(u.id, nextPw);
                        setPwDraftByUser((prev) => ({ ...prev, [u.id]: '' }));
                        setPwFeedback({
                          tone: 'warning',
                          text: `Senha local de ${u.name} redefinida (modo offline/local).`,
                        });
                      }}
                      className="rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60 cursor-pointer"
                    >
                      {pwBusyUserId === u.id ? 'Salvando...' : 'Definir senha'}
                    </button>
                    {onSendUserPasswordResetEmail && (
                      <button
                        type="button"
                        data-testid="admin-reset-password-email-btn"
                        disabled={pwBusyUserId === u.id}
                        onClick={async () => {
                          setPwBusyUserId(u.id);
                          setPwFeedback(null);
                          try {
                            const res = await onSendUserPasswordResetEmail(u.id);
                            if (res.ok && res.cloudSent) {
                              setPwFeedback({
                                tone: 'success',
                                text: `E-mail de redefinição enviado para ${u.email} (confira spam/lixeira).`,
                              });
                            } else {
                              setPwFeedback({
                                tone: 'error',
                                text:
                                  res.error ??
                                  `Não foi possível enviar e-mail de redefinição para ${u.email}.`,
                              });
                            }
                          } finally {
                            setPwBusyUserId(null);
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700 hover:bg-blue-100 disabled:opacity-60 cursor-pointer"
                        title={`Enviar link de redefinição para ${u.email}`}
                      >
                        <Mail className="h-3 w-3" />
                        <span>Enviar e-mail</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onRequestConfirm({
                        title: `Excluir conta de ${u.name}?`,
                        description: `Esta ação removerá permanentemente o usuário ${u.email} da lista local.`,
                        warningBox:
                          'A exclusão não pode ser desfeita localmente. Caso o usuário esteja vinculado a uma turma ou professor, o vínculo será removido.',
                        confirmLabel: 'Excluir usuário',
                        tone: 'danger',
                        action: () => onDeleteUser(u.id),
                      })
                    }
                    className="rounded-xl border border-rose-200 bg-white dark:bg-slate-900 p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Excluir usuário"
                    aria-label={`Excluir ${u.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                  <ShieldCheck className="h-4 w-4" />
                  Conta protegida (Admin Mestre)
                </span>
              )}
            </div>
          );
        })}
      </div>
      {pwFeedback && (
        <p
          role={pwFeedback.tone === 'error' ? 'alert' : 'status'}
          data-testid="admin-password-feedback"
          className={`mt-3 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
            pwFeedback.tone === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : pwFeedback.tone === 'warning'
                ? 'border-amber-200 bg-amber-50 text-amber-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          {pwFeedback.text}
        </p>
      )}
    </section>
  );
}
