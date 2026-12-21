/**
 * @file src/components/path/LearningPathSidePanels.tsx
 * @description Painel lateral direito da trilha: tarefas do professor, missões diárias, radar de habilidades, ranking da escola e correções recentes.
 * @exports LearningPathSidePanels
 */
import {
  Award,
  Calendar,
  MessageSquareHeart,
  Mic,
  PenTool,
  Trophy,
  Zap,
} from 'lucide-react';
import type {
  DailyQuestsProgress,
  LanguageCode,
  StudentSubmission,
  TeacherAssignment,
  Topic,
  UserProfile,
} from '../../types/learning';
import { SkillRadar } from '../SkillRadar';
import { getAccessibleAvatarColor } from '../../utils/theme';

function buildDailyQuests(q: DailyQuestsProgress) {
  return [
    {
      id: 'q-lesson',
      title: 'Concluir 1 unidade hoje',
      progress: Math.min(1, q.lessonsCompletedToday),
      target: 1,
      bonusXp: 25,
    },
    {
      id: 'q-vocab',
      title: 'Revisar 5 cards SRS hoje',
      progress: Math.min(5, q.vocabReviewedToday),
      target: 5,
      bonusXp: 25,
    },
    {
      id: 'q-tutor',
      title: '1 sessão no Tutor IA hoje',
      progress: Math.min(1, q.tutorSessionsToday),
      target: 1,
      bonusXp: 25,
    },
  ];
}

interface LearningPathSidePanelsProps {
  currentUser: UserProfile;
  courseCode: LanguageCode;
  topics: Topic[];
  completedTopicIds: string[];
  nextTopic?: Topic;
  assignments: TeacherAssignment[];
  classmates: UserProfile[];
  reviewedSubmissions: StudentSubmission[];
  onStartTopic: (topic: Topic) => void;
  onClaimDailyQuest: (questId: string, bonusXp: number) => void;
  onGoToTeacher?: () => void;
}

export function LearningPathSidePanels({
  currentUser,
  courseCode,
  topics,
  completedTopicIds,
  nextTopic,
  assignments,
  classmates,
  reviewedSubmissions,
  onStartTopic,
  onClaimDailyQuest,
  onGoToTeacher,
}: LearningPathSidePanelsProps) {
  const quests = buildDailyQuests(currentUser.dailyQuests);
  const sortedLeaderboard = [...classmates]
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 5);

  const visibleAssignments = assignments.filter(
    (a) =>
      a.languageCode === courseCode &&
      ((!a.classId && !a.studentId) ||
        (a.classId && a.classId === currentUser.classId) ||
        (a.studentId && a.studentId === currentUser.id) ||
        currentUser.role === 'teacher'),
  );

  return (
    <aside className="space-y-5 xl:col-span-4">
      {visibleAssignments.length > 0 && (
        <div className="rounded-2xl border border-blue-200/80 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900">
              Tarefas do Professor
            </h3>
            <Calendar className="h-4.5 w-4.5 text-blue-600" />
          </div>
          <div className="mt-3 space-y-2.5">
            {visibleAssignments.slice(0, 4).map((task) => {
              const linkedTopic = task.topicId
                ? topics.find((t) => t.id === task.topicId)
                : undefined;
              const done = linkedTopic
                ? completedTopicIds.includes(linkedTopic.id)
                : false;
              return (
                <div
                  key={task.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900">{task.title}</p>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        done
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {done ? 'Concluída' : `Prazo ${task.dueDate}`}
                    </span>
                  </div>
                  {task.description && (
                    <p className="mt-1 text-slate-600">{task.description}</p>
                  )}
                  {linkedTopic && (
                    <button
                      type="button"
                      onClick={() => onStartTopic(linkedTopic)}
                      className="mt-2 font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      Abrir unidade: {linkedTopic.titlePt} →
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Daily Quests (Missões Diárias) */}
      <div className="rounded-2xl border border-slate-200/80 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-slate-900">
            Missões Diárias
          </h3>
          <Zap className="h-4.5 w-4.5 text-amber-500" />
        </div>
        <div className="mt-3 space-y-3">
          {quests.map((q) => {
            const done = q.progress >= q.target;
            const claimed = currentUser.dailyQuests.claimedQuestIds.includes(q.id);
            const pct = Math.round((q.progress / q.target) * 100);
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-800">
                  <span>{q.title}</span>
                  <span className="font-mono text-[11px] text-blue-700">
                    {q.progress}/{q.target}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      done ? 'bg-emerald-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {done && (
                  <div className="mt-2 flex justify-end">
                    {claimed ? (
                      <span className="text-[11px] font-bold text-emerald-700">
                        ✓ +{q.bonusXp} XP resgatados
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onClaimDailyQuest(q.id, q.bonusXp)}
                        className="rounded-lg bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
                      >
                        Resgatar +{q.bonusXp} XP
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <SkillRadar
        scores={currentUser.skillScores}
        onPracticeLowest={nextTopic ? () => onStartTopic(nextTopic) : undefined}
      />

      {/* Class Leaderboard */}
      {sortedLeaderboard.length > 0 && (
        <div className="rounded-2xl border border-slate-200/80 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900">
              Ranking da Escola
            </h3>
            <Trophy className="h-4.5 w-4.5 text-amber-500" />
          </div>
          <div className="mt-3 space-y-2">
            {sortedLeaderboard.map((member, rankIdx) => {
              const isMe = member.id === currentUser.id;
              return (
                <div
                  key={member.id}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    isMe
                      ? 'bg-blue-50 font-bold text-blue-900 ring-1 ring-blue-200'
                      : 'bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 font-mono font-extrabold text-slate-600 dark:text-slate-300">
                      #{rankIdx + 1}
                    </span>
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: getAccessibleAvatarColor(member.avatarColor) }}
                    >
                      {member.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="truncate">
                      {member.name} {isMe ? '(Você)' : ''}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-blue-700">
                    {member.xp} XP
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Teacher Feedback Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-slate-900">
            Correções do Professor
          </h3>
          <MessageSquareHeart className="h-4.5 w-4.5 text-amber-500" />
        </div>

        {reviewedSubmissions.length === 0 ? (
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Envie seu áudio de <strong>Speaking</strong> ou texto de{' '}
            <strong>Writing</strong> nas lições para receber feedback e selos do professor!
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {reviewedSubmissions.slice(0, 3).map((sub) => (
              <div
                key={sub.id}
                className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-800">
                    {sub.type === 'speaking' ? (
                      <Mic className="h-3.5 w-3.5 text-rose-500" />
                    ) : (
                      <PenTool className="h-3.5 w-3.5 text-amber-600" />
                    )}
                    {sub.studentName} · {sub.topicTitle}
                  </span>
                  {sub.teacherBadge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      <Award className="h-3 w-3" />
                      {sub.teacherBadge}
                    </span>
                  )}
                </div>

                {sub.pronunciationRubric && (
                  <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] font-bold text-rose-700">
                    <span className="rounded-md bg-rose-50 px-1.5 py-0.5">
                      Clareza {sub.pronunciationRubric.clarity}/5
                    </span>
                    <span className="rounded-md bg-rose-50 px-1.5 py-0.5">
                      Entonação {sub.pronunciationRubric.intonation}/5
                    </span>
                    <span className="rounded-md bg-rose-50 px-1.5 py-0.5">
                      Ritmo {sub.pronunciationRubric.rhythm}/5
                    </span>
                  </div>
                )}

                {sub.teacherFeedback && (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    “{sub.teacherFeedback}”
                  </p>
                )}

                {sub.teacherAudioNoteUrl && (
                  <div className="mt-2 space-y-1">
                    <p className="text-[10px] font-bold uppercase text-emerald-800">
                      Áudio do professor{sub.teacherAudioDurationSec ? ` (${sub.teacherAudioDurationSec}s)` : ''}
                    </p>
                    <audio
                      controls
                      preload="metadata"
                      src={sub.teacherAudioNoteUrl}
                      data-testid="student-teacher-audio-note"
                      className="h-8 w-full max-w-[260px]"
                    />
                  </div>
                )}
                {sub.correctedText && (
                  <p className="mt-2 rounded-lg bg-white dark:bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-emerald-900 ring-1 ring-emerald-200/70">
                    Sugestão: {sub.correctedText}
                  </p>
                )}
              </div>
            ))}

            {onGoToTeacher && (
              <button
                type="button"
                onClick={onGoToTeacher}
                className="text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline dark:text-blue-300 dark:hover:text-blue-200 cursor-pointer"
              >
                Abrir fila completa no Modo Professor →
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
