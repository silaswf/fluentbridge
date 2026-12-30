/**
 * @file src/utils/cloudSync/isolatedSync.ts
 * @description Sincronização isolada por aluno (SQL §21 / v26.2.0): separa `fb_user_state` (student_state + teacher_meta), `fb_school_shared_state` (leitura aluno / escrita staff) e `fb_school_state` (admin/staff only + backup legado), com CAS otimista, fail-closed e migração pura de fixtures.
 * @exports IsolatedStudentState, IsolatedTeacherMeta, GradedSubmissionPatch, SchoolSharedDirectoryTeacher, SchoolSharedStatePayload, AdminOnlyStatePayload, IsolatedProfileRow, FbUserStateRow, FbSchoolSharedStateRow, AnonymizedLeagueEntry, extractStudentStatePayload, extractTeacherMetaPayload, extractSchoolSharedPayload, extractAdminOnlyPayload, applyProfileAuthority, applyTeacherMetaToUserAndSubmissions, assembleStudentPlatformState, assembleStaffPlatformState, pruneLocalStateForIsolatedStudent, migrateLegacySnapshotToIsolatedPayloads, pullIsolatedStateFromCloud, pushIsolatedStateToCloud, fetchAnonymizedLeagueRankings, updateMyLeagueOptIn
 */
import type { SupabaseClient } from '@supabase/supabase-js';
import { getEffectiveSupabaseConfig, isMasterAdminEmail } from '../../config/appConfig';
import type {
  AdminAuditLogEntry,
  AllocationHistoryEntry,
  BillingConfig,
  ClassGroup,
  CloudConfig,
  CommunityPost,
  CustomAssessment,
  CustomAssessmentAttempt,
  FixedLiveClassroomConfig,
  LiveSessionRecord,
  PlatformState,
  PronunciationRubric,
  RecurringClassSlot,
  SchoolNotice,
  SchoolTenant,
  StudentEnrollmentType,
  StudentSubmission,
  TeacherAssignment,
  Topic,
  UserProfile,
  UserRole,
  UserSubscription,
} from '../../types/learning';
import { compactPlatformStateForStorage } from '../storage';
import { getSupabaseClient } from '../supabaseAuth';
import { DEFAULT_SCHOOL_ID } from '../tenantEngine';
import { mergePlatformStates } from './stateMerge';

const DEFAULT_SLUG = 'fluentbridge-main';
const MAX_CAS_ATTEMPTS = 2;

export interface GradedSubmissionPatch {
  status: 'reviewed';
  teacherFeedback?: string;
  correctedText?: string;
  teacherBadge?: string;
  pronunciationRubric?: PronunciationRubric;
  teacherAudioNoteUrl?: string;
  teacherAudioDurationSec?: number;
  teacherId?: string;
}

export interface IsolatedTeacherMeta {
  classId?: string;
  assignedTeacherId?: string;
  enrollmentType?: StudentEnrollmentType;
  teacherInviteCode?: string;
  unlinkedNoticePending?: boolean;
  unlinkedByTeacherName?: string;
  allocationHistory?: AllocationHistoryEntry[];
  recurringSchedule?: RecurringClassSlot[];
  fixedClassroom?: FixedLiveClassroomConfig;
  subscription?: UserSubscription;
  gradedSubmissions?: Record<string, GradedSubmissionPatch>;
  personalAssignments?: TeacherAssignment[];
}

export interface IsolatedStudentState {
  profile: UserProfile;
  submissions: StudentSubmission[];
  assessmentAttempts: CustomAssessmentAttempt[];
}

export interface SchoolSharedDirectoryTeacher {
  id: string;
  schoolId?: string;
  name: string;
  teacherDisplayName?: string;
  avatarColor: string;
  teacherInviteCode?: string;
  role: 'teacher';
}

export interface SchoolSharedStatePayload {
  schoolName: string;
  schools: SchoolTenant[];
  teacherName: string;
  classes: ClassGroup[];
  customTopics: Topic[];
  assignments: TeacherAssignment[];
  liveSessions: LiveSessionRecord[];
  schoolNotices: SchoolNotice[];
  customAssessments: CustomAssessment[];
  teachersDirectory: SchoolSharedDirectoryTeacher[];
  deletedClassIds: string[];
  deletedTopicIds: string[];
  deletedAssignmentIds: string[];
  deletedLiveSessionIds: string[];
}

export interface AdminOnlyStatePayload {
  auditLogs: AdminAuditLogEntry[];
  billingConfig?: BillingConfig;
  teacherAccessCode?: string;
  deletedUserIds: string[];
}

export interface IsolatedProfileRow {
  id: string;
  email: string;
  full_name?: string | null;
  role?: string | null;
  school_id?: string | null;
  is_school_admin?: boolean | null;
  blocked?: boolean | null;
  blocked_reason?: string | null;
  cloud_sync_member?: boolean | null;
}

export interface FbUserStateRow {
  user_id: string;
  school_id: string;
  user_email: string;
  student_state: Partial<IsolatedStudentState>;
  teacher_meta: IsolatedTeacherMeta;
  updated_at: string;
  teacher_updated_at?: string | null;
}

export interface FbSchoolSharedStateRow {
  school_id: string;
  state: Partial<SchoolSharedStatePayload>;
  updated_at: string;
}

export interface IsolatedSyncPullResult {
  ok: boolean;
  message: string;
  state?: Partial<PlatformState>;
  mode?: 'student' | 'staff';
  code?: 'unconfigured' | 'unauthenticated' | 'blocked' | 'read_failed' | 'schema_not_migrated';
}

export interface IsolatedSyncPushResult {
  ok: boolean;
  message: string;
  syncedAt?: string;
  mode?: 'student' | 'staff';
  code?: 'unconfigured' | 'unauthenticated' | 'blocked' | 'prefetch_failed' | 'conflict' | 'write_failed' | 'schema_not_migrated';
}

function isMissingIsolatedSchemaError(
  error: { code?: string; message?: string } | null | undefined,
): boolean {
  if (!error) return false;
  if (error.code === '42501') return false;
  if (error.code === '42P01' || error.code === 'PGRST205') return true;
  return /relation\s+["']?(?:public\.)?fb_(?:user|school_shared)_state["']?\s+does not exist|could not find the table\s+['"]?(?:public\.)?fb_(?:user|school_shared)_state['"]?/i.test(
    error.message ?? '',
  );
}

function resolveSupabaseCredentials(
  urlOrConfig?: string | CloudConfig,
  explicitAnonKey?: string,
) {
  if (typeof urlOrConfig === 'string') {
    return getEffectiveSupabaseConfig({
      supabaseUrl: urlOrConfig,
      supabaseAnonKey: explicitAnonKey ?? '',
      geminiApiKey: '',
    });
  }
  return getEffectiveSupabaseConfig(urlOrConfig);
}

function formatSupabaseError(prefix: string, error: { code?: string; message: string }): string {
  if (error.code === '42501' || error.message.toLowerCase().includes('permission denied')) {
    return `${prefix}: permissão negada (42501). Aplique a Seção 21 de supabase_schema.sql no SQL Editor do Supabase.`;
  }
  return `${prefix}: ${error.message}`;
}

function isStaffProfile(profile: IsolatedProfileRow | null | undefined, fallbackEmail?: string): boolean {
  const email = (profile?.email ?? fallbackEmail ?? '').toLowerCase();
  if (isMasterAdminEmail(email)) return true;
  if (!profile || profile.blocked) return false;
  return profile.role === 'teacher' || Boolean(profile.is_school_admin);
}

function stripPrivilegedFromUser(user: UserProfile): UserProfile {
  const clean: UserProfile = {
    ...user,
    password: '',
  };
  delete clean.isMasterAdmin;
  delete clean.isSchoolAdmin;
  delete clean.blocked;
  delete clean.blockedReason;
  delete clean.adminUpdatedAt;
  clean.role = 'student';
  return clean;
}

function buildDirectoryTeacherProfile(dir: SchoolSharedDirectoryTeacher): UserProfile {
  return {
    id: dir.id,
    schoolId: dir.schoolId ?? DEFAULT_SCHOOL_ID,
    name: dir.name,
    ...(dir.teacherDisplayName ? { teacherDisplayName: dir.teacherDisplayName } : {}),
    email: '',
    password: '',
    role: 'teacher',
    avatarColor: dir.avatarColor || '#1D4ED8',
    ...(dir.teacherInviteCode ? { teacherInviteCode: dir.teacherInviteCode } : {}),
    activeLanguage: 'en',
    dialectByLanguage: {},
    accent: 'en-US',
    dailyGoalMinutes: 15,
    todayMinutes: 0,
    xp: 0,
    streakDays: 0,
    completedTopicIds: [],
    skillScores: { listening: 0, reading: 0, speaking: 0, writing: 0 },
    vocab: [],
    issuedCertificates: [],
    dailyQuests: {
      lessonsCompletedToday: 0,
      vocabReviewedToday: 0,
      tutorSessionsToday: 0,
      claimedQuestIds: [],
    },
    createdAt: '',
  };
}

function buildStubUserFromProfile(profile: IsolatedProfileRow): UserProfile {
  const email = profile.email.trim().toLowerCase();
  const master = isMasterAdminEmail(email);
  return {
    id: profile.id,
    schoolId: profile.school_id ?? DEFAULT_SCHOOL_ID,
    name: profile.full_name?.trim() || email.split('@')[0] || 'Aluno',
    email,
    password: '',
    role: master ? 'teacher' : profile.role === 'teacher' ? 'teacher' : 'student',
    isMasterAdmin: master,
    isSchoolAdmin: Boolean(profile.is_school_admin),
    blocked: master ? false : Boolean(profile.blocked),
    ...(profile.blocked_reason && !master ? { blockedReason: profile.blocked_reason } : {}),
    avatarColor: '#1D4ED8',
    activeLanguage: 'en',
    dialectByLanguage: {},
    accent: 'en-US',
    dailyGoalMinutes: 15,
    todayMinutes: 0,
    xp: 0,
    streakDays: 1,
    completedTopicIds: [],
    skillScores: { listening: 45, reading: 45, speaking: 40, writing: 45 },
    vocab: [],
    issuedCertificates: [],
    dailyQuests: {
      lessonsCompletedToday: 0,
      vocabReviewedToday: 0,
      tutorSessionsToday: 0,
      claimedQuestIds: [],
    },
    createdAt: new Date().toISOString(),
  };
}

function minimalPlatformShell(users: UserProfile[], submissions: StudentSubmission[] = [], attempts: CustomAssessmentAttempt[] = []): PlatformState {
  return {
    schoolName: 'FluentBridge Academy',
    teacherName: 'Professor',
    currentUserId: null,
    classes: [],
    users,
    customTopics: [],
    submissions,
    assessmentAttempts: attempts,
    cloudConfig: {
      supabaseUrl: '',
      supabaseAnonKey: '',
      geminiApiKey: '',
    },
  };
}

/**
 * Extrai apenas os dados pessoais de um usuário (sem senha e sem campos privilegiados)
 * + suas próprias submissões e tentativas de avaliação.
 */
export function extractStudentStatePayload(
  user: UserProfile,
  allSubmissions: StudentSubmission[],
  allAttempts: CustomAssessmentAttempt[],
  authUid?: string,
): IsolatedStudentState {
  const validOwnerIds = new Set([user.id, ...(authUid ? [authUid] : [])]);
  const ownSubmissions = allSubmissions
    .filter((sub) => validOwnerIds.has(sub.studentId))
    .map((sub) => ({ ...sub }));
  const ownAttempts = allAttempts
    .filter((att) => validOwnerIds.has(att.studentId))
    .map((att) => ({ ...att }));

  return {
    profile: stripPrivilegedFromUser(user),
    submissions: ownSubmissions,
    assessmentAttempts: ownAttempts,
  };
}

/**
 * Extrai os campos de gestão docente sobre um aluno (protegidos por trigger no Postgres).
 */
export function extractTeacherMetaPayload(
  user: UserProfile,
  allSubmissions: StudentSubmission[],
  allAssignments: TeacherAssignment[],
  authUid?: string,
): IsolatedTeacherMeta {
  const validOwnerIds = new Set([user.id, ...(authUid ? [authUid] : [])]);
  const gradedSubmissions: Record<string, GradedSubmissionPatch> = {};
  for (const sub of allSubmissions) {
    if (!validOwnerIds.has(sub.studentId)) continue;
    if (sub.status !== 'reviewed' || !sub.id) continue;
    gradedSubmissions[sub.id] = {
      status: 'reviewed',
      ...(sub.teacherFeedback !== undefined ? { teacherFeedback: sub.teacherFeedback } : {}),
      ...(sub.correctedText !== undefined ? { correctedText: sub.correctedText } : {}),
      ...(sub.teacherBadge !== undefined ? { teacherBadge: sub.teacherBadge } : {}),
      ...(sub.pronunciationRubric !== undefined ? { pronunciationRubric: sub.pronunciationRubric } : {}),
      ...(sub.teacherAudioNoteUrl !== undefined ? { teacherAudioNoteUrl: sub.teacherAudioNoteUrl } : {}),
      ...(sub.teacherAudioDurationSec !== undefined
        ? { teacherAudioDurationSec: sub.teacherAudioDurationSec }
        : {}),
      ...(sub.teacherId !== undefined ? { teacherId: sub.teacherId } : {}),
    };
  }

  const personalAssignments = allAssignments.filter(
    (asg) => asg.studentId && validOwnerIds.has(asg.studentId),
  );

  const meta: IsolatedTeacherMeta = {};
  if (user.classId !== undefined) meta.classId = user.classId;
  if (user.assignedTeacherId !== undefined) meta.assignedTeacherId = user.assignedTeacherId;
  if (user.enrollmentType !== undefined) meta.enrollmentType = user.enrollmentType;
  if (user.teacherInviteCode !== undefined) meta.teacherInviteCode = user.teacherInviteCode;
  if (user.unlinkedNoticePending !== undefined) meta.unlinkedNoticePending = user.unlinkedNoticePending;
  if (user.unlinkedByTeacherName !== undefined) meta.unlinkedByTeacherName = user.unlinkedByTeacherName;
  if (user.allocationHistory !== undefined) meta.allocationHistory = user.allocationHistory;
  if (user.recurringSchedule !== undefined) meta.recurringSchedule = user.recurringSchedule;
  if (user.fixedClassroom !== undefined) meta.fixedClassroom = user.fixedClassroom;
  if (user.subscription !== undefined) meta.subscription = user.subscription;
  if (Object.keys(gradedSubmissions).length > 0) meta.gradedSubmissions = gradedSubmissions;
  if (personalAssignments.length > 0) meta.personalAssignments = personalAssignments;

  return meta;
}

/**
 * Extrai SOMENTE dados compartilhados da escola (sem alunos, sem submissões,
 * sem segredos, sem teacherAccessCode, sem auditLogs e sem billingConfig).
 */
export function extractSchoolSharedPayload(state: PlatformState): SchoolSharedStatePayload {
  const compacted = compactPlatformStateForStorage(state);
  const sanitizedSchools = Array.isArray(compacted.schools)
    ? compacted.schools.map((school) => ({
        ...school,
        geminiApiKey: '',
        ssoConfig: undefined,
        ltiConfig: undefined,
        billingAutomation: undefined,
        ownerEmail: undefined,
      }))
    : [];

  const sharedAssignments = (compacted.assignments ?? []).filter(
    (asg) => !asg.studentId || asg.studentId.trim() === '',
  );

  // AUD-P1-05: não expor aulas particulares 1:1 (studentId != null) nem presença/notas no estado compartilhado
  const sharedLiveSessions: LiveSessionRecord[] = (compacted.liveSessions ?? [])
    .filter((ls) => !ls.studentId || ls.studentId.trim() === '')
    .map((ls) => {
      const rest: LiveSessionRecord = { ...ls };
      delete rest.attendance;
      delete rest.participationScore;
      return rest;
    });

  const teachersDirectory: SchoolSharedDirectoryTeacher[] = (compacted.users ?? [])
    .filter((u) => u.role === 'teacher')
    .map((u) => ({
      id: u.id,
      ...(u.schoolId ? { schoolId: u.schoolId } : {}),
      name: u.name,
      ...(u.teacherDisplayName ? { teacherDisplayName: u.teacherDisplayName } : {}),
      avatarColor: u.avatarColor || '#1D4ED8',
      ...(u.teacherInviteCode ? { teacherInviteCode: u.teacherInviteCode } : {}),
      role: 'teacher',
    }));

  return {
    schoolName: compacted.schoolName,
    schools: sanitizedSchools,
    teacherName: compacted.teacherName,
    classes: compacted.classes ?? [],
    customTopics: compacted.customTopics ?? [],
    assignments: sharedAssignments,
    liveSessions: sharedLiveSessions,
    schoolNotices: compacted.schoolNotices ?? [],
    customAssessments: compacted.customAssessments ?? [],
    teachersDirectory,
    deletedClassIds: compacted.deletedClassIds ?? [],
    deletedTopicIds: compacted.deletedTopicIds ?? [],
    deletedAssignmentIds: compacted.deletedAssignmentIds ?? [],
    deletedLiveSessionIds: compacted.deletedLiveSessionIds ?? [],
  };
}

/**
 * Extrai dados exclusivamente administrativos (ficam em `fb_school_state`,
 * inacessível para qualquer aluno após a Seção 21.7).
 */
export function extractAdminOnlyPayload(state: PlatformState): AdminOnlyStatePayload {
  return {
    auditLogs: state.auditLogs ?? [],
    ...(state.billingConfig ? { billingConfig: state.billingConfig } : {}),
    ...(state.teacherAccessCode !== undefined ? { teacherAccessCode: state.teacherAccessCode } : {}),
    deletedUserIds: state.deletedUserIds ?? [],
  };
}

/**
 * Aplica autoridade do servidor (`public.profiles`) sobre campos privilegiados do usuário.
 */
export function applyProfileAuthority(
  user: UserProfile,
  profile: IsolatedProfileRow | null | undefined,
): UserProfile {
  if (!profile) return user;
  const email = (profile.email || user.email).toLowerCase();
  const master = isMasterAdminEmail(email);
  const role: UserRole = master
    ? 'teacher'
    : profile.role === 'teacher'
      ? 'teacher'
      : 'student';
  return {
    ...user,
    email: profile.email || user.email,
    schoolId: profile.school_id ?? user.schoolId ?? DEFAULT_SCHOOL_ID,
    role,
    isMasterAdmin: master,
    isSchoolAdmin: Boolean(profile.is_school_admin),
    blocked: master ? false : Boolean(profile.blocked),
    blockedReason: master
      ? undefined
      : profile.blocked
        ? (profile.blocked_reason ?? user.blockedReason)
        : undefined,
  };
}

/**
 * Sobrepõe `teacher_meta` (autoritativo) sobre o perfil pessoal e submissões do aluno.
 */
export function applyTeacherMetaToUserAndSubmissions(
  studentState: Partial<IsolatedStudentState> | null | undefined,
  teacherMeta: IsolatedTeacherMeta | null | undefined,
  profile: IsolatedProfileRow | null | undefined,
): {
  user: UserProfile | null;
  submissions: StudentSubmission[];
  assessmentAttempts: CustomAssessmentAttempt[];
  personalAssignments: TeacherAssignment[];
} {
  const baseUser = studentState?.profile
    ? { ...studentState.profile }
    : profile
      ? buildStubUserFromProfile(profile)
      : null;

  if (!baseUser) {
    return {
      user: null,
      submissions: [],
      assessmentAttempts: [],
      personalAssignments: [],
    };
  }

  const meta = teacherMeta ?? {};
  const withMeta: UserProfile = {
    ...baseUser,
    ...(meta.classId !== undefined ? { classId: meta.classId } : {}),
    ...(meta.assignedTeacherId !== undefined ? { assignedTeacherId: meta.assignedTeacherId } : {}),
    ...(meta.enrollmentType !== undefined ? { enrollmentType: meta.enrollmentType } : {}),
    ...(meta.teacherInviteCode !== undefined ? { teacherInviteCode: meta.teacherInviteCode } : {}),
    ...(meta.unlinkedNoticePending !== undefined ? { unlinkedNoticePending: meta.unlinkedNoticePending } : {}),
    ...(meta.unlinkedByTeacherName !== undefined ? { unlinkedByTeacherName: meta.unlinkedByTeacherName } : {}),
    ...(meta.allocationHistory !== undefined ? { allocationHistory: meta.allocationHistory } : {}),
    ...(meta.recurringSchedule !== undefined ? { recurringSchedule: meta.recurringSchedule } : {}),
    ...(meta.fixedClassroom !== undefined ? { fixedClassroom: meta.fixedClassroom } : {}),
    ...(meta.subscription !== undefined ? { subscription: meta.subscription } : {}),
  };

  const authoritativeUser = applyProfileAuthority(withMeta, profile);

  const gradedMap = meta.gradedSubmissions ?? {};
  const submissions = (studentState?.submissions ?? []).map((sub) => {
    const patch = gradedMap[sub.id];
    if (!patch) return sub;
    return {
      ...sub,
      ...patch,
      status: 'reviewed' as const,
    };
  });

  return {
    user: authoritativeUser,
    submissions,
    assessmentAttempts: studentState?.assessmentAttempts ?? [],
    personalAssignments: meta.personalAssignments ?? [],
  };
}

/**
 * Monta o PlatformState isolado de um ALUNO: contém apenas o próprio aluno +
 * diretório público de professores (sem nenhum outro aluno, sem dados admin).
 */
export function assembleStudentPlatformState(
  ownProfile: IsolatedProfileRow,
  ownUserState: FbUserStateRow | null,
  sharedRow: FbSchoolSharedStateRow | null,
  communityPosts?: CommunityPost[],
): Partial<PlatformState> {
  const ownMerged = applyTeacherMetaToUserAndSubmissions(
    ownUserState?.student_state,
    ownUserState?.teacher_meta,
    ownProfile,
  );
  const shared = sharedRow?.state ?? {};
  const dirTeachers = (shared.teachersDirectory ?? []).map(buildDirectoryTeacherProfile);

  const users: UserProfile[] = [];
  if (ownMerged.user) users.push(ownMerged.user);
  for (const dt of dirTeachers) {
    if (!users.some((u) => u.id === dt.id)) {
      users.push(dt);
    }
  }

  return {
    schoolName: shared.schoolName ?? 'FluentBridge Academy',
    schools: shared.schools ?? [],
    teacherName: shared.teacherName ?? 'Professor',
    classes: shared.classes ?? [],
    users,
    customTopics: shared.customTopics ?? [],
    submissions: ownMerged.submissions,
    assignments: [...(shared.assignments ?? []), ...ownMerged.personalAssignments],
    liveSessions: shared.liveSessions ?? [],
    schoolNotices: shared.schoolNotices ?? [],
    customAssessments: shared.customAssessments ?? [],
    assessmentAttempts: ownMerged.assessmentAttempts,
    ...(communityPosts ? { communityPosts } : {}),
    deletedClassIds: shared.deletedClassIds ?? [],
    deletedTopicIds: shared.deletedTopicIds ?? [],
    deletedAssignmentIds: shared.deletedAssignmentIds ?? [],
    deletedLiveSessionIds: shared.deletedLiveSessionIds ?? [],
  };
}

/**
 * Monta o PlatformState completo para PROFESSOR/ADMIN combinando todas as linhas
 * `fb_user_state` da escola + `fb_school_shared_state` + dados admin de `fb_school_state`.
 */
export function assembleStaffPlatformState(
  allUserStateRows: FbUserStateRow[],
  allSchoolProfiles: IsolatedProfileRow[],
  sharedRow: FbSchoolSharedStateRow | null,
  adminLegacyState?: Partial<PlatformState> | null,
  communityPosts?: CommunityPost[],
): Partial<PlatformState> {
  const profileById = new Map<string, IsolatedProfileRow>();
  const profileByEmail = new Map<string, IsolatedProfileRow>();
  for (const p of allSchoolProfiles) {
    profileById.set(p.id, p);
    if (p.email) profileByEmail.set(p.email.toLowerCase(), p);
  }

  const users: UserProfile[] = [];
  const submissions: StudentSubmission[] = [];
  const assessmentAttempts: CustomAssessmentAttempt[] = [];
  const personalAssignments: TeacherAssignment[] = [];
  const seenEmails = new Set<string>();

  for (const row of allUserStateRows) {
    const profile =
      profileById.get(row.user_id) ?? profileByEmail.get((row.user_email || '').toLowerCase());
    const merged = applyTeacherMetaToUserAndSubmissions(
      row.student_state,
      row.teacher_meta,
      profile,
    );
    if (merged.user) {
      users.push(merged.user);
      seenEmails.add(merged.user.email.toLowerCase());
    }
    submissions.push(...merged.submissions);
    assessmentAttempts.push(...merged.assessmentAttempts);
    personalAssignments.push(...merged.personalAssignments);
  }

  for (const p of allSchoolProfiles) {
    if (p.email && !seenEmails.has(p.email.toLowerCase())) {
      users.push(buildStubUserFromProfile(p));
      seenEmails.add(p.email.toLowerCase());
    }
  }

  const shared = sharedRow?.state ?? {};
  const sharedAssignments = shared.assignments ?? adminLegacyState?.assignments ?? [];

  return {
    schoolName: shared.schoolName ?? adminLegacyState?.schoolName ?? 'FluentBridge Academy',
    schools: shared.schools ?? adminLegacyState?.schools ?? [],
    teacherName: shared.teacherName ?? adminLegacyState?.teacherName ?? 'Professor',
    ...(adminLegacyState?.teacherAccessCode !== undefined
      ? { teacherAccessCode: adminLegacyState.teacherAccessCode }
      : {}),
    classes: shared.classes ?? adminLegacyState?.classes ?? [],
    users,
    customTopics: shared.customTopics ?? adminLegacyState?.customTopics ?? [],
    submissions,
    assignments: [...sharedAssignments, ...personalAssignments],
    liveSessions: shared.liveSessions ?? adminLegacyState?.liveSessions ?? [],
    schoolNotices: shared.schoolNotices ?? adminLegacyState?.schoolNotices ?? [],
    customAssessments: shared.customAssessments ?? adminLegacyState?.customAssessments ?? [],
    assessmentAttempts,
    auditLogs: adminLegacyState?.auditLogs ?? [],
    ...(adminLegacyState?.billingConfig ? { billingConfig: adminLegacyState.billingConfig } : {}),
    ...(communityPosts ? { communityPosts } : {}),
    deletedUserIds: adminLegacyState?.deletedUserIds ?? [],
    deletedClassIds: shared.deletedClassIds ?? adminLegacyState?.deletedClassIds ?? [],
    deletedTopicIds: shared.deletedTopicIds ?? adminLegacyState?.deletedTopicIds ?? [],
    deletedAssignmentIds: shared.deletedAssignmentIds ?? adminLegacyState?.deletedAssignmentIds ?? [],
    deletedLiveSessionIds: shared.deletedLiveSessionIds ?? adminLegacyState?.deletedLiveSessionIds ?? [],
  };
}

/**
 * Remove do estado local (ex.: cache legado v26.1.4 ou sessão anterior em PC
 * compartilhado) quaisquer dados pessoais de outros alunos, submissões alheias
 * e campos admin-only antes de aplicar o merge isolado de um aluno.
 * Preserva 100% do progresso local do próprio aluno e dados compartilhados.
 */
export function pruneLocalStateForIsolatedStudent(
  prev: PlatformState,
  studentEmail: string,
  studentId?: string,
): PlatformState {
  const emailKey = studentEmail.trim().toLowerCase();
  const ownUser = prev.users.find(
    (u) =>
      (studentId && u.id === studentId) ||
      (emailKey && u.email.trim().toLowerCase() === emailKey),
  );
  const ownerIds = new Set<string>();
  if (studentId) ownerIds.add(studentId);
  if (ownUser?.id) ownerIds.add(ownUser.id);

  const teacherStubs: UserProfile[] = prev.users
    .filter((u) => u.role === 'teacher' && (!ownUser || u.id !== ownUser.id))
    .map((u) => {
      const stub: UserProfile = {
        ...u,
        email: '',
        password: '',
      };
      delete stub.isMasterAdmin;
      delete stub.isSchoolAdmin;
      delete stub.blocked;
      delete stub.blockedReason;
      delete stub.adminUpdatedAt;
      return stub;
    });

  const users: UserProfile[] = ownUser ? [ownUser, ...teacherStubs] : teacherStubs;
  const submissions = (prev.submissions ?? []).filter((s) => ownerIds.has(s.studentId));
  const assessmentAttempts = (prev.assessmentAttempts ?? []).filter((a) =>
    ownerIds.has(a.studentId),
  );
  const assignments = (prev.assignments ?? []).filter(
    (a) => !a.studentId || a.studentId.trim() === '' || ownerIds.has(a.studentId),
  );
  const schools = Array.isArray(prev.schools)
    ? prev.schools.map((school) => ({ ...school, geminiApiKey: '' }))
    : prev.schools;

  const cleaned: PlatformState = {
    ...prev,
    ...(schools !== undefined ? { schools } : {}),
    users,
    submissions,
    assessmentAttempts,
    assignments,
    auditLogs: [],
    deletedUserIds: [],
  };
  delete cleaned.teacherAccessCode;
  delete cleaned.billingConfig;
  return cleaned;
}

/**
 * Helper puro de migração (espelho de SQL §21.6) para testes determinísticos com fixture.
 * Nunca muta `legacyState`.
 */
export function migrateLegacySnapshotToIsolatedPayloads(
  legacyState: PlatformState,
  profilesByEmail: Record<string, IsolatedProfileRow>,
  targetSchoolId: string = DEFAULT_SCHOOL_ID,
): {
  userRows: FbUserStateRow[];
  sharedRow: FbSchoolSharedStateRow;
  adminOnly: AdminOnlyStatePayload;
  orphanEmails: string[];
} {
  const nowIso = new Date().toISOString();
  const userRows: FbUserStateRow[] = [];
  const orphanEmails: string[] = [];

  for (const user of legacyState.users ?? []) {
    const emailKey = (user.email || '').trim().toLowerCase();
    const profile = profilesByEmail[emailKey];
    if (!profile) {
      orphanEmails.push(emailKey);
      continue;
    }
    const studentState = extractStudentStatePayload(
      user,
      legacyState.submissions ?? [],
      legacyState.assessmentAttempts ?? [],
      profile.id,
    );
    const teacherMeta = extractTeacherMetaPayload(
      user,
      legacyState.submissions ?? [],
      legacyState.assignments ?? [],
      profile.id,
    );
    userRows.push({
      user_id: profile.id,
      school_id: profile.school_id ?? targetSchoolId,
      user_email: emailKey,
      student_state: studentState,
      teacher_meta: teacherMeta,
      updated_at: nowIso,
      teacher_updated_at: Object.keys(teacherMeta).length > 0 ? nowIso : null,
    });
  }

  return {
    userRows,
    sharedRow: {
      school_id: targetSchoolId,
      state: extractSchoolSharedPayload(legacyState),
      updated_at: nowIso,
    },
    adminOnly: extractAdminOnlyPayload(legacyState),
    orphanEmails,
  };
}

async function fetchOwnProfile(
  client: SupabaseClient,
  authUid: string,
): Promise<{ profile: IsolatedProfileRow | null; error?: { code?: string; message: string } }> {
  const { data, error } = await client
    .from('profiles')
    .select('id, email, full_name, role, school_id, is_school_admin, blocked, blocked_reason, cloud_sync_member, league_opt_in, league_display_name')
    .eq('id', authUid)
    .maybeSingle();

  if (error) return { profile: null, error };
  return { profile: (data as IsolatedProfileRow | null) ?? null };
}

async function pullCommunityBestEffort(
  client: SupabaseClient,
  schoolId: string,
): Promise<CommunityPost[] | undefined> {
  try {
    const postsRes = await client
      .from('community_posts')
      .select('*')
      .eq('school_id', schoolId)
      .order('created_at', { ascending: false })
      .limit(100);
    if (postsRes.error || !Array.isArray(postsRes.data)) return undefined;

    const repliesRes = await client
      .from('community_replies')
      .select('*')
      .limit(300);
    const repliesByPost = new Map<string, CommunityPost['replies']>();
    if (!repliesRes.error && Array.isArray(repliesRes.data)) {
      for (const r of repliesRes.data as Array<Record<string, unknown>>) {
        const postId = String(r.post_id ?? '');
        if (!postId) continue;
        const list = repliesByPost.get(postId) ?? [];
        list.push({
          id: String(r.id),
          authorId: String(r.author_id ?? ''),
          authorName: String(r.author_name ?? ''),
          authorAvatarColor: String(r.author_avatar_color ?? '#1D4ED8'),
          authorRole: r.author_role === 'teacher' ? 'teacher' : 'student',
          content: String(r.content ?? ''),
          ...(r.correction_suggestion ? { correctionSuggestion: String(r.correction_suggestion) } : {}),
          likes: Array.isArray(r.likes) ? (r.likes as string[]) : [],
          createdAt: String(r.created_at ?? ''),
        });
        repliesByPost.set(postId, list);
      }
    }

    return (postsRes.data as Array<Record<string, unknown>>).map((p) => ({
      id: String(p.id),
      schoolId: String(p.school_id ?? schoolId),
      languageCode: String(p.language_code ?? 'en') as CommunityPost['languageCode'],
      authorId: String(p.author_id ?? ''),
      authorName: String(p.author_name ?? ''),
      authorAvatarColor: String(p.author_avatar_color ?? '#1D4ED8'),
      authorRole: (p.author_role === 'teacher' ? 'teacher' : 'student') as UserRole,
      level: String(p.level ?? 'A1') as CommunityPost['level'],
      category: String(p.category ?? 'question') as CommunityPost['category'],
      title: String(p.title ?? ''),
      body: String(p.body ?? ''),
      ...(p.target_snippet ? { targetSnippet: String(p.target_snippet) } : {}),
      likes: Array.isArray(p.likes) ? (p.likes as string[]) : [],
      ...(p.reactions && typeof p.reactions === 'object'
        ? { reactions: p.reactions as Record<string, string[]> }
        : {}),
      ...(p.accepted_reply_id ? { acceptedReplyId: String(p.accepted_reply_id) } : {}),
      ...(p.study_group ? { studyGroup: String(p.study_group) } : {}),
      replies: repliesByPost.get(String(p.id)) ?? [],
      pinned: Boolean(p.pinned),
      createdAt: String(p.created_at ?? ''),
    }));
  } catch {
    return undefined;
  }
}

export async function pullIsolatedStateFromCloud(
  url?: string,
  anonKey?: string,
): Promise<IsolatedSyncPullResult> {
  const cfg = resolveSupabaseCredentials(url, anonKey);
  if (!cfg.url || !cfg.anonKey) {
    return {
      ok: false,
      code: 'unconfigured',
      message: 'Configure a URL e a Anon Key do Supabase antes de baixar.',
    };
  }

  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    const authUser = sessionData.session?.user;
    if (!authUser?.id) {
      return {
        ok: false,
        code: 'unauthenticated',
        message: 'Sessão não autenticada para sincronização isolada.',
      };
    }

    const { profile, error: profError } = await fetchOwnProfile(client, authUser.id);
    if (profError) {
      return {
        ok: false,
        code: 'read_failed',
        message: formatSupabaseError('Erro ao verificar perfil', profError),
      };
    }
    const effectiveEmail = (profile?.email ?? authUser.email ?? '').toLowerCase();
    const master = isMasterAdminEmail(effectiveEmail);
    if (profile?.blocked && !master) {
      return {
        ok: false,
        code: 'blocked',
        message: profile.blocked_reason
          ? `Acesso suspenso: ${profile.blocked_reason}`
          : 'Acesso suspenso pelo administrador.',
      };
    }

    const schoolId = profile?.school_id ?? DEFAULT_SCHOOL_ID;
    const isStaff = isStaffProfile(profile, effectiveEmail);
    const ownProfile: IsolatedProfileRow = profile ?? {
      id: authUser.id,
      email: effectiveEmail,
      school_id: schoolId,
      role: master ? 'teacher' : 'student',
    };

    const [sharedRes, communityPosts] = await Promise.all([
      client
        .from('fb_school_shared_state')
        .select('school_id, state, updated_at')
        .eq('school_id', schoolId)
        .maybeSingle(),
      pullCommunityBestEffort(client, schoolId),
    ]);

    if (sharedRes.error) {
      if (isMissingIsolatedSchemaError(sharedRes.error)) {
        return {
          ok: false,
          code: 'schema_not_migrated',
          message: formatSupabaseError('Tabela isolada ainda não migrada (§21)', sharedRes.error),
        };
      }
      return {
        ok: false,
        code: 'read_failed',
        message: formatSupabaseError('Erro ao ler dados compartilhados da escola', sharedRes.error),
      };
    }
    const sharedRow = (sharedRes.data as FbSchoolSharedStateRow | null) ?? null;

    if (!isStaff) {
      const ownRes = await client
        .from('fb_user_state')
        .select('user_id, school_id, user_email, student_state, teacher_meta, updated_at, teacher_updated_at')
        .eq('user_id', authUser.id)
        .maybeSingle();

      if (ownRes.error) {
        if (isMissingIsolatedSchemaError(ownRes.error)) {
          return {
            ok: false,
            code: 'schema_not_migrated',
            message: formatSupabaseError('Tabela isolada ainda não migrada (§21)', ownRes.error),
          };
        }
        return {
          ok: false,
          code: 'read_failed',
          message: formatSupabaseError('Erro ao ler seus dados na nuvem', ownRes.error),
        };
      }

      const assembled = assembleStudentPlatformState(
        ownProfile,
        (ownRes.data as FbUserStateRow | null) ?? null,
        sharedRow,
        communityPosts,
      );
      return {
        ok: true,
        mode: 'student',
        message: 'Seus dados pessoais e os dados da escola foram sincronizados.',
        state: assembled,
      };
    }

    // Staff (teacher / admin): lê todos os alunos da escola + snapshot legado (admin/fallback)
    const legacySlug = schoolId === DEFAULT_SCHOOL_ID ? DEFAULT_SLUG : `school:${schoolId}`;
    const [allUserStatesRes, allProfilesRes, legacyRes] = await Promise.all([
      client
        .from('fb_user_state')
        .select('user_id, school_id, user_email, student_state, teacher_meta, updated_at, teacher_updated_at')
        .eq('school_id', schoolId),
      client
        .from('profiles')
        .select('id, email, full_name, role, school_id, is_school_admin, blocked, blocked_reason, cloud_sync_member')
        .eq('school_id', schoolId),
      client
        .from('fb_school_state')
        .select('state, updated_at')
        .eq('school_slug', legacySlug)
        .maybeSingle(),
    ]);

    if (allUserStatesRes.error) {
      if (isMissingIsolatedSchemaError(allUserStatesRes.error)) {
        return {
          ok: false,
          code: 'schema_not_migrated',
          message: formatSupabaseError('Tabela isolada ainda não migrada (§21)', allUserStatesRes.error),
        };
      }
      return {
        ok: false,
        code: 'read_failed',
        message: formatSupabaseError('Erro ao ler pacotes de alunos', allUserStatesRes.error),
      };
    }

    const assembled = assembleStaffPlatformState(
      (allUserStatesRes.data as FbUserStateRow[] | null) ?? [],
      (allProfilesRes.data as IsolatedProfileRow[] | null) ?? [ownProfile],
      sharedRow,
      (legacyRes.data?.state as Partial<PlatformState> | null) ?? null,
      communityPosts,
    );

    return {
      ok: true,
      mode: 'staff',
      message: 'Dados da escola e dos alunos sincronizados com sucesso.',
      state: assembled,
    };
  } catch (err) {
    return {
      ok: false,
      code: 'read_failed',
      message: err instanceof Error ? err.message : 'Erro inesperado ao baixar estado isolado.',
    };
  }
}

async function casUpsertOwnStudentState(
  client: SupabaseClient,
  authUid: string,
  schoolId: string,
  userEmail: string,
  localUser: UserProfile,
  localSubmissions: StudentSubmission[],
  localAttempts: CustomAssessmentAttempt[],
): Promise<IsolatedSyncPushResult> {
  for (let attempt = 0; attempt < MAX_CAS_ATTEMPTS; attempt += 1) {
    const nowIso = new Date().toISOString();
    const { data: existingRow, error: prefetchError } = await client
      .from('fb_user_state')
      .select('user_id, school_id, user_email, student_state, teacher_meta, updated_at, teacher_updated_at')
      .eq('user_id', authUid)
      .maybeSingle();

    if (prefetchError) {
      return {
        ok: false,
        code: isMissingIsolatedSchemaError(prefetchError) ? 'schema_not_migrated' : 'prefetch_failed',
        message: formatSupabaseError(
          'Sincronização abortada (falha ao ler seu estado remoto para merge seguro)',
          prefetchError,
        ),
      };
    }

    const localShell = minimalPlatformShell(
      [stripPrivilegedFromUser(localUser)],
      localSubmissions.filter((s) => s.studentId === localUser.id || s.studentId === authUid),
      localAttempts.filter((a) => a.studentId === localUser.id || a.studentId === authUid),
    );

    let mergedShell = localShell;
    if (existingRow?.student_state) {
      const existingTyped = existingRow as FbUserStateRow;
      const remoteShell = minimalPlatformShell(
        existingTyped.student_state?.profile ? [existingTyped.student_state.profile] : [],
        existingTyped.student_state?.submissions ?? [],
        existingTyped.student_state?.assessmentAttempts ?? [],
      );
      mergedShell = mergePlatformStates(localShell, remoteShell, 'local');
    }

    const mergedUser =
      mergedShell.users.find((u) => u.email.toLowerCase() === userEmail) ??
      mergedShell.users[0] ??
      localUser;

    const studentStatePayload = extractStudentStatePayload(
      mergedUser,
      mergedShell.submissions,
      mergedShell.assessmentAttempts ?? [],
      authUid,
    );

    if (existingRow) {
      const { data: updatedRows, error: updateError } = await client
        .from('fb_user_state')
        .update({
          user_email: userEmail,
          student_state: studentStatePayload,
          updated_at: nowIso,
        })
        .eq('user_id', authUid)
        .eq('updated_at', (existingRow as FbUserStateRow).updated_at)
        .select('updated_at');

      if (updateError) {
        return {
          ok: false,
          code: isMissingIsolatedSchemaError(updateError) ? 'schema_not_migrated' : 'write_failed',
          message: formatSupabaseError('Erro ao salvar seu progresso', updateError),
        };
      }
      if (Array.isArray(updatedRows) && updatedRows.length > 0) {
        return {
          ok: true,
          mode: 'student',
          syncedAt: nowIso,
          message: 'Seu progresso pessoal foi sincronizado com segurança!',
        };
      }
      continue;
    }

    const { error: insertError } = await client.from('fb_user_state').insert({
      user_id: authUid,
      school_id: schoolId,
      user_email: userEmail,
      student_state: studentStatePayload,
      teacher_meta: {},
      updated_at: nowIso,
    });

    if (!insertError) {
      return {
        ok: true,
        mode: 'student',
        syncedAt: nowIso,
        message: 'Seu progresso pessoal foi sincronizado com segurança!',
      };
    }
    if (insertError.code === '23505') {
      continue;
    }
    return {
      ok: false,
      code: isMissingIsolatedSchemaError(insertError) ? 'schema_not_migrated' : 'write_failed',
      message: formatSupabaseError('Erro ao criar seu espaço de progresso', insertError),
    };
  }

  return {
    ok: false,
    code: 'conflict',
    message: 'Conflito de concorrência ao sincronizar seu progresso. Tente novamente.',
  };
}

async function casPushSchoolSharedState(
  client: SupabaseClient,
  schoolId: string,
  state: PlatformState,
): Promise<{ ok: boolean; error?: string; code?: IsolatedSyncPushResult['code'] }> {
  const incomingShared = extractSchoolSharedPayload(state);
  for (let attempt = 0; attempt < MAX_CAS_ATTEMPTS; attempt += 1) {
    const nowIso = new Date().toISOString();
    const { data: existingRow, error: prefetchError } = await client
      .from('fb_school_shared_state')
      .select('school_id, state, updated_at')
      .eq('school_id', schoolId)
      .maybeSingle();

    if (prefetchError) {
      return {
        ok: false,
        code: isMissingIsolatedSchemaError(prefetchError) ? 'schema_not_migrated' : 'prefetch_failed',
        error: formatSupabaseError('Falha ao ler estado compartilhado da escola', prefetchError),
      };
    }

    const remoteShared = (existingRow as FbSchoolSharedStateRow | null)?.state;
    const payload: SchoolSharedStatePayload = remoteShared
      ? (() => {
          const localShell: PlatformState = {
            ...minimalPlatformShell([]),
            schoolName: incomingShared.schoolName,
            schools: incomingShared.schools,
            teacherName: incomingShared.teacherName,
            classes: incomingShared.classes,
            customTopics: incomingShared.customTopics,
            assignments: incomingShared.assignments,
            liveSessions: incomingShared.liveSessions,
            schoolNotices: incomingShared.schoolNotices,
            customAssessments: incomingShared.customAssessments,
            deletedClassIds: incomingShared.deletedClassIds,
            deletedTopicIds: incomingShared.deletedTopicIds,
            deletedAssignmentIds: incomingShared.deletedAssignmentIds,
            deletedLiveSessionIds: incomingShared.deletedLiveSessionIds,
          };
          const remoteShell: PlatformState = {
            ...minimalPlatformShell([]),
            schoolName: remoteShared.schoolName ?? incomingShared.schoolName,
            schools: remoteShared.schools ?? [],
            teacherName: remoteShared.teacherName ?? incomingShared.teacherName,
            classes: remoteShared.classes ?? [],
            customTopics: remoteShared.customTopics ?? [],
            assignments: remoteShared.assignments ?? [],
            liveSessions: remoteShared.liveSessions ?? [],
            schoolNotices: remoteShared.schoolNotices ?? [],
            customAssessments: remoteShared.customAssessments ?? [],
            deletedClassIds: remoteShared.deletedClassIds ?? [],
            deletedTopicIds: remoteShared.deletedTopicIds ?? [],
            deletedAssignmentIds: remoteShared.deletedAssignmentIds ?? [],
            deletedLiveSessionIds: remoteShared.deletedLiveSessionIds ?? [],
          };
          const mergedShell = mergePlatformStates(localShell, remoteShell, 'local');
          const dirById = new Map<string, SchoolSharedDirectoryTeacher>();
          for (const t of remoteShared.teachersDirectory ?? []) {
            if (t?.id) dirById.set(t.id, t);
          }
          for (const t of incomingShared.teachersDirectory ?? []) {
            if (t?.id) dirById.set(t.id, t);
          }
          return {
            schoolName: incomingShared.schoolName || remoteShared.schoolName || 'FluentBridge Academy',
            schools: mergedShell.schools ?? incomingShared.schools,
            teacherName: incomingShared.teacherName || remoteShared.teacherName || 'Professor',
            classes: mergedShell.classes ?? [],
            customTopics: mergedShell.customTopics ?? [],
            assignments: mergedShell.assignments ?? [],
            liveSessions: mergedShell.liveSessions ?? [],
            schoolNotices: mergedShell.schoolNotices ?? [],
            customAssessments: mergedShell.customAssessments ?? [],
            teachersDirectory: Array.from(dirById.values()),
            deletedClassIds: mergedShell.deletedClassIds ?? [],
            deletedTopicIds: mergedShell.deletedTopicIds ?? [],
            deletedAssignmentIds: mergedShell.deletedAssignmentIds ?? [],
            deletedLiveSessionIds: mergedShell.deletedLiveSessionIds ?? [],
          };
        })()
      : incomingShared;

    if (existingRow) {
      const { data: updatedRows, error: updateError } = await client
        .from('fb_school_shared_state')
        .update({ state: payload, updated_at: nowIso })
        .eq('school_id', schoolId)
        .eq('updated_at', (existingRow as FbSchoolSharedStateRow).updated_at)
        .select('updated_at');

      if (updateError) {
        return {
          ok: false,
          code: isMissingIsolatedSchemaError(updateError) ? 'schema_not_migrated' : 'write_failed',
          error: formatSupabaseError('Erro ao salvar dados compartilhados da escola', updateError),
        };
      }
      if (Array.isArray(updatedRows) && updatedRows.length > 0) {
        return { ok: true };
      }
      continue;
    }

    const { error: insertError } = await client.from('fb_school_shared_state').insert({
      school_id: schoolId,
      state: payload,
      updated_at: nowIso,
    });
    if (!insertError) return { ok: true };
    if (insertError.code === '23505') continue;
    return {
      ok: false,
      code: isMissingIsolatedSchemaError(insertError) ? 'schema_not_migrated' : 'write_failed',
      error: formatSupabaseError('Erro ao inicializar dados compartilhados da escola', insertError),
    };
  }
  return {
    ok: false,
    code: 'conflict',
    error: 'Conflito ao atualizar dados compartilhados da escola.',
  };
}

export async function pushIsolatedStateToCloud(
  state: PlatformState,
): Promise<IsolatedSyncPushResult> {
  const cfg = getEffectiveSupabaseConfig(state.cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return {
      ok: false,
      code: 'unconfigured',
      message: 'Configure a URL e a Anon Key do Supabase antes de enviar.',
    };
  }

  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    const authUser = sessionData.session?.user;
    if (!authUser?.id || !authUser.email) {
      return {
        ok: false,
        code: 'unauthenticated',
        message: 'Sessão não autenticada para sincronização isolada.',
      };
    }

    const { profile, error: profError } = await fetchOwnProfile(client, authUser.id);
    if (profError) {
      return {
        ok: false,
        code: 'prefetch_failed',
        message: formatSupabaseError('Falha ao verificar perfil antes do envio', profError),
      };
    }

    const effectiveEmail = (profile?.email ?? authUser.email).toLowerCase();
    const master = isMasterAdminEmail(effectiveEmail);
    if (profile?.blocked && !master) {
      return {
        ok: false,
        code: 'blocked',
        message: 'Acesso suspenso pelo administrador.',
      };
    }

    const schoolId = profile?.school_id ?? DEFAULT_SCHOOL_ID;
    const isStaff = isStaffProfile(profile, effectiveEmail);
    const localSelf =
      state.users.find((u) => u.email.toLowerCase() === effectiveEmail) ??
      buildStubUserFromProfile(
        profile ?? {
          id: authUser.id,
          email: effectiveEmail,
          school_id: schoolId,
          role: master ? 'teacher' : 'student',
        },
      );

    // 1. Aluno (inclui recém-cadastrado sem aprovação): grava APENAS o próprio student_state
    if (!isStaff) {
      return await casUpsertOwnStudentState(
        client,
        authUser.id,
        schoolId,
        effectiveEmail,
        localSelf,
        state.submissions ?? [],
        state.assessmentAttempts ?? [],
      );
    }

    // 2. Staff (teacher/admin):
    //    (a) atualiza fb_school_shared_state
    const sharedPush = await casPushSchoolSharedState(client, schoolId, state);
    if (!sharedPush.ok) {
      return {
        ok: false,
        mode: 'staff',
        code: sharedPush.code ?? 'write_failed',
        message: sharedPush.error ?? 'Falha ao atualizar estado compartilhado.',
      };
    }

    //    (b) atualiza o próprio student_state
    const selfPush = await casUpsertOwnStudentState(
      client,
      authUser.id,
      schoolId,
      effectiveEmail,
      localSelf,
      state.submissions ?? [],
      state.assessmentAttempts ?? [],
    );
    if (!selfPush.ok) {
      return { ...selfPush, mode: 'staff' };
    }

    //    (c) atualiza APENAS teacher_meta + teacher_updated_at nos alunos alterados
    const { data: profilesData } = await client
      .from('profiles')
      .select('id, email, school_id, role')
      .eq('school_id', schoolId);
    const profileIdByEmail = new Map<string, string>();
    for (const p of (profilesData as IsolatedProfileRow[] | null) ?? []) {
      if (p.email) profileIdByEmail.set(p.email.toLowerCase(), p.id);
    }

    const { data: existingStatesData } = await client
      .from('fb_user_state')
      .select('user_id, teacher_meta, teacher_updated_at')
      .eq('school_id', schoolId);
    const existingMetaById = new Map<string, { meta: IsolatedTeacherMeta; ts: string | null }>();
    for (const row of (existingStatesData as Array<Pick<FbUserStateRow, 'user_id' | 'teacher_meta' | 'teacher_updated_at'>> | null) ?? []) {
      existingMetaById.set(row.user_id, {
        meta: row.teacher_meta ?? {},
        ts: row.teacher_updated_at ?? null,
      });
    }

    const nowIso = new Date().toISOString();
    for (const user of state.users ?? []) {
      const emailKey = (user.email || '').toLowerCase();
      if (!emailKey || emailKey === effectiveEmail) continue;
      const targetUid = profileIdByEmail.get(emailKey);
      if (!targetUid) continue;
      const nextMeta = extractTeacherMetaPayload(
        user,
        state.submissions ?? [],
        state.assignments ?? [],
        targetUid,
      );
      const existing = existingMetaById.get(targetUid);
      if (existing) {
        if (JSON.stringify(existing.meta) === JSON.stringify(nextMeta)) continue;
        let q = client
          .from('fb_user_state')
          .update({ teacher_meta: nextMeta, teacher_updated_at: nowIso })
          .eq('user_id', targetUid);
        if (existing.ts) {
          q = q.eq('teacher_updated_at', existing.ts);
        }
        const { data: updatedMetaRows, error: metaUpdateError } = await q.select('teacher_updated_at');
        if (metaUpdateError) {
          return {
            ok: false,
            mode: 'staff',
            code: 'write_failed',
            message: formatSupabaseError('Erro ao salvar metadados docentes do aluno', metaUpdateError),
          };
        }
        if (existing.ts && (!updatedMetaRows || updatedMetaRows.length === 0)) {
          return {
            ok: false,
            mode: 'staff',
            code: 'conflict',
            message: 'Conflito ao salvar metadados docentes: registro atualizado por outro professor.',
          };
        }
      } else if (Object.keys(nextMeta).length > 0) {
        const { error: metaInsertError } = await client.from('fb_user_state').insert({
          user_id: targetUid,
          school_id: schoolId,
          user_email: emailKey,
          student_state: extractStudentStatePayload(user, state.submissions ?? [], state.assessmentAttempts ?? [], targetUid),
          teacher_meta: nextMeta,
          updated_at: nowIso,
          teacher_updated_at: nowIso,
        });
        if (metaInsertError) {
          return {
            ok: false,
            mode: 'staff',
            code: 'write_failed',
            message: formatSupabaseError('Erro ao criar metadados docentes do aluno', metaInsertError),
          };
        }
      }
    }

    //    (d) atualiza campos admin-only em fb_school_state preservando backup legado
    const adminPayload = extractAdminOnlyPayload(state);
    const legacySlug = schoolId === DEFAULT_SCHOOL_ID ? DEFAULT_SLUG : `school:${schoolId}`;
    const { data: legacyRow, error: legacyReadError } = await client
      .from('fb_school_state')
      .select('state, updated_at')
      .eq('school_slug', legacySlug)
      .maybeSingle();

    if (legacyReadError) {
      return {
        ok: false,
        mode: 'staff',
        code: 'prefetch_failed',
        message: formatSupabaseError('Erro ao ler dados administrativos da escola', legacyReadError),
      };
    }

    if (legacyRow?.state) {
      const mergedLegacy = {
        ...(legacyRow.state as Record<string, unknown>),
        auditLogs: adminPayload.auditLogs,
        ...(adminPayload.billingConfig ? { billingConfig: adminPayload.billingConfig } : {}),
        ...(adminPayload.teacherAccessCode !== undefined
          ? { teacherAccessCode: adminPayload.teacherAccessCode }
          : {}),
        deletedUserIds: adminPayload.deletedUserIds,
      };
      const { data: updatedLegacyRows, error: legacyUpdateError } = await client
        .from('fb_school_state')
        .update({ state: mergedLegacy, updated_at: nowIso })
        .eq('school_slug', legacySlug)
        .eq('updated_at', legacyRow.updated_at)
        .select('updated_at');

      if (legacyUpdateError) {
        return {
          ok: false,
          mode: 'staff',
          code: 'write_failed',
          message: formatSupabaseError('Erro ao salvar dados administrativos da escola', legacyUpdateError),
        };
      }
      if (!updatedLegacyRows || updatedLegacyRows.length === 0) {
        return {
          ok: false,
          mode: 'staff',
          code: 'conflict',
          message: 'Conflito ao salvar dados administrativos: snapshot alterado em paralelo.',
        };
      }
    }

    return {
      ok: true,
      mode: 'staff',
      syncedAt: nowIso,
      message: 'Dados da escola e dos alunos sincronizados com segurança!',
    };
  } catch (err) {
    return {
      ok: false,
      code: 'prefetch_failed',
      message: err instanceof Error ? err.message : 'Erro inesperado ao enviar para o Supabase.',
    };
  }
}

export interface AnonymizedLeagueEntry {
  rankPos: number;
  displayAlias: string;
  avatarColor: string;
  xp: number;
  streakDays: number;
  isSelf: boolean;
}

export interface AnonymizedLeagueFetchResult {
  ok: boolean;
  entries: AnonymizedLeagueEntry[];
  code?: 'unconfigured' | 'unauthenticated' | 'rpc_not_migrated' | 'forbidden' | 'failed';
  message?: string;
}

function isMissingLeagueRpcError(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  if (error.code === '42501') return false;
  if (error.code === '42883' || error.code === 'PGRST202') return true;
  return /get_anonymized_league_rankings/i.test(error.message ?? '') && /does not exist|could not find/i.test(error.message ?? '');
}

/**
 * Busca o ranking anonimizado opt-in da escola via RPC `get_anonymized_league_rankings` (§22).
 * Nunca expõe e-mails nem IDs de outros alunos.
 */
export async function fetchAnonymizedLeagueRankings(
  languageCode?: string,
  url?: string,
  anonKey?: string,
): Promise<AnonymizedLeagueFetchResult> {
  const cfg = resolveSupabaseCredentials(url, anonKey);
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, entries: [], code: 'unconfigured' };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session?.user?.id) {
      return { ok: false, entries: [], code: 'unauthenticated' };
    }
    const { data, error } = await client.rpc('get_anonymized_league_rankings', {
      target_language: languageCode ?? null,
    });
    if (error) {
      if (error.code === '42501') {
        return { ok: false, entries: [], code: 'forbidden', message: formatSupabaseError('Acesso negado ao ranking', error) };
      }
      if (isMissingLeagueRpcError(error)) {
        return { ok: false, entries: [], code: 'rpc_not_migrated', message: 'Aplique a Seção 22 de supabase_schema.sql para ativar o ranking opt-in.' };
      }
      return { ok: false, entries: [], code: 'failed', message: error.message };
    }
    const rows = Array.isArray(data) ? (data as Array<Record<string, unknown>>) : [];
    const entries: AnonymizedLeagueEntry[] = rows.map((row, idx) => ({
      rankPos: Number(row.rank_pos ?? idx + 1),
      displayAlias: String(row.display_alias ?? 'Estudante'),
      avatarColor: String(row.avatar_color ?? '#1D4ED8'),
      xp: Number(row.xp ?? 0),
      streakDays: Number(row.streak_days ?? 0),
      isSelf: Boolean(row.is_self),
    }));
    return { ok: true, entries };
  } catch (err) {
    return {
      ok: false,
      entries: [],
      code: 'failed',
      message: err instanceof Error ? err.message : 'Falha ao consultar ranking.',
    };
  }
}

/**
 * Atualiza a preferência opt-in do próprio aluno nas Ligas anonimizadas (§22).
 */
export async function updateMyLeagueOptIn(
  optIn: boolean,
  displayAlias?: string,
  url?: string,
  anonKey?: string,
): Promise<{ ok: boolean; code?: 'unconfigured' | 'unauthenticated' | 'column_not_migrated' | 'failed'; message?: string }> {
  const cfg = resolveSupabaseCredentials(url, anonKey);
  if (!cfg.url || !cfg.anonKey) return { ok: false, code: 'unconfigured' };
  const sanitizedAlias = (displayAlias ?? '').trim().slice(0, 40) || null;
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    const uid = sessionData.session?.user?.id;
    if (!uid) return { ok: false, code: 'unauthenticated' };
    const { error } = await client
      .from('profiles')
      .update({
        league_opt_in: Boolean(optIn),
        league_display_name: sanitizedAlias,
      })
      .eq('id', uid);
    if (error) {
      if (error.code === '42703' || error.code === 'PGRST204') {
        return { ok: false, code: 'column_not_migrated', message: 'Aplique a Seção 22 de supabase_schema.sql para salvar sua preferência.' };
      }
      return { ok: false, code: 'failed', message: formatSupabaseError('Erro ao salvar preferência da liga', error) };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, code: 'failed', message: err instanceof Error ? err.message : 'Erro ao atualizar preferência.' };
  }
}
