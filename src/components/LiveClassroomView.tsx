/**
 * @file src/components/LiveClassroomView.tsx
 * @description Sala de Aulas ao Vivo multi-provedor (Jitsi, Google Meet e Microsoft Teams) com exportação .ics / Google Calendar, guia de uso, diário de presença e tarefas pós-aula.
 * @exports LiveClassroomView
 */
import { useState } from 'react';
import {
  Calendar,
  CalendarPlus,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Download,
  ExternalLink,
  HelpCircle,
  Plus,
  Sparkles,
  Video,
} from 'lucide-react';
import { EmptyStateCard } from './EmptyStateCard';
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
  { label: string; shortLabel: string; badgeClass: string }
> = {
  jitsi: {
    label: 'Jitsi Integrado — 1 clique, sem login',
    shortLabel: 'Jitsi',
    badgeClass:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  google_meet: {
    label: 'Google Meet',
    shortLabel: 'Google Meet',
    badgeClass:
      'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
  },
  ms_teams: {
    label: 'Microsoft Teams',
    shortLabel: 'Microsoft Teams',
    badgeClass:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  },
};

type AttendanceStatus = 'present' | 'absent' | 'late';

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
  const [title, setTitle] = useState('');
  const [scheduledAt, setScheduledAt] = useState('2026-11-28T19:00');
  const [durationMin, setDurationMin] = useState(50);
  const [targetType, setTargetType] = useState<'vip' | 'class'>('vip');
  const [targetId, setTargetId] = useState('');
  const [provider, setProvider] = useState<LiveProvider>('jitsi');
  const [meetingUrl, setMeetingUrl] = useState('');
  const [showGuide, setShowGuide] = useState(false);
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

  const handleSchedule = () => {
    if (!title.trim()) return;
    const slug = `FB-${activeLanguage}-${Date.now().toString(36)}`;
    onCreateSession({
      languageCode: activeLanguage,
      teacherId: currentUser.id,
      teacherName: currentUser.name,
      studentId: targetType === 'vip' && targetId ? targetId : undefined,
      classId: targetType === 'class' && targetId ? targetId : undefined,
      title: title.trim(),
      scheduledAt,
      durationMin,
      roomSlug: slug,
      provider,
      meetingUrl: meetingUrl.trim() || undefined,
      status: 'scheduled',
      notes: '',
    });
    setTitle('');
    setMeetingUrl('');
  };

  return (
    <div data-testid="live-classroom-view" className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <Video className="h-3.5 w-3.5" />
              <span>Sala de Aula ao Vivo 1:1 &amp; Turmas</span>
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold">
              Agenda VIP, Multi-Plataforma &amp; Tarefa Pós-Aula com IA
            </h1>
            <p className="mt-1 text-xs text-blue-100">
              Agende mentorias via Jitsi integrado, Google Meet ou Microsoft Teams, exporte para .ics / Google Calendar e gere flashcards SM-2 pós-aula.
            </p>
          </div>
        </div>
      </div>

      {/* Collapsible Platform Usage Guide */}
      <div
        data-testid="live-platform-guide"
        className="rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-700 dark:bg-slate-900"
      >
        <button
          type="button"
          onClick={() => setShowGuide((v) => !v)}
          className="flex w-full items-center justify-between gap-2 px-5 py-3.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800/70 rounded-2xl cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Como usar cada plataforma (Jitsi, Google Meet e Teams)</span>
          </span>
          {showGuide ? (
            <ChevronUp className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500 dark:text-slate-400" />
          )}
        </button>
        {showGuide && (
          <div className="grid grid-cols-1 gap-3 border-t border-slate-200 p-5 text-xs md:grid-cols-3 dark:border-slate-700">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-800/60 dark:bg-emerald-950/30">
              <p className="font-bold text-emerald-900 dark:text-emerald-300">
                1. Jitsi Integrado (Zero Setup)
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                Abre direto dentro do FluentBridge sem precisar de conta, download ou login. Ideal para aulas rápidas 1:1 e turmas com anotação ao vivo lado a lado.
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 dark:border-blue-800/60 dark:bg-blue-950/30">
              <p className="font-bold text-blue-900 dark:text-blue-300">
                2. Google Meet (Link + Agenda)
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                O professor cria a sala em <code className="font-mono">meet.google.com/new</code>, cola o link no agendamento e o aluno entra com 1 clique ou adiciona ao Google Calendar / .ics.
              </p>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3.5 dark:border-indigo-800/60 dark:bg-indigo-950/30">
              <p className="font-bold text-indigo-900 dark:text-indigo-300">
                3. Microsoft Teams (Escolas/Empresas)
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-300">
                Perfeito para escolas e turmas corporativas que já usam Microsoft 365. Cole o link da reunião do Teams e exporte o convite .ics para Outlook ou Google Calendar.
              </p>
            </div>
          </div>
        )}
      </div>

      {isTeacher && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <h2 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            <Plus className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Agendar Nova Aula ao Vivo</span>
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <input
              type="text"
              data-testid="live-session-title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Mentoria Speaking CELPIP"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 lg:col-span-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <select
              value={targetType}
              onChange={(e) => {
                setTargetType(e.target.value === 'class' ? 'class' : 'vip');
                setTargetId('');
              }}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="vip">Aluno VIP / Geral</option>
              <option value="class">Turma</option>
            </select>
            <select
              value={targetId}
              onChange={(e) => setTargetId(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="">Todos / Aberta</option>
              {targetType === 'vip'
                ? students.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))
                : classes.map((cl) => (
                    <option key={cl.id} value={cl.id}>
                      {cl.name}
                    </option>
                  ))}
            </select>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300">
                Plataforma de Vídeo
              </label>
              <select
                data-testid="live-provider-select"
                value={provider}
                onChange={(e) => setProvider(e.target.value as LiveProvider)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="jitsi">Jitsi Integrado — 1 clique, sem login</option>
                <option value="google_meet">Google Meet</option>
                <option value="ms_teams">Microsoft Teams</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                  Link da Reunião (opcional para Jitsi)
                </label>
                {provider === 'google_meet' && (
                  <a
                    href="https://meet.google.com/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Criar sala no Google Meet</span>
                  </a>
                )}
                {provider === 'ms_teams' && (
                  <a
                    href="https://teams.live.com/free"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Criar sala no MS Teams</span>
                  </a>
                )}
              </div>
              <input
                type="url"
                data-testid="live-meeting-url-input"
                value={meetingUrl}
                onChange={(e) => setMeetingUrl(e.target.value)}
                placeholder={
                  provider === 'google_meet'
                    ? 'https://meet.google.com/xxx-yyyy-zzz'
                    : provider === 'ms_teams'
                      ? 'https://teams.microsoft.com/l/meetup-join/...'
                      : 'Automático via Jitsi (ou cole um link personalizado)'
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>Duração (min):</span>
              <input
                type="number"
                min={15}
                max={180}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value) || 50)}
                className="w-20 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </label>
            <button
              type="button"
              data-testid="schedule-live-session-btn"
              onClick={handleSchedule}
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              Agendar Aula
            </button>
          </div>
        </div>
      )}

      {activeSession && (() => {
        const activeProvider: LiveProvider = activeSession.provider ?? 'jitsi';
        const activeUrl = resolveSessionMeetingUrl(activeSession);
        const providerInfo = PROVIDER_META[activeProvider];
        return (
        <div className="space-y-3 rounded-3xl border border-blue-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                  {activeSession.title} · Sala Ao Vivo
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${providerInfo.badgeClass}`}
                >
                  {providerInfo.shortLabel}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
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
                href={buildGoogleCalendarUrl(activeSession)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                <span>Google Calendar</span>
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
                <p className="font-bold">
                  Esta aula usa {providerInfo.shortLabel} (abertura externa).
                </p>
                <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                  Mantenha esta aba aberta para fazer anotações ao vivo e registrar presença.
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

          <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-100">
              Bloco de Notas ao Vivo da Aula (erros &amp; vocabulário)
            </label>
            <textarea
              rows={3}
              value={notesDraftById[activeSession.id] ?? activeSession.notes}
              onChange={(e) => {
                const val = e.target.value;
                setNotesDraftById((prev) => ({ ...prev, [activeSession.id]: val }));
                onUpdateSessionNotes(activeSession.id, val);
              }}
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

          {isTeacher && (() => {
            const sessionStudents = activeSession.studentId
              ? students.filter((st) => st.id === activeSession.studentId)
              : activeSession.classId
                ? students.filter((st) => st.classId === activeSession.classId)
                : students;
            const currentAttendance =
              attendanceDraftById[activeSession.id] ?? activeSession.attendance ?? {};
            const currentParticipation =
              participationDraftById[activeSession.id] ??
              activeSession.participationScore ??
              {};

            const updateAttendance = (
              studentId: string,
              status: AttendanceStatus,
            ) => {
              const nextAttendance = { ...currentAttendance, [studentId]: status };
              setAttendanceDraftById((prev) => ({
                ...prev,
                [activeSession.id]: nextAttendance,
              }));
              onUpdateSessionAttendance?.(
                activeSession.id,
                nextAttendance,
                currentParticipation,
              );
            };

            const updateParticipation = (studentId: string, score: number) => {
              const nextScore = { ...currentParticipation, [studentId]: score };
              setParticipationDraftById((prev) => ({
                ...prev,
                [activeSession.id]: nextScore,
              }));
              onUpdateSessionAttendance?.(
                activeSession.id,
                currentAttendance,
                nextScore,
              );
            };

            const handleExportAttendanceCsv = () => {
              const statusLabel = (s?: AttendanceStatus) =>
                s === 'present' ? 'Presente' : s === 'late' ? 'Atraso' : s === 'absent' ? 'Falta' : 'Não marcado';
              const header = 'Sessao,Data,Aluno,Email,Presenca,Participacao';
              const rows = sessionStudents.map((st) =>
                [
                  `"${activeSession.title.replace(/"/g, '""')}"`,
                  `"${activeSession.scheduledAt}"`,
                  `"${st.name.replace(/"/g, '""')}"`,
                  `"${st.email}"`,
                  `"${statusLabel(currentAttendance[st.id])}"`,
                  currentParticipation[st.id] ?? '',
                ].join(','),
              );
              const blob = new Blob([[header, ...rows].join('\n')], {
                type: 'text/csv;charset=utf-8',
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `presenca-${activeSession.roomSlug}.csv`;
              a.click();
              URL.revokeObjectURL(url);
            };

            return (
              <div
                data-testid="live-session-attendance-panel"
                className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
                    <ClipboardList className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span>Diário de Classe &amp; Lista de Presença</span>
                  </h4>
                  <button
                    type="button"
                    onClick={handleExportAttendanceCsv}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Exportar Presença CSV</span>
                  </button>
                </div>

                {sessionStudents.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Nenhum aluno vinculado a esta sessão.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {sessionStudents.map((st) => {
                      const stStatus = currentAttendance[st.id];
                      const stScore = currentParticipation[st.id] ?? 0;
                      return (
                        <div
                          key={st.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
                        >
                          <div>
                            <p className="font-bold text-slate-900 dark:text-slate-100">{st.name}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">{st.email}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                              {(
                                [
                                  ['present', 'Presente'],
                                  ['late', 'Atraso'],
                                  ['absent', 'Falta'],
                                ] as const
                              ).map(([val, label]) => (
                                <button
                                  key={val}
                                  type="button"
                                  onClick={() => updateAttendance(st.id, val)}
                                  className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                    stStatus === val
                                      ? val === 'present'
                                        ? 'bg-emerald-600 text-white'
                                        : val === 'late'
                                          ? 'bg-amber-500 text-white'
                                          : 'bg-rose-600 text-white'
                                      : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                                  }`}
                                >
                                  {label}
                                </button>
                              ))}
                            </div>
                            <div className="flex items-center gap-1" aria-label={`Participação de ${st.name}`}>
                              {[1, 2, 3, 4, 5].map((n) => (
                                <button
                                  key={n}
                                  type="button"
                                  onClick={() => updateParticipation(st.id, n)}
                                  className={`h-6 w-6 rounded-md font-mono text-[11px] font-bold cursor-pointer ${
                                    stScore === n
                                      ? 'bg-indigo-600 text-white'
                                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                                  }`}
                                >
                                  {n}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })()}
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
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${providerInfo.badgeClass}`}
                  >
                    {providerInfo.shortLabel}
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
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
                  href={buildGoogleCalendarUrl(sess)}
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
