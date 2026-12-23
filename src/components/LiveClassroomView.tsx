/**
 * @file src/components/LiveClassroomView.tsx
 * @description Sala de Aulas ao Vivo 3.0 multi-provedor (Jitsi, Google Meet 1-clique e MS Teams) com Sala Fixa Centralizada, materialização de agenda 14 dias, lousa interativa, lembretes WhatsApp, Outlook/Google Calendar e diário de presença automático.
 * @exports LiveClassroomView
 */
import { lazy, Suspense, useState } from 'react';
import {
  Calendar,
  CalendarCheck,
  CalendarClock,
  CalendarPlus,
  Download,
  ExternalLink,
  MessageCircle,
  Pencil,
  Sparkles,
  Trash2,
  Video,
} from 'lucide-react';
import { ConfirmDialog } from './ConfirmDialog';
import { EmptyStateCard } from './EmptyStateCard';
import { GoogleMeetSetupGuide } from './live/GoogleMeetSetupGuide';
import {
  LiveAttendancePanel,
  suggestAttendanceFromDuration,
  type AttendanceStatus,
} from './live/LiveAttendancePanel';
import { LiveSessionSchedulerForm } from './live/LiveSessionSchedulerForm';
import { LiveTranscriptPanel } from './live/LiveTranscriptPanel';
import { StudentScheduleModal } from './teacher/StudentScheduleModal';
import {
  buildGoogleCalendarUrl,
  buildOutlookCalendarUrl,
  downloadSessionIcs,
  resolveSessionMeetingUrl,
} from '../utils/calendarExport';
import { buildWhatsAppReminderUrl } from '../utils/liveReminderEngine';
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { fetchWorkerWithAuth } from '../utils/workerApiClient';
import {
  canManageClassSchedule,
  canManageLiveSession,
  canManageStudentSchedule,
  formatRecurringSchedulePt,
  getNextSlotOccurrence,
  materializeUpcomingSessions,
} from '../utils/recurringScheduleEngine';
import type {
  ClassGroup,
  FixedLiveClassroomConfig,
  LanguageCode,
  LiveSessionRecord,
  RecurringClassSlot,
  UserProfile,
} from '../types/learning';

type LiveProvider = NonNullable<LiveSessionRecord['provider']>;

const LiveWhiteboardPanel = lazy(() =>
  import('./live/LiveWhiteboardPanel').then((mod) => ({
    default: mod.LiveWhiteboardPanel,
  })),
);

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
  onRescheduleSession?: (
    sessionId: string,
    patch: {
      scheduledAt: string;
      durationMin: number;
      title?: string;
      provider?: LiveSessionRecord['provider'];
      meetingUrl?: string;
      rescheduleReason?: string;
    },
  ) => void;
  onDeleteSession?: (sessionId: string) => void;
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
  onUpdateSessionNotes: (sessionId: string, notes: string) => void;
  onGeneratePostClassTask: (session: LiveSessionRecord) => void;
  onUpdateSessionAttendance?: (
    sessionId: string,
    attendance: Record<string, AttendanceStatus>,
    participationScore?: Record<string, number>,
  ) => void;
  onUpdateGoogleCalendarLink?: (connected: boolean, email?: string) => void;
}

export function LiveClassroomView({
  currentUser,
  activeLanguage,
  classes,
  students,
  sessions,
  onCreateSession,
  onRescheduleSession,
  onDeleteSession,
  onUpdateStudentSchedule,
  onUpdateClassSchedule,
  onUpdateSessionNotes,
  onGeneratePostClassTask,
  onUpdateSessionAttendance,
  onUpdateGoogleCalendarLink,
}: LiveClassroomViewProps) {
  const isTeacher = currentUser.role === 'teacher';
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [joinedAtByRoomId, setJoinedAtByRoomId] = useState<Record<string, number>>({});
  const [fixedRoomJoinedAt, setFixedRoomJoinedAt] = useState<number | null>(null);
  const [materializeFeedback, setMaterializeFeedback] = useState<string | null>(null);
  const [activeFixedJitsi, setActiveFixedJitsi] = useState<{
    label: string;
    url: string;
  } | null>(null);
  const [notesDraftById, setNotesDraftById] = useState<Record<string, string>>({});
  const [attendanceDraftById, setAttendanceDraftById] = useState<
    Record<string, Record<string, AttendanceStatus>>
  >({});
  const [participationDraftById, setParticipationDraftById] = useState<
    Record<string, Record<string, number>>
  >({});

  // Reschedule & Delete state
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [rescheduleDuration, setRescheduleDuration] = useState(50);
  const [rescheduleUrl, setRescheduleUrl] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');
  const [pendingDeleteSession, setPendingDeleteSession] =
    useState<LiveSessionRecord | null>(null);

  // Quick schedule editor from Live Classroom
  const [scheduleTarget, setScheduleTarget] = useState<
    | { type: 'student'; student: UserProfile }
    | { type: 'class'; cls: ClassGroup }
    | null
  >(null);
  const [gcalSyncBusy, setGcalSyncBusy] = useState(false);
  const [gcalSyncFeedback, setGcalSyncFeedback] = useState<string | null>(null);
  const [gcalEvents, setGcalEvents] = useState<
    Array<{ id?: string; summary?: string; start?: string; meetUrl?: string }>
  >([]);

  const handleSyncGoogleCalendarEvents = async () => {
    const apiBase = DEFAULT_BACKEND_API_URL.replace(/\/+$/, '');
    if (!apiBase) {
      setGcalSyncFeedback('Backend API não configurado para consultar Google Calendar.');
      return;
    }
    setGcalSyncBusy(true);
    setGcalSyncFeedback(null);
    try {
      // GET apenas lista os próximos eventos (nunca cria); criar é POST /create-event.
      const res = await fetchWorkerWithAuth(`${apiBase}/api/google-meet/events`, {
        method: 'GET',
      });
      if (!res) {
        setGcalSyncFeedback('Sessão de nuvem expirada.');
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        connected?: boolean;
        events?: Array<{ id?: string; summary?: string; start?: string; meetUrl?: string }>;
        error?: string;
      };
      if (res.ok && data.ok) {
        const list = Array.isArray(data.events) ? data.events : [];
        setGcalEvents(list);
        setGcalSyncFeedback(
          list.length > 0
            ? `${list.length} evento(s) sincronizado(s) do Google Calendar.`
            : data.connected === false
              ? 'Conta Google Calendar não conectada neste ambiente.'
              : 'Nenhum evento futuro encontrado no Google Calendar.',
        );
      } else {
        setGcalEvents([]);
        setGcalSyncFeedback(data.error || `Falha ao consultar Google Calendar (HTTP ${res.status}).`);
      }
    } catch {
      setGcalEvents([]);
      setGcalSyncFeedback('Não foi possível consultar o Google Calendar agora.');
    } finally {
      setGcalSyncBusy(false);
    }
  };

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

  const enterLiveSessionRoom = (sessionId: string) => {
    setActiveRoomId(sessionId);
    setJoinedAtByRoomId((prev) => ({
      ...prev,
      [sessionId]: prev[sessionId] ?? Date.now(),
    }));
  };

  const handleMaterialize14Days = () => {
    const upcoming = materializeUpcomingSessions({
      users: [currentUser, ...students],
      classes,
      existingSessions: sessions,
      activeLanguage,
      teacherFallbackName: currentUser.teacherDisplayName || currentUser.name,
    });
    for (const item of upcoming) {
      const { id: _id, createdAt: _createdAt, ...payload } = item;
      onCreateSession(payload);
    }
    setMaterializeFeedback(
      upcoming.length > 0
        ? `${upcoming.length} aula(s) materializada(s) para os próximos 14 dias.`
        : 'Todas as aulas dos próximos 14 dias já estão agendadas.',
    );
  };

  // Fixed room cards visible to current user
  const myClass = currentUser.classId
    ? classes.find((c) => c.id === currentUser.classId)
    : undefined;

  const fixedItems: Array<{
    key: string;
    ownerType: 'student' | 'class';
    ownerId: string;
    label: string;
    slots?: RecurringClassSlot[];
    fixed?: FixedLiveClassroomConfig;
    student?: UserProfile;
    cls?: ClassGroup;
  }> = [];

  if (!isTeacher) {
    if (currentUser.fixedClassroom?.meetingUrl || (currentUser.recurringSchedule?.length ?? 0) > 0) {
      fixedItems.push({
        key: `stu-${currentUser.id}`,
        ownerType: 'student',
        ownerId: currentUser.id,
        label: `Minha Sala Fixa VIP · ${currentUser.name}`,
        slots: currentUser.recurringSchedule,
        fixed: currentUser.fixedClassroom,
        student: currentUser,
      });
    }
    if (myClass && (myClass.fixedClassroom?.meetingUrl || (myClass.recurringSchedule?.length ?? 0) > 0)) {
      fixedItems.push({
        key: `cls-${myClass.id}`,
        ownerType: 'class',
        ownerId: myClass.id,
        label: `Sala Fixa da Turma · ${myClass.name}`,
        slots: myClass.recurringSchedule,
        fixed: myClass.fixedClassroom,
        cls: myClass,
      });
    }
  } else {
    for (const cls of classes) {
      if (!canManageClassSchedule(currentUser, cls)) continue;
      if (cls.fixedClassroom?.meetingUrl || (cls.recurringSchedule?.length ?? 0) > 0) {
        fixedItems.push({
          key: `cls-${cls.id}`,
          ownerType: 'class',
          ownerId: cls.id,
          label: `Turma: ${cls.name}`,
          slots: cls.recurringSchedule,
          fixed: cls.fixedClassroom,
          cls,
        });
      }
    }
    for (const stu of students) {
      if (!canManageStudentSchedule(currentUser, stu, classes)) continue;
      if (stu.fixedClassroom?.meetingUrl || (stu.recurringSchedule?.length ?? 0) > 0) {
        fixedItems.push({
          key: `stu-${stu.id}`,
          ownerType: 'student',
          ownerId: stu.id,
          label: `VIP: ${stu.name}`,
          slots: stu.recurringSchedule,
          fixed: stu.fixedClassroom,
          student: stu,
        });
      }
    }
  }

  const openRescheduleForm = (sess: LiveSessionRecord) => {
    setRescheduleId(sess.id);
    setRescheduleDate(sess.scheduledAt);
    setRescheduleDuration(sess.durationMin);
    setRescheduleUrl(sess.meetingUrl ?? '');
    setRescheduleReason(sess.rescheduleReason ?? '');
  };

  return (
    <div data-testid="live-classroom-view" className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 p-6 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
          <Video className="h-3.5 w-3.5" />
          <span>Sala de Aula ao Vivo 2.5 · Sala Fixa &amp; Agenda</span>
        </span>
        <h1 className="mt-2 font-display text-2xl font-extrabold">
          Sala Fixa Centralizada, Reagendamento &amp; Ata Pós-Aula
        </h1>
        <p className="mt-1 text-xs text-blue-100">
          Entre com 1 clique no link fixo do aluno/turma nos dias combinados ou gerencie sessões avulsas, reagendamentos, exclusões e presença.
        </p>
      </div>

      {/* Centralized Fixed Classroom Hub */}
      <div
        data-testid="fixed-classroom-hub"
        className="rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 p-5 shadow-2xs dark:border-blue-900/60 dark:from-blue-950/30 dark:to-indigo-950/30"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
              <CalendarClock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Salas Fixas &amp; Horários Semanais</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isTeacher
                ? 'Centralize o link permanente de cada aluno VIP ou turma para acesso direto no dia e horário da aula.'
                : 'No dia e horário da sua aula, clique abaixo para acessar diretamente sua sala fixa.'}
            </p>
          </div>
          {isTeacher && (onUpdateClassSchedule || onUpdateStudentSchedule) && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                data-testid="materialize-sessions-btn"
                onClick={handleMaterialize14Days}
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 cursor-pointer"
              >
                Materializar 14 dias
              </button>
              {classes[0] && onUpdateClassSchedule && (
                <button
                  type="button"
                  data-testid="live-quick-config-class-btn"
                  onClick={() => setScheduleTarget({ type: 'class', cls: classes[0] })}
                  className="rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300 cursor-pointer"
                >
                  Configurar Sala de Turma
                </button>
              )}
              {students[0] && onUpdateStudentSchedule && (
                <button
                  type="button"
                  data-testid="live-quick-config-student-btn"
                  onClick={() => setScheduleTarget({ type: 'student', student: students[0] })}
                  className="rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300 cursor-pointer"
                >
                  Configurar Sala de Aluno
                </button>
              )}
            </div>
          )}
        </div>

        {materializeFeedback && (
          <p
            data-testid="materialize-feedback"
            className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            {materializeFeedback}
          </p>
        )}

        {isTeacher && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="sync-google-calendar-events-btn"
              disabled={gcalSyncBusy}
              onClick={() => void handleSyncGoogleCalendarEvents()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50 disabled:opacity-50 cursor-pointer dark:border-blue-800 dark:bg-slate-900 dark:text-blue-300"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>{gcalSyncBusy ? 'Sincronizando...' : 'Sincronizar eventos Google Calendar'}</span>
            </button>
          </div>
        )}

        {gcalSyncFeedback && (
          <div
            data-testid="google-calendar-events-preview"
            className="mt-2 rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs text-blue-950 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-100"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">{gcalSyncFeedback}</span>
              <button
                type="button"
                onClick={() => {
                  setGcalSyncFeedback(null);
                  setGcalEvents([]);
                }}
                className="text-[11px] font-bold underline cursor-pointer"
              >
                Fechar
              </button>
            </div>
            {gcalEvents.length > 0 && (
              <ul className="mt-1.5 space-y-1 text-[11px]">
                {gcalEvents.slice(0, 5).map((ev, i) => (
                  <li key={ev.id ?? `${ev.summary}-${i}`} className="flex flex-wrap items-center justify-between gap-2">
                    <span>{ev.summary ?? 'Evento sem título'}</span>
                    {ev.start && <span className="font-mono opacity-80">{ev.start.slice(0, 16).replace('T', ' ')}</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {fixedItems.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-blue-200 bg-white/70 px-4 py-3 text-xs text-slate-600 dark:border-blue-800 dark:bg-slate-900/50 dark:text-slate-300">
            {isTeacher
              ? 'Nenhuma sala fixa configurada ainda. Use "Horários & Sala" em Turmas/Alunos ou os botões acima para vincular dias, horários e link permanente.'
              : 'Seu professor ainda não definiu uma sala fixa semanal. Você ainda pode acessar qualquer aula agendada na lista abaixo.'}
          </p>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {fixedItems.map((item) => {
              const nextOcc = getNextSlotOccurrence(item.slots);
              const prov: LiveProvider = item.fixed?.provider ?? 'jitsi';
              const provMeta = PROVIDER_META[prov];
              return (
                <div
                  key={item.key}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-200/80 bg-white p-4 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {item.label}
                      </span>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${provMeta.badgeClass}`}>
                        {provMeta.shortLabel} (Fixo)
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {formatRecurringSchedulePt(item.slots)}
                    </p>
                    {nextOcc && (
                      <p
                        className={`mt-1 text-[11px] font-bold ${
                          nextOcc.isLiveNow
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-blue-700 dark:text-blue-300'
                        }`}
                      >
                        {nextOcc.isLiveNow ? '🟢 ' : '🕒 Próxima aula: '}
                        {nextOcc.labelPt}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {item.fixed?.meetingUrl && (
                      prov === 'jitsi' ? (
                        <button
                          type="button"
                          data-testid="enter-fixed-room-btn"
                          onClick={() => {
                            setFixedRoomJoinedAt(Date.now());
                            setActiveFixedJitsi({
                              label: item.label,
                              url: item.fixed!.meetingUrl,
                            });
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
                        >
                          <Video className="h-3.5 w-3.5" />
                          <span>Entrar na Sala Fixa</span>
                        </button>
                      ) : (
                        <a
                          data-testid="enter-fixed-room-btn"
                          href={item.fixed.meetingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setFixedRoomJoinedAt(Date.now())}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Entrar na Sala Fixa</span>
                        </a>
                      )
                    )}
                    {isTeacher && (
                      <button
                        type="button"
                        onClick={() => {
                          if (item.ownerType === 'class' && item.cls) {
                            setScheduleTarget({ type: 'class', cls: item.cls });
                          } else if (item.student) {
                            setScheduleTarget({ type: 'student', student: item.student });
                          }
                        }}
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                      >
                        Editar Horário
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {activeFixedJitsi && (
        <div className="space-y-3 rounded-3xl border border-blue-200 bg-white p-5 shadow-md dark:border-blue-900 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
              {activeFixedJitsi.label} (Sala Fixa Jitsi)
            </h2>
            <button
              type="button"
              onClick={() => setActiveFixedJitsi(null)}
              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Fechar Sala Fixa
            </button>
          </div>
          <iframe
            title={`Sala Fixa — ${activeFixedJitsi.label}`}
            src={activeFixedJitsi.url}
            allow="camera; microphone; fullscreen; display-capture"
            className="h-[460px] w-full rounded-2xl border border-slate-200 dark:border-slate-700"
          />
        </div>
      )}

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
          onUpdateGoogleCalendarLink={onUpdateGoogleCalendarLink}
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

        const joinedAtMs = joinedAtByRoomId[activeSession.id] ?? fixedRoomJoinedAt ?? null;
        const elapsedMinutes = joinedAtMs
          ? Math.max(1, Math.round((Date.now() - joinedAtMs) / 60_000))
          : 0;
        const sessionStudents = activeSession.studentId
          ? students.filter((st) => st.id === activeSession.studentId)
          : activeSession.classId
            ? students.filter((st) => st.classId === activeSession.classId)
            : students;
        const suggestedMinutesByStudent: Record<string, number> = {};
        for (const st of sessionStudents) {
          if (joinedAtMs) {
            suggestedMinutesByStudent[st.id] = elapsedMinutes;
          }
        }
        const handleApplyAutoAttendance = () => {
          const next: Record<string, AttendanceStatus> = { ...currentAttendance };
          for (const st of sessionStudents) {
            const mins = suggestedMinutesByStudent[st.id] ?? 0;
            next[st.id] = suggestAttendanceFromDuration(mins, activeSession.durationMin);
          }
          setAttendanceDraftById((prev) => ({ ...prev, [activeSession.id]: next }));
          onUpdateSessionAttendance?.(activeSession.id, next, currentParticipation);
        };

        return (
          <div className="space-y-4 rounded-3xl border border-blue-200 bg-white p-5 shadow-md dark:border-blue-900/60 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {activeSession.title}
                </h2>
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${providerInfo.badgeClass}`}>
                  {providerInfo.shortLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveRoomId(null)}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                Fechar Sala
              </button>
            </div>

            {activeProvider === 'jitsi' ? (
              <iframe
                title={`Sala ao vivo — ${activeSession.title}`}
                src={activeUrl}
                allow="camera; microphone; fullscreen; display-capture"
                className="h-[460px] w-full rounded-2xl border border-slate-200 dark:border-slate-700"
              />
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Reunião externa configurada ({providerInfo.shortLabel})
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    Abra o link abaixo na aba dedicada e mantenha esta tela aberta para notas, transcrição e presença.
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

            <Suspense
              fallback={
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                  Carregando lousa interativa...
                </div>
              }
            >
              <LiveWhiteboardPanel
                onAppendNotes={(text) => {
                  const existingNotes =
                    notesDraftById[activeSession.id] ?? activeSession.notes ?? '';
                  const combined = existingNotes
                    ? `${existingNotes}\n${text}`
                    : text;
                  applySessionNotes(activeSession.id, combined);
                }}
              />
            </Suspense>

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
                suggestedMinutesByStudent={
                  Object.keys(suggestedMinutesByStudent).length > 0
                    ? suggestedMinutesByStudent
                    : undefined
                }
                onApplyAutoAttendance={handleApplyAutoAttendance}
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
            const canManage = canManageLiveSession(currentUser, sess);
            const isRescheduling = rescheduleId === sess.id;

            return (
              <div
                key={sess.id}
                data-testid={`live-session-card-${sess.id}`}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                        {sess.title}
                      </p>
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${providerInfo.badgeClass}`}>
                        {providerInfo.shortLabel}
                      </span>
                      {sess.rescheduledAt && (
                        <span
                          data-testid="session-rescheduled-badge"
                          title={
                            sess.previousScheduledAt
                              ? `Anterior: ${sess.previousScheduledAt.replace('T', ' ')}`
                              : undefined
                          }
                          className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                        >
                          Reagendada
                        </span>
                      )}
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
                      <span>
                        {sess.scheduledAt.replace('T', ' ')} · {sess.durationMin} min · Prof. {sess.teacherName}
                      </span>
                    </p>
                    {sess.rescheduleReason && (
                      <p className="mt-0.5 text-[11px] text-amber-700 dark:text-amber-300">
                        Motivo do reagendamento: {sess.rescheduleReason}
                      </p>
                    )}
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
                    <a
                      data-testid="open-outlook-btn"
                      href={buildOutlookCalendarUrl(sess)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" />
                      <span>Outlook</span>
                    </a>
                    <a
                      data-testid="whatsapp-reminder-btn"
                      href={buildWhatsAppReminderUrl(sess)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    {canManage && onRescheduleSession && (
                      <button
                        type="button"
                        data-testid="reschedule-session-btn"
                        onClick={() =>
                          isRescheduling ? setRescheduleId(null) : openRescheduleForm(sess)
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Reagendar</span>
                      </button>
                    )}

                    {canManage && onDeleteSession && (
                      <button
                        type="button"
                        data-testid="delete-session-btn"
                        onClick={() => setPendingDeleteSession(sess)}
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Excluir</span>
                      </button>
                    )}

                    {sessProvider === 'jitsi' ? (
                      <button
                        type="button"
                        onClick={() => enterLiveSessionRoom(sess.id)}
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
                          onClick={() => enterLiveSessionRoom(sess.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Abrir {providerInfo.shortLabel}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => enterLiveSessionRoom(sess.id)}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                        >
                          <span>Notas</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {isRescheduling && onRescheduleSession && (
                  <div
                    data-testid="reschedule-session-form"
                    className="grid grid-cols-1 gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 p-3 sm:grid-cols-4 dark:border-amber-800 dark:bg-amber-950/30"
                  >
                    <input
                      type="datetime-local"
                      data-testid="reschedule-date-input"
                      value={rescheduleDate}
                      onChange={(e) => setRescheduleDate(e.target.value)}
                      className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-amber-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    <input
                      type="number"
                      min={15}
                      max={180}
                      value={rescheduleDuration}
                      onChange={(e) => setRescheduleDuration(Number(e.target.value) || 50)}
                      aria-label="Nova duração em minutos"
                      className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-amber-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    <input
                      type="text"
                      value={rescheduleReason}
                      onChange={(e) => setRescheduleReason(e.target.value)}
                      placeholder="Motivo (opcional)"
                      className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-amber-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        data-testid="confirm-reschedule-btn"
                        onClick={() => {
                          onRescheduleSession(sess.id, {
                            scheduledAt: rescheduleDate,
                            durationMin: rescheduleDuration,
                            meetingUrl: rescheduleUrl || undefined,
                            rescheduleReason,
                          });
                          setRescheduleId(null);
                        }}
                        className="flex-1 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer"
                      >
                        Salvar
                      </button>
                      <button
                        type="button"
                        onClick={() => setRescheduleId(null)}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {pendingDeleteSession && onDeleteSession && (
        <ConfirmDialog
          open
          title="Excluir aula agendada?"
          description={`Tem certeza que deseja excluir "${pendingDeleteSession.title}" (${pendingDeleteSession.scheduledAt.replace('T', ' ')})?`}
          confirmLabel="Excluir aula"
          tone="danger"
          onConfirm={() => {
            onDeleteSession(pendingDeleteSession.id);
            if (activeRoomId === pendingDeleteSession.id) {
              setActiveRoomId(null);
            }
            setPendingDeleteSession(null);
          }}
          onCancel={() => setPendingDeleteSession(null)}
        />
      )}

      {scheduleTarget && (
        <StudentScheduleModal
          ownerType={scheduleTarget.type}
          ownerId={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.id
              : scheduleTarget.student.id
          }
          ownerLabel={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.name
              : scheduleTarget.student.name
          }
          schoolId={currentUser.schoolId}
          defaultLanguage={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.languageCode ?? activeLanguage
              : scheduleTarget.student.activeLanguage ?? activeLanguage
          }
          initialSchedule={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.recurringSchedule
              : scheduleTarget.student.recurringSchedule
          }
          initialFixedClassroom={
            scheduleTarget.type === 'class'
              ? scheduleTarget.cls.fixedClassroom
              : scheduleTarget.student.fixedClassroom
          }
          onSave={(payload) => {
            if (scheduleTarget.type === 'class') {
              onUpdateClassSchedule?.(scheduleTarget.cls.id, payload);
            } else {
              onUpdateStudentSchedule?.(scheduleTarget.student.id, payload);
            }
          }}
          onClose={() => setScheduleTarget(null)}
        />
      )}
    </div>
  );
}
