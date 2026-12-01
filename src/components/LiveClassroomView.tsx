/**
 * @file src/components/LiveClassroomView.tsx
 * @description Sala de Aulas ao Vivo 2.0 multi-provedor (Jitsi, Google Meet 1-clique e MS Teams) com guia de setup, transcrição/ata pós-aula, exportação .ics/Calendar e diário de presença.
 * @exports LiveClassroomView
 */
import { useState } from 'react';
import {
  Calendar,
  CalendarCheck,
  CalendarPlus,
  Download,
  ExternalLink,
  Sparkles,
  Video,
} from 'lucide-react';
import { EmptyStateCard } from './EmptyStateCard';
import { GoogleMeetSetupGuide } from './live/GoogleMeetSetupGuide';
import {
  LiveAttendancePanel,
  type AttendanceStatus,
} from './live/LiveAttendancePanel';
import { LiveSessionSchedulerForm } from './live/LiveSessionSchedulerForm';
import { LiveTranscriptPanel } from './live/LiveTranscriptPanel';
import {
  buildGoogleCalendarUrl,
  downloadSessionIcs,
  resolveSessionMeetingUrl,
} from '../utils/calendarExport';
import type {
  ClassGroup,
  LanguageCode,
  LiveSessionRecord,
  UserProfile,
} from '../types/learning';

type LiveProvider = NonNullable<LiveSessionRecord['provider']>;

const PROVIDER_META: Record<
  LiveProvider,
  { shortLabel: string; badgeClass: string }
> = {
  jitsi: {
    shortLabel: 'Jitsi',
    badgeClass:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  google_meet: {
    shortLabel: 'Google Meet',
    badgeClass:
      'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
  },
  ms_teams: {
    shortLabel: 'Microsoft Teams',
    badgeClass:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  },
};

interface LiveClassroomViewProps {
  currentUser: UserProfile;
  activeLanguage: LanguageCode;
  classes: ClassGroup[];
  students: UserProfile[];
  sessions: LiveSessionRecord[];
  onCreateSession: (payload: Omit<LiveSessionRecord, 'id' | 'createdAt'>) => void;
  onUpdateSessionNotes: (sessionId: string, notes: string) => void;
  onGeneratePostClassTask: (session: LiveSessionRecord) => void;
  onUpdateSessionAttendance?: (
    sessionId: string,
    attendance: Record<string, AttendanceStatus>,
    participationScore?: Record<string, number>,
  ) => void;
}

export function LiveClassroomView({
  currentUser,
  activeLanguage,
  classes,
  students,
  sessions,
  onCreateSession,
  onUpdateSessionNotes,
  onGeneratePostClassTask,
  onUpdateSessionAttendance,
}: LiveClassroomViewProps) {
  const isTeacher = currentUser.role === 'teacher';
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [notesDraftById, setNotesDraftById] = useState<Record<string, string>>({});
  const [attendanceDraftById, setAttendanceDraftById] = useState<
    Record<string, Record<string, AttendanceStatus>>
  >({});
  const [participationDraftById, setParticipationDraftById] = useState<
    Record<string, Record<string, number>>
  >({});

  const visibleSessions = sessions.filter((s) => {
    if (s.languageCode !== activeLanguage) return false;
    if (isTeacher) return true;
    return (
      (!s.studentId && !s.classId) ||
      s.studentId === currentUser.id ||
      (currentUser.classId && s.classId === currentUser.classId)
    );
  });

  const activeSession = visibleSessions.find((s) => s.id === activeRoomId) ?? null;

  const applySessionNotes = (sessionId: string, val: string) => {
    setNotesDraftById((prev) => ({ ...prev, [sessionId]: val }));
    onUpdateSessionNotes(sessionId, val);
  };

  return (
    <div data-testid="live-classroom-view" className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 p-6 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
          <Video className="h-3.5 w-3.5" />
          <span>Sala de Aula ao Vivo 2.0 · 1:1 &amp; Turmas</span>
        </span>
        <h1 className="mt-2 font-display text-2xl font-extrabold">
          Agenda VIP, Google Meet 1-Clique &amp; Ata Pós-Aula com IA
        </h1>
        <p className="mt-1 text-xs text-blue-100">
          Agende via Jitsi integrado, Google Meet ou MS Teams, gere eventos no Google Calendar, transcreva falas ao vivo e crie flashcards SM-2.
        </p>
      </div>

      <div data-testid="live-platform-guide">
        <GoogleMeetSetupGuide />
      </div>

      {isTeacher && (
        <LiveSessionSchedulerForm
          currentUser={currentUser}
          activeLanguage={activeLanguage}
          classes={classes}
          students={students}
          onCreateSession={onCreateSession}
        />
      )}

      {activeSession && (() => {
        const activeProvider: LiveProvider = activeSession.provider ?? 'jitsi';
        const activeUrl = resolveSessionMeetingUrl(activeSession);
        const providerInfo = PROVIDER_META[activeProvider];
        const currentAttendance =
          attendanceDraftById[activeSession.id] ?? activeSession.attendance ?? {};
        const currentParticipation =
          participationDraftById[activeSession.id] ??
          activeSession.participationScore ??
          {};

        const updateAttendance = (studentId: string, status: AttendanceStatus) => {
          const next = { ...currentAttendance, [studentId]: status };
          setAttendanceDraftById((prev) => ({ ...prev, [activeSession.id]: next }));
          onUpdateSessionAttendance?.(activeSession.id, next, currentParticipation);
        };

        const updateParticipation = (studentId: string, score: number) => {
          const next = { ...currentParticipation, [studentId]: score };
          setParticipationDraftById((prev) => ({ ...prev, [activeSession.id]: next }));
          onUpdateSessionAttendance?.(activeSession.id, currentAttendance, next);
        };

        return (
          <div className="space-y-4 rounded-3xl border border-blue-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                    {activeSession.title} · Sala Ao Vivo
                  </h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${providerInfo.badgeClass}`}>
                    {providerInfo.shortLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Professor: {activeSession.teacherName} · Duração: {activeSession.durationMin} min
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => downloadSessionIcs(activeSession)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>.ics</span>
                </button>
                <a
                  href={activeSession.calendarEventUrl || buildGoogleCalendarUrl(activeSession)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  {activeSession.calendarEventUrl ? (
                    <CalendarCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <CalendarPlus className="h-3.5 w-3.5" />
                  )}
                  <span>{activeSession.calendarEventUrl ? 'Ver Evento Calendar' : 'Google Calendar'}</span>
                </a>
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Abrir em nova aba</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveRoomId(null)}
                  className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Fechar sala
                </button>
              </div>
            </div>

            {activeProvider === 'jitsi' ? (
              <iframe
                title={activeSession.title}
                src={activeUrl}
                allow="camera; microphone; fullscreen; display-capture"
                className="h-[380px] w-full rounded-2xl border border-slate-200 bg-slate-950 dark:border-slate-700"
              />
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-800/60 dark:bg-blue-950/30">
                <div className="text-xs text-slate-700 dark:text-slate-200">
                  <p className="font-bold">Esta aula usa {providerInfo.shortLabel} (abertura externa).</p>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    Mantenha esta aba aberta para transcrever, fazer anotações ao vivo e registrar presença.
                  </p>
                </div>
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Abrir {providerInfo.shortLabel}</span>
                </a>
              </div>
            )}

            <LiveTranscriptPanel
              session={activeSession}
              isTeacher={isTeacher}
              onApplyNotes={(val) => applySessionNotes(activeSession.id, val)}
              onGeneratePostClassTask={onGeneratePostClassTask}
            />

            <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-100">
                Bloco de Notas ao Vivo da Aula (erros &amp; vocabulário)
              </label>
              <textarea
                rows={4}
                value={notesDraftById[activeSession.id] ?? activeSession.notes}
                onChange={(e) => applySessionNotes(activeSession.id, e.target.value)}
                placeholder="Anote frases corrigidas e palavras-chave durante a aula..."
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              {isTeacher && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onGeneratePostClassTask(activeSession)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Gerar Tarefa + Flashcards Pós-Aula com IA</span>
                  </button>
                </div>
              )}
            </div>

            {isTeacher && (
              <LiveAttendancePanel
                session={activeSession}
                students={students}
                attendance={currentAttendance}
                participation={currentParticipation}
                onUpdateAttendance={updateAttendance}
                onUpdateParticipation={updateParticipation}
              />
            )}
          </div>
        );
      })()}

      <div className="space-y-3">
        {visibleSessions.length === 0 ? (
          <EmptyStateCard
            icon={Video}
            title="Nenhuma aula ao vivo agendada"
            description="As sessões ao vivo com seu professor para este idioma aparecerão aqui com link direto da sala e notas pós-aula."
            testId="empty-live-sessions"
          />
        ) : (
          visibleSessions.map((sess) => {
            const sessProvider: LiveProvider = sess.provider ?? 'jitsi';
            const providerInfo = PROVIDER_META[sessProvider];
            const launchUrl = resolveSessionMeetingUrl(sess);
            return (
              <div
                key={sess.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {sess.title}
                    </p>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${providerInfo.badgeClass}`}>
                      {providerInfo.shortLabel}
                    </span>
                    {sess.calendarEventUrl && (
                      <a
                        href={sess.calendarEventUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 hover:underline dark:bg-emerald-950/60 dark:text-emerald-300"
                      >
                        <CalendarCheck className="h-3 w-3" />
                        <span>Evento Calendar</span>
                      </a>
                    )}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{sess.scheduledAt.replace('T', ' ')} · {sess.durationMin} min · Prof. {sess.teacherName}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid="export-ics-btn"
                    onClick={() => downloadSessionIcs(sess)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Baixar .ics</span>
                  </button>
                  <a
                    data-testid="open-gcal-btn"
                    href={sess.calendarEventUrl || buildGoogleCalendarUrl(sess)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    <span>Google Calendar</span>
                  </a>
                  {sessProvider === 'jitsi' ? (
                    <button
                      type="button"
                      onClick={() => setActiveRoomId(sess.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>Entrar na Sala</span>
                    </button>
                  ) : (
                    <>
                      <a
                        href={launchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Abrir {providerInfo.shortLabel}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveRoomId(sess.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                      >
                        <span>Notas</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
