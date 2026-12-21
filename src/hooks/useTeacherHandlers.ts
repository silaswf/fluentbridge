/**
 * @file src/hooks/useTeacherHandlers.ts
 * @description Hook de ações do Modo Professor: correção de submissões, turmas, tópicos customizados, provas, tarefas, certificados, vínculo docente e aulas ao vivo.
 * @exports useTeacherHandlers
 */
import type { Dispatch, MutableRefObject, SetStateAction } from 'react';
import { isMasterAdminEmail } from '../config/appConfig';
import type { LoadedCourseBundle } from '../data/courseLoader';
import { DEFAULT_PLATFORM_STATE } from '../data/platformDefaults';
import type {
  CEFRLevel,
  CloudConfig,
  CustomAssessment,
  FixedLiveClassroomConfig,
  LanguageCode,
  LiveSessionRecord,
  PlatformState,
  PronunciationRubric,
  RecurringClassSlot,
  Topic,
  UserProfile,
} from '../types/learning';
import {
  canManageClassSchedule,
  canManageLiveSession,
  canManageStudentSchedule,
  formatRecurringSchedulePt,
} from '../utils/recurringScheduleEngine';
import { syncLiveSessionToCloud } from '../utils/relationalSync';
import {
  deleteGoogleMeetCalendarEvent,
  updateGoogleMeetCalendarEvent,
} from '../utils/googleMeetClient';
import { buildMicroLessonFromLiveNotes } from '../utils/microLessonEngine';
import { sendWebPushNotification } from '../utils/pushNotifications';
import { recordProductMetric } from '../utils/productAnalytics';
import { clearPlatformState, normalizePlatformState } from '../utils/storage';
import { getTeacherDisplayName } from '../utils/teacherDisplay';
import {
  ensureSchoolsList,
  reassignStudentTeacherInSchool,
  resolveUserSchoolId,
} from '../utils/tenantEngine';
import { buildCertificate } from './useLearningFlow';

export interface UseTeacherHandlersOptions {
  state: PlatformState;
  setState: Dispatch<SetStateAction<PlatformState>>;
  currentUser: UserProfile | null;
  activeLanguage: LanguageCode;
  loadedCourses: Partial<Record<LanguageCode, LoadedCourseBundle>>;
  courseTopics: Topic[];
  skipNextCloudPushRef: MutableRefObject<boolean>;
  setShowTeacherLinkModal: Dispatch<SetStateAction<boolean>>;
  showToast: (msg: string) => void;
}

export function useTeacherHandlers({
  state,
  setState,
  currentUser,
  activeLanguage,
  loadedCourses,
  courseTopics,
  skipNextCloudPushRef,
  setShowTeacherLinkModal,
  showToast,
}: UseTeacherHandlersOptions) {
  const handleCreateAssessment = (assessment: CustomAssessment) => {
    setState((prev) => ({
      ...prev,
      customAssessments: [assessment, ...(prev.customAssessments ?? [])],
    }));
    showToast(`Prova "${assessment.title}" publicada para a turma!`);
  };

  const handleDeleteAssessment = (assessmentId: string) => {
    setState((prev) => ({
      ...prev,
      customAssessments: (prev.customAssessments ?? []).filter(
        (a) => a.id !== assessmentId,
      ),
    }));
    showToast('Prova removida.');
  };

  const handleGradeSubmission = (
    submissionId: string,
    payload: {
      teacherFeedback: string;
      correctedText: string;
      teacherBadge: string;
      pronunciationRubric?: PronunciationRubric;
      teacherAudioNoteUrl?: string;
      teacherAudioDurationSec?: number;
    },
  ) => {
    setState((prev) => ({
      ...prev,
      submissions: prev.submissions.map((sub) =>
        sub.id === submissionId
          ? {
              ...sub,
              status: 'reviewed',
              teacherFeedback: payload.teacherFeedback,
              correctedText: payload.correctedText || undefined,
              teacherBadge: payload.teacherBadge,
              pronunciationRubric: payload.pronunciationRubric,
              ...(payload.teacherAudioNoteUrl
                ? {
                    teacherAudioNoteUrl: payload.teacherAudioNoteUrl,
                    teacherAudioDurationSec: payload.teacherAudioDurationSec,
                  }
                : {}),
            }
          : sub,
      ),
    }));
    recordProductMetric({ type: 'teacher_grading_completed' });
    showToast('Correção publicada! O aluno já pode visualizar na Trilha.');
  };

  const handleCreateClass = (payload: {
    name: string;
    level: CEFRLevel;
    schedule: string;
    description: string;
    languageCode?: LanguageCode;
  }) => {
    const slug = payload.name
      .replace(/[^a-zA-Z0-9]/g, '')
      .slice(0, 4)
      .toUpperCase();
    const code = `${slug || 'FB'}-${payload.level}-${Math.floor(10 + Math.random() * 89)}`;
    setState((prev) => ({
      ...prev,
      classes: [
        {
          id: `class-${Date.now()}`,
          schoolId: resolveUserSchoolId(currentUser),
          languageCode: payload.languageCode ?? activeLanguage,
          name: payload.name,
          teacherId: currentUser?.id,
          code,
          level: payload.level,
          schedule: payload.schedule,
          description: payload.description,
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...prev.classes,
      ],
    }));
    showToast(`Turma "${payload.name}" criada · Código: ${code}`);
  };

  const handleDeleteClass = (classId: string) => {
    const cls = state.classes.find((c) => c.id === classId);
    if (!cls) return;
    const isMaster = Boolean(currentUser?.isMasterAdmin);
    const isCoordinatorSameSchool =
      Boolean(currentUser?.isSchoolAdmin) &&
      resolveUserSchoolId(currentUser) === (cls.schoolId ?? resolveUserSchoolId(currentUser));
    const isOwner = Boolean(cls.teacherId && cls.teacherId === currentUser?.id);
    if (!isMaster && !isCoordinatorSameSchool && !isOwner) {
      showToast('Sem permissão para remover uma turma de outro professor.');
      return;
    }
    setState((prev) => ({
      ...prev,
      classes: prev.classes.filter((c) => c.id !== classId),
      users: prev.users.map((u) =>
        u.classId === classId ? { ...u, classId: undefined } : u,
      ),
      deletedClassIds: Array.from(
        new Set([...(prev.deletedClassIds ?? []), classId]),
      ),
    }));
    showToast('Turma removida.');
  };

  const handleIssueCertificateToStudent = (
    studentId: string,
    level: CEFRLevel,
    languageCode?: LanguageCode,
  ) => {
    const target = state.users.find((u) => u.id === studentId);
    if (!target) return;
    const resolvedLang = languageCode ?? target.activeLanguage ?? activeLanguage;
    if (
      target.issuedCertificates.some(
        (c) => (c.languageCode ?? 'en') === resolvedLang && c.level === level,
      )
    ) {
      return;
    }
    const issuerName = currentUser?.name || state.teacherName;
    const cert = buildCertificate(target, level, issuerName, resolvedLang);
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === studentId
          ? { ...u, issuedCertificates: [...u.issuedCertificates, cert] }
          : u,
      ),
    }));
    showToast(`Certificado ${level} (${resolvedLang.toUpperCase()}) emitido para ${target.name}!`);
  };

  const handleAddCustomTopic = (topic: Topic) => {
    const stampedTopic: Topic = {
      ...topic,
      schoolId: topic.schoolId ?? resolveUserSchoolId(currentUser),
    };
    setState((prev) => ({
      ...prev,
      customTopics: [stampedTopic, ...prev.customTopics],
    }));
    showToast(`Tópico "${topic.titlePt}" publicado na Trilha!`);
  };

  const handleDeleteCustomTopic = (topicId: string) => {
    setState((prev) => ({
      ...prev,
      customTopics: prev.customTopics.filter((t) => t.id !== topicId),
      deletedTopicIds: Array.from(
        new Set([...(prev.deletedTopicIds ?? []), topicId]),
      ),
    }));
    showToast('Tópico removido.');
  };

  const handleCreateAssignment = (payload: {
    title: string;
    description: string;
    classId?: string;
    studentId?: string;
    languageCode: LanguageCode;
    topicId?: string;
    dueDate: string;
  }) => {
    const newAssignment = {
      id: `assign-${Date.now()}`,
      schoolId: resolveUserSchoolId(currentUser),
      title: payload.title.trim(),
      description: payload.description.trim(),
      classId: payload.classId || undefined,
      studentId: payload.studentId || undefined,
      teacherId: currentUser?.id,
      languageCode: payload.languageCode,
      topicId: payload.topicId || undefined,
      dueDate: payload.dueDate,
      createdAt: new Date().toISOString().slice(0, 10),
      createdBy: currentUser?.name ?? state.teacherName,
    };
    setState((prev) => ({
      ...prev,
      assignments: [newAssignment, ...(prev.assignments ?? [])],
    }));
    showToast(`Tarefa "${newAssignment.title}" enviada!`);
  };

  const handleDeleteAssignment = (assignmentId: string) => {
    setState((prev) => ({
      ...prev,
      assignments: (prev.assignments ?? []).filter((a) => a.id !== assignmentId),
      deletedAssignmentIds: Array.from(
        new Set([...(prev.deletedAssignmentIds ?? []), assignmentId]),
      ),
    }));
    showToast('Tarefa removida.');
  };

  const handleLinkStudentToTeacher = (studentId: string, teacherId: string) => {
    const teacher = state.users.find(
      (u) => u.id === teacherId && u.role === 'teacher',
    );
    if (!teacher) return;
    const res = reassignStudentTeacherInSchool(state.users, studentId, teacherId);
    if (!res.ok) {
      showToast(
        res.error ?? 'Não foi possível vincular professor de outra escola.',
      );
      return;
    }
    const teacherDisplay = getTeacherDisplayName(teacher, state.teacherName);
    setState((prev) => ({
      ...prev,
      users: reassignStudentTeacherInSchool(prev.users, studentId, teacherId)
        .users,
    }));
    setShowTeacherLinkModal(false);
    showToast(`Aluno vinculado ao(à) Prof. ${teacherDisplay}!`);
  };

  const handleUnlinkStudentFromTeacher = (
    studentId: string,
    bySelf = false,
  ) => {
    const target = state.users.find((u) => u.id === studentId);
    if (!target) return;
    const unlinkedBy = currentUser?.name ?? state.teacherName;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === studentId
          ? {
              ...u,
              assignedTeacherId: undefined,
              classId: undefined,
              enrollmentType: 'independent',
              unlinkedNoticePending: !bySelf,
              unlinkedByTeacherName: bySelf ? undefined : unlinkedBy,
            }
          : u,
      ),
    }));
    showToast(
      bySelf
        ? 'Você agora está no modo autônomo (sem vínculo docente).'
        : `${target.name} foi desvinculado(a). O aluno será avisado no próximo login.`,
    );
  };

  const handleConfirmIndependentMode = () => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              assignedTeacherId: undefined,
              classId: undefined,
              enrollmentType: 'independent',
              unlinkedNoticePending: false,
              unlinkedByTeacherName: undefined,
            }
          : u,
      ),
    }));
    setShowTeacherLinkModal(false);
    showToast('Modo autônomo confirmado. Você pode se vincular quando quiser.');
  };

  const handleCreateLiveSession = (
    payload: Omit<LiveSessionRecord, 'id' | 'createdAt'>,
  ) => {
    const newSession: LiveSessionRecord = {
      ...payload,
      schoolId: payload.schoolId ?? resolveUserSchoolId(currentUser),
      id: `live-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      liveSessions: [newSession, ...(prev.liveSessions ?? [])],
    }));
    void syncLiveSessionToCloud(newSession);
    showToast('Aula ao vivo agendada!');
  };

  const handleRescheduleLiveSession = (
    sessionId: string,
    patch: {
      scheduledAt: string;
      durationMin: number;
      title?: string;
      provider?: LiveSessionRecord['provider'];
      meetingUrl?: string;
      rescheduleReason?: string;
    },
  ) => {
    const target = (state.liveSessions ?? []).find((s) => s.id === sessionId);
    if (!target || !canManageLiveSession(currentUser, target)) {
      showToast('Sem permissão para reagendar esta aula.');
      return;
    }
    const updated: LiveSessionRecord = {
      ...target,
      title: patch.title?.trim() || target.title,
      scheduledAt: patch.scheduledAt,
      durationMin: Math.max(15, Number(patch.durationMin) || target.durationMin),
      provider: patch.provider ?? target.provider,
      meetingUrl:
        patch.meetingUrl !== undefined
          ? patch.meetingUrl.trim() || undefined
          : target.meetingUrl,
      previousScheduledAt: target.scheduledAt,
      rescheduledAt: new Date().toISOString(),
      rescheduleReason: patch.rescheduleReason?.trim() || undefined,
    };
    setState((prev) => ({
      ...prev,
      liveSessions: (prev.liveSessions ?? []).map((s) =>
        s.id === sessionId ? updated : s,
      ),
    }));
    void syncLiveSessionToCloud(updated);
    if (updated.calendarEventUrl) {
      void updateGoogleMeetCalendarEvent({
        eventId: updated.calendarEventUrl,
        summary: updated.title,
        startIso: new Date(updated.scheduledAt).toISOString(),
        endIso: new Date(
          new Date(updated.scheduledAt).getTime() + updated.durationMin * 60_000,
        ).toISOString(),
      });
    }
    void sendWebPushNotification({
      title: `Aula reagendada: ${updated.title}`,
      body: `Novo horário: ${updated.scheduledAt.replace('T', ' ')}`,
      url: '/aula-fixa',
      dedupeKey: `resched-${updated.id}-${updated.rescheduledAt}`,
    });
    showToast('Aula reagendada com sucesso!');
  };

  const handleDeleteLiveSession = (sessionId: string) => {
    const target = (state.liveSessions ?? []).find((s) => s.id === sessionId);
    if (!target || !canManageLiveSession(currentUser, target)) {
      showToast('Sem permissão para excluir esta aula.');
      return;
    }
    setState((prev) => ({
      ...prev,
      liveSessions: (prev.liveSessions ?? []).filter((s) => s.id !== sessionId),
      deletedLiveSessionIds: Array.from(
        new Set([...(prev.deletedLiveSessionIds ?? []), sessionId]),
      ),
    }));
    if (target.calendarEventUrl) {
      void deleteGoogleMeetCalendarEvent(target.calendarEventUrl);
    }
    showToast('Aula agendada excluída.');
  };

  const handleUpdateStudentSchedule = (
    studentId: string,
    payload: {
      recurringSchedule: RecurringClassSlot[];
      fixedClassroom?: FixedLiveClassroomConfig;
    },
  ) => {
    const student = state.users.find((u) => u.id === studentId);
    if (!student || !canManageStudentSchedule(currentUser, student, state.classes)) {
      showToast('Sem permissão para alterar a agenda deste aluno.');
      return;
    }
    const stampedFixed = payload.fixedClassroom
      ? {
          ...payload.fixedClassroom,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser?.email ?? currentUser?.name,
        }
      : undefined;
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === studentId
          ? {
              ...u,
              recurringSchedule: payload.recurringSchedule,
              fixedClassroom: stampedFixed,
            }
          : u,
      ),
    }));
    showToast(`Agenda fixa e sala de ${student.name} salvas!`);
  };

  const handleUpdateClassSchedule = (
    classId: string,
    payload: {
      recurringSchedule: RecurringClassSlot[];
      fixedClassroom?: FixedLiveClassroomConfig;
    },
  ) => {
    const cls = state.classes.find((c) => c.id === classId);
    if (!cls || !canManageClassSchedule(currentUser, cls)) {
      showToast('Sem permissão para alterar a agenda desta turma.');
      return;
    }
    const stampedFixed = payload.fixedClassroom
      ? {
          ...payload.fixedClassroom,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser?.email ?? currentUser?.name,
        }
      : undefined;
    const summary = formatRecurringSchedulePt(payload.recurringSchedule);
    setState((prev) => ({
      ...prev,
      classes: prev.classes.map((c) =>
        c.id === classId
          ? {
              ...c,
              schedule:
                payload.recurringSchedule.length > 0 ? summary : c.schedule,
              recurringSchedule: payload.recurringSchedule,
              fixedClassroom: stampedFixed,
            }
          : c,
      ),
    }));
    showToast(`Agenda fixa e sala da turma "${cls.name}" salvas!`);
  };

  const handleUpdateLiveSessionNotes = (sessionId: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      liveSessions: (prev.liveSessions ?? []).map((s) =>
        s.id === sessionId ? { ...s, notes } : s,
      ),
    }));
    showToast('Notas da aula salvas!');
  };

  const handleUpdateSessionAttendance = (
    sessionId: string,
    attendance: NonNullable<LiveSessionRecord['attendance']>,
    participationScore?: LiveSessionRecord['participationScore'],
  ) => {
    setState((prev) => ({
      ...prev,
      liveSessions: (prev.liveSessions ?? []).map((s) =>
        s.id === sessionId
          ? { ...s, attendance, participationScore }
          : s,
      ),
    }));
    showToast('Lista de presença salva!');
  };

  const handleGeneratePostClassTask = (session: LiveSessionRecord) => {
    if (!currentUser) return;
    const fallbackTopic = courseTopics[0];
    if (!fallbackTopic) return;
    const dueDate = new Date(Date.now() + 3 * 86400_000)
      .toISOString()
      .slice(0, 10);
    const micro = buildMicroLessonFromLiveNotes(session);
    const newAssignment = {
      id: `assign-live-${Date.now()}`,
      schoolId: resolveUserSchoolId(currentUser),
      title: micro.titlePt || `Pós-Aula: ${session.title}`,
      description:
        (micro.extractedTerms.length > 0
          ? `Termos-chave da aula: ${micro.extractedTerms.join(', ')}. `
          : '') +
        (session.notes?.trim() ||
          'Revisar vocabulário e pontos praticados na aula ao vivo.'),
      classId: session.classId,
      studentId: session.studentId,
      teacherId: currentUser.id,
      languageCode: session.languageCode,
      topicId: fallbackTopic.id,
      dueDate,
      createdAt: new Date().toISOString().slice(0, 10),
      createdBy: currentUser.name,
    };
    setState((prev) => ({
      ...prev,
      assignments: [newAssignment, ...(prev.assignments ?? [])],
    }));
    showToast('Tarefa pós-aula gerada para o aluno!');
  };

  const handleUpdateTeacherSettings = (settings: {
    schoolName?: string;
    teacherName: string;
    coordinatorSignatureName?: string;
    coordinatorTitle?: string;
    schoolGeminiApiKey?: string;
  }) => {
    if (!currentUser) return;
    const isMaster =
      Boolean(currentUser.isMasterAdmin) || isMasterAdminEmail(currentUser.email);
    const isSchoolAdmin = Boolean(currentUser.isSchoolAdmin);
    const canManageSchool = isMaster || isSchoolAdmin;
    const mySchoolId = resolveUserSchoolId(currentUser);
    const cleanTeacherName = settings.teacherName.trim() || currentUser.name;

    setState((prev) => ({
      ...prev,
      schoolName:
        canManageSchool && settings.schoolName?.trim()
          ? settings.schoolName.trim()
          : prev.schoolName,
      teacherName:
        isMaster ||
        prev.users.filter((u) => u.role === 'teacher').length <= 1
          ? cleanTeacherName
          : prev.teacherName,
      schools: canManageSchool
        ? ensureSchoolsList(prev.schools, prev.schoolName).map((s) =>
            s.id === mySchoolId
              ? {
                  ...s,
                  name: settings.schoolName?.trim() || s.name,
                  coordinatorSignatureName:
                    settings.coordinatorSignatureName !== undefined
                      ? settings.coordinatorSignatureName.trim() || undefined
                      : s.coordinatorSignatureName,
                  coordinatorTitle:
                    settings.coordinatorTitle !== undefined
                      ? settings.coordinatorTitle.trim() || undefined
                      : s.coordinatorTitle,
                  geminiApiKey:
                    settings.schoolGeminiApiKey !== undefined
                      ? settings.schoolGeminiApiKey.trim() || undefined
                      : s.geminiApiKey,
                }
              : s,
          )
        : prev.schools,
      users: prev.users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              name: cleanTeacherName,
              teacherDisplayName: cleanTeacherName,
            }
          : u,
      ),
    }));
    showToast(
      canManageSchool
        ? 'Configurações da escola atualizadas!'
        : 'Perfil docente atualizado!',
    );
  };

  const handleUpdateCloudConfig = (cloudConfig: CloudConfig) => {
    setState((prev) => ({ ...prev, cloudConfig }));
  };

  const handleApplyCloudSnapshot = (snapshot: Partial<PlatformState>) => {
    skipNextCloudPushRef.current = true;
    const normalized = normalizePlatformState(
      { ...snapshot, currentUserId: state.currentUserId },
      DEFAULT_PLATFORM_STATE,
      loadedCourses[activeLanguage]?.vocab ?? [],
    );
    setState(normalized);
    showToast('Estado da nuvem aplicado!');
  };

  const handleImportState = (imported: Partial<PlatformState>) => {
    setState(
      normalizePlatformState(
        imported,
        DEFAULT_PLATFORM_STATE,
        loadedCourses[activeLanguage]?.vocab ?? [],
      ),
    );
    showToast('Backup importado com sucesso!');
  };

  const handleResetDemo = () => {
    clearPlatformState();
    setState(
      normalizePlatformState(
        {
          ...DEFAULT_PLATFORM_STATE,
          currentUserId: state.currentUserId,
        },
        DEFAULT_PLATFORM_STATE,
        loadedCourses[activeLanguage]?.vocab ?? [],
      ),
    );
    showToast('Dados de demonstração restaurados.');
  };

  return {
    handleCreateAssessment,
    handleDeleteAssessment,
    handleGradeSubmission,
    handleCreateClass,
    handleDeleteClass,
    handleIssueCertificateToStudent,
    handleAddCustomTopic,
    handleDeleteCustomTopic,
    handleCreateAssignment,
    handleDeleteAssignment,
    handleLinkStudentToTeacher,
    handleUnlinkStudentFromTeacher,
    handleConfirmIndependentMode,
    handleCreateLiveSession,
    handleRescheduleLiveSession,
    handleDeleteLiveSession,
    handleUpdateStudentSchedule,
    handleUpdateClassSchedule,
    handleUpdateLiveSessionNotes,
    handleUpdateSessionAttendance,
    handleGeneratePostClassTask,
    handleUpdateTeacherSettings,
    handleUpdateCloudConfig,
    handleApplyCloudSnapshot,
    handleImportState,
    handleResetDemo,
  };
}
