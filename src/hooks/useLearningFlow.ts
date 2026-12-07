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
  TopicProgressRecord,
  UserProfile,
} from '../types/learning';
import { getAudioClip } from '../utils/audioDb';
import { uploadSpeakingAudioToCloud } from '../utils/cloudSync';
import { getCurrentWeekKey } from '../utils/communityEngine';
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
import { CURRICULUM_FLAGS, isTutorPedagogyActive } from '../config/curriculumFlags';
import { scoreTutorSession, type TutorSessionSummary } from '../utils/tutor/tutorSessionScoring';
import {
  applyLessonMastery,
  type LessonTelemetry,
} from '../utils/curriculum/masteryEngine';
import { applyCheckpointResult, checkpointPassed } from '../utils/curriculum/checkpointEngine';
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
  setPathFilterLevel: Dispatch<SetStateAction<'ALL' | CEFRLevel>>;
  setShowPlacementModal: Dispatch<SetStateAction<boolean>>;
  setShowTeacherLinkModal: Dispatch<SetStateAction<boolean>>;
  setPendingOutboxCount: Dispatch<SetStateAction<number>>;
  setIsGeneratingWeeklyPlan: Dispatch<SetStateAction<boolean>>;
  showToast: (msg: string) => void;
}

/** F4 — certificado exige checkpoint final aprovado quando `cumulativeCheckpoints`. */
function isLevelCheckpointOk(
  user: UserProfile,
  targetLang: string,
  level: CEFRLevel,
  levelTopics: Array<{ moduleId?: string }>,
): boolean {
  if (!CURRICULUM_FLAGS.cumulativeCheckpoints) return true;
  const moduleIds = [
    ...new Set(levelTopics.map((t) => t.moduleId).filter((m): m is string => Boolean(m))),
  ].sort();
  // Sem módulos declarados (custom topics), não bloqueia certificado.
  if (moduleIds.length === 0) return true;
  const finalModuleId = moduleIds[moduleIds.length - 1];
  const finalId = `chk-${targetLang}-${finalModuleId}`;
  const result = user.checkpointResults?.[finalId];
  return (
    result?.passed === true ||
    (result ? checkpointPassed(result.scorePercent, level) : false) ||
    (user.completedCheckpoints ?? []).includes(finalId)
  );
}

/** F3/F4 — revalida certificado de um nível (30/30 + domínio ≥0.7 + checkpoint final). */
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
  }>,
  teacherName: string,
): UserProfile {
  const hasCert = u.issuedCertificates.some(
    (c) => (c.languageCode ?? 'en') === targetLang && c.level === level,
  );
  if (hasCert) return u;
  const levelTopics = loadedTopics.filter(
    (t) => (t.languageCode ?? 'en') === targetLang && t.level === level,
  );
  if (levelTopics.length === 0) return u;
  const allLevelDone = levelTopics.every((t) => u.completedTopicIds.includes(t.id));
  if (!allLevelDone) return u;
  const levelConcepts = levelTopics.map((t) => t.conceptKey).filter((k): k is string => Boolean(k));
  const masteryAvg =
    levelConcepts.length === 0
      ? 1
      : levelConcepts.reduce((acc, key) => acc + (u.masteryByConcept?.[key] ?? 0), 0) / levelConcepts.length;
  if (masteryAvg < 0.7) return u;
  if (!isLevelCheckpointOk(u, targetLang, level, levelTopics)) return u;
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

        const nextCompleted = baseUser.completedTopicIds.includes(result.topicId)
          ? baseUser.completedTopicIds
          : [...baseUser.completedTopicIds, result.topicId];

        let nextScores = { ...baseUser.skillScores };
        let nextMasteryByConcept = { ...(baseUser.masteryByConcept ?? {}) };
        let nextLessonAttemptLog = [...(baseUser.lessonAttemptLog ?? [])];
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
          const allLevelDone = levelTopics.every((t) =>
            nextCompleted.includes(t.id),
          );
          const hasCert = nextCerts.some(
            (c) =>
              (c.languageCode ?? 'en') === targetLang &&
              c.level === completedTopicObj.level,
          );
          // F3 — certificado exige 30/30 + domínio médio do nível ≥0.7.
          const levelConcepts = levelTopics
            .map((t) => t.conceptKey)
            .filter((k): k is string => Boolean(k));
          const masteryAvg =
            levelConcepts.length === 0
              ? 1
              : levelConcepts.reduce(
                  (acc, key) => acc + (nextMasteryByConcept[key] ?? 0),
                  0,
                ) / levelConcepts.length;
          const masteryOk = masteryAvg >= 0.7;
          // F4 — checkpoint final aprovado quando flag ativa; F3 — domínio médio do nível ≥0.7.
          const checkpointOk = isLevelCheckpointOk(baseUser, targetLang, completedTopicObj.level, levelTopics);
          if (allLevelDone && !hasCert && masteryOk && checkpointOk) {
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
          xp: baseUser.xp + result.xpEarned,
          xpByLanguage: {
            ...(baseUser.xpByLanguage ?? {}),
            [lessonLang]:
              (baseUser.xpByLanguage?.[lessonLang] ?? 0) + result.xpEarned,
          },
          weeklyXpWeekKey: wk,
          weeklyXpByLanguage: {
            ...(baseUser.weeklyXpWeekKey === wk
              ? baseUser.weeklyXpByLanguage ?? {}
              : {}),
            [lessonLang]: prevWeekly + result.xpEarned,
          },
          todayMinutes: baseUser.todayMinutes + result.minutesSpent,
          completedTopicIds: nextCompleted,
          topicStepProgress: nextStepProgress,
          skillScores: nextScores,
          masteryByConcept: nextMasteryByConcept,
          lessonAttemptLog: nextLessonAttemptLog,
          curriculumSchemaVersion: 1,
          issuedCertificates: nextCerts,
          dailyQuests: {
            ...baseUser.dailyQuests,
            lessonsCompletedToday: baseUser.dailyQuests.lessonsCompletedToday + 1,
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
        const prevM = nextMasteryByConcept[matchedTopic.conceptKey] ?? 0.5;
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
        const prev = nextMastery[xpOrSummary.conceptKey] ?? 0.5;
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
    },
  ) => {
    const levelOrder: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
    const recIdx = levelOrder.indexOf(recommendedLevel);
    const loadedTopics = loadedCourses[activeLanguage]?.topics ?? [];

    updateCurrentUser((u) => {
      const nextMastery = { ...(u.masteryByConcept ?? {}) };
      if (diagnostic?.summary && loadedTopics.length > 0) {
        const masteredLevels = new Set<CEFRLevel>();
        for (const b of diagnostic.summary.breakdownByLevel ?? []) {
          if (b.answered > 0 && b.correct / b.answered >= 0.65) {
            masteredLevels.add(b.level);
          }
        }
        for (const t of loadedTopics) {
          if (!t.conceptKey) continue;
          const tIdx = levelOrder.indexOf(t.level);
          if (tIdx < recIdx || masteredLevels.has(t.level)) {
            const seed = tIdx < recIdx ? 0.72 : 0.62;
            const prev = nextMastery[t.conceptKey] ?? 0;
            if (seed > prev) nextMastery[t.conceptKey] = seed;
          }
        }
      }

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
        });
      }

      return {
        ...u,
        recommendedLevel,
        recommendedLevelByLanguage: {
          ...(u.recommendedLevelByLanguage ?? {}),
          [activeLanguage]: recommendedLevel,
        },
        masteryByConcept: nextMastery,
        mistakeBank: nextMistakes,
        xp: u.xp + 40,
      };
    });
    setPathFilterLevel(recommendedLevel);
    setShowPlacementModal(false);
    setActiveView('learn');
    showToast(
      `Nível indicado em ${activeCourse.namePt}: ${recommendedLevel} (+40 XP)!`,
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

  const handleResolveMistake = (mistakeId: string, resolved: boolean) => {
    updateCurrentUser((u) => ({
      ...u,
      xp: resolved ? u.xp + 10 : u.xp,
      mistakeBank: markMistakeResolved(u.mistakeBank, mistakeId, resolved),
    }));
    if (resolved) {
      showToast('Erro marcado como dominado! +10 XP');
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
    const earnedXp = attempt.passed ? 60 : 35;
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
      return {
        ...u,
        xp: u.xp + earnedXp,
        xpByLanguage: {
          ...(u.xpByLanguage ?? {}),
          [attempt.languageCode]:
            (u.xpByLanguage?.[attempt.languageCode] ?? 0) + earnedXp,
        },
        weeklyXpWeekKey: wk,
        weeklyXpByLanguage: {
          ...(u.weeklyXpWeekKey === wk ? u.weeklyXpByLanguage ?? {} : {}),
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
      const base = {
        ...u,
        completedCheckpoints: applied.completedCheckpoints,
        checkpointResults: applied.checkpointResults,
        xp: u.xp + applied.xpBonus,
      };
      // F4 — revalida certificado do nível (30/30 + domínio ≥0.7 + checkpoint final passed).
      const loadedTopics = loadedCourses[activeLanguage]?.topics ?? [];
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
    handleResolveMistake,
    handleRecordPronunciation,
    handleCompleteMockExam,
    handleCompleteCheckpoint,
    handleSaveLearningGoal,
    handleToggleReminder,
  };
}
