/**
 * @file src/components/TeacherStudio.tsx
 * @description Estúdio do Professor: orquestra correções, gestão de turmas, mapa de calor CEFR, boletim 1:1, provas customizadas, criador de tópicos e configurações da escola.
 * @exports TeacherTab, TeacherStudio
 */
import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Flame,
  GraduationCap,
  Plus,
  Users,
} from 'lucide-react';
import type {
  CEFRLevel,
  CloudConfig,
  CustomAssessment,
  FixedLiveClassroomConfig,
  LanguageCode,
  PlatformState,
  PronunciationRubric,
  RecurringClassSlot,
  StudentSubmission,
  Topic,
  UserProfile,
} from '../types/learning';
import { getAudioClip } from '../utils/audioDb';
import { resolveSubmissionAudioUrlAsync } from '../utils/cloudSync';
import { getSelectedVoiceLabels } from '../utils/speech';
import { getTeacherDisplayName } from '../utils/teacherDisplay';
import { isMasterAdminEmail } from '../config/appConfig';
import { usePlatformPreferences } from '../contexts/PlatformPreferencesContext';
import { tUi } from '../utils/i18n';
import { ConfirmDialog } from './ConfirmDialog';
import { AssessmentsBuilderTab } from './teacher/AssessmentsBuilderTab';
import { ClassCefrHeatmapTab } from './teacher/ClassCefrHeatmapTab';
import { ClassesManagementTab } from './teacher/ClassesManagementTab';
import { SchoolSettingsTab } from './teacher/SchoolSettingsTab';
import { StudentIndividualReportModal } from './teacher/StudentIndividualReportModal';
import { SubmissionsGradingTab } from './teacher/SubmissionsGradingTab';
import { TopicCreatorTab } from './teacher/TopicCreatorTab';

export type TeacherTab =
  | 'corrections'
  | 'classes'
  | 'heatmap'
  | 'assessments'
  | 'create'
  | 'cloud';

interface TeacherStudioProps {
  state: PlatformState;
  initialTab?: TeacherTab;
  currentUser: UserProfile;
  autoSyncStatus?: {
    state: 'idle' | 'syncing' | 'synced' | 'error';
    message?: string;
    updatedAt?: string;
  };
  onGradeSubmission: (
    submissionId: string,
    payload: {
      teacherFeedback: string;
      correctedText: string;
      teacherBadge: string;
      pronunciationRubric?: PronunciationRubric;
      teacherAudioNoteUrl?: string;
      teacherAudioDurationSec?: number;
    },
  ) => void;
  onCreateClass: (payload: {
    name: string;
    level: CEFRLevel;
    schedule: string;
    description: string;
    languageCode?: LanguageCode;
  }) => void;
  onDeleteClass: (classId: string) => void;
  onIssueCertificateToStudent: (studentId: string, level: CEFRLevel) => void;
  onAddCustomTopic: (topic: Topic) => void;
  onDeleteCustomTopic: (topicId: string) => void;
  onUpdateSettings: (payload: {
    schoolName?: string;
    teacherName: string;
    coordinatorSignatureName?: string;
    coordinatorTitle?: string;
    schoolGeminiApiKey?: string;
  }) => void;
  onUpdateCloudConfig: (cloudConfig: CloudConfig) => void;
  onApplyCloudSnapshot: (snapshot: Partial<PlatformState>) => void;
  onImportState: (imported: PlatformState) => void;
  onResetDemo: () => void;
  onSetOrUpdatePassword?: (
    newPassword: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  onPlayTopic: (topic: Topic) => void;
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
  onCreateAssessment?: (assessment: CustomAssessment) => void;
  onDeleteAssessment?: (assessmentId: string) => void;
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
}

const WRITING_BADGES = [
  'Ótima estrutura!',
  'Vocabulário natural!',
  'Excelente progresso!',
  'Gramática precisa!',
];

const SPEAKING_BADGES = [
  'Pronúncia nítida!',
  'Ótima entonação!',
  'Fluência natural!',
  'Ritmo excelente!',
];

export function TeacherStudio({
  state,
  currentUser,
  autoSyncStatus,
  initialTab = 'corrections',
  onGradeSubmission,
  onCreateClass,
  onDeleteClass,
  onIssueCertificateToStudent,
  onAddCustomTopic,
  onDeleteCustomTopic,
  onUpdateSettings,
  onUpdateCloudConfig,
  onApplyCloudSnapshot,
  onImportState,
  onResetDemo,
  onSetOrUpdatePassword,
  onPlayTopic,
  onToggleUserRole,
  onMoveUserClass,
  onDeleteUser,
  onLinkStudentToTeacher,
  onUnlinkStudentFromTeacher,
  onReassignStudentTeacher,
  onCreateAssignment,
  onDeleteAssignment,
  onCreateAssessment,
  onDeleteAssessment,
  onUpdateStudentSchedule,
  onUpdateClassSchedule,
}: TeacherStudioProps) {
  const isMaster =
    Boolean(currentUser.isMasterAdmin) || isMasterAdminEmail(currentUser.email);
  const isCoordinator = Boolean(currentUser.isSchoolAdmin) && !isMaster;
  const [pendingConfirm, setPendingConfirm] = useState<{
    title: string;
    description: string;
    warningBox?: string;
    confirmLabel: string;
    tone: 'danger' | 'warning' | 'primary';
    action: () => void;
  } | null>(null);
  const { uiLocale } = usePlatformPreferences();
  const [tab, setTab] = useState<TeacherTab>(initialTab);
  const [voiceLabels, setVoiceLabels] = useState(() => getSelectedVoiceLabels());
  const [reportTarget, setReportTarget] = useState<{
    studentId: string;
    languageCode?: LanguageCode;
  } | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    const refreshVoices = () => setVoiceLabels(getSelectedVoiceLabels());
    refreshVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.(
          'voiceschanged',
          refreshVoices,
        );
      };
    }
    return undefined;
  }, []);

  const [filterType, setFilterType] = useState<'all' | 'writing' | 'speaking'>('all');
  const [filterClassId, setFilterClassId] = useState<string>('ALL');
  const [selectedSubId, setSelectedSubId] = useState<string>(
    state.submissions[0]?.id ?? '',
  );

  const filteredSubs = state.submissions.filter((sub) => {
    if (!isMaster) {
      const subStu = state.users.find((u) => u.id === sub.studentId);
      const subCls = state.classes.find((c) => c.id === sub.classId);
      const mySchoolId = currentUser.schoolId?.trim() || '';
      const subSchoolId = (sub.schoolId ?? subStu?.schoolId ?? subCls?.schoolId ?? '').trim();
      const sameSchool = Boolean(mySchoolId && subSchoolId && mySchoolId === subSchoolId);
      if (currentUser.isSchoolAdmin && sameSchool) {
        // PROF-NEW-04: Coordenador audita todos os envios da própria escola
      } else {
        const hasExplicitOwner = Boolean(
          sub.teacherId || subStu?.assignedTeacherId || subCls?.teacherId,
        );
        const belongsToMe =
          sub.teacherId === currentUser.id ||
          subStu?.assignedTeacherId === currentUser.id ||
          subCls?.teacherId === currentUser.id;
        if (hasExplicitOwner && !belongsToMe) return false;
      }
    }
    if (filterType !== 'all' && sub.type !== filterType) return false;
    if (filterClassId !== 'ALL' && sub.classId !== filterClassId) return false;
    return true;
  });

  const selectedSub: StudentSubmission | undefined =
    filteredSubs.find((s) => s.id === selectedSubId) ?? filteredSubs[0];

  const [feedbackDraft, setFeedbackDraft] = useState<string>(
    selectedSub?.teacherFeedback ?? '',
  );
  const [correctedDraft, setCorrectedDraft] = useState<string>(
    selectedSub?.correctedText ?? selectedSub?.responseText ?? '',
  );
  const [badgeDraft, setBadgeDraft] = useState<string>(
    selectedSub?.teacherBadge ??
      (selectedSub?.type === 'speaking' ? SPEAKING_BADGES[0] : WRITING_BADGES[0]),
  );
  const [rubricDraft, setRubricDraft] = useState<PronunciationRubric>(
    selectedSub?.pronunciationRubric ?? { clarity: 4, intonation: 4, rhythm: 4 },
  );
  const [loadedAudioUrl, setLoadedAudioUrl] = useState<string | null>(null);

  // PROF-NEW-05: Sincroniza rascunhos sempre que o envio selecionado mudar (evita contaminação na fila)
  useEffect(() => {
    setFeedbackDraft(selectedSub?.teacherFeedback ?? '');
    setCorrectedDraft(selectedSub?.correctedText ?? selectedSub?.responseText ?? '');
    setBadgeDraft(
      selectedSub?.teacherBadge ??
        (selectedSub?.type === 'speaking' ? SPEAKING_BADGES[0] : WRITING_BADGES[0]),
    );
    setRubricDraft(
      selectedSub?.pronunciationRubric ?? { clarity: 4, intonation: 4, rhythm: 4 },
    );
  }, [selectedSub?.id, selectedSub?.teacherFeedback, selectedSub?.correctedText, selectedSub?.responseText, selectedSub?.teacherBadge, selectedSub?.type, selectedSub?.pronunciationRubric]);

  useEffect(() => {
    let active = true;
    let createdUrl: string | null = null;
    setLoadedAudioUrl(null);

    if (selectedSub?.type === 'speaking') {
      const loadAudio = async () => {
        if (selectedSub.audioId) {
          const blob = await getAudioClip(selectedSub.audioId);
          if (!active) return;
          if (blob) {
            createdUrl = URL.createObjectURL(blob);
            setLoadedAudioUrl(createdUrl);
            return;
          }
        }
        const remoteUrl = await resolveSubmissionAudioUrlAsync(
          selectedSub,
          state.cloudConfig,
        );
        if (active && remoteUrl) {
          setLoadedAudioUrl(remoteUrl);
        }
      };
      void loadAudio();
    }

    return () => {
      active = false;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [selectedSub, state.cloudConfig]);

  const handleSelectSubmission = (sub: StudentSubmission) => {
    setSelectedSubId(sub.id);
    setFeedbackDraft(sub.teacherFeedback ?? '');
    setCorrectedDraft(sub.correctedText ?? sub.responseText);
    setBadgeDraft(
      sub.teacherBadge ??
        (sub.type === 'speaking' ? SPEAKING_BADGES[0] : WRITING_BADGES[0]),
    );
    setRubricDraft(
      sub.pronunciationRubric ?? { clarity: 4, intonation: 4, rhythm: 4 },
    );
  };

  const pendingCount = state.submissions.filter((sub) => {
    if (sub.status !== 'pending') return false;
    if (isMaster) return true;
    const subStu = state.users.find((u) => u.id === sub.studentId);
    const subCls = state.classes.find((c) => c.id === sub.classId);
    const hasExplicitOwner = Boolean(
      sub.teacherId || subStu?.assignedTeacherId || subCls?.teacherId,
    );
    const belongsToMe =
      sub.teacherId === currentUser.id ||
      subStu?.assignedTeacherId === currentUser.id ||
      subCls?.teacherId === currentUser.id;
    return !hasExplicitOwner || belongsToMe;
  }).length;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-purple-700 ring-1 ring-purple-200">
            <GraduationCap className="h-3.5 w-3.5" />
            Painel de Gestão, Correção & Nuvem
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
            {tUi(uiLocale, 'teacher.studioTitle')}
          </h1>
          <p className="mt-0.5 text-sm text-slate-600">
            {tUi(uiLocale, 'teacher.studioSubtitle')}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xs">
          <button
            type="button"
            onClick={() => setTab('corrections')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'corrections'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Correções ({pendingCount})</span>
          </button>
          <button
            type="button"
            data-testid="teacher-tab-classes"
            onClick={() => setTab('classes')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'classes'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Turmas / Alunos ({state.classes.length})</span>
          </button>
          <button
            type="button"
            data-testid="teacher-tab-heatmap"
            onClick={() => setTab('heatmap')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'heatmap'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Flame className="h-4 w-4" />
            <span>Mapa CEFR</span>
          </button>
          <button
            type="button"
            data-testid="teacher-tab-assessments"
            onClick={() => setTab('assessments')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'assessments'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>{tUi(uiLocale, 'teacher.assessments')} ({(state.customAssessments ?? []).length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('create')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'create'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Plus className="h-4 w-4" />
            <span>{tUi(uiLocale, 'teacher.createTopic')}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('cloud')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
              tab === 'cloud'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Cloud className="h-4 w-4" />
            <span>
              {isMaster
                ? 'Nuvem, IA & Escola'
                : isCoordinator
                  ? 'Escola & IA'
                  : 'Meu Perfil'}
            </span>
          </button>
        </div>
      </div>

      {tab === 'corrections' && (
        <SubmissionsGradingTab
          submissions={filteredSubs}
          classes={state.classes}
          selectedSub={selectedSub}
          loadedAudioUrl={loadedAudioUrl}
          feedbackDraft={feedbackDraft}
          correctedDraft={correctedDraft}
          badgeDraft={badgeDraft}
          rubricDraft={rubricDraft}
          filterType={filterType}
          filterClassId={filterClassId}
          onChangeFilterType={setFilterType}
          onChangeFilterClassId={setFilterClassId}
          onSelectSubmission={handleSelectSubmission}
          onChangeFeedback={setFeedbackDraft}
          onChangeCorrected={setCorrectedDraft}
          onChangeBadge={setBadgeDraft}
          onChangeRubric={setRubricDraft}
          onGradeSubmission={onGradeSubmission}
        />
      )}

      {tab === 'classes' && (
        <ClassesManagementTab
          state={state}
          currentUser={currentUser}
          isMaster={isMaster}
          onCreateClass={onCreateClass}
          onDeleteClass={onDeleteClass}
          onIssueCertificateToStudent={onIssueCertificateToStudent}
          onToggleUserRole={onToggleUserRole}
          onMoveUserClass={onMoveUserClass}
          onDeleteUser={onDeleteUser}
          onLinkStudentToTeacher={onLinkStudentToTeacher}
          onUnlinkStudentFromTeacher={onUnlinkStudentFromTeacher}
          onReassignStudentTeacher={onReassignStudentTeacher}
          onCreateAssignment={onCreateAssignment}
          onDeleteAssignment={onDeleteAssignment}
          onUpdateStudentSchedule={onUpdateStudentSchedule}
          onUpdateClassSchedule={onUpdateClassSchedule}
          onOpenStudentReport={(studentId, languageCode) =>
            setReportTarget({ studentId, languageCode })
          }
          onRequestConfirm={setPendingConfirm}
        />
      )}

      {tab === 'heatmap' && (
        <ClassCefrHeatmapTab
          state={state}
          onOpenStudentReport={(studentId, languageCode) =>
            setReportTarget({ studentId, languageCode })
          }
        />
      )}

      {tab === 'assessments' && (
        <AssessmentsBuilderTab
          teacherId={currentUser.id}
          schoolId={currentUser.schoolId}
          classes={state.classes}
          assessments={state.customAssessments ?? []}
          attempts={state.assessmentAttempts ?? []}
          onCreateAssessment={(assessment) => onCreateAssessment?.(assessment)}
          onDeleteAssessment={(id) => onDeleteAssessment?.(id)}
        />
      )}

      {tab === 'create' && (
        <TopicCreatorTab
          teacherName={getTeacherDisplayName(currentUser, state.teacherName)}
          customTopics={state.customTopics}
          onAddCustomTopic={onAddCustomTopic}
          onDeleteCustomTopic={onDeleteCustomTopic}
          onPlayTopic={onPlayTopic}
        />
      )}

      {tab === 'cloud' && (
        <SchoolSettingsTab
          state={state}
          currentUser={currentUser}
          autoSyncStatus={autoSyncStatus}
          voiceLabels={voiceLabels}
          onUpdateSettings={onUpdateSettings}
          onUpdateCloudConfig={onUpdateCloudConfig}
          onApplyCloudSnapshot={onApplyCloudSnapshot}
          onImportState={onImportState}
          onResetDemo={onResetDemo}
          onSetOrUpdatePassword={onSetOrUpdatePassword}
        />
      )}

      <StudentIndividualReportModal
        open={Boolean(reportTarget)}
        state={state}
        studentId={reportTarget?.studentId ?? null}
        languageCode={reportTarget?.languageCode}
        onClose={() => setReportTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingConfirm)}
        title={pendingConfirm?.title ?? ''}
        description={pendingConfirm?.description ?? ''}
        warningBox={pendingConfirm?.warningBox}
        confirmLabel={pendingConfirm?.confirmLabel ?? 'Confirmar'}
        tone={pendingConfirm?.tone ?? 'warning'}
        onConfirm={() => {
          pendingConfirm?.action();
          setPendingConfirm(null);
        }}
        onCancel={() => setPendingConfirm(null)}
      />
    </div>
  );
}
