/**
 * @file src/components/teacher/StudentScheduleModal.tsx
 * @description Modal de edição da agenda semanal recorrente (dias/horários fixos) e sala fixa permanente (Jitsi, Google Meet ou MS Teams) para aluno VIP ou turma.
 * @exports StudentScheduleModal
 */
import { useState } from 'react';
import { CalendarClock, Link2, Plus, Sparkles, Trash2, Video, X } from 'lucide-react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import { LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import type {
  DayOfWeekKey,
  FixedLiveClassroomConfig,
  LanguageCode,
  RecurringClassSlot,
} from '../../types/learning';
import {
  buildDefaultFixedJitsiRoom,
  DAYS_OF_WEEK_META,
  sortRecurringSlots,
} from '../../utils/recurringScheduleEngine';

interface StudentScheduleModalProps {
  ownerType: 'student' | 'class';
  ownerId: string;
  ownerLabel: string;
  schoolId?: string;
  defaultLanguage?: LanguageCode;
  initialSchedule?: RecurringClassSlot[];
  initialFixedClassroom?: FixedLiveClassroomConfig;
  onSave: (payload: {
    recurringSchedule: RecurringClassSlot[];
    fixedClassroom?: FixedLiveClassroomConfig;
  }) => void;
  onClose: () => void;
}

export function StudentScheduleModal({
  ownerType,
  ownerId,
  ownerLabel,
  schoolId,
  defaultLanguage = 'en',
  initialSchedule = [],
  initialFixedClassroom,
  onSave,
  onClose,
}: StudentScheduleModalProps) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open: true, onClose });
  const [slots, setSlots] = useState<RecurringClassSlot[]>(() =>
    sortRecurringSlots(initialSchedule),
  );
  const [dayOfWeek, setDayOfWeek] = useState<DayOfWeekKey>('mon');
  const [startTime, setStartTime] = useState('19:00');
  const [durationMin, setDurationMin] = useState(50);
  const [slotLang, setSlotLang] = useState<LanguageCode>(defaultLanguage);

  const [provider, setProvider] = useState<FixedLiveClassroomConfig['provider']>(
    initialFixedClassroom?.provider ?? 'jitsi',
  );
  const [meetingUrl, setMeetingUrl] = useState(
    initialFixedClassroom?.meetingUrl ?? '',
  );
  const [roomSlug, setRoomSlug] = useState(
    initialFixedClassroom?.roomSlug ?? '',
  );

  const handleAddSlot = () => {
    const newSlot: RecurringClassSlot = {
      id: `slot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      dayOfWeek,
      startTime: startTime || '19:00',
      durationMin: Math.max(15, Math.min(180, Number(durationMin) || 50)),
      languageCode: slotLang,
    };
    setSlots((prev) => sortRecurringSlots([...prev, newSlot]));
  };

  const handleRemoveSlot = (slotId: string) => {
    setSlots((prev) => prev.filter((s) => s.id !== slotId));
  };

  const handleGenerateFixedJitsi = () => {
    const generated = buildDefaultFixedJitsiRoom(
      ownerType,
      ownerId,
      ownerLabel,
      schoolId,
    );
    setProvider('jitsi');
    setMeetingUrl(generated.meetingUrl);
    setRoomSlug(generated.roomSlug ?? '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = meetingUrl.trim();
    const fixedClassroom: FixedLiveClassroomConfig | undefined = trimmedUrl
      ? {
          provider,
          meetingUrl: trimmedUrl,
          roomSlug:
            provider === 'jitsi'
              ? roomSlug.trim() ||
                trimmedUrl.replace(/^https?:\/\/meet\.jit\.si\//i, '')
              : undefined,
          updatedAt: new Date().toISOString(),
        }
      : undefined;

    onSave({
      recurringSchedule: sortRecurringSlots(slots),
      fixedClassroom,
    });
    onClose();
  };

  return (
    <div
      data-testid="schedule-editor-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label="Editar agenda fixa"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
              <CalendarClock className="h-3.5 w-3.5" />
              <span>
                {ownerType === 'student' ? 'Agenda Fixa · Aluno VIP' : 'Agenda Fixa · Turma'}
              </span>
            </span>
            <h2 className="mt-1.5 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {ownerLabel}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Defina os dias/horários semanais e o link permanente da sala ao vivo.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar editor de agenda"
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Weekly Recurring Slots */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
            <h3 className="text-xs font-extrabold tracking-wide text-slate-800 uppercase dark:text-slate-100">
              1. Dias e Horários Semanais
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <select
                value={dayOfWeek}
                onChange={(e) => setDayOfWeek(e.target.value as DayOfWeekKey)}
                aria-label="Dia da semana"
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                {DAYS_OF_WEEK_META.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.fullPt}
                  </option>
                ))}
              </select>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                aria-label="Horário de início"
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              />
              <select
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
                aria-label="Duração em minutos"
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                {[30, 45, 50, 60, 90].map((m) => (
                  <option key={m} value={m}>
                    {m} min
                  </option>
                ))}
              </select>
              <select
                value={slotLang}
                onChange={(e) => setSlotLang(e.target.value as LanguageCode)}
                aria-label="Idioma da aula"
                className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                {LANGUAGE_COURSES_META.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.namePt}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              data-testid="schedule-add-slot-btn"
              onClick={handleAddSlot}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Adicionar horário</span>
            </button>

            {slots.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nenhum horário semanal adicionado ainda.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2 pt-1">
                {slots.map((slot) => {
                  const dayMeta = DAYS_OF_WEEK_META.find(
                    (d) => d.key === slot.dayOfWeek,
                  );
                  return (
                    <span
                      key={slot.id}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
                    >
                      <span>
                        {dayMeta?.shortPt ?? slot.dayOfWeek} · {slot.startTime} ({slot.durationMin}m)
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(slot.id)}
                        aria-label="Remover horário"
                        className="rounded p-0.5 text-blue-600 hover:bg-blue-100 dark:text-blue-300 dark:hover:bg-blue-900 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Fixed Permanent Link */}
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-slate-800 uppercase dark:text-slate-100">
                <Video className="h-3.5 w-3.5 text-blue-600" />
                <span>2. Link Fixo Permanente da Sala</span>
              </h3>
              <button
                type="button"
                data-testid="schedule-gen-fixed-jitsi-btn"
                onClick={handleGenerateFixedJitsi}
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 cursor-pointer"
              >
                <Sparkles className="h-3 w-3" />
                <span>Gerar Sala Fixa Jitsi</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <select
                value={provider}
                onChange={(e) =>
                  setProvider(
                    e.target.value as FixedLiveClassroomConfig['provider'],
                  )
                }
                aria-label="Provedor da sala fixa"
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="jitsi">Jitsi Integrado (Fixo)</option>
                <option value="google_meet">Google Meet (Fixo)</option>
                <option value="ms_teams">Microsoft Teams (Fixo)</option>
              </select>
              <div className="relative sm:col-span-2">
                <Link2 className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="url"
                  data-testid="schedule-fixed-url-input"
                  value={meetingUrl}
                  onChange={(e) => setMeetingUrl(e.target.value)}
                  placeholder="https://meet.jit.si/... ou https://meet.google.com/xxx-yyyy-zzz"
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              No Jitsi ou em um evento recorrente do Google Meet/Teams, o mesmo link permanece válido para todas as aulas da semana — basta o aluno clicar em <strong>Entrar na Sala Fixa</strong> no dia e horário combinados.
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              data-testid="schedule-save-btn"
              className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              Salvar Agenda &amp; Sala Fixa
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
