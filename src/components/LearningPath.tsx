/**
 * @file src/components/LearningPath.tsx
 * @description Trilha de aprendizagem CEFR A1–C1 com módulos recolhíveis, busca instantânea via Web Worker, filtros por nível/foco, checkpoints e metas diárias.
 * @exports LearningPath
 */
import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { GitBranch, Sparkles, Timer } from 'lucide-react';
import type {
  CEFRLevel,
  CustomAssessment,
  CustomAssessmentAttempt,
  LanguageCourse,
  LearningGoalType,
  SchoolNotice,
  StudentSubmission,
  TeacherAssignment,
  Topic,
  UserProfile,
  WeeklyStudyDay,
  WeeklyStudyPlan,
} from '../types/learning';
import { type UiLocale } from '../utils/i18n';
import { getCachedOfflineUnits } from '../utils/offlineUnitPack';
import {
  getNextPredictivePrefetchPlan,
  schedulePredictivePrefetch,
} from '../utils/predictivePrefetch';
import {
  buildCurriculumGraph,
  getAdaptiveNextRecommendation,
} from '../utils/knowledgeGraphEngine';
import { recommendWeakestSkillAction } from '../utils/adaptiveInterleaving';
import { CURRICULUM_FLAGS } from '../config/curriculumFlags';
import { evaluateModuleGate } from '../utils/curriculum/checkpointEngine';
import { getUnitPrerequisiteStatus } from '../utils/curriculum/curriculumPlanner';
import { fetchNeuralTtsBlob } from '../utils/speech';
import {
  searchTopicsAsync,
  type SearchableTopicItem,
} from '../utils/searchWorkerClient';
import { ConfirmDialog } from './ConfirmDialog';
import type { TrailCheckpointTarget } from './TrailCheckpointModal';

const GoalOnboardingModal = lazy(() =>
  import('./GoalOnboardingModal').then((m) => ({
    default: m.GoalOnboardingModal,
  })),
);
const TrailCheckpointModal = lazy(() =>
  import('./TrailCheckpointModal').then((m) => ({
    default: m.TrailCheckpointModal,
  })),
);
import { generateWeeklyStudyPlan } from '../utils/studyPlanEngine';
import { SchoolNoticeBoard } from './SchoolNoticeBoard';
import { LearningPathFilters } from './path/LearningPathFilters';
import { LearningPathHeader } from './path/LearningPathHeader';
import { LearningPathSidePanels } from './path/LearningPathSidePanels';
import { ModuleAccordionCard } from './path/ModuleAccordionCard';
import {
  TrailQuickActionsBar,
  type TrailTrackFilter,
} from './path/TrailQuickActionsBar';
import { WeeklyStudyPlanCard } from './path/WeeklyStudyPlanCard';

interface LearningPathProps {
  currentUser: UserProfile;
  teacherName: string;
  assignedTeacherName?: string;
  activeCourse: LanguageCourse;
  classNameLabel?: string;
  topics: Topic[];
  classmates: UserProfile[];
  initialFilterLevel?: 'ALL' | CEFRLevel;
  onOpenPlacementTest: () => void;
  onClaimDailyQuest: (questId: string, bonusXp: number) => void;
  onChangeDailyGoal: (minutes: number) => void;
  onToggleReminder?: () => void;
  onStartTopic: (topic: Topic) => void;
  onGoToReview?: () => void;
  uiLocale?: UiLocale;
  onPracticeTopicWithAI?: (topic: Topic) => void;
  reviewedSubmissions: StudentSubmission[];
  assignments?: TeacherAssignment[];
  onGoToTeacher?: () => void;
  onOpenTeacherLink?: () => void;
  onSelfUnlinkTeacher?: () => void;
  onSaveLearningGoal?: (goal: LearningGoalType, targetDate?: string) => void;
  onCompleteCheckpoint?: (checkpointId: string, scorePercent: number, level?: CEFRLevel, checkpointVersion?: number) => void;
  activeDialect?: string;
  /** CUR-08 / PROF-05 / ADP-07 — política escolar opcional que sobrescreve o modo padrão do checkpoint sem bloquear unidades já concluídas. */
  schoolGateMode?: 'soft' | 'strict';
  dueVocabCount?: number;
  schoolName?: string;
  onOpenExpressReview?: () => void;
  onOpenSpecializedTracks?: () => void;
  weeklyPlan?: WeeklyStudyPlan | null;
  onToggleWeeklyPlanDay?: (dayIndex: number) => void;
  onGenerateWeeklyPlanAi?: () => void;
  isGeneratingWeeklyPlan?: boolean;
  onNavigateView?: (view: WeeklyStudyDay['targetView']) => void;
  onOpenBadges?: () => void;
  customAssessments?: CustomAssessment[];
  assessmentAttempts?: CustomAssessmentAttempt[];
  onOpenAssessment?: (assessment: CustomAssessment) => void;
  schoolNotices?: SchoolNotice[];
  onCreateSchoolNotice?: (notice: Omit<SchoolNotice, 'id' | 'createdAt'>) => void;
  onDeleteSchoolNotice?: (noticeId: string) => void;
  onOpenRetrospective?: () => void;
  onOpenGoalModal?: () => void;
  onOpenCheckpoint?: (checkpoint: TrailCheckpointTarget) => void;
  onOpenMicroLesson?: () => void;
  onOpenOnboarding60s?: () => void;
  onOpenModuleResource?: (payload: {
    viewMode: 'guide' | 'scripts' | 'podcasts' | 'videos';
    search?: string;
    level?: 'ALL' | CEFRLevel;
  }) => void;
}

export function LearningPath({
  currentUser,
  teacherName: _teacherName,
  assignedTeacherName,
  activeCourse,
  classNameLabel,
  topics,
  classmates,
  initialFilterLevel = 'ALL',
  onOpenPlacementTest,
  onClaimDailyQuest,
  onChangeDailyGoal,
  onToggleReminder,
  onStartTopic,
  onGoToReview,
  uiLocale = 'pt',
  onPracticeTopicWithAI,
  reviewedSubmissions,
  assignments = [],
  onGoToTeacher,
  onOpenTeacherLink,
  onSelfUnlinkTeacher,
  onSaveLearningGoal,
  onCompleteCheckpoint,
  activeDialect = 'en-US',
  schoolGateMode,
  dueVocabCount = 0,
  schoolName,
  onOpenExpressReview,
  onOpenSpecializedTracks,
  weeklyPlan,
  onToggleWeeklyPlanDay,
  onGenerateWeeklyPlanAi,
  isGeneratingWeeklyPlan = false,
  onNavigateView,
  onOpenBadges,
  customAssessments = [],
  assessmentAttempts = [],
  onOpenAssessment,
  schoolNotices = [],
  onCreateSchoolNotice,
  onDeleteSchoolNotice,
  onOpenRetrospective,
  onOpenGoalModal,
  onOpenCheckpoint,
  onOpenMicroLesson,
  onOpenOnboarding60s,
  onOpenModuleResource,
}: LearningPathProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrailTrackFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [matchedTopicIds, setMatchedTopicIds] = useState<string[] | null>(null);
  const [confirmUnlinkOpen, setConfirmUnlinkOpen] = useState(false);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [activeCheckpoint, setActiveCheckpoint] = useState<TrailCheckpointTarget | null>(
    null,
  );
  const [pendingPrerequisiteTopic, setPendingPrerequisiteTopic] = useState<Topic | null>(
    null,
  );
  const [pendingCheckpointTopic, setPendingCheckpointTopic] = useState<Topic | null>(null);
  const [offlineIds, setOfflineIds] = useState<string[]>(() => getCachedOfflineUnits());
  const [offlineStatus, setOfflineStatus] = useState<string>('');
  const [downloadingOffline, setDownloadingOffline] = useState(false);
  const [selectedLevel, setSelectedLevel] =
    useState<'ALL' | CEFRLevel>(initialFilterLevel);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem('fluentbridge_right_panel_open') !== '0';
  });
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.sessionStorage.getItem(`fb_expanded_modules_v1:${activeCourse.code}`);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [expandAllModules, setExpandAllModules] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.sessionStorage.getItem(`fb_expanded_modules_v1:${activeCourse.code}`);
      setExpandedModules(raw ? (JSON.parse(raw) as Record<string, boolean>) : {});
    } catch {
      setExpandedModules({});
    }
  }, [activeCourse.code]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.sessionStorage.setItem(
        `fb_expanded_modules_v1:${activeCourse.code}`,
        JSON.stringify(expandedModules),
      );
    } catch {
      // Ignore storage errors
    }
  }, [expandedModules, activeCourse.code]);

  const searchableItems = useMemo<SearchableTopicItem[]>(
    () =>
      topics.map((t) => ({
        id: t.id,
        titlePt: t.titlePt,
        titleEn: t.titleEn,
        subtitle: t.subtitle,
        level: t.level,
        vocabWords: t.topicTipsSummary,
      })),
    [topics],
  );

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setMatchedTopicIds(null);
      return;
    }

    let cancelled = false;
    void searchTopicsAsync(searchableItems, trimmed).then((ids) => {
      if (!cancelled) {
        setMatchedTopicIds(ids);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [searchableItems, searchQuery]);

  const toggleRightPanel = () => {
    setIsRightPanelOpen((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('fluentbridge_right_panel_open', next ? '1' : '0');
      }
      return next;
    });
  };

  useEffect(() => {
    setSelectedLevel(initialFilterLevel);
  }, [initialFilterLevel]);

  const completedTopicIds = currentUser.completedTopicIds;
  const nextTopic =
    topics.find((t) => !completedTopicIds.includes(t.id)) ?? topics[0];

  // F2 — gate suave: pré-requisito declarado faltante vira recomendação, nunca bloqueio.
  const prerequisiteStatus = useMemo(
    () =>
      CURRICULUM_FLAGS.plannedOrder
        ? getUnitPrerequisiteStatus(topics, completedTopicIds)
        : {},
    [topics, completedTopicIds],
  );
  const recommendedAfterByTopic = useMemo(() => {
    const labels: Record<string, string> = {};
    for (const topic of topics) {
      if (completedTopicIds.includes(topic.id)) continue;
      const missing = prerequisiteStatus[topic.id]?.missing ?? [];
      if (missing.length === 0) continue;
      labels[topic.id] = missing.map((item) => item.titlePt).join(', ');
    }
    return labels;
  }, [topics, completedTopicIds, prerequisiteStatus]);

  // F4 — `checkpointGateMode`. strict bloqueia próximo módulo até checkpoint `passed`; soft recomenda + confirma; nunca bloqueia concluído.
  const checkpointGateMode = schoolGateMode ?? CURRICULUM_FLAGS.checkpointGateMode;
  const moduleIds = useMemo(() => {
    const ordered: string[] = [];
    const seen = new Set<string>();
    for (const t of topics) {
      if (!t.moduleId || seen.has(t.moduleId)) continue;
      seen.add(t.moduleId);
      ordered.push(t.moduleId);
    }
    return ordered;
  }, [topics]);
  const moduleTopicsByModuleId = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const t of topics) {
      if (!t.moduleId) continue;
      if (!map[t.moduleId]) map[t.moduleId] = [];
      map[t.moduleId].push(t.id);
    }
    return map;
  }, [topics]);
  const moduleCheckpointPassed = (moduleId: string | undefined): boolean => {
    if (!moduleId) return true;
    const id = `chk-${activeCourse.code}-${moduleId}`;
    return (
      currentUser.checkpointResults?.[id]?.passed === true ||
      (currentUser.completedCheckpoints ?? []).includes(id)
    );
  };
  const previousModuleGate = (topic: Topic): { blocked: boolean; recommend: boolean } => {
    const res = evaluateModuleGate({
      topicModuleId: topic.moduleId,
      topicId: topic.id,
      orderedModuleIds: moduleIds,
      completedTopicIds,
      moduleTopicsByModuleId,
      isCheckpointPassed: moduleCheckpointPassed,
      gateMode: checkpointGateMode,
    });
    return { blocked: res.blocked, recommend: res.recommend };
  };

  const handleStartTopic = (topic: Topic) => {
    if (completedTopicIds.includes(topic.id)) {
      onStartTopic(topic);
      return;
    }
    const gate = previousModuleGate(topic);
    if (gate.blocked) return; // strict
    if (gate.recommend && !pendingCheckpointTopic) {
      setPendingCheckpointTopic(topic);
      return;
    }
    const status = prerequisiteStatus[topic.id];
    if (status && !status.ready) {
      setPendingPrerequisiteTopic(topic);
      return;
    }
    onStartTopic(topic);
  };

  useEffect(() => {
    const plan = getNextPredictivePrefetchPlan(topics, completedTopicIds);
    return schedulePredictivePrefetch(plan.texts, activeCourse.code, (text) =>
      fetchNeuralTtsBlob(text, activeDialect, undefined, { prefetch: true }).then(() => undefined),
    );
  }, [topics, completedTopicIds, activeCourse.code, activeDialect]);
  const visibleAssessments = customAssessments.filter(
    (a) =>
      (!a.classId || a.classId === currentUser.classId) &&
      (!a.schoolId || !currentUser.schoolId || a.schoolId === currentUser.schoolId),
  );

  const matchedIdSet = useMemo(
    () => (matchedTopicIds ? new Set(matchedTopicIds) : null),
    [matchedTopicIds],
  );

  const filteredTopics = topics.filter((t) => {
    if (selectedLevel !== 'ALL' && t.level !== selectedLevel) return false;
    if (selectedTrack !== 'ALL' && !(t.trackTags ?? []).includes(selectedTrack)) {
      return false;
    }
    if (searchQuery.trim() && matchedIdSet !== null && !matchedIdSet.has(t.id)) {
      return false;
    }
    return true;
  });

  const moduleGroups: Array<{
    key: string;
    level: CEFRLevel;
    title: string;
    topics: Topic[];
  }> = [];
  for (const t of filteredTopics) {
    const title = t.moduleTitlePt ?? `Módulo ${t.level}`;
    const key = `${t.level}::${title}`;
    const last = moduleGroups[moduleGroups.length - 1];
    if (last && last.key === key) {
      last.topics.push(t);
    } else {
      moduleGroups.push({ key, level: t.level, title, topics: [t] });
    }
  }

  const activeModuleKey =
    moduleGroups.find((g) => g.topics.some((t) => t.id === nextTopic?.id))?.key ??
    moduleGroups[0]?.key ??
    '';

  const goalPct = Math.min(
    100,
    Math.round((currentUser.todayMinutes / currentUser.dailyGoalMinutes) * 100),
  );
  const completedCount = topics.filter((t) =>
    completedTopicIds.includes(t.id),
  ).length;
  const [showCurriculumGraph, setShowCurriculumGraph] = useState(false);
  const weakestSkillRec = useMemo(
    () => recommendWeakestSkillAction(currentUser.skillScores),
    [currentUser.skillScores],
  );
  const curriculumGraphNodes = useMemo(
    () => buildCurriculumGraph(topics),
    [topics],
  );
  const adaptiveRec = useMemo(
    () => getAdaptiveNextRecommendation(topics, currentUser),
    [topics, currentUser],
  );

  return (
    <div className="mx-auto max-w-6xl min-w-0 space-y-6 overflow-x-hidden">
      <LearningPathHeader
        currentUser={currentUser}
        assignedTeacherName={assignedTeacherName}
        activeCourse={activeCourse}
        classNameLabel={classNameLabel}
        topics={topics}
        completedCount={completedCount}
        completedTopicIds={completedTopicIds}
        nextTopic={nextTopic}
        selectedLevel={selectedLevel}
        activeDialect={activeDialect}
        downloadingOffline={downloadingOffline}
        offlineStatus={offlineStatus}
        goalPct={goalPct}
        uiLocale={uiLocale}
        hasLearningGoal={Boolean(onSaveLearningGoal && !currentUser.learningGoal)}
        onStartTopic={handleStartTopic}
        onOpenPlacementTest={onOpenPlacementTest}
        onOpenGoalModal={() =>
          onOpenGoalModal ? onOpenGoalModal() : setGoalModalOpen(true)
        }
        onChangeDailyGoal={onChangeDailyGoal}
        onOpenTeacherLink={onOpenTeacherLink}
        onOpenConfirmUnlink={onSelfUnlinkTeacher ? () => setConfirmUnlinkOpen(true) : undefined}
        onSetDownloadingOffline={setDownloadingOffline}
        onSetOfflineIds={setOfflineIds}
        onSetOfflineStatus={setOfflineStatus}
        onOpenRetrospective={onOpenRetrospective}
        onOpenBadges={onOpenBadges}
        visibleAssessments={visibleAssessments}
        assessmentAttempts={assessmentAttempts}
        onOpenAssessment={onOpenAssessment}
      />

      {onOpenExpressReview && (
        <TrailQuickActionsBar
          dueCount={dueVocabCount}
          streakFreezes={currentUser.streakFreezes ?? 1}
          selectedTrack={selectedTrack}
          schoolName={schoolName}
          onSelectTrack={setSelectedTrack}
          onOpenExpressReview={onOpenExpressReview}
          onOpenSpecializedTracks={onOpenSpecializedTracks}
        />
      )}

      {/* Main 2-column grid — Lessons FIRST */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Connected Lesson Path */}
        <div className={`space-y-4 ${isRightPanelOpen ? 'xl:col-span-8' : 'xl:col-span-12'}`}>
          <LearningPathFilters
            activeCourse={activeCourse}
            currentUser={currentUser}
            reviewedSubmissionsCount={reviewedSubmissions.length}
            topics={topics}
            filteredCount={filteredTopics.length}
            moduleGroupsCount={moduleGroups.length}
            completedTopicIds={completedTopicIds}
            vocab={currentUser.vocab}
            activeDialect={activeDialect}
            dueVocabCount={dueVocabCount}
            selectedLevel={selectedLevel}
            searchQuery={searchQuery}
            expandAllModules={expandAllModules}
            isRightPanelOpen={isRightPanelOpen}
            downloadingOffline={downloadingOffline}
            offlineStatus={offlineStatus}
            uiLocale={uiLocale}
            onSelectLevel={setSelectedLevel}
            onChangeSearchQuery={setSearchQuery}
            onToggleExpandAll={() => setExpandAllModules((v) => !v)}
            onToggleRightPanel={toggleRightPanel}
            onToggleReminder={onToggleReminder}
            onGoToReview={onGoToReview}
            onSetDownloadingOffline={setDownloadingOffline}
            onSetOfflineStatus={setOfflineStatus}
            onAddOfflineIds={(ids) =>
              setOfflineIds((prev) => Array.from(new Set([...prev, ...ids])))
            }
          />

          {filteredTopics.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="font-display text-base font-bold text-slate-800 dark:text-slate-100">
                Ainda não há unidades publicadas para este idioma/filtro.
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                O professor pode criar novas lições neste idioma em{' '}
                <strong>Modo Professor → Criar Tópico</strong>!
              </p>
            </div>
          ) : (
            <div className="relative space-y-4">
              {moduleGroups.map((mod) => {
                const isCurrentModule = mod.key === activeModuleKey;
                const isExpanded =
                  expandAllModules ||
                  Boolean(searchQuery.trim()) ||
                  (expandedModules[mod.key] !== undefined
                    ? expandedModules[mod.key]
                    : isCurrentModule);

                return (
                  <ModuleAccordionCard
                    key={mod.key}
                    mod={mod}
                    courseCode={activeCourse.code}
                    currentUser={currentUser}
                    completedTopicIds={completedTopicIds}
                    nextTopicId={nextTopic?.id}
                    offlineIds={offlineIds}
                    isCurrentModule={isCurrentModule}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedModules((prev) => ({
                        ...prev,
                        [mod.key]: !isExpanded,
                      }))
                    }
                    prerequisiteLabels={recommendedAfterByTopic}
                    onStartTopic={handleStartTopic}
                    onPracticeTopicWithAI={onPracticeTopicWithAI}
                    onOpenModuleResource={onOpenModuleResource}
                    onOpenSpecializedTracks={onOpenSpecializedTracks}
                    onOpenCheckpoint={(cp) =>
                      onOpenCheckpoint ? onOpenCheckpoint(cp) : setActiveCheckpoint(cp)
                    }
                  />
                );
              })}
            </div>
          )}

          {/* Secondary Section: Planning, Notices & Adaptive Recommendations (Below Modules) */}
          <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Planejamento, Avisos &amp; Recomendações
            </h3>

            <div
              data-testid="knowledge-graph-recommendation"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-violet-50 px-4 py-3 shadow-2xs dark:border-indigo-800/70 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/60"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <GitBranch className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-extrabold tracking-wide text-indigo-700 uppercase dark:text-indigo-300">
                      Grafo Adaptativo
                    </span>
                    {adaptiveRec.totalCount > 0 && (
                      <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200">
                        {adaptiveRec.unlockedCount}/{adaptiveRec.totalCount} desbloqueadas
                      </span>
                    )}
                    {adaptiveRec.topic && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {adaptiveRec.topic.level}
                      </span>
                    )}
                  </div>
                  <p className="truncate font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                    {adaptiveRec.topic ? adaptiveRec.topic.titlePt : 'Trilha personalizada'}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{adaptiveRec.reasonPt}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {adaptiveRec.topic && (
                  <button
                    type="button"
                    onClick={() => handleStartTopic(adaptiveRec.topic!)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-50 cursor-pointer dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200 dark:hover:bg-indigo-950"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Estudar recomendada</span>
                  </button>
                )}
                <button
                  type="button"
                  data-testid="open-micro-lesson-btn"
                  onClick={() => onOpenMicroLesson?.()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3.5 py-2 text-xs font-extrabold text-violet-800 hover:bg-violet-100 cursor-pointer dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200 dark:hover:bg-violet-900/60"
                >
                  <Timer className="h-3.5 w-3.5 text-violet-600 dark:text-violet-300" />
                  <span>Micro-lição 3 min</span>
                </button>
                {onOpenOnboarding60s && (
                  <button
                    type="button"
                    onClick={onOpenOnboarding60s}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <span>Onboarding 60s</span>
                  </button>
                )}
              </div>
            </div>

            {weeklyPlan && onToggleWeeklyPlanDay && onGenerateWeeklyPlanAi && onNavigateView && (
              <WeeklyStudyPlanCard
                plan={weeklyPlan}
                onToggleDay={onToggleWeeklyPlanDay}
                onNavigateView={onNavigateView}
                onGenerateAi={onGenerateWeeklyPlanAi}
                isGenerating={isGeneratingWeeklyPlan}
                weakestSkillRec={weakestSkillRec}
                defaultCollapsed
              />
            )}

            <div className="space-y-2">
              <button
                type="button"
                data-testid="toggle-curriculum-graph-btn"
                aria-expanded={showCurriculumGraph}
                onClick={() => setShowCurriculumGraph((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <GitBranch className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>
                  {showCurriculumGraph ? 'Ocultar mapa CEFR de pré-requisitos' : 'Mapa CEFR de pré-requisitos'}
                </span>
              </button>
              {showCurriculumGraph && (
                <div
                  data-testid="curriculum-graph-panel"
                  className="rounded-2xl border border-slate-200 bg-white p-3.5 text-xs shadow-2xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <p className="font-bold text-slate-800 dark:text-slate-100">
                    Grafo de Dependências ({curriculumGraphNodes.length} nós curriculares)
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {curriculumGraphNodes
                      .filter((node) => selectedLevel === 'ALL' || node.level === selectedLevel)
                      .slice(0, 12)
                      .map((node) => {
                        const isDone = completedTopicIds.includes(node.topicId);
                        return (
                          <div
                            key={node.topicId}
                            className={`rounded-xl border p-2.5 ${
                              isDone
                                ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                                : 'border-slate-200 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-800/60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate font-bold text-slate-900 dark:text-slate-100">
                                {node.titlePt}
                              </span>
                              <span className="shrink-0 rounded-full bg-slate-200 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                                {node.level}
                              </span>
                            </div>
                            <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                              {isDone ? 'Concluído' : 'Em aberto'} ·{' '}
                              {node.prerequisiteConcepts.length} pré-req ·{' '}
                              {node.dependentTopicIds.length} desbloqueio(s)
                            </p>
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>

            {(schoolNotices.length > 0 || currentUser.role === 'teacher') && (
              <SchoolNoticeBoard
                schoolId={currentUser.schoolId ?? 'school-fluentbridge-main'}
                notices={schoolNotices}
                canManage={currentUser.role === 'teacher'}
                authorName={currentUser.name}
                onCreateNotice={onCreateSchoolNotice}
                onDeleteNotice={onDeleteSchoolNotice}
                defaultCollapsed
              />
            )}

            {!weeklyPlan && currentUser.learningGoal && (() => {
              const plan = generateWeeklyStudyPlan(
                currentUser.learningGoal,
                activeCourse.code,
                topics,
                completedTopicIds,
                currentUser.dailyGoalMinutes,
                currentUser.recommendedLevelByLanguage?.[activeCourse.code] ??
                  currentUser.recommendedLevel,
              );
              return (
                <div
                  data-testid="goal-weekly-summary-card"
                  className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-3.5 shadow-2xs dark:border-indigo-800/70 dark:bg-indigo-950/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-200">
                        Plano Semanal · {plan.goalLabelPt} ({plan.weeklyTargetMinutes} min/sem)
                      </p>
                      <p className="mt-0.5 text-xs text-indigo-900/80 dark:text-indigo-200/80">
                        {plan.descriptionPt} · Exame indicado: <strong>{plan.recommendedExamHint}</strong>
                      </p>
                    </div>
                    {onSaveLearningGoal && (
                      <button
                        type="button"
                        onClick={() => (onOpenGoalModal ? onOpenGoalModal() : setGoalModalOpen(true))}
                        className="rounded-xl border border-indigo-300 bg-white px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 cursor-pointer dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200"
                      >
                        Ajustar meta
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Right: Daily Quests, Skill Radar, Leaderboard & Teacher Feedback */}
        {isRightPanelOpen && (
          <LearningPathSidePanels
            currentUser={currentUser}
            courseCode={activeCourse.code}
            topics={topics}
            completedTopicIds={completedTopicIds}
            nextTopic={nextTopic}
            assignments={assignments}
            classmates={classmates}
            reviewedSubmissions={reviewedSubmissions}
            onStartTopic={handleStartTopic}
            onClaimDailyQuest={onClaimDailyQuest}
            onGoToTeacher={onGoToTeacher}
          />
        )}
      </div>

      {!onOpenCheckpoint && activeCheckpoint && (
        <Suspense fallback={null}>
          <TrailCheckpointModal
            checkpoint={activeCheckpoint}
            languageCode={activeCourse.code}
            alreadyCompleted={(currentUser.completedCheckpoints ?? []).includes(
              activeCheckpoint.id,
            )}
            onComplete={(id, score, level, checkpointVersion) => onCompleteCheckpoint?.(id, score, level, checkpointVersion)}
            onClose={() => setActiveCheckpoint(null)}
          />
        </Suspense>
      )}

      {!onOpenGoalModal && onSaveLearningGoal && goalModalOpen && (
        <Suspense fallback={null}>
          <GoalOnboardingModal
            open={goalModalOpen}
            currentGoal={currentUser.learningGoal}
            currentTargetDate={currentUser.goalTargetDate}
            onSave={onSaveLearningGoal}
            onClose={() => setGoalModalOpen(false)}
          />
        </Suspense>
      )}

      <ConfirmDialog
        open={Boolean(pendingPrerequisiteTopic)}
        title="Pré-requisito recomendado"
        description={
          pendingPrerequisiteTopic
            ? `"${pendingPrerequisiteTopic.titlePt}" é recomendada depois de: ${recommendedAfterByTopic[pendingPrerequisiteTopic.id] ?? 'unidades anteriores'}.`
            : ''
        }
        warningBox="Esta é uma recomendação pedagógica, não um bloqueio. Você pode praticar a unidade agora e revisar o pré-requisito depois."
        confirmLabel="Praticar mesmo assim"
        cancelLabel="Voltar"
        tone="primary"
        onConfirm={() => {
          const topic = pendingPrerequisiteTopic;
          setPendingPrerequisiteTopic(null);
          if (topic) onStartTopic(topic);
        }}
        onCancel={() => setPendingPrerequisiteTopic(null)}
      />

      {/* F4 — checkpointGateMode soft: recomenda concluir checkpoint + confirmação; strict bloqueia (não aparece). */}
      <ConfirmDialog
        open={Boolean(pendingCheckpointTopic)}
        title="Checkpoint recomendado"
        description={
          pendingCheckpointTopic
            ? `Conclua o checkpoint cumulativo do módulo anterior para "${pendingCheckpointTopic.titlePt}".`
            : ''
        }
        warningBox={
          checkpointGateMode === 'strict'
            ? 'Modo estrito: você precisa de checkpoint aprovado para avançar.'
            : 'Recomendação pedagógica. Você pode iniciar a unidade mesmo assim; unidade concluída nunca é bloqueada.'
        }
        confirmLabel={checkpointGateMode === 'strict' ? 'Continuar mesmo assim' : 'Iniciar mesmo assim'}
        cancelLabel="Fazer checkpoint"
        tone="primary"
        onConfirm={() => {
          const topic = pendingCheckpointTopic;
          setPendingCheckpointTopic(null);
          if (!topic) return;
          // soft permite; strict bloqueia (não chamado). Concluído nunca bloqueado.
          if (checkpointGateMode === 'strict') return;
          onStartTopic(topic);
        }}
        onCancel={() => setPendingCheckpointTopic(null)}
      />

      <ConfirmDialog
        open={confirmUnlinkOpen}
        title="Desvincular-se do professor atual?"
        description={`Você deixará de estar vinculado(a) a ${assignedTeacherName ?? 'seu professor atual'}.`}
        warningBox="Sem vínculo com um professor ou turma, atividades que exigem validação docente (envio de áudio Speaking para correção, Writing avaliado e tarefas VIP) ficarão bloqueadas até você se vincular novamente."
        confirmLabel="Confirmar desvinculação"
        tone="warning"
        onConfirm={() => {
          setConfirmUnlinkOpen(false);
          onSelfUnlinkTeacher?.();
        }}
        onCancel={() => setConfirmUnlinkOpen(false)}
      />
    </div>
  );
}
