/**
 * @file src/components/app/AppModalsLayer.tsx
 * @description Camada centralizada de modais lazy-loaded do FluentBridge (configurações, LGPD, atualização, vínculo docente, badges, provas, retrospectiva, atalhos, revisão express, nivelamento, metas e checkpoints).
 * @exports AppModalsLayer
 */
import { Suspense, lazy, type Dispatch, type SetStateAction } from 'react';
import { AppDownloadGateway } from '../AppDownloadGateway';
import type { LegalDocumentType } from '../../data/legalDocuments';
import type { TrailCheckpointTarget } from '../TrailCheckpointModal';
import type { useAuthSession } from '../../hooks/useAuthSession';
import type { useLearningFlow } from '../../hooks/useLearningFlow';
import type { useTeacherHandlers } from '../../hooks/useTeacherHandlers';
import type {
  CustomAssessment,
  LanguageCode,
  LanguageCourse,
  PlatformState,
  SchoolTenant,
  Topic,
  UserProfile,
  VocabCard,
} from '../../types/learning';
import type { FontScale } from '../../utils/accessibility';
import type { UiLocale } from '../../utils/i18n';
import type { OfflineSyncConflict } from '../../utils/offlineOutbox';
import type { ThemeMode } from '../../utils/theme';

const AppUpdateModal = lazy(() =>
  import('../AppUpdateModal').then((m) => ({ default: m.AppUpdateModal })),
);
const PrivacyLgpdModal = lazy(() =>
  import('../PrivacyLgpdModal').then((m) => ({ default: m.PrivacyLgpdModal })),
);
const SettingsModal = lazy(() =>
  import('../SettingsModal').then((m) => ({ default: m.SettingsModal })),
);
const TeacherLinkModal = lazy(() =>
  import('../TeacherLinkModal').then((m) => ({ default: m.TeacherLinkModal })),
);
const BadgesShowcaseModal = lazy(() =>
  import('../BadgesShowcaseModal').then((m) => ({
    default: m.BadgesShowcaseModal,
  })),
);
const StudentAssessmentModal = lazy(() =>
  import('../StudentAssessmentModal').then((m) => ({
    default: m.StudentAssessmentModal,
  })),
);
const WeeklyRetrospectiveModal = lazy(() =>
  import('../WeeklyRetrospectiveModal').then((m) => ({
    default: m.WeeklyRetrospectiveModal,
  })),
);
const KeyboardShortcutsModal = lazy(() =>
  import('../KeyboardShortcutsModal').then((m) => ({
    default: m.KeyboardShortcutsModal,
  })),
);
const ExpressReviewModal = lazy(() =>
  import('../ExpressReviewModal').then((m) => ({
    default: m.ExpressReviewModal,
  })),
);
const PlacementTestModal = lazy(() =>
  import('../PlacementTestModal').then((m) => ({
    default: m.PlacementTestModal,
  })),
);
const GoalOnboardingModal = lazy(() =>
  import('../GoalOnboardingModal').then((m) => ({
    default: m.GoalOnboardingModal,
  })),
);
const TrailCheckpointModal = lazy(() =>
  import('../TrailCheckpointModal').then((m) => ({
    default: m.TrailCheckpointModal,
  })),
);
const OfflineConflictModal = lazy(() =>
  import('../OfflineConflictModal').then((m) => ({
    default: m.OfflineConflictModal,
  })),
);
const MicroLessonModal = lazy(() =>
  import('../MicroLessonModal').then((m) => ({
    default: m.MicroLessonModal,
  })),
);
const Onboarding60sModal = lazy(() =>
  import('../Onboarding60sModal').then((m) => ({
    default: m.Onboarding60sModal,
  })),
);
const PasswordRecoveryModal = lazy(() =>
  import('../PasswordRecoveryModal').then((m) => ({
    default: m.PasswordRecoveryModal,
  })),
);
const LegalDocumentModal = lazy(() =>
  import('../LegalDocumentModal').then((m) => ({
    default: m.LegalDocumentModal,
  })),
);
import type { Onboarding60sPayload } from '../Onboarding60sModal';

export interface AppModalsLayerProps {
  state: PlatformState;
  currentUser: UserProfile;
  effectiveSchool: SchoolTenant;
  activeLanguage: LanguageCode;
  activeCourse: LanguageCourse;
  activeDialect: string;
  courseTopics?: Topic[];
  unlockedCourseVocab: VocabCard[];
  teachersList: UserProfile[];
  themeMode: ThemeMode;
  uiLocale: UiLocale;
  setUiLocale: Dispatch<SetStateAction<UiLocale>>;
  fontScale: FontScale;
  setFontScale: Dispatch<SetStateAction<FontScale>>;
  pendingOutboxCount: number;
  appUpdateInfo: import('../../utils/appUpdater').AppUpdateInfo | null;
  setAppUpdateInfo: (info: import('../../utils/appUpdater').AppUpdateInfo | null) => void;
  showPlacementModal: boolean;
  setShowPlacementModal: Dispatch<SetStateAction<boolean>>;
  showExpressReviewModal: boolean;
  setShowExpressReviewModal: Dispatch<SetStateAction<boolean>>;
  showTeacherLinkModal: boolean;
  setShowTeacherLinkModal: Dispatch<SetStateAction<boolean>>;
  showDownloadModal: boolean;
  setShowDownloadModal: Dispatch<SetStateAction<boolean>>;
  showUpdateModal: boolean;
  setShowUpdateModal: Dispatch<SetStateAction<boolean>>;
  showBadgesModal: boolean;
  setShowBadgesModal: Dispatch<SetStateAction<boolean>>;
  showRetrospectiveModal: boolean;
  setShowRetrospectiveModal: Dispatch<SetStateAction<boolean>>;
  showShortcutsModal: boolean;
  setShowShortcutsModal: Dispatch<SetStateAction<boolean>>;
  showSettingsModal: boolean;
  setShowSettingsModal: Dispatch<SetStateAction<boolean>>;
  showPrivacyModal: boolean;
  setShowPrivacyModal: Dispatch<SetStateAction<boolean>>;
  legalDocModal: LegalDocumentType | null;
  setLegalDocModal: Dispatch<SetStateAction<LegalDocumentType | null>>;
  showGoalModal: boolean;
  setShowGoalModal: Dispatch<SetStateAction<boolean>>;
  showMicroLessonModal: boolean;
  setShowMicroLessonModal: Dispatch<SetStateAction<boolean>>;
  onCompleteMicroLesson: (xp: number) => void;
  showOnboarding60sModal: boolean;
  setShowOnboarding60sModal: Dispatch<SetStateAction<boolean>>;
  onCompleteOnboarding60s: (payload: Onboarding60sPayload) => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  activeCheckpoint: TrailCheckpointTarget | null;
  setActiveCheckpoint: Dispatch<SetStateAction<TrailCheckpointTarget | null>>;
  activeAssessment: CustomAssessment | null;
  setActiveAssessment: Dispatch<SetStateAction<CustomAssessment | null>>;
  onCompleteExpressReview: (xp: number) => void;
  onCycleTheme: () => void;
  onFlushOutbox: () => void;
  offlineConflict?: {
    localUser: UserProfile;
    cloudUser: UserProfile;
    conflicts: OfflineSyncConflict[];
  } | null;
  onResolveOfflineConflict?: (resolvedUser: UserProfile) => void;
  onDismissOfflineConflict?: () => void;
  learningFlow: ReturnType<typeof useLearningFlow>;
  teacherHandlers: ReturnType<typeof useTeacherHandlers>;
  authSession: ReturnType<typeof useAuthSession>;
}

export function AppModalsLayer(props: AppModalsLayerProps) {
  const {
    state,
    currentUser,
    effectiveSchool,
    activeLanguage,
    activeCourse,
    activeDialect,
    courseTopics = [],
    unlockedCourseVocab,
    teachersList,
    themeMode,
    uiLocale,
    setUiLocale,
    fontScale,
    setFontScale,
    pendingOutboxCount,
    appUpdateInfo,
    setAppUpdateInfo,
    showPlacementModal,
    setShowPlacementModal,
    showExpressReviewModal,
    setShowExpressReviewModal,
    showTeacherLinkModal,
    setShowTeacherLinkModal,
    showDownloadModal,
    setShowDownloadModal,
    showUpdateModal,
    setShowUpdateModal,
    showBadgesModal,
    setShowBadgesModal,
    showRetrospectiveModal,
    setShowRetrospectiveModal,
    showShortcutsModal,
    setShowShortcutsModal,
    showSettingsModal,
    setShowSettingsModal,
    showPrivacyModal,
    setShowPrivacyModal,
    legalDocModal,
    setLegalDocModal,
    showGoalModal,
    setShowGoalModal,
    activeCheckpoint,
    setActiveCheckpoint,
    activeAssessment,
    setActiveAssessment,
    learningFlow,
    teacherHandlers,
    authSession,
  } = props;

  return (
    <Suspense fallback={null}>
      {showPlacementModal && (
        <PlacementTestModal
          languageCode={activeLanguage}
          preferredDialectCode={activeDialect}
          topics={courseTopics}
          onClose={() => setShowPlacementModal(false)}
          onCompletePlacement={learningFlow.handleCompletePlacement}
        />
      )}

      {showExpressReviewModal && (
        <ExpressReviewModal
          languageCode={activeLanguage}
          vocab={unlockedCourseVocab}
          mistakes={currentUser.mistakeBank ?? []}
          onRateCard={learningFlow.handleRateVocab}
          onResolveMistake={learningFlow.handleResolveMistake}
          onCompleteExpressReview={props.onCompleteExpressReview}
          onClose={() => setShowExpressReviewModal(false)}
        />
      )}

      {activeCheckpoint && (
        <TrailCheckpointModal
          checkpoint={activeCheckpoint}
          languageCode={activeLanguage}
          alreadyCompleted={(currentUser.completedCheckpoints ?? []).includes(
            activeCheckpoint.id,
          )}
          onComplete={learningFlow.handleCompleteCheckpoint}
          onClose={() => setActiveCheckpoint(null)}
        />
      )}

      {showGoalModal && (
        <GoalOnboardingModal
          open={showGoalModal}
          currentGoal={currentUser.learningGoal}
          currentTargetDate={currentUser.goalTargetDate}
          onSave={learningFlow.handleSaveLearningGoal}
          onClose={() => setShowGoalModal(false)}
        />
      )}

      {(currentUser.role === 'student' &&
        (Boolean(currentUser.unlinkedNoticePending) || showTeacherLinkModal)) && (
        <TeacherLinkModal
          open
          student={currentUser}
          schoolName={effectiveSchool.name}
          teachers={teachersList}
          mandatoryPrompt={Boolean(currentUser.unlinkedNoticePending)}
          onLinkToTeacher={(teacherId) =>
            teacherHandlers.handleLinkStudentToTeacher(currentUser.id, teacherId)
          }
          onConfirmIndependent={teacherHandlers.handleConfirmIndependentMode}
          onClose={() => setShowTeacherLinkModal(false)}
        />
      )}

      {showDownloadModal && (
        <AppDownloadGateway
          mode="modal"
          schoolName={state.schoolName}
          uiLocale={uiLocale}
          onChangeUiLocale={setUiLocale}
          onContinueWeb={() => setShowDownloadModal(false)}
          onOpenLegal={(doc) => setLegalDocModal(doc)}
          onClose={() => setShowDownloadModal(false)}
        />
      )}

      {showUpdateModal && (
        <AppUpdateModal
          open
          initialInfo={appUpdateInfo}
          onUpdateInfo={(info) => setAppUpdateInfo(info)}
          onClose={() => setShowUpdateModal(false)}
        />
      )}

      {showBadgesModal && (
        <BadgesShowcaseModal
          user={currentUser}
          schoolName={effectiveSchool.name}
          primaryColor={effectiveSchool.primaryColor}
          onClose={() => setShowBadgesModal(false)}
        />
      )}

      {showRetrospectiveModal && (
        <WeeklyRetrospectiveModal
          isOpen={showRetrospectiveModal}
          user={currentUser}
          languageCode={activeLanguage}
          onClose={() => setShowRetrospectiveModal(false)}
        />
      )}

      {showShortcutsModal && (
        <KeyboardShortcutsModal
          isOpen={showShortcutsModal}
          onClose={() => setShowShortcutsModal(false)}
        />
      )}

      {activeAssessment && (
        <StudentAssessmentModal
          assessment={activeAssessment}
          student={currentUser}
          existingAttempt={(state.assessmentAttempts ?? []).find(
            (a) =>
              a.assessmentId === activeAssessment.id &&
              a.studentId === currentUser.id,
          )}
          onSubmitAttempt={learningFlow.handleSubmitAssessmentAttempt}
          onClose={() => setActiveAssessment(null)}
        />
      )}

      {showSettingsModal && (
        <SettingsModal
          open
          user={currentUser}
          activeCourse={activeCourse}
          activeTopics={courseTopics}
          activeDialect={activeDialect}
          themeMode={themeMode}
          uiLocale={uiLocale}
          fontScale={fontScale}
          highContrast={props.highContrast}
          pendingOutboxCount={pendingOutboxCount}
          hasAppUpdate={Boolean(appUpdateInfo?.hasUpdate)}
          latestAppVersion={appUpdateInfo?.latestVersion}
          onClose={() => setShowSettingsModal(false)}
          onChangeDialect={learningFlow.handleChangeDialectForLanguage}
          onCycleTheme={props.onCycleTheme}
          onChangeUiLocale={setUiLocale}
          onChangeFontScale={setFontScale}
          onToggleHighContrast={props.onToggleHighContrast}
          onFlushOutbox={props.onFlushOutbox}
          onOpenUpdateModal={() => setShowUpdateModal(true)}
          onOpenPrivacyLgpd={() => setShowPrivacyModal(true)}
          onOpenLegal={(doc) => setLegalDocModal(doc)}
          onOpenDownloadModal={() => setShowDownloadModal(true)}
          onLogout={authSession.handleLogout}
        />
      )}

      {showPrivacyModal && (
        <PrivacyLgpdModal
          open
          user={currentUser}
          onOpenLegal={(doc) => setLegalDocModal(doc)}
          onClose={() => setShowPrivacyModal(false)}
          onDeleteAccount={() => authSession.handleDeleteOwnAccount(currentUser.id)}
        />
      )}

      {props.offlineConflict && (
        <OfflineConflictModal
          open={Boolean(props.offlineConflict)}
          localUser={props.offlineConflict.localUser}
          cloudUser={props.offlineConflict.cloudUser}
          conflicts={props.offlineConflict.conflicts}
          onResolve={(resolved) => props.onResolveOfflineConflict?.(resolved)}
          onClose={() => props.onDismissOfflineConflict?.()}
        />
      )}

      {props.showMicroLessonModal && (
        <MicroLessonModal
          open={props.showMicroLessonModal}
          languageCode={activeLanguage}
          mistakeBank={currentUser.mistakeBank}
          newsArticlesReadIds={currentUser.newsArticlesReadIds}
          vocab={unlockedCourseVocab}
          onComplete={props.onCompleteMicroLesson}
          onClose={() => props.setShowMicroLessonModal(false)}
        />
      )}

      {props.showOnboarding60sModal && (
        <Onboarding60sModal
          open={props.showOnboarding60sModal}
          currentUser={currentUser}
          onComplete={props.onCompleteOnboarding60s}
          onClose={() => props.setShowOnboarding60sModal(false)}
        />
      )}

      {authSession.showPasswordRecoveryModal && (
        <PasswordRecoveryModal
          open={authSession.showPasswordRecoveryModal}
          onSavePassword={authSession.handleSetOrUpdatePassword}
          onClose={authSession.closePasswordRecoveryModal}
        />
      )}

      {legalDocModal && (
        <LegalDocumentModal
          docType={legalDocModal}
          onChangeDocType={(next) => setLegalDocModal(next)}
          onClose={() => setLegalDocModal(null)}
        />
      )}
    </Suspense>
  );
}
