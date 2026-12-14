/**
 * @file src/components/path/LearningPathHeader.tsx
 * @description Banner compacto da trilha de aprendizagem com progresso do idioma, meta diária inline, ações rápidas, modo autônomo e provas pendentes.
 * @exports LearningPathHeader
 */
import { AlertCircle, Award, Compass, Play, Snowflake, Target } from 'lucide-react';
import type {
  CEFRLevel,
  CustomAssessment,
  CustomAssessmentAttempt,
  LanguageCourse,
  Topic,
  UserProfile,
} from '../../types/learning';
import { tUi, type UiLocale } from '../../utils/i18n';
import {
  downloadCefrLevelOfflinePack,
  getCachedOfflineUnits,
} from '../../utils/offlineUnitPack';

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
  visibleAssessments: CustomAssessment[];
  assessmentAttempts: CustomAssessmentAttempt[];
  onOpenAssessment?: (assessment: CustomAssessment) => void;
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
  visibleAssessments,
  assessmentAttempts,
  onOpenAssessment,
}: LearningPathHeaderProps) {
  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-br from-blue-600 via-blue-600 to-indigo-700 px-3.5 py-3 text-white shadow-md shadow-blue-600/15 sm:px-4 sm:py-3.5">
        <div className="relative z-10 space-y-2">
          {/* Row 1: Course, Teacher & Inline Daily Goal Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-50 backdrop-blur-xs">
                <span>{activeCourse.flag}</span>
                <span>
                  {activeCourse.namePt} · {completedCount}/{topics.length}
                </span>
              </span>
              {classNameLabel && (
                <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-100">
                  {classNameLabel}
                </span>
              )}
              {currentUser.role === 'student' && assignedTeacherName && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-300/25 px-2 py-0.5 text-[10px] font-bold text-amber-100">
                  <span>
                    {currentUser.enrollmentType === 'vip' ? '⭐ VIP · ' : 'Prof. '}
                    {assignedTeacherName}
                  </span>
                  {onOpenConfirmUnlink && (
                    <button
                      type="button"
                      onClick={onOpenConfirmUnlink}
                      className="ml-0.5 underline opacity-85 hover:opacity-100 cursor-pointer"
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
                  className="rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-extrabold text-amber-950 hover:bg-amber-200 cursor-pointer"
                >
                  Vincular professor
                </button>
              )}
              {(currentUser.recommendedLevelByLanguage?.[activeCourse.code] ??
                (activeCourse.code === 'en'
                  ? currentUser.recommendedLevel
                  : undefined)) && (
                  <span className="rounded-full bg-amber-300 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-950">
                    Nível {currentUser.recommendedLevelByLanguage?.[activeCourse.code] ?? currentUser.recommendedLevel}
                  </span>
                )}
            </div>

            {/* Inline Compact Daily Goal Strip */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/20 bg-white/12 px-2.5 py-1 text-[10px] backdrop-blur-xs">
              <Target className="h-3 w-3 text-emerald-200" />
              <span className="font-mono font-bold text-white">
                {currentUser.todayMinutes}/{currentUser.dailyGoalMinutes}m ({Math.round(goalPct)}%)
              </span>
              <span
                role="progressbar"
                aria-label="Progresso da meta diária"
                aria-valuenow={Math.min(100, Math.round(goalPct))}
                aria-valuemin={0}
                aria-valuemax={100}
                className="hidden h-1.5 w-12 overflow-hidden rounded-full bg-white/25 sm:inline-block"
              >
                <span
                  className="block h-full rounded-full bg-emerald-300 transition-all"
                  style={{ width: `${Math.min(100, Math.max(0, goalPct))}%` }}
                />
              </span>
              <div className="flex gap-0.5">
                {[10, 15, 20].map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => onChangeDailyGoal(min)}
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold transition cursor-pointer ${
                      currentUser.dailyGoalMinutes === min
                        ? 'bg-white text-blue-700'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {min}m
                  </button>
                ))}
              </div>
              <span
                className="inline-flex items-center gap-0.5 border-l border-white/20 pl-1.5 text-blue-100"
                title="Proteção automática de sequência (Streak Freeze)"
              >
                <Snowflake className="h-3 w-3 text-sky-200" />
                <span>{currentUser.streakFreezes ?? 1}</span>
              </span>
            </div>
          </div>

          {/* Row 2: Greeting */}
          <h1 className="font-display text-base font-extrabold tracking-tight sm:text-lg">
            Olá, {currentUser.name}! Vamos praticar {activeCourse.namePt}.
          </h1>

          {/* Row 3: Single Compact Action Bar */}
          <div className="flex flex-wrap items-center gap-1.5">
            {nextTopic && (
              <button
                type="button"
                onClick={() => onStartTopic(nextTopic)}
                className="hero-cta-btn inline-flex max-w-full items-center gap-1.5 rounded-xl bg-white px-3.5 py-1.5 text-xs font-bold text-blue-700 shadow-sm transition hover:bg-blue-50 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 shrink-0 fill-blue-700" />
                <span className="max-w-[230px] truncate sm:max-w-none">
                  {completedTopicIds.includes(nextTopic.id)
                    ? `Revisar: ${nextTopic.titlePt}`
                    : `${tUi(uiLocale, 'trail.continueLesson')} (${nextTopic.level}): ${nextTopic.titlePt}`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPlacementTest}
              className="inline-flex items-center gap-1 rounded-xl border border-white/30 bg-white/12 px-2.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{tUi(uiLocale, 'trail.placementTest')}</span>
            </button>

            {hasLearningGoal && (
              <button
                type="button"
                data-testid="goal-onboarding-btn"
                onClick={onOpenGoalModal}
                className="inline-flex items-center gap-1 rounded-xl border border-white/30 bg-white/12 px-2.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
              >
                <Target className="h-3.5 w-3.5" />
                <span>{tUi(uiLocale, 'trail.setGoal')}</span>
              </button>
            )}

            {onOpenRetrospective && (
              <button
                type="button"
                data-testid="path-retrospective-btn"
                onClick={onOpenRetrospective}
                className="inline-flex items-center gap-1 rounded-xl border border-white/25 bg-white/12 px-2.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
              >
                <span>Retrospectiva</span>
              </button>
            )}

            {onOpenBadges && (
              <button
                type="button"
                data-testid="path-badges-btn"
                onClick={onOpenBadges}
                className="inline-flex items-center gap-1 rounded-xl border border-white/25 bg-white/12 px-2.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs transition hover:bg-white/20 cursor-pointer"
              >
                <Award className="h-3.5 w-3.5 text-amber-200" />
                <span>Medalhas</span>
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
                className="inline-flex items-center gap-1 rounded-xl border border-white/30 bg-white/12 px-2.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-xs transition hover:bg-white/20 disabled:opacity-60 cursor-pointer"
              >
                <span>Baixar {selectedLevel} Offline</span>
              </button>
            )}
          </div>

          {offlineStatus && !downloadingOffline && (
            <p className="text-[11px] font-bold text-emerald-200">{offlineStatus}</p>
          )}
        </div>
      </section>

      {currentUser.role === 'student' &&
        !assignedTeacherName &&
        !currentUser.classId && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-100">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" />
              <span className="font-semibold">
                Modo autônomo ativo — vincule-se a um professor para correções Speaking/Writing.
              </span>
            </div>
            {onOpenTeacherLink && (
              <button
                type="button"
                onClick={onOpenTeacherLink}
                className="rounded-xl bg-amber-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-amber-800 cursor-pointer"
              >
                Vincular a um professor
              </button>
            )}
          </div>
        )}

      {visibleAssessments.length > 0 && onOpenAssessment && (
        <section
          data-testid="student-assessments-card"
          className="rounded-2xl border border-violet-200 bg-violet-50/70 p-3.5 shadow-2xs dark:border-violet-800/70 dark:bg-violet-950/40"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-violet-900 dark:text-violet-200">
            Provas &amp; Quizzes da Turma ({visibleAssessments.length})
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {visibleAssessments.map((assessment) => {
              const attempt = assessmentAttempts.find(
                (att) =>
                  att.assessmentId === assessment.id &&
                  att.studentId === currentUser.id,
              );
              return (
                <div
                  key={assessment.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-violet-200 bg-white px-3 py-2 dark:border-violet-800/60 dark:bg-slate-900"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                      {assessment.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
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
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-900/60 dark:text-emerald-200'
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
    </>
  );
}
