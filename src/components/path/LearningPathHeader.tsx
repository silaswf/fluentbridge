/**
 * @file src/components/path/LearningPathHeader.tsx
 * @description Banner principal da trilha de aprendizagem com progresso do idioma, meta diária, ações rápidas e aviso de modo autônomo.
 * @exports LearningPathHeader
 */
import { AlertCircle, Award, Compass, Play, Snowflake, Target } from 'lucide-react';
import type {
  CEFRLevel,
  CustomAssessment,
  CustomAssessmentAttempt,
  LanguageCourse,
  SchoolNotice,
  Topic,
  UserProfile,
  WeeklyStudyDay,
  WeeklyStudyPlan,
} from '../../types/learning';
import { tUi, type UiLocale } from '../../utils/i18n';
import {
  downloadCefrLevelOfflinePack,
  getCachedOfflineUnits,
} from '../../utils/offlineUnitPack';
import { generateWeeklyStudyPlan } from '../../utils/studyPlanEngine';
import { SchoolNoticeBoard } from '../SchoolNoticeBoard';
import { ContinueLearningCard } from './ContinueLearningCard';
import { WeeklyStudyPlanCard } from './WeeklyStudyPlanCard';

interface LearningPathHeaderProps {
  currentUser: UserProfile;
  assignedTeacherName?: string;
  activeCourse: LanguageCourse;
  classNameLabel?: string;
  topics: Topic[];
  completedCount: number;
  completedTopicIds: string[];
  nextTopic?: Topic;
  selectedLevel: 'ALL' | CEFRLevel;
  activeDialect: string;
  downloadingOffline: boolean;
  offlineStatus: string;
  goalPct: number;
  uiLocale: UiLocale;
  hasLearningGoal: boolean;
  onStartTopic: (topic: Topic) => void;
  onOpenPlacementTest: () => void;
  onOpenGoalModal: () => void;
  onChangeDailyGoal: (minutes: number) => void;
  onOpenTeacherLink?: () => void;
  onOpenConfirmUnlink?: () => void;
  onSetDownloadingOffline: (loading: boolean) => void;
  onSetOfflineIds: (ids: string[]) => void;
  onSetOfflineStatus: (status: string) => void;
  onOpenRetrospective?: () => void;
  onOpenBadges?: () => void;
  schoolNotices?: SchoolNotice[];
  onCreateSchoolNotice?: (notice: Omit<SchoolNotice, 'id' | 'createdAt'>) => void;
  onDeleteSchoolNotice?: (noticeId: string) => void;
  inProgressTopic: Topic | null;
  inProgressState: NonNullable<UserProfile['topicStepProgress']>[string] | null;
  weeklyPlan?: WeeklyStudyPlan | null;
  onToggleWeeklyPlanDay?: (dayIndex: number) => void;
  onGenerateWeeklyPlanAi?: () => void;
  isGeneratingWeeklyPlan?: boolean;
  onNavigateView?: (view: WeeklyStudyDay['targetView']) => void;
  visibleAssessments: CustomAssessment[];
  assessmentAttempts: CustomAssessmentAttempt[];
  onOpenAssessment?: (assessment: CustomAssessment) => void;
  canAdjustLearningGoal: boolean;
}

export function LearningPathHeader({
  currentUser,
  assignedTeacherName,
  activeCourse,
  classNameLabel,
  topics,
  completedCount,
  completedTopicIds,
  nextTopic,
  selectedLevel,
  activeDialect,
  downloadingOffline,
  offlineStatus,
  goalPct,
  uiLocale,
  hasLearningGoal,
  onStartTopic,
  onOpenPlacementTest,
  onOpenGoalModal,
  onChangeDailyGoal,
  onOpenTeacherLink,
  onOpenConfirmUnlink,
  onSetDownloadingOffline,
  onSetOfflineIds,
  onSetOfflineStatus,
  onOpenRetrospective,
  onOpenBadges,
  schoolNotices = [],
  onCreateSchoolNotice,
  onDeleteSchoolNotice,
  inProgressTopic,
  inProgressState,
  weeklyPlan,
  onToggleWeeklyPlanDay,
  onGenerateWeeklyPlanAi,
  isGeneratingWeeklyPlan = false,
  onNavigateView,
  visibleAssessments,
  assessmentAttempts,
  onOpenAssessment,
  canAdjustLearningGoal,
}: LearningPathHeaderProps) {
  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-blue-600 via-blue-600 to-indigo-700 p-4 text-white shadow-md shadow-blue-600/15 sm:p-5">
        <div className="relative z-10 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-50 backdrop-blur-xs">
                <span>{activeCourse.flag}</span>
                <span>
                  {activeCourse.namePt} · {completedCount}/{topics.length} unidades
                </span>
              </span>
              {classNameLabel && (
                <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-100">
                  {classNameLabel}
                </span>
              )}
              {currentUser.role === 'student' && assignedTeacherName && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/25 px-2.5 py-0.5 text-[11px] font-bold text-amber-100">
                  <span>
                    {currentUser.enrollmentType === 'vip' ? '⭐ VIP · ' : 'Prof. '}
                    {assignedTeacherName}
                  </span>
                  {onOpenConfirmUnlink && (
                    <button
                      type="button"
                      onClick={onOpenConfirmUnlink}
                      className="ml-1 underline opacity-85 hover:opacity-100 cursor-pointer"
                    >
                      Desvincular
                    </button>
                  )}
                </span>
              )}
              {currentUser.role === 'student' && !assignedTeacherName && !currentUser.classId && onOpenTeacherLink && (
                <button
                  type="button"
                  onClick={onOpenTeacherLink}
                  className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-950 hover:bg-amber-200 cursor-pointer"
                >
                  Sem professor · Vincular agora
                </button>
              )}
              {(currentUser.recommendedLevelByLanguage?.[activeCourse.code] ??
                (activeCourse.code === 'en'
                  ? currentUser.recommendedLevel
                  : undefined)) && (
                  <span className="rounded-full bg-amber-300 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-950">
                    Nível indicado ({activeCourse.namePt}):{' '}
                    {currentUser.recommendedLevelByLanguage?.[activeCourse.code] ??
                      currentUser.recommendedLevel}
                  </span>
                )}
            </div>

            <h1 className="font-display text-lg font-extrabold tracking-tight sm:text-xl">
              Olá, {currentUser.name}! Vamos praticar {activeCourse.namePt}.
            </h1>

            <div className="flex flex-wrap gap-2 pt-0.5">
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => onStartTopic(nextTopic)}
                  className="hero-cta-btn inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm transition hover:bg-blue-50 active:scale-[0.99] sm:text-sm cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-blue-700" />
                  <span>
                    {completedTopicIds.includes(nextTopic.id)
                      ? `Revisar: ${nextTopic.titlePt}`
                      : `${tUi(uiLocale, 'trail.continueLesson')} (${nextTopic.level}): ${nextTopic.titlePt}`}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenPlacementTest}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/12 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{tUi(uiLocale, 'trail.placementTest')}</span>
              </button>

              {hasLearningGoal && (
                <button
                  type="button"
                  data-testid="goal-onboarding-btn"
                  onClick={onOpenGoalModal}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/12 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
                >
                  <Target className="h-3.5 w-3.5" />
                  <span>{tUi(uiLocale, 'trail.setGoal')}</span>
                </button>
              )}

              {selectedLevel !== 'ALL' && (
                <button
                  type="button"
                  disabled={downloadingOffline}
                  onClick={() => {
                    onSetDownloadingOffline(true);
                    void downloadCefrLevelOfflinePack(
                      topics,
                      currentUser.vocab,
                      selectedLevel,
                      activeDialect,
                    )
                      .then((res) => {
                        onSetOfflineIds(getCachedOfflineUnits());
                        onSetOfflineStatus(
                          `Nível ${selectedLevel} baixado offline (${res.cachedTopicIds.length} unid. · ${res.audioCount} áudios)!`,
                        );
                      })
                      .finally(() => onSetDownloadingOffline(false));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/12 px-3 py-2 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 disabled:opacity-60 cursor-pointer"
                >
                  <span>Baixar Nível {selectedLevel} Offline</span>
                </button>
              )}
            </div>
            {offlineStatus && !downloadingOffline && (
              <p className="text-[11px] font-bold text-emerald-200">{offlineStatus}</p>
            )}
          </div>

          {/* Daily Goal Mini Card */}
          <div className="w-full shrink-0 rounded-2xl border border-white/20 bg-white/12 p-3 backdrop-blur-sm md:w-56">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-100">
                <Target className="h-3.5 w-3.5" />
                Meta diária
              </span>
              <span className="font-mono text-xs font-bold text-white">
                {currentUser.todayMinutes}/{currentUser.dailyGoalMinutes} min
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-emerald-300 transition-all duration-500"
                style={{ width: `${goalPct}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-1">
              <span className="text-[10px] text-blue-100">Ritmo:</span>
              <div className="flex gap-1">
                {[10, 15, 20].map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => onChangeDailyGoal(min)}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition cursor-pointer ${
                      currentUser.dailyGoalMinutes === min
                        ? 'bg-white text-blue-700'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {min}m
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/15 pt-2 text-[10px]">
              <span
                className="inline-flex items-center gap-1 text-blue-100"
                title="Proteção automática de sequência (Streak Freeze)"
              >
                <Snowflake className="h-3 w-3 text-sky-200" />
                <span>{currentUser.streakFreezes ?? 1} proteção(ões)</span>
              </span>
              <span className="font-mono font-bold text-blue-100">
                {Math.round(goalPct)}% hoje
              </span>
            </div>
          </div>
        </div>

        {(onOpenRetrospective || onOpenBadges) && (
          <div className="relative z-10 mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-white/15 pt-2.5">
            {onOpenRetrospective && (
              <button
                type="button"
                data-testid="path-retrospective-btn"
                onClick={onOpenRetrospective}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/12 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
              >
                <span>Retrospectiva da Semana</span>
              </button>
            )}
            {onOpenBadges && (
              <button
                type="button"
                data-testid="path-badges-btn"
                onClick={onOpenBadges}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/12 px-3 py-1 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
              >
                <Award className="h-3.5 w-3.5 text-amber-200" />
                <span>Conquistas &amp; Medalhas</span>
              </button>
            )}
          </div>
        )}
      </section>

      {currentUser.role === 'student' &&
        !assignedTeacherName &&
        !currentUser.classId && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <div>
                <p className="font-bold">
                  Modo autônomo ativo — sem professor ou turma vinculada
                </p>
                <p className="mt-0.5 text-[11px] text-amber-900">
                  Você tem acesso livre às unidades, Tutor IA e Revisão SM-2, mas
                  envios de Speaking, Writing e tarefas VIP que exigem validação
                  docente ficam restritos até vincular-se a um professor.
                </p>
              </div>
            </div>
            {onOpenTeacherLink && (
              <button
                type="button"
                onClick={onOpenTeacherLink}
                className="rounded-xl bg-amber-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-800 cursor-pointer"
              >
                Vincular a um professor
              </button>
            )}
          </div>
        )}

      <div className="space-y-4">
        {(schoolNotices.length > 0 || currentUser.role === 'teacher') && (
          <SchoolNoticeBoard
            schoolId={currentUser.schoolId ?? 'school-fluentbridge-main'}
            notices={schoolNotices}
            canManage={currentUser.role === 'teacher'}
            authorName={currentUser.name}
            onCreateNotice={onCreateSchoolNotice}
            onDeleteNotice={onDeleteSchoolNotice}
          />
        )}

        {inProgressTopic && (
          <ContinueLearningCard
            activeTopic={inProgressTopic}
            stepProgress={inProgressState}
            todayMinutes={currentUser.todayMinutes}
            dailyGoalMinutes={currentUser.dailyGoalMinutes}
            onContinue={onStartTopic}
          />
        )}

        {weeklyPlan && onToggleWeeklyPlanDay && onGenerateWeeklyPlanAi && onNavigateView && (
          <WeeklyStudyPlanCard
            plan={weeklyPlan}
            onToggleDay={onToggleWeeklyPlanDay}
            onNavigateView={onNavigateView}
            onGenerateAi={onGenerateWeeklyPlanAi}
            isGenerating={isGeneratingWeeklyPlan}
          />
        )}

        {visibleAssessments.length > 0 && onOpenAssessment && (
          <section
            data-testid="student-assessments-card"
            className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-violet-900">
                Provas &amp; Quizzes da Turma ({visibleAssessments.length})
              </p>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {visibleAssessments.map((assessment) => {
                const attempt = assessmentAttempts.find(
                  (att) =>
                    att.assessmentId === assessment.id &&
                    att.studentId === currentUser.id,
                );
                return (
                  <div
                    key={assessment.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-violet-200 bg-white px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">
                        {assessment.title}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {assessment.questions.length} questões · Prazo:{' '}
                        {assessment.dueDate || 'Livre'}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`open-assessment-${assessment.id}`}
                      onClick={() => onOpenAssessment(assessment)}
                      className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-bold cursor-pointer ${
                        attempt
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-violet-600 text-white hover:bg-violet-700'
                      }`}
                    >
                      {attempt ? `Nota ${attempt.scorePercent}%` : 'Responder'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {currentUser.learningGoal && (() => {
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
            className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-800">
                  Plano Semanal · {plan.goalLabelPt} ({plan.weeklyTargetMinutes} min/sem)
                </p>
                <p className="mt-0.5 text-xs text-indigo-900/80">
                  {plan.descriptionPt} · Exame indicado: <strong>{plan.recommendedExamHint}</strong>
                </p>
              </div>
              {canAdjustLearningGoal && (
                <button
                  type="button"
                  onClick={onOpenGoalModal}
                  className="rounded-xl border border-indigo-300 bg-white px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 cursor-pointer"
                >
                  Ajustar meta
                </button>
              )}
            </div>
            {plan.recommendedTopics.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {plan.recommendedTopics.slice(0, 3).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onStartTopic(t)}
                    className="rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-indigo-400 cursor-pointer"
                  >
                    {t.level} · {t.titlePt} →
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })()}
    </>
  );
}
