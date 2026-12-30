/**
 * @file src/hooks/useLearningFlow.ts
 * @description Hook de fluxo pedagógico do aluno: conclusão de lições, XP, streak, metas, SRS/FSRS, plano semanal IA, simulados, provas e envio de writing/speaking.
 * @exports useLearningFlow, buildCertificate
 */
import { useRef, type Dispatch, type SetStateAction } from 'react';
import type { NavView } from '../components/Sidebar';
import type { LoadedCourseBundle } from '../data/courseLoader';
import { getLanguageCourseMeta as getLanguageCourse } from '../data/platformDefaults';
import type {
  Accent,
  CEFRLevel,
  CertificateRecord,
  CustomAssessmentAttempt,
  ExamAttemptRecord,
  LanguageCode,
  LanguageCourse,
  LearningGoalType,
  PlatformState,
  SkillType,
  Topic,
  TopicProgressRecord,
  UserProfile,
} from '../types/learning';
import { getAudioClip } from '../utils/audioDb';
import { uploadSpeakingAudioToCloud } from '../utils/cloudSync';
import { getCurrentWeekKey } from '../utils/communityEngine';
import { recordProductMetric } from '../utils/productAnalytics';
import { sendLtiGradePassback } from '../utils/ltiEngine';
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { incrementVectorClock } from '../utils/crdtSyncEngine';
import { reviewVocabCardFSRS } from '../utils/fsrsEngine';
import {
  addConfirmedTutorMistake,
  addMistakeEntry,
  markMistakeResolved,
} from '../utils/mistakeBank';
import {
  enqueueOfflineMutation,
  getPendingOutboxCount,
} from '../utils/offlineOutbox';
import { scheduleDailyStudyReminder } from '../utils/notifications';
import { playSound } from '../utils/soundFx';
import { reviewVocabCardSM2, type SrsRating } from '../utils/srsEngine';
import {
  CURRICULUM_FLAGS,
  isSecondaryMasteryFeedEnabled,
  isTutorPedagogyActive,
} from '../config/curriculumFlags';
import { scoreTutorSession, type TutorSessionSummary } from '../utils/tutor/tutorSessionScoring';
import {
  applyLessonMastery,
  type LessonTelemetry,
} from '../utils/curriculum/masteryEngine';
import {
  applySecondaryEvidence,
  type SecondaryEvidenceEvent,
} from '../utils/curriculum/secondaryEvidence';
import { applyCheckpointResult } from '../utils/curriculum/checkpointEngine';
import { evaluateCertificateEligibility } from '../utils/curriculum/certificateCriteria';
import { CURRENT_CURRICULUM_SCHEMA_VERSION } from '../utils/curriculum/migrateState';
import { computePlacementMasteryPlan } from '../utils/placementEngine';
import { saveLastPracticedLanguage } from '../utils/storage';
import { awardMeritStreakFreeze, recordStudyActivity } from '../utils/streakEngine';
import { resolveUserSchoolId } from '../utils/tenantEngine';
import {
  buildAdaptiveWeeklyPlan,
  generateAiWeeklyPlan,
} from '../utils/weeklyPlanEngine';

export function buildCertificate(
  student: UserProfile,
  level: CEFRLevel,
  issuedBy: string,
  languageCode: LanguageCode = 'en',
): CertificateRecord {
  const avgScore = Math.round(
    (student.skillScores.listening +
      student.skillScores.reading +
      student.skillScores.speaking +
      student.skillScores.writing) /
      4,
  );
  const randCode = Math.floor(1000 + Math.random() * 9000);
  return {
    id: `cert-${student.id}-${level}-${Date.now()}`,
    languageCode,
    level,
    studentId: student.id,
    studentName: student.name,
    issuedAt: new Date().toISOString().slice(0, 10),
    verificationCode: `FB-${level}-${randCode}`,
    issuedBy,
    avgScore,
    totalHours: level === 'A1' ? 14 : level === 'A2' ? 18 : 24,
    skillScores: { ...student.skillScores },
  };
}

export interface UseLearningFlowOptions {
  state: PlatformState;
  setState: Dispatch<SetStateAction<PlatformState>>;
  currentUser: UserProfile | null;
  updateCurrentUser: (updater: (u: UserProfile) => UserProfile) => void;
  activeLanguage: LanguageCode;
  activeCourse: LanguageCourse;
  loadedCourses: Partial<Record<LanguageCode, LoadedCourseBundle>>;
  effectiveGeminiKey: string;
  setActiveView: Dispatch<SetStateAction<NavView>>;
  onLaunchTopic?: (topic: Topic) => void;
  setPathFilterLevel: Dispatch<SetStateAction<'ALL' | CEFRLevel>>;
  setShowPlacementModal: Dispatch<SetStateAction<boolean>>;
  setShowTeacherLinkModal: Dispatch<SetStateAction<boolean>>;
  setPendingOutboxCount: Dispatch<SetStateAction<number>>;
  setIsGeneratingWeeklyPlan: Dispatch<SetStateAction<boolean>>;
  showToast: (msg: string) => void;
}

/** F3/F4/F10 — revalida certificado de um nível (30/30 + domínio ≥0.7 + checkpoint final). */
function issueCertificateForLevel(
  u: UserProfile,
  level: CEFRLevel,
  targetLang: LanguageCode,
  loadedTopics: Array<{
    id: string;
    level: CEFRLevel;
    languageCode?: LanguageCode;
    conceptKey?: string;
    moduleId?: string;
    isCustom?: boolean;
  }>,
  teacherName: string,
): UserProfile {
  const hasCert = u.issuedCertificates.some(
    (c) => (c.languageCode ?? 'en') === targetLang && c.level === level,
  );
  if (hasCert) return u;
  const eligibility = evaluateCertificateEligibility({
    user: u,
    level,
    languageCode: targetLang,
    topics: loadedTopics,
  });
  if (!eligibility.eligible) return u;
  return {
    ...u,
    issuedCertificates: [...u.issuedCertificates, buildCertificate(u, level, teacherName, targetLang)],
  };
}

export function useLearningFlow({
  state,
  setState,
  currentUser,
  updateCurrentUser,
  activeLanguage,
  activeCourse,
  loadedCourses,
  effectiveGeminiKey,
  setActiveView,
  onLaunchTopic,
  setPathFilterLevel,
  setShowPlacementModal,
  setShowTeacherLinkModal,
  setPendingOutboxCount,
  setIsGeneratingWeeklyPlan,
  showToast,
}: UseLearningFlowOptions) {
  const completedTutorSessionsRef = useRef<Set<string>>(new Set());

  const handleChangeLanguage = (code: LanguageCode) => {
    const now = Date.now();
    setPathFilterLevel('ALL');
    if (currentUser) {
      saveLastPracticedLanguage(currentUser.email || currentUser.id, code, now);
    }
    updateCurrentUser((u) => ({
      ...u,
      activeLanguage: code,
      activeLanguageUpdatedAt: now,
      crdtVectorClock: incrementVectorClock(u.crdtVectorClock),
    }));
    const nextCourse = getLanguageCourse(code);
    showToast(`Idioma alterado para ${nextCourse.flag} ${nextCourse.namePt}`);
  };

  const handleChangeDialect = (dialectCode: string) => {
    updateCurrentUser((u) => ({
      ...u,
      accent:
        dialectCode === 'en-US' || dialectCode === 'en-GB'
          ? (dialectCode as Accent)
          : u.accent,
      dialectByLanguage: {
        ...u.dialectByLanguage,
        [u.activeLanguage]: dialectCode,
      },
    }));
  };

  const handleChangeDialectForLanguage = (
    langCode: LanguageCode,
    dialectCode: string,
  ) => {
    updateCurrentUser((u) => ({
      ...u,
      accent:
        langCode === 'en' &&
        (dialectCode === 'en-US' || dialectCode === 'en-GB')
          ? dialectCode
          : u.accent,
      dialectByLanguage: {
        ...(u.dialectByLanguage ?? {}),
        [langCode]: dialectCode,
      },
    }));
  };

  const handleCompleteLesson = (result: {
    topicId: string;
    xpEarned: number;
    practicedSkills: SkillType[];
    minutesSpent: number;
    stats?: LessonTelemetry;
    conceptKeys?: string[];
    level?: CEFRLevel;
    languageCode?: LanguageCode;
    lessonId?: string;
    at?: string;
  }) => {
    if (!currentUser) return;

    let unlockedLevel: CEFRLevel | null = null;
    let streakFreezeUsed = false;
    let streakEarnedFreeze = false;

    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => {
        if (u.id !== prev.currentUserId) return u;

        const streakRes = recordStudyActivity(u);
        if (streakRes.freezeUsed) streakFreezeUsed = true;
        if (streakRes.earnedFreeze) streakEarnedFreeze = true;
        const baseUser = streakRes.user;
        recordProductMetric({ type: 'lesson_completed' });

        const lessonPassed =
          (result as { passed?: boolean }).passed ??
          (result.stats && result.stats.total > 0
            ? result.stats.correct / result.stats.total >= 0.6
            : true);
        const nextCompleted =
          !lessonPassed || baseUser.completedTopicIds.includes(result.topicId)
            ? baseUser.completedTopicIds
            : [...baseUser.completedTopicIds, result.topicId];

        let nextScores = { ...baseUser.skillScores };
        let nextMasteryByConcept = { ...(baseUser.masteryByConcept ?? {}) };
        let nextLessonAttemptLog = [...(baseUser.lessonAttemptLog ?? [])];
        let lessonApplied = true;
        // F3 — sem `+7` fixo. Delta derivado de `scoreLesson`; idempotência por `lessonId`.
        if (CURRICULUM_FLAGS.masteryScoring && result.stats) {
          const completedTopicObjForMastery = loadedCourses[activeLanguage]?.topics.find(
            (t) => t.id === result.topicId,
          );
          const conceptKeys =
            result.conceptKeys ??
            ([
              completedTopicObjForMastery?.conceptKey,
              ...(completedTopicObjForMastery?.prerequisiteConcepts ?? []),
            ].filter((k): k is string => Boolean(k)));
          const applied = applyLessonMastery(
            {
              skillScores: baseUser.skillScores,
              masteryByConcept: baseUser.masteryByConcept ?? {},
              lessonAttemptLog: baseUser.lessonAttemptLog ?? [],
            },
            {
              stats: result.stats,
              level:
                result.level ??
                completedTopicObjForMastery?.level ??
                baseUser.recommendedLevel ??
                'A1',
              conceptKeys,
              practicedSkills: result.practicedSkills,
              lessonId:
                result.lessonId ??
                `${result.topicId}::${result.at ?? new Date().toISOString()}`,
              topicId: result.topicId,
              languageCode:
                result.languageCode ??
                completedTopicObjForMastery?.languageCode ??
                activeLanguage,
              at: result.at,
              estimatedMinutes:
                result.stats.estimatedMinutes ?? completedTopicObjForMastery?.estimatedMinutes,
              minutesSpent: result.minutesSpent,
            },
          );
          lessonApplied = applied.applied;
          if (applied.applied) {
            nextScores = applied.state.skillScores;
            nextMasteryByConcept = applied.state.masteryByConcept ?? nextMasteryByConcept;
            nextLessonAttemptLog = applied.state.lessonAttemptLog ?? nextLessonAttemptLog;
          }
        }

        const loadedTopics = loadedCourses[activeLanguage]?.topics ?? [];
        const completedTopicObj = loadedTopics.find(
          (t) => t.id === result.topicId,
        );
        let nextCerts = baseUser.issuedCertificates;

        if (completedTopicObj) {
          const targetLang = completedTopicObj.languageCode ?? 'en';
          const levelTopics = loadedTopics.filter(
            (t) =>
              (t.languageCode ?? 'en') === targetLang &&
              t.level === completedTopicObj.level,
          );
          const hasCert = nextCerts.some(
            (c) =>
              (c.languageCode ?? 'en') === targetLang &&
              c.level === completedTopicObj.level,
          );
          // F3/F4/F10 — certificado exige 30/30 + domínio médio ≥0.70 + checkpoint final aprovado.
          const eligibility = evaluateCertificateEligibility({
            user: {
              ...baseUser,
              completedTopicIds: nextCompleted,
              masteryByConcept: nextMasteryByConcept,
              skillScores: nextScores,
            },
            level: completedTopicObj.level,
            languageCode: targetLang,
            topics: levelTopics,
          });
          if (!hasCert && eligibility.eligible) {
            unlockedLevel = completedTopicObj.level;
            const draftStudent: UserProfile = {
              ...baseUser,
              skillScores: nextScores,
            };
            nextCerts = [
              ...nextCerts,
              buildCertificate(
                draftStudent,
                completedTopicObj.level,
                prev.teacherName,
                targetLang,
              ),
            ];
          }
        }

        const nextStepProgress = { ...(baseUser.topicStepProgress ?? {}) };
        delete nextStepProgress[result.topicId];
        const lessonLang =
          completedTopicObj?.languageCode ?? baseUser.activeLanguage ?? 'en';
        const wk = getCurrentWeekKey();
        const prevWeekly =
          baseUser.weeklyXpWeekKey === wk
            ? baseUser.weeklyXpByLanguage?.[lessonLang] ?? 0
            : 0;

        const nowMs = Date.now();
        saveLastPracticedLanguage(baseUser.email || baseUser.id, lessonLang, nowMs);

        return {
          ...baseUser,
          activeLanguage: lessonLang,
          activeLanguageUpdatedAt: nowMs,
          crdtVectorClock: incrementVectorClock(baseUser.crdtVectorClock),
          xp: baseUser.xp + (lessonApplied ? result.xpEarned : 0),
          xpByLanguage: {
            ...(baseUser.xpByLanguage ?? {}),
            [lessonLang]:
              (baseUser.xpByLanguage?.[lessonLang] ?? 0) + (lessonApplied ? result.xpEarned : 0),
          },
          weeklyXpWeekKey: wk,
          weeklyXpByLanguage: {
            ...(baseUser.weeklyXpWeekKey === wk
              ? baseUser.weeklyXpByLanguage ?? {}
              : {}),
            [lessonLang]: prevWeekly + (lessonApplied ? result.xpEarned : 0),
          },
          todayMinutes: baseUser.todayMinutes + (lessonApplied ? result.minutesSpent : 0),
          completedTopicIds: nextCompleted,
          topicStepProgress: nextStepProgress,
          skillScores: nextScores,
          masteryByConcept: nextMasteryByConcept,
          lessonAttemptLog: nextLessonAttemptLog,
          curriculumSchemaVersion: Math.max(
            baseUser.curriculumSchemaVersion ?? 0,
            CURRENT_CURRICULUM_SCHEMA_VERSION,
          ),
          issuedCertificates: nextCerts,
          dailyQuests: {
            ...baseUser.dailyQuests,
            lessonsCompletedToday:
              baseUser.dailyQuests.lessonsCompletedToday + (lessonApplied && lessonPassed ? 1 : 0),
          },
        };
      }),
    }));

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      void enqueueOfflineMutation('lesson_complete', {
        topicId: result.topicId,
        xpEarned: result.xpEarned,
        minutesSpent: result.minutesSpent,
      }).then(() => getPendingOutboxCount().then(setPendingOutboxCount));
    }

    if (typeof window !== 'undefined' && currentUser?.email) {
      try {
        const rawLti = window.sessionStorage.getItem('fb_lti_launch_v1');
        if (rawLti) {
          const parsedLti = JSON.parse(rawLti) as { launchId?: string; schoolId?: string };
          if (parsedLti.launchId && parsedLti.schoolId) {
            const scoreGiven =
              result.stats && result.stats.total > 0
                ? Math.min(100, Math.max(0, Math.round((result.stats.correct / result.stats.total) * 100)))
                : 100;
            void sendLtiGradePassback(
              {
                launchId: parsedLti.launchId,
                schoolId: parsedLti.schoolId,
                studentEmail: currentUser.email,
                scoreGiven,
                scoreMaximum: 100,
              },
              DEFAULT_BACKEND_API_URL,
            );
          }
        }
      } catch {
        // ignore invalid LTI session payload
      }
    }

    if (unlockedLevel) {
      showToast(
        `Parabéns! Você desbloqueou o Certificado CEFR ${unlockedLevel}!`,
      );
    } else if (streakEarnedFreeze) {
      showToast(
        'Incrível! Você ganhou +1 Proteção de Ofensiva (🧊) pela sequência!',
      );
    } else if (streakFreezeUsed) {
      showToast('Sua Proteção de Ofensiva (🧊) manteve sua sequência ativa!');
    }
  };

  const handleSubmitWriting = (payload: {
    topicId: string;
    topicTitle: string;
    promptPt: string;
    responseText: string;
  }) => {
    if (!currentUser) return;
    const linked =
      currentUser.role === 'teacher' ||
      Boolean(currentUser.assignedTeacherId || currentUser.classId);
    if (!linked) {
      showToast('Vincule-se a um professor para enviar redações para correção.');
      setShowTeacherLinkModal(true);
      return;
    }
    const targetTeacherId =
      currentUser.assignedTeacherId ||
      state.classes.find((c) => c.id === currentUser.classId)?.teacherId;
    const timestamp = new Date().toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
    setState((prev) => ({
      ...prev,
      submissions: [
        {
          id: `sub-w-${Date.now()}`,
          languageCode: activeLanguage,
          type: 'writing',
          studentId: currentUser.id,
          studentName: currentUser.name,
          schoolId: resolveUserSchoolId(currentUser),
          classId: currentUser.classId,
          teacherId: targetTeacherId,
          topicId: payload.topicId,
          topicTitle: payload.topicTitle,
          promptPt: payload.promptPt,
          responseText: payload.responseText,
          createdAt: timestamp,
          createdAtIso: new Date().toISOString(),
          status: 'pending',
        },
        ...prev.submissions,
      ],
    }));
    showToast('Redação enviada para o Modo Professor!');
  };

  const handleSubmitSpeaking = (payload: {
    topicId: string;
    topicTitle: string;
    promptPt: string;
    targetSentence: string;
    responseText: string;
    audioId: string;
    audioBlob?: Blob;
    audioDurationSec: number;
    autoPronunciationScore?: number;
  }) => {
    if (!currentUser) return;
    const linked =
      currentUser.role === 'teacher' ||
      Boolean(currentUser.assignedTeacherId || currentUser.classId);
    if (!linked) {
      showToast('Vincule-se a um professor para enviar áudios para correção.');
      setShowTeacherLinkModal(true);
      return;
    }
    const targetTeacherId =
      currentUser.assignedTeacherId ||
      state.classes.find((c) => c.id === currentUser.classId)?.teacherId;
    const submissionId = `sub-s-${Date.now()}`;
    const cloudConfigSnapshot = state.cloudConfig;
    const timestamp = new Date().toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    setState((prev) => ({
      ...prev,
      submissions: [
        {
          id: submissionId,
          languageCode: activeLanguage,
          type: 'speaking',
          studentId: currentUser.id,
          studentName: currentUser.name,
          schoolId: resolveUserSchoolId(currentUser),
          classId: currentUser.classId,
          teacherId: targetTeacherId,
          topicId: payload.topicId,
          topicTitle: payload.topicTitle,
          promptPt: payload.promptPt,
          targetSentence: payload.targetSentence,
          responseText: payload.responseText,
          audioId: payload.audioId,
          audioDurationSec: payload.audioDurationSec,
          autoPronunciationScore: payload.autoPronunciationScore,
          createdAt: timestamp,
          createdAtIso: new Date().toISOString(),
          status: 'pending',
        },
        ...prev.submissions,
      ],
    }));
    showToast('Áudio enviado para o Professor avaliar sua pronúncia!');

    void (async () => {
      const blob = payload.audioBlob ?? (await getAudioClip(payload.audioId));
      if (!blob) return;
      const uploaded = await uploadSpeakingAudioToCloud(
        blob,
        submissionId,
        cloudConfigSnapshot,
      );
      if (!uploaded.audioPath && !uploaded.audioDataUrl) return;

      setState((prev) => ({
        ...prev,
        submissions: prev.submissions.map((sub) =>
          sub.id === submissionId
            ? {
                ...sub,
                audioPath: uploaded.audioPath ?? sub.audioPath,
                audioDataUrl: uploaded.audioDataUrl ?? sub.audioDataUrl,
              }
            : sub,
        ),
      }));
    })();
  };

  const handleSaveCustomVocabCard = (payload: {
    word: string;
    translation: string;
    ipa: string;
    exampleEn: string;
    examplePt: string;
    category: string;
  }) => {
    if (!currentUser) return;
    const lowerWord = payload.word.trim().toLowerCase();
    updateCurrentUser((u) => {
      const existing = u.vocab.find(
        (c) =>
          (c.languageCode ?? 'en') === activeLanguage &&
          c.word.trim().toLowerCase() === lowerWord,
      );
      const learned = new Set(u.learnedVocabIds ?? []);
      if (existing) {
        learned.add(existing.id);
        return { ...u, learnedVocabIds: Array.from(learned) };
      }
      const newCardId = `voc-vid-${activeLanguage}-${Date.now()}`;
      learned.add(newCardId);
      return {
        ...u,
        xp: u.xp + 5,
        learnedVocabIds: Array.from(learned),
        vocab: [
          {
            id: newCardId,
            topicId: 'video-immersion',
            languageCode: activeLanguage,
            level: 'B1',
            word: payload.word,
            translation: payload.translation,
            ipa: payload.ipa,
            exampleEn: payload.exampleEn,
            examplePt: payload.examplePt,
            category: payload.category,
            strength: 'weak',
            reviewCount: 0,
            nextReviewAt: new Date().toISOString().slice(0, 10),
          },
          ...u.vocab,
        ],
      };
    });
    showToast(`"${payload.word}" salvo no seu Deck SM-2 (+5 XP)!`);
  };

  const handleRateVocab = (cardId: string, rating: SrsRating) => {
    recordProductMetric({ type: 'sm2_review_completed', count: 1 });
    updateCurrentUser((u) => {
      const base = recordStudyActivity(u).user;
      const useFsrs = (u.srsAlgorithm ?? 'sm2') === 'fsrs';
      const targetRetention = u.fsrsTargetRetention ?? 0.9;
      const ratedCard = base.vocab.find((c) => c.id === cardId);
      const matchedTopic = ratedCard
        ? loadedCourses[activeLanguage]?.topics.find(
            (t) => t.id === ratedCard.topicId,
          )
        : undefined;
      const nextMasteryByConcept = { ...(base.masteryByConcept ?? {}) };
      if (matchedTopic?.conceptKey) {
        const prevM = nextMasteryByConcept[matchedTopic.conceptKey] ?? 0;
        const delta =
          rating === 'easy'
            ? 0.06
            : rating === 'good'
              ? 0.04
              : rating === 'hard'
                ? 0.01
                : -0.04;
        nextMasteryByConcept[matchedTopic.conceptKey] = Math.max(
          0,
          Math.min(1, Number((prevM + delta).toFixed(3))),
        );
      }
      return {
        ...base,
        xp: base.xp + 5,
        masteryByConcept: nextMasteryByConcept,
        vocab: base.vocab.map((c) => {
          if (c.id !== cardId) return c;
          return useFsrs
            ? reviewVocabCardFSRS(c, rating, targetRetention)
            : reviewVocabCardSM2(c, rating);
        }),
        dailyQuests: {
          ...base.dailyQuests,
          vocabReviewedToday: base.dailyQuests.vocabReviewedToday + 1,
        },
      };
    });
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      void enqueueOfflineMutation('srs_review', { cardId, rating }).then(() =>
        getPendingOutboxCount().then(setPendingOutboxCount),
      );
    }
  };

  const handleChangeSrsConfig = (
    srsAlgorithm: 'sm2' | 'fsrs',
    fsrsTargetRetention: number,
  ) => {
    updateCurrentUser((u) => ({
      ...u,
      srsAlgorithm,
      fsrsTargetRetention,
    }));
    showToast(
      srsAlgorithm === 'fsrs'
        ? `Algoritmo FSRS ativado (${Math.round(fsrsTargetRetention * 100)}% retenção alvo).`
        : 'Algoritmo SM-2 clássico ativado.',
    );
  };

  const handleToggleWeeklyPlanDay = (dayIndex: number) => {
    if (!currentUser) return;
    const basePlan =
      currentUser.weeklyStudyPlan ??
      buildAdaptiveWeeklyPlan({
        user: currentUser,
        languageCode: activeLanguage,
        weekKey: getCurrentWeekKey(),
      });
    const updatedDays = basePlan.days.map((d, idx) =>
      idx === dayIndex ? { ...d, completed: !d.completed } : d,
    );
    updateCurrentUser((u) => ({
      ...u,
      weeklyStudyPlan: {
        ...basePlan,
        days: updatedDays,
      },
    }));
  };

  const handleGenerateWeeklyPlanAi = async () => {
    if (!currentUser) return;
    setIsGeneratingWeeklyPlan(true);
    try {
      const plan = await generateAiWeeklyPlan({
        user: currentUser,
        languageCode: activeLanguage,
        weekKey: getCurrentWeekKey(),
        geminiApiKey: effectiveGeminiKey,
      });
      updateCurrentUser((u) => ({ ...u, weeklyStudyPlan: plan }));
      showToast('Plano de estudos semanal atualizado!');
    } finally {
      setIsGeneratingWeeklyPlan(false);
    }
  };

  const handleSubmitAssessmentAttempt = (
    attempt: CustomAssessmentAttempt,
    xpEarned: number,
  ) => {
    setState((prev) => ({
      ...prev,
      assessmentAttempts: [
        ...(prev.assessmentAttempts ?? []).filter(
          (a) =>
            !(
              a.assessmentId === attempt.assessmentId &&
              a.studentId === attempt.studentId
            ),
        ),
        attempt,
      ],
      users: prev.users.map((u) =>
        u.id === attempt.studentId ? { ...u, xp: u.xp + xpEarned } : u,
      ),
    }));
    showToast(`Prova enviada! Nota ${attempt.scorePercent}% (+${xpEarned} XP)`);
  };

  const handleRecordTutorMistake = (payload: {
    languageCode: LanguageCode;
    topicId: string;
    topicTitle: string;
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
    errorTag: NonNullable<import('../types/learning').MistakeEntry['errorTag']>;
    conceptKey?: string;
    confirmed?: boolean;
  }) => {
    if (!currentUser || !isTutorPedagogyActive()) return;
    updateCurrentUser((u) => ({
      ...u,
      mistakeBank: addConfirmedTutorMistake(u.mistakeBank, payload),
    }));
  };

  const handleTutorSessionComplete = (
    xpOrSummary: number | TutorSessionSummary,
  ) => {
    if (typeof xpOrSummary === 'number' || !isTutorPedagogyActive()) {
      const xpEarned =
        typeof xpOrSummary === 'number' ? xpOrSummary : xpOrSummary.xpEarned;
      updateCurrentUser((u) => {
        const base = recordStudyActivity(u).user;
        return {
          ...base,
          xp: base.xp + xpEarned,
          todayMinutes: base.todayMinutes + 5,
          skillScores: {
            ...base.skillScores,
            speaking: Math.min(100, base.skillScores.speaking + 4),
            writing: Math.min(100, base.skillScores.writing + 3),
          },
          dailyQuests: {
            ...base.dailyQuests,
            tutorSessionsToday: base.dailyQuests.tutorSessionsToday + 1,
          },
        };
      });
      showToast(`+${xpEarned} XP no Tutor de Conversação IA!`);
      return;
    }

    const dedupeKey = xpOrSummary.sessionId
      ? `${xpOrSummary.sessionId}:${xpOrSummary.isBonusOnly ? 'bonus' : 'main'}`
      : '';
    if (dedupeKey) {
      if (completedTutorSessionsRef.current.has(dedupeKey)) return;
      completedTutorSessionsRef.current.add(dedupeKey);
    }

    const delta = scoreTutorSession(
      xpOrSummary,
      xpOrSummary.level ?? currentUser?.recommendedLevel ?? 'B1',
    );

    if (xpOrSummary.isBonusOnly) {
      if (delta.protectedNeutral || delta.repetitionDetected) {
        return;
      }
      updateCurrentUser((u) => ({
        ...u,
        xp: u.xp + delta.xpEarned,
      }));
      showToast(`+${delta.xpEarned} XP bônus de missão no Tutor IA!`);
      return;
    }

    updateCurrentUser((u) => {
      const base = recordStudyActivity(u).user;
      const nextMastery = { ...(base.masteryByConcept ?? {}) };
      if (xpOrSummary.conceptKey && delta.masteryDelta > 0) {
        const prev = nextMastery[xpOrSummary.conceptKey] ?? 0;
        nextMastery[xpOrSummary.conceptKey] = Math.min(
          1,
          Number((prev + delta.masteryDelta).toFixed(3)),
        );
      }
      return {
        ...base,
        xp: base.xp + delta.xpEarned,
        todayMinutes: base.todayMinutes + 5,
        masteryByConcept: nextMastery,
        skillScores: {
          ...base.skillScores,
          speaking: Math.min(100, base.skillScores.speaking + delta.speakingDelta),
          writing: Math.min(100, base.skillScores.writing + delta.writingDelta),
        },
        dailyQuests: {
          ...base.dailyQuests,
          tutorSessionsToday: base.dailyQuests.tutorSessionsToday + 1,
        },
      };
    });
    showToast(`+${delta.xpEarned} XP no Tutor de Conversação IA!`);
  };

  const handleClaimDailyQuest = (questId: string, bonusXp: number) => {
    if (!currentUser) return;
    if (currentUser.dailyQuests.claimedQuestIds.includes(questId)) return;
    playSound('levelup');
    updateCurrentUser((u) => ({
      ...u,
      xp: u.xp + bonusXp,
      dailyQuests: {
        ...u.dailyQuests,
        claimedQuestIds: [...u.dailyQuests.claimedQuestIds, questId],
      },
    }));
    showToast(`Missão concluída! +${bonusXp} XP resgatados!`);
  };

  const handleCompletePlacement = (
    recommendedLevel: CEFRLevel,
    _score?: number,
    diagnostic?: {
      summary?: { highestMasteredLevel?: CEFRLevel; breakdownByLevel?: Array<{ level: CEFRLevel; answered: number; correct: number }> };
      missedRecords?: Array<{ question: { id: string; level: CEFRLevel; prompt: string; options: string[]; correctIndex: number; topicNote: string }; selectedIndex: number }>;
      skipMasteredUnits?: boolean;
      skippedListening?: boolean;
      launchTopicId?: string;
    },
  ) => {
    const loadedTopics = loadedCourses[activeLanguage]?.topics ?? [];
    const plan = computePlacementMasteryPlan(
      recommendedLevel,
      diagnostic?.summary as Parameters<typeof computePlacementMasteryPlan>[1],
      loadedTopics,
      activeLanguage,
    );
    const shouldSkip = Boolean(
      diagnostic?.skipMasteredUnits && plan.skippableTopicIds.length > 0,
    );

    updateCurrentUser((u) => {
      const nextMastery = { ...(u.masteryByConcept ?? {}) };
      for (const [conceptKey, seed] of Object.entries(plan.masterySeeds)) {
        const prev = nextMastery[conceptKey] ?? 0;
        if (seed > prev) nextMastery[conceptKey] = seed;
      }

      const nextCompletedTopicIds = shouldSkip
        ? Array.from(new Set([...(u.completedTopicIds ?? []), ...plan.skippableTopicIds]))
        : u.completedTopicIds;
      const nextSkippedTopicIds = shouldSkip
        ? Array.from(
            new Set([
              ...(u.placementSkippedTopicIds ?? []),
              ...plan.skippableTopicIds,
            ]),
          )
        : u.placementSkippedTopicIds;

      let nextMistakes = u.mistakeBank ?? [];
      for (const rec of diagnostic?.missedRecords ?? []) {
        nextMistakes = addMistakeEntry(nextMistakes, {
          languageCode: activeLanguage,
          topicId: rec.question.id,
          topicTitle: `Nivelamento (${rec.question.level})`,
          skill: 'grammar',
          prompt: rec.question.prompt,
          studentAnswer: rec.question.options[rec.selectedIndex] ?? '',
          expectedAnswer: rec.question.options[rec.question.correctIndex] ?? '',
          explanation: rec.question.topicNote,
          errorTag: 'vocabulary',
        });
      }

      return {
        ...u,
        recommendedLevel,
        recommendedLevelByLanguage: {
          ...(u.recommendedLevelByLanguage ?? {}),
          [activeLanguage]: recommendedLevel,
        },
        completedTopicIds: nextCompletedTopicIds,
        ...(nextSkippedTopicIds ? { placementSkippedTopicIds: nextSkippedTopicIds } : {}),
        ...(diagnostic?.skippedListening
          ? {
              placementSkippedListeningByLanguage: {
                ...(u.placementSkippedListeningByLanguage ?? {}),
                [activeLanguage]: true,
              },
            }
          : {}),
        masteryByConcept: nextMastery,
        mistakeBank: nextMistakes,
        xp: u.xp + 40,
      };
    });
    setPathFilterLevel(recommendedLevel);
    setShowPlacementModal(false);
    setActiveView('learn');
    if (diagnostic?.launchTopicId) {
      const targetTopic = loadedTopics.find((t) => t.id === diagnostic.launchTopicId);
      if (targetTopic) {
        onLaunchTopic?.(targetTopic);
      }
    }
    showToast(
      shouldSkip
        ? `Nível indicado em ${activeCourse.namePt}: ${recommendedLevel} (${plan.skippableTopicIds.length} unidades anteriores puladas, +40 XP)!`
        : `Nível indicado em ${activeCourse.namePt}: ${recommendedLevel} (+40 XP)!`,
    );
  };

  const handleUnlockCertificate = (level: CEFRLevel) => {
    if (!currentUser) return;
    if (
      currentUser.issuedCertificates.some(
        (c) =>
          c.level === level && (c.languageCode ?? 'en') === activeLanguage,
      )
    ) {
      return;
    }
    const loadedTopics = loadedCourses[activeLanguage]?.topics ?? [];
    const eligibility = evaluateCertificateEligibility({
      user: currentUser,
      level,
      languageCode: activeLanguage,
      topics: loadedTopics,
    });
    if (!eligibility.eligible) {
      showToast(
        eligibility.missingReasonsPt[0] ??
          `Requisitos pendentes para o certificado ${level}.`,
      );
      return;
    }
    const cert = buildCertificate(
      currentUser,
      level,
      state.teacherName,
      activeLanguage,
    );
    updateCurrentUser((u) => ({
      ...u,
      issuedCertificates: [...u.issuedCertificates, cert],
    }));
    showToast(
      `Certificado CEFR ${level} (${activeCourse.namePt}) emitido com sucesso!`,
    );
  };

  const handleSaveTopicProgress = (
    topicId: string,
    progress: TopicProgressRecord,
  ) => {
    updateCurrentUser((u) => ({
      ...u,
      topicStepProgress: {
        ...(u.topicStepProgress ?? {}),
        [topicId]: progress,
      },
    }));
  };

  const handleUnlockVocab = (vocabIds: string[]) => {
    if (vocabIds.length === 0) return;
    updateCurrentUser((u) => {
      const merged = Array.from(
        new Set([...(u.learnedVocabIds ?? []), ...vocabIds]),
      );
      if (merged.length === (u.learnedVocabIds?.length ?? 0)) return u;
      return { ...u, learnedVocabIds: merged };
    });
  };

  const handleRecordMistake = (payload: {
    topicId: string;
    topicTitle: string;
    skill: SkillType | 'grammar' | 'vocab';
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
    /** F3/F8 — taxonomia de erro. */
    errorTag?: import('../types/learning').ErrorTag;
  }) => {
    updateCurrentUser((u) => ({
      ...u,
      mistakeBank: addMistakeEntry(u.mistakeBank, {
        ...payload,
        languageCode: u.activeLanguage,
      }),
    }));
  };

  /** C8.2 (CUR-04) — Evidência secundária (simulados/leitores/podcasts): alimenta mistakeBank/masteryByConcept sem XP; rollback pela flag `secondaryMasteryFeed`. */
  const handleRecordSecondaryEvidence = (events: SecondaryEvidenceEvent[]) => {
    if (!isSecondaryMasteryFeedEnabled() || events.length === 0) return;
    updateCurrentUser((u) => {
      const result = applySecondaryEvidence(
        {
          mistakeBank: u.mistakeBank,
          masteryByConcept: u.masteryByConcept,
          lessonAttemptLog: u.lessonAttemptLog,
        },
        events,
        { enabled: true, masteryEnabled: CURRICULUM_FLAGS.masteryScoring },
      );
      if (result.appliedEvents === 0) return u;
      return {
        ...u,
        mistakeBank: result.mistakeBank,
        masteryByConcept: result.masteryByConcept,
        lessonAttemptLog: result.lessonAttemptLog,
      };
    });
  };

  const handleResolveMistake = (mistakeId: string, resolved: boolean) => {
    let awardedXp = false;
    updateCurrentUser((u) => {
      const target = (u.mistakeBank ?? []).find((m) => m.id === mistakeId);
      const shouldAward =
        resolved && Boolean(target) && !target?.resolved && !(target as { xpAwarded?: boolean } | undefined)?.xpAwarded;
      awardedXp = shouldAward;
      const nextBank = markMistakeResolved(u.mistakeBank, mistakeId, resolved).map((m) =>
        m.id === mistakeId && shouldAward ? { ...m, xpAwarded: true } : m,
      );
      return {
        ...u,
        xp: shouldAward ? u.xp + 10 : u.xp,
        mistakeBank: nextBank,
      };
    });
    if (resolved) {
      showToast(awardedXp ? 'Erro marcado como dominado! +10 XP' : 'Erro marcado como dominado!');
    }
  };

  const handleRecordPronunciation = (payload: {
    languageCode: LanguageCode;
    topicId: string;
    score: number;
    weakWords: string[];
  }) => {
    updateCurrentUser((u) => ({
      ...u,
      pronunciationHistory: [
        ...(u.pronunciationHistory ?? []).slice(-119),
        {
          id: `pron-${Date.now()}`,
          languageCode: payload.languageCode,
          topicId: payload.topicId,
          score: payload.score,
          weakWords: payload.weakWords,
          createdAt: new Date().toISOString().slice(0, 10),
        },
      ],
    }));
  };

  const handleCompleteMockExam = (attempt: ExamAttemptRecord) => {
    const earnedXp = attempt.passed ? 60 : attempt.rawPercent >= 60 ? 35 : 0;
    const wk = getCurrentWeekKey();
    let isUpdate = false;
    updateCurrentUser((u) => {
      const existingList = u.examAttempts ?? [];
      const alreadyExists = existingList.some((a) => a.id === attempt.id);
      isUpdate = alreadyExists;
      if (alreadyExists) {
        return {
          ...u,
          examAttempts: existingList.map((a) => (a.id === attempt.id ? attempt : a)),
        };
      }
      const prevWeekly =
        u.weeklyXpWeekKey === wk
          ? u.weeklyXpByLanguage?.[attempt.languageCode] ?? 0
          : 0;
      const activeUser = recordStudyActivity(u).user;
      return {
        ...activeUser,
        xp: activeUser.xp + earnedXp,
        xpByLanguage: {
          ...(activeUser.xpByLanguage ?? {}),
          [attempt.languageCode]:
            (activeUser.xpByLanguage?.[attempt.languageCode] ?? 0) + earnedXp,
        },
        weeklyXpWeekKey: wk,
        weeklyXpByLanguage: {
          ...(activeUser.weeklyXpWeekKey === wk ? activeUser.weeklyXpByLanguage ?? {} : {}),
          [attempt.languageCode]: prevWeekly + earnedXp,
        },
        examAttempts: [...existingList.slice(-99), attempt],
      };
    });
    if (!isUpdate) {
      showToast(
        `Simulado concluído (${attempt.officialScoreLabel})! +${earnedXp} XP`,
      );
    }
  };

  const handleCompleteCheckpoint = (
    checkpointId: string,
    scorePercent: number,
    level: CEFRLevel = 'A1',
    checkpointVersion?: number,
  ) => {
    let xpBonusOut = 0;
    updateCurrentUser((u) => {
      const prev = u.completedCheckpoints ?? [];
      const alreadyPassed = Boolean(u.checkpointResults?.[checkpointId]?.passed);
      const applied = applyCheckpointResult(
        {
          checkpointResults: u.checkpointResults ?? {},
          completedCheckpoints: prev,
          checkpointXpClaimed: (u.completedCheckpoints ?? []),
        },
        checkpointId,
        scorePercent,
        level,
        { awardXp: 60, checkpointVersion },
      );
      xpBonusOut = applied.xpBonus;
      const loadedTopics = loadedCourses[activeLanguage]?.topics ?? [];
      const nextMastery = { ...(u.masteryByConcept ?? {}) };
      const nowPassed = Boolean(applied.checkpointResults?.[checkpointId]?.passed);
      // AUD-P1-20: bônus +0.15 apenas quando aprovado e na primeira aprovação do módulo (sem farm)
      if (nowPassed && !alreadyPassed) {
        const prefix = `chk-${activeLanguage}-`;
        const modId = checkpointId.startsWith(prefix) ? checkpointId.slice(prefix.length) : '';
        const modTopics = modId
          ? loadedTopics.filter((t) => t.moduleId === modId)
          : loadedTopics.filter((t) => t.level === level);
        for (const t of modTopics) {
          if (!t.conceptKey) continue;
          nextMastery[t.conceptKey] = Math.min(1, Math.max(nextMastery[t.conceptKey] ?? 0, 0) + 0.15);
        }
      }
      const base = {
        ...u,
        completedCheckpoints: applied.completedCheckpoints,
        checkpointResults: applied.checkpointResults,
        masteryByConcept: nextMastery,
        xp: u.xp + applied.xpBonus,
      };
      // F4 — revalida certificado do nível (30/30 + domínio ≥0.7 + checkpoint final passed).
      const withXp = applied.xpBonus > 0 ? awardMeritStreakFreeze(base, 'checkpoint').user : base;
      return issueCertificateForLevel(
        withXp,
        level,
        activeLanguage,
        loadedTopics,
        state.teacherName,
      );
    });
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      void enqueueOfflineMutation('checkpoint', {
        checkpointId,
        scorePercent,
      }).then(() => getPendingOutboxCount().then(setPendingOutboxCount));
    }
    showToast(
      `Ponto de verificação ${scorePercent}%${xpBonusOut > 0 ? `! +${xpBonusOut} XP` : ' (sem bônus extra)'}`,
    );
  };

  const handleSaveLearningGoal = (
    learningGoal: LearningGoalType,
    goalTargetDate?: string,
  ) => {
    updateCurrentUser((u) => ({ ...u, learningGoal, goalTargetDate }));
    showToast('Objetivo de estudo atualizado!');
  };

  const handleToggleReminder = async () => {
    if (!currentUser) return;
    const nextEnabled = !currentUser.reminderEnabled;
    const targetTime = currentUser.reminderTime ?? '19:30';
    const res = await scheduleDailyStudyReminder(nextEnabled, targetTime);
    if (res.ok) {
      updateCurrentUser((u) => ({
        ...u,
        reminderEnabled: nextEnabled,
        reminderTime: targetTime,
      }));
    }
    showToast(res.message);
  };

  return {
    handleChangeLanguage,
    handleChangeDialect,
    handleChangeDialectForLanguage,
    handleCompleteLesson,
    handleSubmitWriting,
    handleSubmitSpeaking,
    handleSaveCustomVocabCard,
    handleRateVocab,
    handleChangeSrsConfig,
    handleToggleWeeklyPlanDay,
    handleGenerateWeeklyPlanAi,
    handleSubmitAssessmentAttempt,
    handleRecordTutorMistake,
    handleTutorSessionComplete,
    handleClaimDailyQuest,
    handleCompletePlacement,
    handleUnlockCertificate,
    handleSaveTopicProgress,
    handleUnlockVocab,
    handleRecordMistake,
    handleRecordSecondaryEvidence,
    handleResolveMistake,
    handleRecordPronunciation,
    handleCompleteMockExam,
    handleCompleteCheckpoint,
    handleSaveLearningGoal,
    handleToggleReminder,
  };
}
