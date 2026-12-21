/**
 * @file src/components/teacher/ClassesManagementTab.tsx
 * @description Aba de Gestão de Turmas, Alunos, Certificados, Boletim 1:1, Tarefas, VIP e Permissões no Estúdio do Professor.
 * @exports ClassesManagementTab
 */
import { useState } from 'react';
import {
  Award,
  CalendarClock,
  Check,
  Copy,
  Crown,
  Download,
  FileText,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type {
  CEFRLevel,
  ClassGroup,
  FixedLiveClassroomConfig,
  LanguageCode,
  PlatformState,
  RecurringClassSlot,
  UserProfile,
} from '../../types/learning';
import {
  canManageClassSchedule,
  canManageStudentSchedule,
  formatRecurringSchedulePt,
} from '../../utils/recurringScheduleEngine';
import { StudentScheduleModal } from './StudentScheduleModal';
import {
  DEFAULT_TEACHER_ACCESS_CODE,
  isMasterAdminEmail,
  MASTER_ADMIN_EMAIL,
} from '../../config/appConfig';
import { getLanguageCourseMeta, LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import {
  buildSchoolMonthlyReport,
  exportMonthlyReportCsv,
  openPrintableMonthlyReport,
} from '../../utils/classReportEngine';
import { downloadPedagogicalReportPdf } from '../../utils/pedagogicalReportPdf';
import { getTeacherDisplayName } from '../../utils/teacherDisplay';
import { AssignmentsSection } from './AssignmentsSection';
import { VipStudentsPanel } from './VipStudentsPanel';

interface ClassesManagementTabProps {
  state: PlatformState;
  currentUser: UserProfile;
  isMaster: boolean;
  onCreateClass: (payload: {
    name: string;
    level: CEFRLevel;
    schedule: string;
    description: string;
    languageCode?: LanguageCode;
  }) => void;
  onDeleteClass: (classId: string) => void;
  onIssueCertificateToStudent: (studentId: string, level: CEFRLevel) => void;
  onToggleUserRole: (userId: string) => void;
  onMoveUserClass: (userId: string, classId?: string) => void;
  onDeleteUser: (userId: string) => void;
  onLinkStudentToTeacher?: (studentId: string, teacherId: string) => void;
  onUnlinkStudentFromTeacher?: (studentId: string) => void;
  onReassignStudentTeacher?: (studentId: string, newTeacherId: string | undefined) => void;
  onCreateAssignment?: (payload: {
    title: string;
    description: string;
    classId?: string;
    studentId?: string;
    languageCode: LanguageCode;
    topicId?: string;
    dueDate: string;
  }) => void;
  onDeleteAssignment?: (assignmentId: string) => void;
  onUpdateStudentSchedule?: (
    studentId: string,
    payload: {
      recurringSchedule: RecurringClassSlot[];
      fixedClassroom?: FixedLiveClassroomConfig;
    },
  ) => void;
  onUpdateClassSchedule?: (
    classId: string,
    payload: {
      recurringSchedule: RecurringClassSlot[];
      fixedClassroom?: FixedLiveClassroomConfig;
    },
  ) => void;
  onOpenStudentReport: (studentId: string, languageCode?: LanguageCode) => void;
  onRequestConfirm: (pending: {
    title: string;
    description: string;
    warningBox?: string;
    confirmLabel: string;
    tone: 'danger' | 'warning' | 'primary';
    action: () => void;
  }) => void;
}

export function ClassesManagementTab({
  state,
  currentUser,
  isMaster,
  onCreateClass,
  onDeleteClass,
  onIssueCertificateToStudent,
  onToggleUserRole,
  onMoveUserClass,
  onDeleteUser,
  onLinkStudentToTeacher,
  onUnlinkStudentFromTeacher,
  onReassignStudentTeacher,
  onCreateAssignment,
  onDeleteAssignment,
  onUpdateStudentSchedule,
  onUpdateClassSchedule,
  onOpenStudentReport,
  onRequestConfirm,
}: ClassesManagementTabProps) {
  const [newClassName, setNewClassName] = useState('');
  const [newClassLevel, setNewClassLevel] = useState<CEFRLevel>('A2');
  const [newClassLang, setNewClassLang] = useState<LanguageCode>(
    currentUser.activeLanguage ?? 'en',
  );
  const [newClassSchedule, setNewClassSchedule] = useState('');
  const [newClassDesc, setNewClassDesc] = useState('');
  const [certTargetLevel, setCertTargetLevel] = useState<Record<string, CEFRLevel>>({});
  const [copiedClassId, setCopiedClassId] = useState<string | null>(null);
  const [userSearch, setUserSearch] = useState('');
  const [scheduleTarget, setScheduleTarget] = useState<
    | { type: 'class'; cls: ClassGroup }
    | { type: 'student'; student: UserProfile }
    | null
  >(null);

  const handleCreateClassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    onCreateClass({
      name: newClassName.trim(),
      level: newClassLevel,
      languageCode: newClassLang,
      schedule: newClassSchedule.trim() || 'Horário flexível',
      description:
        newClassDesc.trim() || 'Turma de acompanhamento das 4 habilidades.',
    });
    setNewClassName('');
    setNewClassSchedule('');
    setNewClassDesc('');
  };

  const students = state.users.filter((u) => u.role === 'student');
  const getClassName = (classId?: string) =>
    state.classes.find((c) => c.id === classId)?.name ?? 'Sem turma';

  const monthlyReport = buildSchoolMonthlyReport({
    schoolName: state.schoolName,
    users: state.users,
    classes: state.classes,
    schoolId: currentUser.schoolId ?? 'school-fluentbridge-main',
  });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-4 lg:self-start">
        <form
          onSubmit={handleCreateClassSubmit}
          className="space-y-4 rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-xs"
        >
          <h2 className="font-display text-lg font-bold text-slate-900">
            Nova Turma
          </h2>
          <div>
            <label className="text-xs font-bold text-slate-700">Nome da Turma *</label>
            <input
              required
              value={newClassName}
              onChange={(e) => setNewClassName(e.target.value)}
              placeholder="Ex: Turma A2 · Terça Noite"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="new-class-language" className="text-xs font-bold text-slate-700">
              Idioma
            </label>
            <select
              id="new-class-language"
              value={newClassLang}
              onChange={(e) => setNewClassLang(e.target.value as LanguageCode)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            >
              {LANGUAGE_COURSES_META.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.namePt} ({lang.code.toUpperCase()})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-bold text-slate-700">Nível</label>
              <select
                value={newClassLevel}
                onChange={(e) => setNewClassLevel(e.target.value as CEFRLevel)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              >
                {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700">Horário</label>
              <input
                value={newClassSchedule}
                onChange={(e) => setNewClassSchedule(e.target.value)}
                placeholder="Ter/Qui 19h"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-700">Descrição</label>
            <textarea
              rows={2}
              value={newClassDesc}
              onChange={(e) => setNewClassDesc(e.target.value)}
              placeholder="Objetivos e foco da turma..."
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Criar turma e gerar código</span>
          </button>
        </form>

        {students.length > 0 && (
          <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3">
            <h3 className="font-display text-sm font-extrabold text-slate-900">
              Analytics Médio da Escola
            </h3>
            {(['listening', 'reading', 'speaking', 'writing'] as const).map((sk) => {
              const avg = Math.round(
                students.reduce((acc, s) => acc + (s.skillScores[sk] ?? 50), 0) /
                  students.length,
              );
              return (
                <div key={sk} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span className="capitalize">{sk}</span>
                    <span className="font-mono">{avg}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: `${avg}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3 text-center">
              <div>
                <p className="font-mono text-base font-extrabold text-indigo-800">
                  {students.reduce((acc, s) => acc + (s.completedTopicIds?.length ?? 0), 0)}
                </p>
                <p className="text-[10px] font-bold text-indigo-700">Unid. Concluídas</p>
              </div>
              <div>
                <p className="font-mono text-base font-extrabold text-emerald-700">
                  {students.reduce((acc, s) => acc + (s.examAttempts?.length ?? 0), 0)}
                </p>
                <p className="text-[10px] font-bold text-emerald-700">Simulados Feitos</p>
              </div>
              <div>
                <p className="font-mono text-base font-extrabold text-amber-700">
                  {students.filter((s) => (s.streakDays ?? 0) >= 3).length}/{students.length}
                </p>
                <p className="text-[10px] font-bold text-amber-700">Ativos (3d+)</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] text-slate-600">
                <span className="font-bold text-slate-800">
                  Boletim Mensal ({monthlyReport.monthLabel})
                </span>{' '}
                · Evasão (&gt;7d):{' '}
                <strong className="text-rose-700">{monthlyReport.atRiskCount}</strong>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => exportMonthlyReportCsv(monthlyReport)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Download className="h-3 w-3" />
                  <span>CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => openPrintableMonthlyReport(monthlyReport)}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-blue-700 cursor-pointer"
                >
                  <FileText className="h-3 w-3" />
                  <span>PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {onCreateAssignment && (
          <AssignmentsSection
            classes={state.classes}
            assignments={state.assignments ?? []}
            onCreateAssignment={onCreateAssignment}
            onDeleteAssignment={onDeleteAssignment}
            onRequestConfirm={onRequestConfirm}
          />
        )}
      </div>

      <div className="space-y-4 lg:col-span-8">
        <h2 className="font-display text-sm font-bold tracking-wide text-slate-500 uppercase">
          Turmas Ativas ({state.classes.length}) & Alunos ({students.length})
        </h2>

        {state.classes.map((cls: ClassGroup) => {
          const enrolled = students.filter((s) => s.classId === cls.id);
          return (
            <div
              key={cls.id}
              className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-2xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700">
                      {cls.level}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-700">
                      {getLanguageCourseMeta(cls.languageCode ?? 'en').flag}{' '}
                      {(cls.languageCode ?? 'en').toUpperCase()}
                    </span>
                    <h3 className="font-display text-base font-extrabold text-slate-900">
                      {cls.name}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {cls.recurringSchedule?.length
                      ? formatRecurringSchedulePt(cls.recurringSchedule)
                      : cls.schedule}{' '}
                    · {cls.description}
                  </p>
                  {cls.fixedClassroom?.meetingUrl && (
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                      Sala Fixa Ativa ({cls.fixedClassroom.provider === 'jitsi' ? 'Jitsi' : cls.fixedClassroom.provider === 'google_meet' ? 'Meet' : 'Teams'})
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {onUpdateClassSchedule && canManageClassSchedule(currentUser, cls) && (
                    <button
                      type="button"
                      data-testid="edit-class-schedule-btn"
                      onClick={() => setScheduleTarget({ type: 'class', cls })}
                      className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100 cursor-pointer"
                    >
                      <CalendarClock className="h-3.5 w-3.5" />
                      <span>Horários &amp; Sala</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard?.writeText(cls.code);
                      setCopiedClassId(cls.id);
                      window.setTimeout(() => setCopiedClassId(null), 1800);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
                    title="Copiar código da turma"
                  >
                    {copiedClassId === cls.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-slate-500" />
                    )}
                    <span>Código: {cls.code}</span>
                  </button>
                  {state.classes.length > 1 &&
                    (isMaster ||
                      Boolean(currentUser.isSchoolAdmin) ||
                      !cls.teacherId ||
                      cls.teacherId === currentUser.id) && (
                    <button
                      type="button"
                      onClick={() =>
                        onRequestConfirm({
                          title: `Excluir turma "${cls.name}"?`,
                          description: `Os alunos matriculados em ${cls.name} ficarão sem turma vinculada.`,
                          warningBox:
                            'Esta ação remove o código da turma. Alunos que não tiverem professor VIP vinculado passarão para o modo autônomo.',
                          confirmLabel: 'Excluir turma',
                          tone: 'danger',
                          action: () => onDeleteClass(cls.id),
                        })
                      }
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      aria-label={`Excluir turma ${cls.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {enrolled.length === 0 ? (
                <p className="mt-3 text-xs text-slate-400">
                  Nenhum aluno nesta turma ainda. Compartilhe o código{' '}
                  <strong className="font-mono text-slate-600">{cls.code}</strong> no cadastro!
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {enrolled.map((stu) => {
                    const chosenLvl = certTargetLevel[stu.id] ?? cls.level;
                    const alreadyHas = stu.issuedCertificates.some(
                      (c) => c.level === chosenLvl,
                    );
                    return (
                      <div
                        key={stu.id}
                        className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                              style={{ backgroundColor: stu.avatarColor }}
                            >
                              {stu.name.slice(0, 2).toUpperCase()}
                            </span>
                            <div>
                              <p className="text-xs font-bold text-slate-900">{stu.name}</p>
                              <p className="text-[11px] text-slate-500">
                                {stu.xp} XP · {stu.completedTopicIds.length} unid. concluídas
                              </p>
                            </div>
                          </div>
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                            {stu.issuedCertificates.length} cert.
                          </span>
                        </div>

                        <div className="mt-2.5 grid grid-cols-4 gap-1 text-center font-mono text-[10px] font-semibold text-slate-600">
                          <span className="rounded bg-white dark:bg-slate-900 py-1">L:{stu.skillScores.listening}%</span>
                          <span className="rounded bg-white dark:bg-slate-900 py-1">R:{stu.skillScores.reading}%</span>
                          <span className="rounded bg-white dark:bg-slate-900 py-1">S:{stu.skillScores.speaking}%</span>
                          <span className="rounded bg-white dark:bg-slate-900 py-1">W:{stu.skillScores.writing}%</span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <select
                            value={chosenLvl}
                            onChange={(e) =>
                              setCertTargetLevel((prev) => ({
                                ...prev,
                                [stu.id]: e.target.value as CEFRLevel,
                              }))
                            }
                            className="rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2 py-1.5 font-mono text-xs font-bold"
                          >
                            {(['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]).map((l) => (
                              <option key={l} value={l}>
                                {l}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            disabled={alreadyHas}
                            onClick={() => onIssueCertificateToStudent(stu.id, chosenLvl)}
                            className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-600 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>
                              {alreadyHas
                                ? `Certificado ${chosenLvl} emitido`
                                : `Emitir Cert. ${chosenLvl}`}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenStudentReport(stu.id, stu.activeLanguage)}
                            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 cursor-pointer"
                            title="Abrir Boletim Individual 1:1 (CSV/PDF)"
                          >
                            <FileText className="h-3 w-3" />
                            <span>Boletim 1:1</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              downloadPedagogicalReportPdf({
                                student: stu,
                                course: getLanguageCourseMeta(stu.activeLanguage ?? 'en'),
                                schoolName: state.schoolName,
                                teacherName: getTeacherDisplayName(currentUser, state.teacherName),
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700 hover:bg-blue-100 cursor-pointer"
                            title="Gerar Boletim Mensal em PDF"
                          >
                            <span>Boletim PDF</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {onLinkStudentToTeacher && onUnlinkStudentFromTeacher && (
        <div className="lg:col-span-12">
          <VipStudentsPanel
            currentUser={currentUser}
            schoolName={state.schoolName}
            users={state.users}
            isMaster={isMaster}
            onLinkStudentToTeacher={onLinkStudentToTeacher}
            onUnlinkStudentFromTeacher={onUnlinkStudentFromTeacher}
            onReassignStudentTeacher={onReassignStudentTeacher}
            onCreateVipAssignment={onCreateAssignment}
            onEditStudentSchedule={
              onUpdateStudentSchedule
                ? (stu) => {
                    if (canManageStudentSchedule(currentUser, stu, state.classes)) {
                      setScheduleTarget({ type: 'student', student: stu });
                    }
                  }
                : undefined
            }
          />
        </div>
      )}

      {scheduleTarget && (
        <StudentScheduleModal
          ownerType={scheduleTarget.type}
          ownerId={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.id
              : scheduleTarget.student.id
          }
          ownerLabel={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.name
              : scheduleTarget.student.name
          }
          schoolId={currentUser.schoolId}
          defaultLanguage={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.languageCode ?? 'en'
              : scheduleTarget.student.activeLanguage ?? 'en'
          }
          initialSchedule={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.recurringSchedule
              : scheduleTarget.student.recurringSchedule
          }
          initialFixedClassroom={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.fixedClassroom
              : scheduleTarget.student.fixedClassroom
          }
          onSave={(payload) => {
            if (scheduleTarget.type === 'class') {
              onUpdateClassSchedule?.(scheduleTarget.cls.id, payload);
            } else {
              onUpdateStudentSchedule?.(scheduleTarget.student.id, payload);
            }
          }}
          onClose={() => setScheduleTarget(null)}
        />
      )}

      <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-xs lg:col-span-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Crown className="h-4 w-4 text-amber-500" />
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                Gestão de Usuários & Permissões ({state.users.length})
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Admin Mestre autorizado:{' '}
              <span className="font-mono font-bold text-slate-700">
                {MASTER_ADMIN_EMAIL}
              </span>
              {isMaster && (
                <>
                  {' '}· Código de convite docente:{' '}
                  <span className="rounded bg-purple-100 px-1.5 py-0.5 font-mono font-bold text-purple-900">
                    {state.teacherAccessCode?.trim() || DEFAULT_TEACHER_ACCESS_CODE || 'Não configurado'}
                  </span>
                </>
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Buscar usuário..."
                className="w-40 rounded-xl border border-slate-200 bg-slate-50 py-1 pr-3 pl-8 text-xs"
              />
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                currentUser.isMasterAdmin || isMasterAdminEmail(currentUser.email)
                  ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-300'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {currentUser.isMasterAdmin || isMasterAdminEmail(currentUser.email)
                ? 'Modo Admin Mestre Desbloqueado'
                : 'Modo Professor (Somente leitura para cargos)'}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {state.users
            .filter((u) => {
              if (!userSearch.trim()) return true;
              const q = userSearch.toLowerCase();
              return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
            })
            .map((u) => {
              const isTargetMaster = Boolean(
                u.isMasterAdmin || isMasterAdminEmail(u.email),
              );
              const canManage = Boolean(
                currentUser.isMasterAdmin || isMasterAdminEmail(currentUser.email),
              );
              return (
                <div
                  key={u.id}
                  className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 ${
                    isTargetMaster
                      ? 'border-amber-200 bg-amber-50/40'
                      : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate font-display text-sm font-bold text-slate-900">
                          {u.name}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            isTargetMaster
                              ? 'bg-amber-300 text-amber-950'
                              : u.role === 'teacher'
                                ? 'bg-purple-100 text-purple-800'
                                : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {isTargetMaster
                            ? 'Admin Mestre'
                            : u.role === 'teacher'
                              ? 'Professor'
                              : 'Aluno'}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-slate-500">
                        {u.email}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-600">
                        {u.xp} XP · {u.completedTopicIds.length} unidades · {getClassName(u.classId)}
                      </p>
                    </div>
                    {canManage && !isTargetMaster && u.id !== currentUser.id && (
                      <button
                        type="button"
                        onClick={() =>
                          onRequestConfirm({
                            title: `Excluir conta de ${u.name}?`,
                            description: `Remove ${u.email} da lista local.`,
                            confirmLabel: 'Excluir usuário',
                            tone: 'danger',
                            action: () => onDeleteUser(u.id),
                          })
                        }
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        aria-label={`Remover usuário ${u.name}`}
                        title="Excluir conta"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {!isTargetMaster && (
                    <div className="flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-2.5">
                      {u.role === 'student' && (
                        <select
                          value={u.classId ?? ''}
                          onChange={(e) =>
                            onMoveUserClass(u.id, e.target.value || undefined)
                          }
                          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2 py-1 text-[11px] font-semibold text-slate-700"
                        >
                          <option value="">Sem turma</option>
                          {state.classes.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      )}
                      {canManage && (
                        <button
                          type="button"
                          onClick={() => onToggleUserRole(u.id)}
                          className="rounded-lg border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          {u.role === 'teacher'
                            ? 'Mudar p/ Aluno'
                            : 'Promover a Professor'}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
