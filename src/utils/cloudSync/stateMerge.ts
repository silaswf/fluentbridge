/**
 * @file src/utils/cloudSync/stateMerge.ts
 * @description Mesclagem não-destrutiva (granular) entre estados local e remoto do FluentBridge (usuários, vocabulário SM-2, submissões, turmas, escolas e sessões ao vivo).
 * @exports mergePlatformStates, measurePlatformStateDiagnostics, PlatformStateDiagnostics
 */
import type {
  AdminAuditLogEntry,
  BillingConfig,
  ClassGroup,
  CommunityPost,
  CustomAssessment,
  CustomAssessmentAttempt,
  ExamAttemptRecord,
  LanguageCode,
  LiveSessionRecord,
  MistakeEntry,
  PlatformState,
  PronunciationHistoryEntry,
  SchoolNotice,
  SchoolTenant,
  StudentSubmission,
  TeacherAssignment,
  Topic,
  UserProfile,
  VocabCard,
} from '../../types/learning';
import { mergeUserProfileCrdt } from '../crdtSyncEngine';
import { mergeMasteryByConcept } from '../curriculum/masteryEngine';
import { mergeCheckpointResults } from '../curriculum/checkpointEngine';
import {
  CURRENT_CURRICULUM_SCHEMA_VERSION,
  resolveCanonicalTopicId,
} from '../curriculum/migrateState';
import { getLastPracticedLanguage } from '../storage';
import { ensureSchoolsList } from '../tenantEngine';

const STRENGTH_RANK: Record<VocabCard['strength'], number> = {
  weak: 0,
  medium: 1,
  mastered: 2,
};

function mergeVocabCards(
  primary: VocabCard[] | undefined,
  secondary: VocabCard[] | undefined,
): VocabCard[] {
  const map = new Map<string, VocabCard>();
  for (const card of secondary ?? []) {
    map.set(card.id, card);
  }
  for (const card of primary ?? []) {
    const other = map.get(card.id);
    if (!other) {
      map.set(card.id, card);
      continue;
    }
    const usePrimaryStrength =
      STRENGTH_RANK[card.strength] >= STRENGTH_RANK[other.strength];
    const best = (card.reviewCount ?? 0) >= (other.reviewCount ?? 0) ? card : other;
    map.set(card.id, {
      ...card,
      strength: usePrimaryStrength ? card.strength : other.strength,
      reviewCount: Math.max(card.reviewCount ?? 0, other.reviewCount ?? 0),
      nextReviewAt: best.nextReviewAt ?? card.nextReviewAt ?? other.nextReviewAt,
      intervalDays: best.intervalDays ?? card.intervalDays ?? other.intervalDays,
      easeFactor: best.easeFactor ?? card.easeFactor ?? other.easeFactor,
      repetitions: Math.max(card.repetitions ?? 0, other.repetitions ?? 0) || undefined,
      lapses: Math.max(card.lapses ?? 0, other.lapses ?? 0) || undefined,
      fsrsStability: best.fsrsStability ?? card.fsrsStability ?? other.fsrsStability,
      fsrsDifficulty: best.fsrsDifficulty ?? card.fsrsDifficulty ?? other.fsrsDifficulty,
      fsrsLapses: Math.max(card.fsrsLapses ?? 0, other.fsrsLapses ?? 0) || undefined,
    });
  }
  return Array.from(map.values());
}

function mergeUserProfiles(
  localUser: UserProfile,
  remoteUser: UserProfile,
  preferSide: 'local' | 'remote',
): UserProfile {
  const primary = preferSide === 'local' ? localUser : remoteUser;
  const secondary = preferSide === 'local' ? remoteUser : localUser;

  const completedTopicIds = Array.from(
    new Set(
      [
        ...(localUser.completedTopicIds ?? []),
        ...(remoteUser.completedTopicIds ?? []),
      ].map(resolveCanonicalTopicId),
    ),
  );
  const completedCheckpoints = Array.from(
    new Set([
      ...(localUser.completedCheckpoints ?? []),
      ...(remoteUser.completedCheckpoints ?? []),
    ]),
  );
  const placementSkippedTopicIds = Array.from(
    new Set(
      [
        ...(localUser.placementSkippedTopicIds ?? []),
        ...(remoteUser.placementSkippedTopicIds ?? []),
      ].map(resolveCanonicalTopicId),
    ),
  );

  const certMap = new Map<string, (typeof localUser.issuedCertificates)[number]>();
  for (const cert of [
    ...(secondary.issuedCertificates ?? []),
    ...(primary.issuedCertificates ?? []),
  ]) {
    const key = `${cert.languageCode ?? 'en'}:${cert.level}`;
    if (!certMap.has(key)) certMap.set(key, cert);
  }

  const claimedQuestIds = Array.from(
    new Set([
      ...(localUser.dailyQuests?.claimedQuestIds ?? []),
      ...(remoteUser.dailyQuests?.claimedQuestIds ?? []),
    ]),
  );

  const learnedVocabIds = Array.from(
    new Set([
      ...(localUser.learnedVocabIds ?? []),
      ...(remoteUser.learnedVocabIds ?? []),
    ]),
  );

  const mergedTopicProgress: NonNullable<UserProfile['topicStepProgress']> = {};
  const mergeProgressRecord = (rawTopicId: string, rec: NonNullable<UserProfile['topicStepProgress']>[string]) => {
    const topicId = resolveCanonicalTopicId(rawTopicId);
    const prevRec = mergedTopicProgress[topicId];
    if (!prevRec) {
      mergedTopicProgress[topicId] = rec;
      return;
    }
    const nextTs = Date.parse(rec.updatedAt || '') || 0;
    const prevTs = Date.parse(prevRec.updatedAt || '') || 0;
    if (
      rec.completedSteps.length > prevRec.completedSteps.length ||
      (rec.completedSteps.length === prevRec.completedSteps.length && nextTs >= prevTs)
    ) {
      mergedTopicProgress[topicId] = rec;
    }
  };
  for (const [topicId, rec] of Object.entries(secondary.topicStepProgress ?? {})) {
    mergeProgressRecord(topicId, rec);
  }
  for (const [topicId, rec] of Object.entries(primary.topicStepProgress ?? {})) {
    mergeProgressRecord(topicId, rec);
  }

  const crdtLang = mergeUserProfileCrdt(
    localUser,
    remoteUser,
    preferSide,
    getLastPracticedLanguage(localUser.email || localUser.id),
  );

  // Auditoria v26.1.3 item 2 — campos privilegiados NÃO são decididos por
  // `adminUpdatedAt` nem por qualquer campo forjável do cliente local.
  // Pull (`preferSide: 'remote'`): valem exatamente os do estado remoto já
  // persistido (promoção/desbloqueio administrativos chegam por aqui).
  // Push (`preferSide: 'local'`): o lado local só pode restringir/rebaixar
  // (bloquear, teacher→student, retirar admin), nunca promover, desbloquear
  // ou trocar de escola. A validação definitiva continua sendo
  // servidor/RLS — este merge é defesa em profundidade, não autoridade.
  const privileged =
    preferSide === 'remote'
      ? {
          role: remoteUser.role,
          isMasterAdmin: remoteUser.isMasterAdmin,
          isSchoolAdmin: remoteUser.isSchoolAdmin,
          blocked: remoteUser.isMasterAdmin
            ? false
            : Boolean(remoteUser.blocked),
          blockedReason: remoteUser.isMasterAdmin
            ? undefined
            : remoteUser.blocked
              ? remoteUser.blockedReason
              : undefined,
          schoolId: remoteUser.schoolId ?? localUser.schoolId,
          adminUpdatedAt: remoteUser.adminUpdatedAt,
        }
      : {
          role:
            remoteUser.role === 'teacher' && localUser.role === 'student'
              ? ('student' as const)
              : remoteUser.role,
          isMasterAdmin: remoteUser.isMasterAdmin
            ? (localUser.isMasterAdmin ?? true)
            : remoteUser.isMasterAdmin,
          isSchoolAdmin: remoteUser.isSchoolAdmin
            ? (localUser.isSchoolAdmin ?? true)
            : remoteUser.isSchoolAdmin,
          blocked: remoteUser.isMasterAdmin
            ? false
            : Boolean(localUser.blocked || remoteUser.blocked),
          blockedReason: remoteUser.isMasterAdmin
            ? undefined
            : !localUser.blocked && !remoteUser.blocked
              ? undefined
              : remoteUser.blocked
                ? (remoteUser.blockedReason ?? localUser.blockedReason)
                : localUser.blockedReason,
          schoolId: remoteUser.schoolId ?? localUser.schoolId,
          adminUpdatedAt: remoteUser.adminUpdatedAt,
        };

  return {
    ...secondary,
    ...primary,
    activeLanguage: crdtLang.activeLanguage,
    activeLanguageUpdatedAt: crdtLang.activeLanguageUpdatedAt,
    crdtVectorClock: crdtLang.crdtVectorClock,
    password: primary.password || secondary.password,
    completedTopicIds,
    completedCheckpoints,
    // F4 — checkpoint aprovado vence; merge por id sem `undefined`.
    checkpointResults: mergeCheckpointResults(
      secondary.checkpointResults,
      primary.checkpointResults,
    ),
    // F3 — `masteryByConcept` merge por chave; maior vence; não sobrescreve com `undefined`.
    masteryByConcept: mergeMasteryByConcept(
      secondary.masteryByConcept,
      primary.masteryByConcept,
    ),
    // F3 — `lessonAttemptLog` (cap 200 FIFO), dedupe por `id`.
    lessonAttemptLog: (() => {
      const map = new Map<string, NonNullable<UserProfile['lessonAttemptLog']>[number]>();
      for (const entry of [
        ...(secondary.lessonAttemptLog ?? []),
        ...(primary.lessonAttemptLog ?? []),
      ]) {
        if (!entry.id) continue;
        if (!map.has(entry.id)) map.set(entry.id, entry);
      }
      return Array.from(map.values()).sort((a, b) => a.at.localeCompare(b.at)).slice(-200);
    })(),
    curriculumSchemaVersion: Math.max(
      localUser.curriculumSchemaVersion ?? 0,
      remoteUser.curriculumSchemaVersion ?? 0,
      CURRENT_CURRICULUM_SCHEMA_VERSION,
    ),
    ...(placementSkippedTopicIds.length > 0
      ? { placementSkippedTopicIds }
      : {}),
    learnedVocabIds,
    topicStepProgress: mergedTopicProgress,
    mistakeBank: (() => {
      // AUD-P1-17: dedupe por chave canônica e preserva recaída (createdAt mais novo vence resolved antigo)
      const map = new Map<string, MistakeEntry>();
      for (const m of [
        ...(secondary.mistakeBank ?? []),
        ...(primary.mistakeBank ?? []),
      ]) {
        const canonicalKey = `${m.languageCode ?? 'en'}|${m.topicId ?? ''}|${(m.expectedAnswer ?? '').trim().toLowerCase()}`;
        const prev = map.get(canonicalKey);
        if (!prev) {
          map.set(canonicalKey, m);
          continue;
        }
        const mTime = Date.parse(m.createdAt ?? '') || 0;
        const prevTime = Date.parse(prev.createdAt ?? '') || 0;
        if (mTime > prevTime) {
          map.set(canonicalKey, {
            ...m,
            reviewCount: Math.max(m.reviewCount ?? 0, prev.reviewCount ?? 0),
          });
        } else if (mTime === prevTime && (m.reviewCount > prev.reviewCount || (m.resolved && !prev.resolved))) {
          map.set(canonicalKey, m);
        }
      }
      return Array.from(map.values()).slice(0, 150);
    })(),
    recommendedLevelByLanguage: {
      ...(secondary.recommendedLevelByLanguage ?? {}),
      ...(primary.recommendedLevelByLanguage ?? {}),
    },
    xp: Math.max(localUser.xp ?? 0, remoteUser.xp ?? 0),
    xpByLanguage: (() => {
      const merged: Partial<Record<LanguageCode, number>> = {
        ...(secondary.xpByLanguage ?? {}),
      };
      for (const [k, v] of Object.entries(primary.xpByLanguage ?? {})) {
        const lang = k as LanguageCode;
        merged[lang] = Math.max(merged[lang] ?? 0, Number(v ?? 0));
      }
      return merged;
    })(),
    weeklyXpByLanguage: (() => {
      const pWeek = primary.weeklyXpWeekKey;
      const sWeek = secondary.weeklyXpWeekKey;
      if (pWeek && sWeek && pWeek !== sWeek) {
        return pWeek > sWeek
          ? { ...(primary.weeklyXpByLanguage ?? {}) }
          : { ...(secondary.weeklyXpByLanguage ?? {}) };
      }
      const merged: Partial<Record<LanguageCode, number>> = {
        ...(secondary.weeklyXpByLanguage ?? {}),
      };
      for (const [k, v] of Object.entries(primary.weeklyXpByLanguage ?? {})) {
        const lang = k as LanguageCode;
        merged[lang] = Math.max(merged[lang] ?? 0, Number(v ?? 0));
      }
      return merged;
    })(),
    weeklyXpWeekKey:
      primary.weeklyXpWeekKey && secondary.weeklyXpWeekKey
        ? primary.weeklyXpWeekKey >= secondary.weeklyXpWeekKey
          ? primary.weeklyXpWeekKey
          : secondary.weeklyXpWeekKey
        : primary.weeklyXpWeekKey ?? secondary.weeklyXpWeekKey,
    pronunciationHistory: (() => {
      const map = new Map<string, PronunciationHistoryEntry>();
      for (const h of [
        ...(secondary.pronunciationHistory ?? []),
        ...(primary.pronunciationHistory ?? []),
      ]) {
        map.set(h.id, h);
      }
      return Array.from(map.values()).slice(-120);
    })(),
    examAttempts: (() => {
      const map = new Map<string, ExamAttemptRecord>();
      for (const a of [
        ...(secondary.examAttempts ?? []),
        ...(primary.examAttempts ?? []),
      ]) {
        map.set(a.id, a);
      }
      return Array.from(map.values()).slice(-100);
    })(),
    streakDays: Math.max(localUser.streakDays ?? 1, remoteUser.streakDays ?? 1),
    streakFreezes: primary.streakFreezes ?? secondary.streakFreezes ?? 1,
    lastStudyDate:
      [localUser.lastStudyDate, remoteUser.lastStudyDate]
        .filter(Boolean)
        .sort()
        .pop() ?? undefined,
    themeMode: primary.themeMode ?? secondary.themeMode,
    reminderEnabled: primary.reminderEnabled ?? secondary.reminderEnabled,
    reminderTime: primary.reminderTime ?? secondary.reminderTime,
    ...privileged,
    assignedTeacherId: primary.assignedTeacherId,
    enrollmentType: primary.enrollmentType ?? secondary.enrollmentType,
    teacherInviteCode: primary.teacherInviteCode ?? secondary.teacherInviteCode,
    unlinkedNoticePending: primary.unlinkedNoticePending,
    unlinkedByTeacherName: primary.unlinkedByTeacherName,
    googleCalendarConnected:
      primary.googleCalendarConnected ?? secondary.googleCalendarConnected,
    googleCalendarEmail:
      primary.googleCalendarEmail ?? secondary.googleCalendarEmail,
    todayMinutes: Math.max(localUser.todayMinutes ?? 0, remoteUser.todayMinutes ?? 0),
    skillScores: {
      listening: Math.max(
        localUser.skillScores?.listening ?? 45,
        remoteUser.skillScores?.listening ?? 45,
      ),
      reading: Math.max(
        localUser.skillScores?.reading ?? 45,
        remoteUser.skillScores?.reading ?? 45,
      ),
      speaking: Math.max(
        localUser.skillScores?.speaking ?? 40,
        remoteUser.skillScores?.speaking ?? 40,
      ),
      writing: Math.max(
        localUser.skillScores?.writing ?? 45,
        remoteUser.skillScores?.writing ?? 45,
      ),
    },
    vocab: mergeVocabCards(primary.vocab, secondary.vocab),
    issuedCertificates: Array.from(certMap.values()),
    ...(() => {
      const localFixedTs = localUser.fixedClassroom?.updatedAt ?? '';
      const remoteFixedTs = remoteUser.fixedClassroom?.updatedAt ?? '';
      const useLocalFixed =
        localFixedTs > remoteFixedTs ||
        (localFixedTs === remoteFixedTs && preferSide === 'local');
      const winner = useLocalFixed ? localUser : remoteUser;
      const fallback = useLocalFixed ? remoteUser : localUser;
      return {
        recurringSchedule:
          winner.recurringSchedule ?? fallback.recurringSchedule,
        fixedClassroom:
          winner.fixedClassroom ?? fallback.fixedClassroom,
      };
    })(),
    dailyQuests: {
      lessonsCompletedToday: Math.max(
        localUser.dailyQuests?.lessonsCompletedToday ?? 0,
        remoteUser.dailyQuests?.lessonsCompletedToday ?? 0,
      ),
      vocabReviewedToday: Math.max(
        localUser.dailyQuests?.vocabReviewedToday ?? 0,
        remoteUser.dailyQuests?.vocabReviewedToday ?? 0,
      ),
      tutorSessionsToday: Math.max(
        localUser.dailyQuests?.tutorSessionsToday ?? 0,
        remoteUser.dailyQuests?.tutorSessionsToday ?? 0,
      ),
      claimedQuestIds,
    },
  };
}

function mergeSubmissions(
  localSubs: StudentSubmission[],
  remoteSubs: StudentSubmission[],
  preferSide: 'local' | 'remote',
): StudentSubmission[] {
  const ordered =
    preferSide === 'local'
      ? [...remoteSubs, ...localSubs]
      : [...localSubs, ...remoteSubs];
  const map = new Map<string, StudentSubmission>();

  for (const sub of ordered) {
    const existing = map.get(sub.id);
    if (!existing) {
      map.set(sub.id, sub);
      continue;
    }
    const existingReviewed = existing.status === 'reviewed';
    const nextReviewed = sub.status === 'reviewed';
    const winningReview = existingReviewed && !nextReviewed ? existing : sub;

    const isArchived = Boolean(existing.audioArchived || sub.audioArchived);

    map.set(sub.id, {
      ...existing,
      ...sub,
      status: existingReviewed || nextReviewed ? 'reviewed' : 'pending',
      teacherFeedback:
        winningReview.teacherFeedback ??
        existing.teacherFeedback ??
        sub.teacherFeedback,
      correctedText:
        winningReview.correctedText ?? existing.correctedText ?? sub.correctedText,
      teacherBadge:
        winningReview.teacherBadge ?? existing.teacherBadge ?? sub.teacherBadge,
      pronunciationRubric:
        winningReview.pronunciationRubric ??
        existing.pronunciationRubric ??
        sub.pronunciationRubric,
      createdAtIso: sub.createdAtIso ?? existing.createdAtIso,
      audioArchived: isArchived || undefined,
      audioExpiredAt: isArchived
        ? sub.audioExpiredAt ?? existing.audioExpiredAt
        : undefined,
      audioId: isArchived ? undefined : (sub.audioId ?? existing.audioId),
      audioPath: isArchived ? undefined : (sub.audioPath ?? existing.audioPath),
      audioDataUrl: isArchived
        ? undefined
        : (sub.audioDataUrl ?? existing.audioDataUrl),
      audioDurationSec: sub.audioDurationSec ?? existing.audioDurationSec,
    });
  }

  return Array.from(map.values());
}

/**
 * Mescla granularmente dois snapshots (local vs nuvem) sem sobrescrever alunos,
 * progresso, envios de áudio/escrita ou correções feitas em outros dispositivos.
 */
export function mergePlatformStates(
  local: PlatformState,
  remote: Partial<PlatformState> | undefined,
  preferSide: 'local' | 'remote' = 'local',
): PlatformState {
  if (!remote) return local;

  const deletedUserIds = new Set<string>([
    ...(local.deletedUserIds ?? []),
    ...(Array.isArray(remote.deletedUserIds) ? remote.deletedUserIds : []),
  ]);
  const deletedClassIds = new Set<string>([
    ...(local.deletedClassIds ?? []),
    ...(Array.isArray(remote.deletedClassIds) ? remote.deletedClassIds : []),
  ]);
  const deletedTopicIds = new Set<string>([
    ...(local.deletedTopicIds ?? []),
    ...(Array.isArray(remote.deletedTopicIds) ? remote.deletedTopicIds : []),
  ]);
  const deletedAssignmentIds = new Set<string>([
    ...(local.deletedAssignmentIds ?? []),
    ...(Array.isArray(remote.deletedAssignmentIds)
      ? remote.deletedAssignmentIds
      : []),
  ]);
  const deletedCommunityPostIds = new Set<string>([
    ...(local.deletedCommunityPostIds ?? []),
    ...(Array.isArray(remote.deletedCommunityPostIds)
      ? remote.deletedCommunityPostIds
      : []),
  ]);
  const deletedLiveSessionIds = new Set<string>([
    ...(local.deletedLiveSessionIds ?? []),
    ...(Array.isArray(remote.deletedLiveSessionIds)
      ? remote.deletedLiveSessionIds
      : []),
  ]);

  const localUsers = local.users ?? [];
  const remoteUsers = Array.isArray(remote.users) ? remote.users : [];
  const userByEmail = new Map<string, UserProfile>();

  const seedFirst = preferSide === 'local' ? remoteUsers : localUsers;
  const seedSecond = preferSide === 'local' ? localUsers : remoteUsers;

  // Só o registro remoto pode furar tombstone como master admin; um
  // `isMasterAdmin` apenas local é forjável e não ressuscita usuário deletado.
  const remoteMasterAdminIds = new Set(
    remoteUsers.filter((u) => u?.isMasterAdmin).map((u) => u.id),
  );
  for (const u of seedFirst) {
    if (!u?.email) continue;
    if (deletedUserIds.has(u.id) && !remoteMasterAdminIds.has(u.id)) continue;
    userByEmail.set(u.email.toLowerCase(), u);
  }
  for (const u of seedSecond) {
    if (!u?.email) continue;
    if (deletedUserIds.has(u.id) && !remoteMasterAdminIds.has(u.id)) continue;
    const key = u.email.toLowerCase();
    const other = userByEmail.get(key);
    if (!other) {
      userByEmail.set(key, u);
    } else {
      const merged =
        preferSide === 'local'
          ? mergeUserProfiles(u, other, 'local')
          : mergeUserProfiles(other, u, 'remote');
      userByEmail.set(key, merged);
    }
  }

  const classMap = new Map<string, ClassGroup>();
  const remoteClasses = Array.isArray(remote.classes) ? remote.classes : [];
  const orderedClasses =
    preferSide === 'local'
      ? [...remoteClasses, ...(local.classes ?? [])]
      : [...(local.classes ?? []), ...remoteClasses];
  for (const c of orderedClasses) {
    if (!c?.id || deletedClassIds.has(c.id)) continue;
    classMap.set(c.id, c);
  }

  const topicMap = new Map<string, Topic>();
  const remoteTopics = Array.isArray(remote.customTopics)
    ? remote.customTopics
    : [];
  const orderedTopics =
    preferSide === 'local'
      ? [...remoteTopics, ...(local.customTopics ?? [])]
      : [...(local.customTopics ?? []), ...remoteTopics];
  for (const t of orderedTopics) {
    if (!t?.id || deletedTopicIds.has(t.id)) continue;
    topicMap.set(t.id, t);
  }

  const remoteSubs = Array.isArray(remote.submissions) ? remote.submissions : [];
  const mergedSubs = mergeSubmissions(
    local.submissions ?? [],
    remoteSubs,
    preferSide,
  );

  const assignmentMap = new Map<string, TeacherAssignment>();
  const remoteAssignments = Array.isArray(remote.assignments)
    ? remote.assignments
    : [];
  const orderedAssignments =
    preferSide === 'local'
      ? [...remoteAssignments, ...(local.assignments ?? [])]
      : [...(local.assignments ?? []), ...remoteAssignments];
  for (const a of orderedAssignments) {
    if (!a?.id || deletedAssignmentIds.has(a.id)) continue;
    assignmentMap.set(a.id, a);
  }

  const postMap = new Map<string, CommunityPost>();
  const remotePosts = Array.isArray(remote.communityPosts)
    ? remote.communityPosts
    : [];
  const orderedPosts =
    preferSide === 'local'
      ? [...remotePosts, ...(local.communityPosts ?? [])]
      : [...(local.communityPosts ?? []), ...remotePosts];
  for (const p of orderedPosts) {
    if (!p?.id || deletedCommunityPostIds.has(p.id)) continue;
    const prev = postMap.get(p.id);
    if (!prev || p.replies.length >= prev.replies.length) {
      postMap.set(p.id, p);
    }
  }

  const liveSessionMap = new Map<string, LiveSessionRecord>();
  const remoteLiveSessions = Array.isArray(remote.liveSessions)
    ? remote.liveSessions
    : [];
  const orderedLiveSessions =
    preferSide === 'local'
      ? [...remoteLiveSessions, ...(local.liveSessions ?? [])]
      : [...(local.liveSessions ?? []), ...remoteLiveSessions];
  for (const s of orderedLiveSessions) {
    if (!s?.id || deletedLiveSessionIds.has(s.id)) continue;
    const prev = liveSessionMap.get(s.id);
    const sResched = s.rescheduledAt ?? '';
    const pResched = prev?.rescheduledAt ?? '';
    if (
      !prev ||
      sResched > pResched ||
      (sResched === pResched && (s.notes?.length ?? 0) >= (prev.notes?.length ?? 0))
    ) {
      liveSessionMap.set(s.id, s);
    }
  }

  const schoolMap = new Map<string, SchoolTenant>();
  const remoteSchools = Array.isArray(remote.schools) ? remote.schools : [];
  const orderedSchools =
    preferSide === 'local'
      ? [...remoteSchools, ...(local.schools ?? [])]
      : [...(local.schools ?? []), ...remoteSchools];
  for (const sc of orderedSchools) {
    if (!sc?.id) continue;
    schoolMap.set(sc.id, sc);
  }
  const mergedSchools = ensureSchoolsList(
    Array.from(schoolMap.values()),
    local.schoolName || remote.schoolName,
  );

  // DATA-NEW-01: Merge granular das 5 coleções antes descartadas no sync/reload
  const noticeMap = new Map<string, SchoolNotice>();
  const remoteNotices = Array.isArray(remote.schoolNotices) ? remote.schoolNotices : [];
  const orderedNotices =
    preferSide === 'local'
      ? [...remoteNotices, ...(local.schoolNotices ?? [])]
      : [...(local.schoolNotices ?? []), ...remoteNotices];
  for (const notice of orderedNotices) {
    if (!notice?.id) continue;
    const prev = noticeMap.get(notice.id);
    if (!prev || String(notice.createdAt ?? '') >= String(prev.createdAt ?? '')) {
      noticeMap.set(notice.id, notice);
    }
  }
  const mergedNotices = Array.from(noticeMap.values()).sort((a, b) => {
    const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
    if (pinDiff !== 0) return pinDiff;
    return String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? ''));
  });

  const assessmentMap = new Map<string, CustomAssessment>();
  const remoteAssessments = Array.isArray(remote.customAssessments)
    ? remote.customAssessments
    : [];
  const orderedAssessments =
    preferSide === 'local'
      ? [...remoteAssessments, ...(local.customAssessments ?? [])]
      : [...(local.customAssessments ?? []), ...remoteAssessments];
  for (const assessment of orderedAssessments) {
    if (!assessment?.id) continue;
    const prev = assessmentMap.get(assessment.id);
    if (!prev || String(assessment.createdAt ?? '') >= String(prev.createdAt ?? '')) {
      assessmentMap.set(assessment.id, assessment);
    }
  }

  const attemptMap = new Map<string, CustomAssessmentAttempt>();
  const remoteAttempts = Array.isArray(remote.assessmentAttempts)
    ? remote.assessmentAttempts
    : [];
  const orderedAttempts =
    preferSide === 'local'
      ? [...remoteAttempts, ...(local.assessmentAttempts ?? [])]
      : [...(local.assessmentAttempts ?? []), ...remoteAttempts];
  for (const att of orderedAttempts) {
    if (!att?.id) continue;
    const prev = attemptMap.get(att.id);
    if (!prev) {
      attemptMap.set(att.id, att);
      continue;
    }
    const attHasScore = typeof att.scorePercent === 'number';
    const prevHasScore = typeof prev.scorePercent === 'number';
    if (
      (attHasScore && !prevHasScore) ||
      (attHasScore === prevHasScore &&
        String(att.completedAt ?? '') >= String(prev.completedAt ?? ''))
    ) {
      attemptMap.set(att.id, att);
    }
  }

  const auditMap = new Map<string, AdminAuditLogEntry>();
  for (const log of [...(remote.auditLogs ?? []), ...(local.auditLogs ?? [])]) {
    if (!log?.id) continue;
    if (!auditMap.has(log.id)) {
      auditMap.set(log.id, log);
    }
  }
  const mergedAuditLogs = Array.from(auditMap.values())
    .sort((a, b) => String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? '')))
    .slice(0, 500);

  let mergedBillingConfig: BillingConfig | undefined;
  if (local.billingConfig && remote.billingConfig) {
    mergedBillingConfig =
      preferSide === 'remote'
        ? { ...local.billingConfig, ...remote.billingConfig }
        : { ...remote.billingConfig, ...local.billingConfig };
  } else {
    mergedBillingConfig = local.billingConfig ?? remote.billingConfig;
  }

  return {
    schoolName:
      preferSide === 'remote' && remote.schoolName
        ? remote.schoolName
        : local.schoolName,
    schools: mergedSchools,
    teacherName:
      preferSide === 'remote' && remote.teacherName
        ? remote.teacherName
        : local.teacherName,
    teacherAccessCode:
      preferSide === 'remote' && remote.teacherAccessCode
        ? remote.teacherAccessCode
        : (local.teacherAccessCode ?? remote.teacherAccessCode),
    currentUserId: local.currentUserId,
    classes: Array.from(classMap.values()),
    users: Array.from(userByEmail.values()),
    customTopics: Array.from(topicMap.values()),
    submissions: mergedSubs,
    assignments: Array.from(assignmentMap.values()),
    communityPosts: Array.from(postMap.values()),
    liveSessions: Array.from(liveSessionMap.values()),
    schoolNotices: mergedNotices,
    customAssessments: Array.from(assessmentMap.values()),
    assessmentAttempts: Array.from(attemptMap.values()),
    auditLogs: mergedAuditLogs,
    ...(mergedBillingConfig ? { billingConfig: mergedBillingConfig } : {}),
    deletedUserIds: Array.from(deletedUserIds),
    deletedClassIds: Array.from(deletedClassIds),
    deletedTopicIds: Array.from(deletedTopicIds),
    deletedAssignmentIds: Array.from(deletedAssignmentIds),
    deletedCommunityPostIds: Array.from(deletedCommunityPostIds),
    deletedLiveSessionIds: Array.from(deletedLiveSessionIds),
    cloudConfig: {
      ...(remote.cloudConfig ?? {}),
      ...local.cloudConfig,
      supabaseUrl: local.cloudConfig.supabaseUrl,
      supabaseAnonKey: local.cloudConfig.supabaseAnonKey,
      geminiApiKey: local.cloudConfig.geminiApiKey,
    },
  };
}

export interface PlatformStateDiagnostics {
  payloadBytes: number;
  userCount: number;
  submissionCount: number;
  vocabCount: number;
  tombstoneCount: number;
  overSoftLimit: boolean;
  overHardLimit: boolean;
}

const SOFT_STATE_BYTES = 1_500_000;
const HARD_STATE_BYTES = 4_000_000;

/**
 * ARQ-03 / DATA-03 — Mede o tamanho serializado e contagens principais de um
 * `PlatformState` para observabilidade preventiva de limites de storage/sync.
 */
export function measurePlatformStateDiagnostics(
  state: PlatformState,
): PlatformStateDiagnostics {
  const serialized = JSON.stringify(state);
  const payloadBytes =
    typeof TextEncoder !== 'undefined'
      ? new TextEncoder().encode(serialized).byteLength
      : serialized.length;
  const vocabCount = (state.users ?? []).reduce(
    (sum, u) => sum + (u.vocab?.length ?? 0),
    0,
  );
  const tombstoneCount =
    (state.deletedUserIds?.length ?? 0) +
    (state.deletedClassIds?.length ?? 0) +
    (state.deletedTopicIds?.length ?? 0) +
    (state.deletedAssignmentIds?.length ?? 0) +
    (state.deletedCommunityPostIds?.length ?? 0) +
    (state.deletedLiveSessionIds?.length ?? 0);

  return {
    payloadBytes,
    userCount: state.users?.length ?? 0,
    submissionCount: state.submissions?.length ?? 0,
    vocabCount,
    tombstoneCount,
    overSoftLimit: payloadBytes >= SOFT_STATE_BYTES,
    overHardLimit: payloadBytes >= HARD_STATE_BYTES,
  };
}
