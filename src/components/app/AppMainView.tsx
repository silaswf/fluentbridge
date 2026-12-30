/**
 * @file src/components/app/AppMainView.tsx
 * @description Roteador central de views do FluentBridge com carregamento lazy via React.lazy e Suspense (incluindo LearningPath e LessonPlayer).
 * @exports AppMainView
 */
import { Suspense, lazy, useState, type Dispatch, type SetStateAction } from 'react';
import type { NavView } from '../Sidebar';
import type { TeacherTab } from '../TeacherStudio';
import type { TrailCheckpointTarget } from '../TrailCheckpointModal';
import { ViewSkeleton } from '../ViewSkeleton';
import { isMasterAdminEmail } from '../../config/appConfig';
import {
  getActiveDialectMeta as getActiveDialect,
  getLanguageCourseMeta as getLanguageCourse,
} from '../../data/platformDefaults';
import type { useAdminHandlers } from '../../hooks/useAdminHandlers';
import type { useAuthSession } from '../../hooks/useAuthSession';
import type { useCommunityHandlers } from '../../hooks/useCommunityHandlers';
import type { useLearningFlow } from '../../hooks/useLearningFlow';
import type { useTeacherHandlers } from '../../hooks/useTeacherHandlers';
import type { ThemeMode } from '../../utils/theme';
import type { FontScale } from '../../utils/accessibility';
import type {
  CEFRLevel,
  CustomAssessment,
  LanguageCode,
  LanguageCourse,
  PlatformState,
  SchoolTenant,
  StudentSubmission,
  Topic,
  UserProfile,
  VocabCard,
  WeeklyStudyDay,
} from '../../types/learning';
import { getCurrentWeekKey } from '../../utils/communityEngine';
import { type UiLocale } from '../../utils/i18n';
import type { ParsedStudentCsvRow } from '../../utils/qrCodeSvg';
import { getTeacherDisplayName } from '../../utils/teacherDisplay';
import { ensureSchoolsList } from '../../utils/tenantEngine';
import { buildPedagogicalMemoryContext } from '../../utils/tutorMemory';
import { buildAdaptiveWeeklyPlan } from '../../utils/weeklyPlanEngine';
import { usePlatformPreferences } from '../../contexts/PlatformPreferencesContext';

const LearningPath = lazy(() =>
  import('../LearningPath').then((m) => ({ default: m.LearningPath })),
);
const AITutor = lazy(() =>
  import('../AITutor').then((m) => ({ default: m.AITutor })),
);
const AdminPanel = lazy(() =>
  import('../AdminPanel').then((m) => ({ default: m.AdminPanel })),
);
const CertificatesView = lazy(() =>
  import('../CertificatesView').then((m) => ({ default: m.CertificatesView })),
);
const CourseTranslatorView = lazy(() =>
  import('../CourseTranslatorView').then((m) => ({
    default: m.CourseTranslatorView,
  })),
);
const LessonPlayer = lazy(() =>
  import('../LessonPlayer').then((m) => ({ default: m.LessonPlayer })),
);
const TeacherStudio = lazy(() =>
  import('../TeacherStudio').then((m) => ({ default: m.TeacherStudio })),
);
const TipsLibrary = lazy(() =>
  import('../TipsLibrary').then((m) => ({ default: m.TipsLibrary })),
);
const VocabReview = lazy(() =>
  import('../VocabReview').then((m) => ({ default: m.VocabReview })),
);
const MockExamHub = lazy(() =>
  import('../MockExamHub').then((m) => ({ default: m.MockExamHub })),
);
const CommunityHub = lazy(() =>
  import('../CommunityHub').then((m) => ({ default: m.CommunityHub })),
);
const LiveClassroomView = lazy(() =>
  import('../LiveClassroomView').then((m) => ({ default: m.LiveClassroomView })),
);
const NewsHub = lazy(() =>
  import('../NewsHub').then((m) => ({ default: m.NewsHub })),
);
const SchoolCoordinatorPanel = lazy(() =>
  import('../admin/SchoolCoordinatorPanel').then((m) => ({
    default: m.SchoolCoordinatorPanel,
  })),
);
const SpecializedTracksHub = lazy(() =>
  import('../SpecializedTracksHub').then((m) => ({
    default: m.SpecializedTracksHub,
  })),
);
const StudentAreaView = lazy(() =>
  import('../StudentAreaView').then((m) => ({
    default: m.StudentAreaView,
  })),
);

export interface AppMainViewProps {
  activeView: NavView;
  setActiveView: Dispatch<SetStateAction<NavView>>;
  state: PlatformState;
  scopedState: PlatformState;
  currentUser: UserProfile;
  isCurrentUserMaster: boolean;
  effectiveSchool: SchoolTenant;
  activeLanguage: LanguageCode;
  activeCourse: LanguageCourse;
  activeDialect: string;
  effectiveGeminiKey: string;
  uiLocale: UiLocale;
  courseTopics: Topic[];
  courseVocab: VocabCard[];
  unlockedCourseVocab: VocabCard[];
  savedVideoWords: Set<string>;
  dueVocabCount: number;
  classmates: UserProfile[];
  assignedTeacher?: UserProfile;
  userClassName?: string;
  hasLinkedTeacher: boolean;
  reviewedForUser: StudentSubmission[];
  pathFilterLevel: 'ALL' | CEFRLevel;
  teacherInitialTab: TeacherTab;
  setTeacherInitialTab: Dispatch<SetStateAction<TeacherTab>>;
  tutorTargetTopic: Topic | null;
  setTutorTargetTopic: Dispatch<SetStateAction<Topic | null>>;
  activeTopic: Topic | null;
  setActiveTopic: Dispatch<SetStateAction<Topic | null>>;
  activeSpecializedVocab: VocabCard[];
  setActiveSpecializedVocab: Dispatch<SetStateAction<VocabCard[]>>;
  isGeneratingWeeklyPlan: boolean;
  realtimeConnected: boolean;
  adminSchoolFilter: string;
  setAdminSchoolFilter: Dispatch<SetStateAction<string>>;
  autoSyncStatus: {
    state: 'idle' | 'syncing' | 'synced' | 'error';
    message?: string;
    updatedAt?: string;
  };
  setShowPlacementModal: Dispatch<SetStateAction<boolean>>;
  setShowTeacherLinkModal: Dispatch<SetStateAction<boolean>>;
  setShowExpressReviewModal: Dispatch<SetStateAction<boolean>>;
  setShowBadgesModal: Dispatch<SetStateAction<boolean>>;
  setShowRetrospectiveModal: Dispatch<SetStateAction<boolean>>;
  setShowGoalModal: Dispatch<SetStateAction<boolean>>;
  setShowMicroLessonModal: Dispatch<SetStateAction<boolean>>;
  setShowOnboarding60sModal: Dispatch<SetStateAction<boolean>>;
  themeMode: ThemeMode;
  onChangeThemeMode: (mode: ThemeMode) => void;
  setUiLocale: Dispatch<SetStateAction<UiLocale>>;
  fontScale: FontScale;
  setFontScale: Dispatch<SetStateAction<FontScale>>;
  highContrast: boolean;
  onToggleHighContrast: (enabled: boolean) => void;
  authSession: ReturnType<typeof useAuthSession>;
  setActiveCheckpoint: Dispatch<SetStateAction<TrailCheckpointTarget | null>>;
  setActiveAssessment: Dispatch<SetStateAction<CustomAssessment | null>>;
  updateCurrentUser: (updater: (u: UserProfile) => UserProfile) => void;
  learningFlow: ReturnType<typeof useLearningFlow>;
  teacherHandlers: ReturnType<typeof useTeacherHandlers>;
  adminHandlers: ReturnType<typeof useAdminHandlers>;
  communityHandlers: ReturnType<typeof useCommunityHandlers>;
  onOpenCertificateVerify?: () => void;
  onOpenSettings?: () => void;
}

export function AppMainView(props: AppMainViewProps) {
  const {
    activeView,
    setActiveView,
    state,
    scopedState,
    currentUser,
    isCurrentUserMaster,
    effectiveSchool,
    activeLanguage,
    activeCourse,
    activeDialect,
    effectiveGeminiKey,
    uiLocale,
    courseTopics,
    courseVocab,
    unlockedCourseVocab,
    savedVideoWords,
    dueVocabCount,
    classmates,
    assignedTeacher,
    userClassName,
    hasLinkedTeacher,
    reviewedForUser,
    pathFilterLevel,
    teacherInitialTab,
    setTeacherInitialTab,
    tutorTargetTopic,
    setTutorTargetTopic,
    activeTopic,
    setActiveTopic,
    activeSpecializedVocab,
    setActiveSpecializedVocab,
    isGeneratingWeeklyPlan,
    realtimeConnected,
    adminSchoolFilter,
    setAdminSchoolFilter,
    autoSyncStatus,
    setShowPlacementModal,
    setShowTeacherLinkModal,
    setShowExpressReviewModal,
    setShowBadgesModal,
    setShowRetrospectiveModal,
    setShowGoalModal,
    setShowMicroLessonModal,
    setShowOnboarding60sModal,
    themeMode,
    onChangeThemeMode,
    setUiLocale,
    fontScale,
    setFontScale,
    highContrast,
    onToggleHighContrast,
    authSession,
    setActiveCheckpoint,
    setActiveAssessment,
    updateCurrentUser,
    learningFlow,
    teacherHandlers,
    adminHandlers,
    communityHandlers,
  } = props;
  const platformPrefs = usePlatformPreferences();
  void platformPrefs;
  const [tipsLaunchContext, setTipsLaunchContext] = useState<{
    viewMode: 'tips' | 'guide' | 'scripts' | 'podcasts' | 'videos';
    search?: string;
    level?: 'ALL' | CEFRLevel;
  } | null>(null);

  /** C8.2 (CUR-05) — Deep-link do Caderno de Erros para a regra gramatical do `conceptKey` no Guia (TipsLibrary) via import dinâmico (PERF-NEW-01). */
  const handleOpenGrammarGuide = async (conceptKey: string, languageCode: LanguageCode) => {
    try {
      const { getGrammarEntryByConcept } = await import('../../data/grammarGuide');
      const entry = getGrammarEntryByConcept(languageCode, conceptKey);
      if (!entry) return;
      setTipsLaunchContext({ viewMode: 'guide', search: entry.title, level: entry.level });
      setActiveView('tips');
    } catch {
      setTipsLaunchContext({ viewMode: 'guide' });
      setActiveView('tips');
    }
  };

  return (
    <>
      <Suspense fallback={<ViewSkeleton />}>
        {activeView === 'learn' && (
          <LearningPath
            currentUser={currentUser}
            teacherName={state.teacherName}
            assignedTeacherName={
              assignedTeacher
                ? getTeacherDisplayName(assignedTeacher, state.teacherName)
                : undefined
            }
            activeCourse={activeCourse}
            activeDialect={activeDialect}
            schoolGateMode={effectiveSchool?.curriculumGateMode}
            classNameLabel={userClassName}
            topics={courseTopics}
            classmates={classmates}
            initialFilterLevel={pathFilterLevel}
            onOpenPlacementTest={() => setShowPlacementModal(true)}
            onOpenTeacherLink={() => setShowTeacherLinkModal(true)}
            onSelfUnlinkTeacher={() =>
              teacherHandlers.handleUnlinkStudentFromTeacher(
                currentUser.id,
                true,
              )
            }
            onClaimDailyQuest={learningFlow.handleClaimDailyQuest}
            onChangeDailyGoal={(dailyGoalMinutes) =>
              updateCurrentUser((u) => ({ ...u, dailyGoalMinutes }))
            }
            onSaveLearningGoal={learningFlow.handleSaveLearningGoal}
            onCompleteCheckpoint={learningFlow.handleCompleteCheckpoint}
            onOpenGoalModal={() => setShowGoalModal(true)}
            onOpenMicroLesson={() => setShowMicroLessonModal(true)}
            onOpenOnboarding60s={() => setShowOnboarding60sModal(true)}
            onOpenCheckpoint={(cp) => setActiveCheckpoint(cp)}
            dueVocabCount={dueVocabCount}
            schoolName={effectiveSchool.name}
            onOpenExpressReview={() => setShowExpressReviewModal(true)}
            onOpenSpecializedTracks={() => setActiveView('tracks')}
            onOpenModuleResource={(payload) => {
              setTipsLaunchContext(payload);
              setActiveView('tips');
            }}
            weeklyPlan={
              currentUser.weeklyStudyPlan ??
              buildAdaptiveWeeklyPlan({
                user: currentUser,
                languageCode: activeLanguage,
                weekKey: getCurrentWeekKey(),
              })
            }
            onToggleWeeklyPlanDay={learningFlow.handleToggleWeeklyPlanDay}
            onGenerateWeeklyPlanAi={() =>
              void learningFlow.handleGenerateWeeklyPlanAi()
            }
            isGeneratingWeeklyPlan={isGeneratingWeeklyPlan}
            onNavigateView={(view: WeeklyStudyDay['targetView']) =>
              setActiveView(view)
            }
            onOpenBadges={() => setShowBadgesModal(true)}
            customAssessments={scopedState.customAssessments ?? []}
            assessmentAttempts={scopedState.assessmentAttempts ?? []}
            onOpenAssessment={(assessment) => setActiveAssessment(assessment)}
            schoolNotices={scopedState.schoolNotices ?? []}
            onCreateSchoolNotice={adminHandlers.handleCreateSchoolNotice}
            onDeleteSchoolNotice={adminHandlers.handleDeleteSchoolNotice}
            onOpenRetrospective={() => setShowRetrospectiveModal(true)}
            onToggleReminder={() => void learningFlow.handleToggleReminder()}
            onStartTopic={(topic) => setActiveTopic(topic)}
            onGoToReview={() => setActiveView('review')}
            uiLocale={uiLocale}
            onPracticeTopicWithAI={(topic) => {
              setTutorTargetTopic(topic);
              setActiveTopic(null);
              setActiveView('tutor');
            }}
            reviewedSubmissions={reviewedForUser}
            assignments={scopedState.assignments}
            onGoToTeacher={
              currentUser.role === 'teacher'
                ? () => {
                    setTeacherInitialTab('corrections');
                    setActiveView('teacher');
                  }
                : undefined
            }
          />
        )}

        {activeView === 'tracks' && (
          <SpecializedTracksHub
            languageCode={activeLanguage}
            completedTopicIds={currentUser.completedTopicIds}
            onStartTopic={(topic, topicVocabCards) => {
              setActiveSpecializedVocab(topicVocabCards);
              setActiveTopic(topic);
            }}
          />
        )}

        {activeView === 'tutor' && (
          <AITutor
            accent={currentUser.accent}
            languageCode={activeLanguage}
            activeDialect={activeDialect}
            geminiApiKey={effectiveGeminiKey}
            topics={courseTopics}
            initialTopic={tutorTargetTopic}
            vocab={currentUser.vocab}
            mistakeBank={currentUser.mistakeBank}
            pronunciationHistory={currentUser.pronunciationHistory}
            masteryByConcept={currentUser.masteryByConcept}
            pedagogicalMemory={
              buildPedagogicalMemoryContext(
                activeLanguage,
                currentUser.vocab,
                currentUser.mistakeBank,
              ).promptInstruction
            }
            onClearInitialTopic={() => setTutorTargetTopic(null)}
            onRecordTutorMistake={learningFlow.handleRecordTutorMistake}
            onCompleteSession={learningFlow.handleTutorSessionComplete}
          />
        )}

        {activeView === 'review' && (
          <VocabReview
            vocab={unlockedCourseVocab}
            allCourseVocab={courseVocab}
            topics={courseTopics}
            languageCode={activeLanguage}
            mistakes={currentUser.mistakeBank ?? []}
            pronunciationHistory={currentUser.pronunciationHistory ?? []}
            onResolveMistake={learningFlow.handleResolveMistake}
            onRateCard={learningFlow.handleRateVocab}
            srsAlgorithm={currentUser.srsAlgorithm ?? 'sm2'}
            fsrsTargetRetention={currentUser.fsrsTargetRetention ?? 0.9}
            onChangeSrsConfig={learningFlow.handleChangeSrsConfig}
            onGoToLearn={() => setActiveView('learn')}
            onOpenGrammarGuide={handleOpenGrammarGuide}
          />
        )}

        {activeView === 'exams' && (
          <MockExamHub
            activeCourse={activeCourse}
            activeDialect={activeDialect}
            geminiApiKey={effectiveGeminiKey}
            hasLinkedTeacher={hasLinkedTeacher}
            onRequestTeacherLink={() => setShowTeacherLinkModal(true)}
            onSubmitSpeaking={learningFlow.handleSubmitSpeaking}
            pastAttempts={currentUser.examAttempts ?? []}
            onCompleteExam={learningFlow.handleCompleteMockExam}
            onRecordMistake={learningFlow.handleRecordMistake}
            onRecordEvidence={learningFlow.handleRecordSecondaryEvidence}
          />
        )}

        {activeView === 'community' && (
          <CommunityHub
            currentUser={currentUser}
            users={scopedState.users}
            classes={scopedState.classes}
            activeCourse={activeCourse}
            schoolId={effectiveSchool.id}
            schoolName={effectiveSchool.name}
            schools={scopedState.schools}
            posts={scopedState.communityPosts ?? []}
            realtimeConnected={realtimeConnected}
            onCreatePost={communityHandlers.handleCreateCommunityPost}
            onReplyPost={communityHandlers.handleReplyCommunityPost}
            onToggleLikePost={communityHandlers.handleToggleLikePost}
            onToggleReaction={communityHandlers.handleToggleCommunityReaction}
            onAcceptCorrection={communityHandlers.handleAcceptCommunityCorrection}
            onClaimChallenge={communityHandlers.handleClaimMonthlyChallenge}
            onDeletePost={communityHandlers.handleDeleteCommunityPost}
          />
        )}

        {activeView === 'live' && (
          <LiveClassroomView
            currentUser={currentUser}
            activeLanguage={activeLanguage}
            classes={scopedState.classes}
            students={classmates}
            sessions={scopedState.liveSessions ?? []}
            onCreateSession={teacherHandlers.handleCreateLiveSession}
            onRescheduleSession={teacherHandlers.handleRescheduleLiveSession}
            onDeleteSession={teacherHandlers.handleDeleteLiveSession}
            onUpdateStudentSchedule={teacherHandlers.handleUpdateStudentSchedule}
            onUpdateClassSchedule={teacherHandlers.handleUpdateClassSchedule}
            onUpdateSessionNotes={teacherHandlers.handleUpdateLiveSessionNotes}
            onUpdateSessionAttendance={
              teacherHandlers.handleUpdateSessionAttendance
            }
            onGeneratePostClassTask={
              teacherHandlers.handleGeneratePostClassTask
            }
            onUpdateGoogleCalendarLink={(connected, calendarEmail) =>
              props.updateCurrentUser((u) => ({
                ...u,
                googleCalendarConnected: connected,
                googleCalendarEmail: connected ? (calendarEmail || u.email) : undefined,
              }))
            }
          />
        )}

        {activeView === 'news' && (
          <NewsHub
            languageCode={activeLanguage}
            activeDialect={activeDialect}
            onSaveVocabCard={(card) =>
              learningFlow.handleSaveCustomVocabCard({
                word: card.word,
                translation: card.translation,
                ipa: card.ipa,
                exampleEn: card.exampleEn,
                examplePt: card.examplePt,
                category: card.category || 'Jornal Diário',
              })
            }
          />
        )}

        {(activeView === 'tips' || activeView === 'immersion') && (
          <TipsLibrary
            topics={courseTopics}
            languageCode={activeLanguage}
            activeDialect={activeDialect}
            savedWords={savedVideoWords}
            onSaveWordToDeck={learningFlow.handleSaveCustomVocabCard}
            onRecordMistake={learningFlow.handleRecordMistake}
            onRecordEvidence={learningFlow.handleRecordSecondaryEvidence}
            onEarnXp={(xp) =>
              updateCurrentUser((u) => ({ ...u, xp: u.xp + xp }))
            }
            onPracticeTopic={(topic) => setActiveTopic(topic)}
            onPracticeTopicWithAI={(topic) => {
              setTutorTargetTopic(topic);
              setActiveTopic(null);
              setActiveView('tutor');
            }}
            initialViewMode={
              activeView === 'immersion'
                ? 'podcasts'
                : (tipsLaunchContext?.viewMode ?? 'tips')
            }
            initialSearch={activeView === 'immersion' ? '' : (tipsLaunchContext?.search ?? '')}
            initialLevel={activeView === 'immersion' ? 'ALL' : (tipsLaunchContext?.level ?? 'ALL')}
          />
        )}

        {activeView === 'translator' && (
          <CourseTranslatorView
            activeCourse={activeCourse}
            courseVocab={courseVocab}
            onSaveVocabCard={(card) =>
              learningFlow.handleSaveCustomVocabCard({
                ...card,
                category: 'Tradutor',
              })
            }
          />
        )}

        {activeView === 'certificates' && (
          <CertificatesView
            user={currentUser}
            topics={courseTopics}
            schoolName={effectiveSchool.name}
            teacherName={state.teacherName}
            coordinatorSignatureName={effectiveSchool.coordinatorSignatureName}
            coordinatorTitle={effectiveSchool.coordinatorTitle}
            className={userClassName}
            onUnlockCertificate={learningFlow.handleUnlockCertificate}
            onOpenCertificateVerify={props.onOpenCertificateVerify}
            onGoToTeacherClasses={
              currentUser.role === 'teacher'
                ? () => {
                    setTeacherInitialTab('classes');
                    setActiveView('teacher');
                  }
                : undefined
            }
          />
        )}

        {activeView === 'student_area' && currentUser.role === 'student' && (
          <StudentAreaView
            user={currentUser}
            teacherName={
              assignedTeacher
                ? getTeacherDisplayName(assignedTeacher, state.teacherName)
                : undefined
            }
            schoolName={effectiveSchool.name}
            themeMode={themeMode}
            uiLocale={uiLocale}
            fontScale={fontScale}
            highContrast={highContrast}
            onUpdateProfile={(patch) => updateCurrentUser((u) => ({ ...u, ...patch }))}
            onChangeThemeMode={onChangeThemeMode}
            onChangeUiLocale={setUiLocale}
            onChangeFontScale={setFontScale}
            onToggleHighContrast={onToggleHighContrast}
            onOpenTeacherLink={() => setShowTeacherLinkModal(true)}
            onOpenSettings={props.onOpenSettings}
            onStartMicroLesson={() => setShowMicroLessonModal(true)}
            onStartOnboarding60s={() => setShowOnboarding60sModal(true)}
            onSetOrUpdatePassword={authSession.handleSetOrUpdatePassword}
          />
        )}

        {activeView === 'teacher' && currentUser.role === 'teacher' && (
          <div className="space-y-6">
            {currentUser.isSchoolAdmin && !isCurrentUserMaster && (
              <SchoolCoordinatorPanel
                state={scopedState}
                currentUser={currentUser}
                schools={[effectiveSchool]}
                onReassignStudentTeacher={
                  adminHandlers.handleReassignStudentTeacher
                }
                onBulkReassignStudents={adminHandlers.handleBulkReassignStudents}
                onCreateSchoolNotice={adminHandlers.handleCreateSchoolNotice}
                onDeleteSchoolNotice={adminHandlers.handleDeleteSchoolNotice}
                onUpdateSchoolBranding={adminHandlers.handleUpdateSchoolBranding}
                onUpdateSchoolEnterpriseConfig={
                  adminHandlers.handleUpdateSchoolEnterpriseConfig
                }
                onImportSchoolStudents={(
                  schoolId: string,
                  rows: ParsedStudentCsvRow[],
                ) => {
                  const csvText = rows
                    .map((r) => `${r.name},${r.email},${r.classCode ?? ''}`)
                    .join('\n');
                  adminHandlers.handleImportSchoolStudentsCsv(schoolId, csvText);
                }}
              />
            )}
            <TeacherStudio
              state={scopedState}
              currentUser={currentUser}
              autoSyncStatus={autoSyncStatus}
              initialTab={teacherInitialTab}
              onReassignStudentTeacher={
                adminHandlers.handleReassignStudentTeacher
              }
              onCreateAssessment={teacherHandlers.handleCreateAssessment}
              onDeleteAssessment={teacherHandlers.handleDeleteAssessment}
              onGradeSubmission={teacherHandlers.handleGradeSubmission}
              onCreateClass={teacherHandlers.handleCreateClass}
              onDeleteClass={teacherHandlers.handleDeleteClass}
              onIssueCertificateToStudent={
                teacherHandlers.handleIssueCertificateToStudent
              }
              onAddCustomTopic={teacherHandlers.handleAddCustomTopic}
              onDeleteCustomTopic={teacherHandlers.handleDeleteCustomTopic}
              onUpdateSettings={teacherHandlers.handleUpdateTeacherSettings}
              onSetOrUpdatePassword={authSession.handleSetOrUpdatePassword}
              onUpdateCloudConfig={teacherHandlers.handleUpdateCloudConfig}
              onApplyCloudSnapshot={teacherHandlers.handleApplyCloudSnapshot}
              onImportState={teacherHandlers.handleImportState}
              onResetDemo={teacherHandlers.handleResetDemo}
              onPlayTopic={(topic) => setActiveTopic(topic)}
              onToggleUserRole={adminHandlers.handleToggleUserRole}
              onMoveUserClass={adminHandlers.handleMoveUserClass}
              onDeleteUser={adminHandlers.handleDeleteUser}
              onLinkStudentToTeacher={teacherHandlers.handleLinkStudentToTeacher}
              onUnlinkStudentFromTeacher={(studentId) =>
                teacherHandlers.handleUnlinkStudentFromTeacher(studentId, false)
              }
              onCreateAssignment={teacherHandlers.handleCreateAssignment}
              onDeleteAssignment={teacherHandlers.handleDeleteAssignment}
              onUpdateStudentSchedule={teacherHandlers.handleUpdateStudentSchedule}
              onUpdateClassSchedule={teacherHandlers.handleUpdateClassSchedule}
            />
          </div>
        )}

        {activeView === 'admin' &&
          (currentUser.isMasterAdmin ||
            isMasterAdminEmail(currentUser.email)) && (
            <AdminPanel
              state={scopedState}
              allUsersCount={state.users.length}
              schools={ensureSchoolsList(state.schools, state.schoolName)}
              classesAll={state.classes}
              usersAll={state.users}
              adminSchoolFilter={adminSchoolFilter}
              onChangeAdminSchoolFilter={setAdminSchoolFilter}
              onCreateSchool={adminHandlers.handleCreateSchool}
              onToggleSchoolStatus={adminHandlers.handleToggleSchoolStatus}
              onUpdateSchoolBranding={adminHandlers.handleUpdateSchoolBranding}
              onUpdateSchoolEnterpriseConfig={
                adminHandlers.handleUpdateSchoolEnterpriseConfig
              }
              onImportSchoolStudents={(
                schoolId: string,
                rows: ParsedStudentCsvRow[],
              ) => {
                const csvText = rows
                  .map((r) => `${r.name},${r.email},${r.classCode ?? ''}`)
                  .join('\n');
                adminHandlers.handleImportSchoolStudentsCsv(schoolId, csvText);
              }}
              onToggleSchoolAdminRole={adminHandlers.handleToggleSchoolAdminRole}
              onAllocateUserSchool={adminHandlers.handleAllocateUserSchool}
              currentUser={currentUser}
              totalBuiltinTopicsCount={2537}
              autoSyncStatus={autoSyncStatus}
              onUpdateTeacherAccessCode={
                adminHandlers.handleUpdateTeacherAccessCode
              }
              onUpdateTeacherInviteCode={
                adminHandlers.handleUpdateTeacherInviteCode
              }
              onToggleBlockUser={adminHandlers.handleToggleBlockUser}
              onToggleUserRole={adminHandlers.handleToggleUserRole}
              onMoveUserClass={adminHandlers.handleMoveUserClass}
              onLinkStudentToTeacher={teacherHandlers.handleLinkStudentToTeacher}
              onUnlinkStudentFromTeacher={(studentId) =>
                teacherHandlers.handleUnlinkStudentFromTeacher(studentId, false)
              }
              onResetUserLocalPassword={
                adminHandlers.handleResetUserLocalPassword
              }
              onResetUserCloudPassword={
                adminHandlers.handleResetUserCloudPassword
              }
              onSendUserPasswordResetEmail={
                adminHandlers.handleSendUserPasswordResetEmail
              }
              onDeleteUser={adminHandlers.handleDeleteUser}
              onGoToTeacherStudio={() => setActiveView('teacher')}
              onRunAudioRetentionCleanup={
                adminHandlers.handleRunAudioRetentionCleanup
              }
              onUpdateBillingConfig={adminHandlers.handleUpdateBillingConfig}
              onUpdateUserSubscription={
                adminHandlers.handleUpdateUserSubscription
              }
            />
          )}
      </Suspense>

      <Suspense fallback={null}>
        {activeTopic && (
          <LessonPlayer
            key={activeTopic.id}
            topic={activeTopic}
            topicVocab={
              activeTopic.id.startsWith('spec-') &&
              activeSpecializedVocab.length > 0
                ? activeSpecializedVocab
                : courseVocab.filter((v) => v.topicId === activeTopic.id)
            }
            initialStepIdx={
              currentUser.completedTopicIds.includes(activeTopic.id)
                ? 0
                : currentUser.topicStepProgress?.[activeTopic.id]?.stepIdx ?? 0
            }
            initialCompletedSteps={
              currentUser.completedTopicIds.includes(activeTopic.id)
                ? []
                : currentUser.topicStepProgress?.[activeTopic.id]
                    ?.completedSteps ?? []
            }
            dialectCode={
              activeTopic.languageCode && activeTopic.languageCode !== activeLanguage
                ? getActiveDialect(
                    activeTopic.languageCode,
                    currentUser.dialectByLanguage,
                    currentUser.accent,
                  )
                : activeDialect
            }
            dialects={
              getLanguageCourse(activeTopic.languageCode ?? activeLanguage)
                .dialects
            }
            studentName={currentUser.name}
            currentUserId={currentUser?.id}
            mistakeBank={currentUser.mistakeBank}
            uiLocale={uiLocale}
            hasLinkedTeacher={hasLinkedTeacher}
            onRequestTeacherLink={() => {
              setActiveTopic(null);
              setShowTeacherLinkModal(true);
            }}
            onChangeDialect={learningFlow.handleChangeDialect}
            onSaveProgress={learningFlow.handleSaveTopicProgress}
            onUnlockVocab={learningFlow.handleUnlockVocab}
            onRecordMistake={learningFlow.handleRecordMistake}
            onRecordPronunciation={learningFlow.handleRecordPronunciation}
            onSubmitWriting={learningFlow.handleSubmitWriting}
            onSubmitSpeaking={learningFlow.handleSubmitSpeaking}
            onCompleteLesson={learningFlow.handleCompleteLesson}
            onGoToReview={() => setActiveView('review')}
            onPracticeWithAI={(topic) => {
              setTutorTargetTopic(topic);
              setActiveTopic(null);
              setActiveView('tutor');
            }}
            onClose={() => setActiveTopic(null)}
          />
        )}
      </Suspense>
    </>
  );
}
