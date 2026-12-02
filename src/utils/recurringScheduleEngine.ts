/**
 * @file src/utils/recurringScheduleEngine.ts
 * @description Motor de agenda recorrente semanal (dias/horários fixos por aluno VIP ou turma), geração de sala fixa permanente Jitsi/Meet/Teams, materialização de sessões futuras e controle RBAC de reagendamento/exclusão.
 * @exports DAYS_OF_WEEK_META, buildDefaultFixedJitsiRoom, sortRecurringSlots, formatRecurringSchedulePt, getNextSlotOccurrence, materializeUpcomingSessions, canManageLiveSession, canManageStudentSchedule, canManageClassSchedule
 */
import { isMasterAdminEmail } from '../config/appConfig';
import type {
  ClassGroup,
  DayOfWeekKey,
  FixedLiveClassroomConfig,
  LanguageCode,
  LiveSessionRecord,
  RecurringClassSlot,
  UserProfile,
} from '../types/learning';
import { resolveUserSchoolId } from './tenantEngine';

export interface DayOfWeekMeta {
  key: DayOfWeekKey;
  shortPt: string;
  fullPt: string;
  jsDay: number;
}

export const DAYS_OF_WEEK_META: DayOfWeekMeta[] = [
  { key: 'mon', shortPt: 'Seg', fullPt: 'Segunda-feira', jsDay: 1 },
  { key: 'tue', shortPt: 'Ter', fullPt: 'Terça-feira', jsDay: 2 },
  { key: 'wed', shortPt: 'Qua', fullPt: 'Quarta-feira', jsDay: 3 },
  { key: 'thu', shortPt: 'Qui', fullPt: 'Quinta-feira', jsDay: 4 },
  { key: 'fri', shortPt: 'Sex', fullPt: 'Sexta-feira', jsDay: 5 },
  { key: 'sat', shortPt: 'Sáb', fullPt: 'Sábado', jsDay: 6 },
  { key: 'sun', shortPt: 'Dom', fullPt: 'Domingo', jsDay: 0 },
];

const DAY_ORDER: Record<DayOfWeekKey, number> = {
  mon: 0,
  tue: 1,
  wed: 2,
  thu: 3,
  fri: 4,
  sat: 5,
  sun: 6,
};

const DAY_JS_MAP: Record<DayOfWeekKey, number> = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6,
};

const DAY_SHORT_PT: Record<DayOfWeekKey, string> = {
  mon: 'Seg',
  tue: 'Ter',
  wed: 'Qua',
  thu: 'Qui',
  fri: 'Sex',
  sat: 'Sáb',
  sun: 'Dom',
};

function slugifyToken(raw: string): string {
  return (raw || 'sala')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '')
    .slice(0, 18) || 'Sala';
}

export function buildDefaultFixedJitsiRoom(
  ownerType: 'student' | 'class',
  id: string,
  label: string,
  schoolId?: string,
): FixedLiveClassroomConfig {
  const scope = ownerType === 'student' ? 'VIP' : 'Turma';
  const cleanLabel = slugifyToken(label);
  const cleanSchool = slugifyToken((schoolId || 'FB').replace(/^school-/, '')).slice(0, 8);
  const shortId = (id || '01').replace(/[^a-zA-Z0-9]/g, '').slice(-6) || '01';
  const roomSlug = `FluentBridge-${cleanSchool}-${scope}-${cleanLabel}-${shortId}`;
  return {
    provider: 'jitsi',
    roomSlug,
    meetingUrl: `https://meet.jit.si/${roomSlug}`,
    updatedAt: new Date().toISOString(),
  };
}

export function sortRecurringSlots(
  slots: RecurringClassSlot[] = [],
): RecurringClassSlot[] {
  return [...slots].sort((a, b) => {
    const dayDiff = DAY_ORDER[a.dayOfWeek] - DAY_ORDER[b.dayOfWeek];
    if (dayDiff !== 0) return dayDiff;
    return a.startTime.localeCompare(b.startTime);
  });
}

export function formatRecurringSchedulePt(
  slots?: RecurringClassSlot[],
): string {
  if (!slots || slots.length === 0) return 'Sem horário fixo definido';
  return sortRecurringSlots(slots)
    .map((s) => `${DAY_SHORT_PT[s.dayOfWeek]} ${s.startTime} (${s.durationMin}m)`)
    .join(' · ');
}

export interface NextSlotOccurrence {
  slot: RecurringClassSlot;
  startDate: Date;
  endDate: Date;
  isLiveNow: boolean;
  startsInMinutes: number;
  labelPt: string;
}

export function getNextSlotOccurrence(
  slots: RecurringClassSlot[] | undefined,
  now: Date = new Date(),
): NextSlotOccurrence | null {
  if (!slots || slots.length === 0) return null;

  let best: NextSlotOccurrence | null = null;

  for (const slot of slots) {
    const [hhStr, mmStr] = (slot.startTime || '19:00').split(':');
    const hh = Math.min(23, Math.max(0, Number(hhStr) || 0));
    const mm = Math.min(59, Math.max(0, Number(mmStr) || 0));
    const durationMin = Math.max(15, Number(slot.durationMin) || 50);
    const targetJsDay = DAY_JS_MAP[slot.dayOfWeek];

    for (let offsetDays = 0; offsetDays <= 7; offsetDays += 1) {
      const candidateStart = new Date(now.getTime());
      candidateStart.setDate(now.getDate() + offsetDays);
      if (candidateStart.getDay() !== targetJsDay) continue;
      candidateStart.setHours(hh, mm, 0, 0);
      const candidateEnd = new Date(candidateStart.getTime() + durationMin * 60_000);

      // Consider currently active from 15 min before start until endDate
      const openWindowStart = new Date(candidateStart.getTime() - 15 * 60_000);
      if (candidateEnd.getTime() < now.getTime()) continue;

      const isLiveNow =
        now.getTime() >= openWindowStart.getTime() &&
        now.getTime() <= candidateEnd.getTime();
      const startsInMinutes = Math.round(
        (candidateStart.getTime() - now.getTime()) / 60_000,
      );

      let labelPt: string;
      if (isLiveNow) {
        labelPt = 'AO VIVO AGORA';
      } else if (startsInMinutes > 0 && startsInMinutes <= 180) {
        labelPt = `Começa em ${startsInMinutes} min`;
      } else {
        const sameDay =
          candidateStart.getFullYear() === now.getFullYear() &&
          candidateStart.getMonth() === now.getMonth() &&
          candidateStart.getDate() === now.getDate();
        const tomorrow = new Date(now.getTime() + 86_400_000);
        const isTomorrow =
          candidateStart.getFullYear() === tomorrow.getFullYear() &&
          candidateStart.getMonth() === tomorrow.getMonth() &&
          candidateStart.getDate() === tomorrow.getDate();
        const timeStr = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
        if (sameDay) {
          labelPt = `Hoje às ${timeStr}`;
        } else if (isTomorrow) {
          labelPt = `Amanhã às ${timeStr}`;
        } else {
          labelPt = `${DAY_SHORT_PT[slot.dayOfWeek]} às ${timeStr}`;
        }
      }

      if (!best || candidateStart.getTime() < best.startDate.getTime()) {
        best = {
          slot,
          startDate: candidateStart,
          endDate: candidateEnd,
          isLiveNow,
          startsInMinutes,
          labelPt,
        };
      }
      break;
    }
  }

  return best;
}

export interface MaterializeUpcomingSessionsParams {
  users: UserProfile[];
  classes: ClassGroup[];
  existingSessions: LiveSessionRecord[];
  deletedLiveSessionIds?: string[];
  horizonDays?: number;
  activeLanguage?: LanguageCode;
  teacherFallbackName?: string;
  now?: Date;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatYyyyMmDd(d: Date): string {
  return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
}

function formatLocalIsoMinute(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

function normalizeSlotTime(startTime: string | undefined): { hh: number; mm: number; hhmm: string } {
  const [hhStr, mmStr] = (startTime || '19:00').split(':');
  const hh = Math.min(23, Math.max(0, Number(hhStr) || 0));
  const mm = Math.min(59, Math.max(0, Number(mmStr) || 0));
  return { hh, mm, hhmm: `${pad2(hh)}${pad2(mm)}` };
}

export function materializeUpcomingSessions({
  users,
  classes,
  existingSessions,
  deletedLiveSessionIds = [],
  horizonDays = 14,
  activeLanguage,
  teacherFallbackName = 'Professor FluentBridge',
  now = new Date(),
}: MaterializeUpcomingSessionsParams): LiveSessionRecord[] {
  const safeHorizon = Math.max(1, Math.min(60, Math.floor(horizonDays)));
  const deletedSet = new Set(deletedLiveSessionIds);
  const existingIds = new Set(existingSessions.map((s) => s.id));
  const teacherById = new Map(
    users.filter((u) => u.role === 'teacher').map((t) => [t.id, t]),
  );

  const hasMatchingSession = (
    ownerType: 'student' | 'class',
    ownerId: string,
    scheduledAt: string,
  ): boolean =>
    existingSessions.some((s) => {
      const ownerMatches =
        ownerType === 'student' ? s.studentId === ownerId : s.classId === ownerId;
      if (!ownerMatches) return false;
      return (
        s.scheduledAt === scheduledAt ||
        s.previousScheduledAt === scheduledAt
      );
    });

  const generated: LiveSessionRecord[] = [];
  const generatedIds = new Set<string>();
  const createdAtIso = now.toISOString();

  const materializeOwner = (params: {
    ownerType: 'student' | 'class';
    ownerId: string;
    ownerLabel: string;
    schoolId?: string;
    languageCode: LanguageCode;
    teacherId?: string;
    slots?: RecurringClassSlot[];
    fixedClassroom?: FixedLiveClassroomConfig;
  }) => {
    const {
      ownerType,
      ownerId,
      ownerLabel,
      schoolId,
      languageCode,
      teacherId,
      slots,
      fixedClassroom,
    } = params;
    if (!slots || slots.length === 0) return;
    if (activeLanguage && languageCode !== activeLanguage) return;

    const teacher = teacherId ? teacherById.get(teacherId) : undefined;
    const resolvedTeacherId = teacher?.id || teacherId || 'teacher-1';
    const resolvedTeacherName =
      teacher?.teacherDisplayName || teacher?.name || teacherFallbackName;

    const defaultFixed =
      fixedClassroom?.meetingUrl
        ? fixedClassroom
        : buildDefaultFixedJitsiRoom(ownerType, ownerId, ownerLabel, schoolId);
    const provider = fixedClassroom?.provider ?? defaultFixed.provider;
    const meetingUrl = fixedClassroom?.meetingUrl || defaultFixed.meetingUrl;
    const roomSlug =
      fixedClassroom?.roomSlug ||
      defaultFixed.roomSlug ||
      `FluentBridge-${ownerType}-${ownerId}`;

    for (let offsetDays = 0; offsetDays < safeHorizon; offsetDays += 1) {
      const dayDate = new Date(now.getTime());
      dayDate.setDate(now.getDate() + offsetDays);
      const dayJs = dayDate.getDay();

      for (const slot of slots) {
        const slotLang = slot.languageCode ?? languageCode;
        if (activeLanguage && slotLang !== activeLanguage) continue;
        if (DAY_JS_MAP[slot.dayOfWeek] !== dayJs) continue;

        const { hh, mm, hhmm } = normalizeSlotTime(slot.startTime);
        const startDate = new Date(dayDate.getTime());
        startDate.setHours(hh, mm, 0, 0);
        const durationMin = Math.max(15, Number(slot.durationMin) || 50);
        const endDate = new Date(startDate.getTime() + durationMin * 60_000);
        if (endDate.getTime() < now.getTime()) continue;

        const yyyyMmDd = formatYyyyMmDd(startDate);
        const id = `auto-${ownerType}-${ownerId}-${yyyyMmDd}-${hhmm}`;
        const scheduledAt = formatLocalIsoMinute(startDate);

        if (
          deletedSet.has(id) ||
          existingIds.has(id) ||
          generatedIds.has(id) ||
          hasMatchingSession(ownerType, ownerId, scheduledAt)
        ) {
          continue;
        }

        generatedIds.add(id);
        generated.push({
          id,
          schoolId,
          languageCode: slotLang,
          teacherId: resolvedTeacherId,
          teacherName: resolvedTeacherName,
          ...(ownerType === 'student'
            ? { studentId: ownerId }
            : { classId: ownerId }),
          title:
            slot.note?.trim() ||
            (ownerType === 'student'
              ? `Aula VIP · ${ownerLabel}`
              : `Aula da Turma · ${ownerLabel}`),
          scheduledAt,
          durationMin,
          roomSlug,
          provider,
          meetingUrl,
          status: 'scheduled',
          notes: '',
          createdAt: createdAtIso,
        });
      }
    }
  };

  for (const cls of classes) {
    materializeOwner({
      ownerType: 'class',
      ownerId: cls.id,
      ownerLabel: cls.name,
      schoolId: cls.schoolId,
      languageCode: cls.languageCode ?? activeLanguage ?? 'en',
      teacherId: cls.teacherId,
      slots: cls.recurringSchedule,
      fixedClassroom: cls.fixedClassroom,
    });
  }

  for (const stu of users) {
    if (stu.role !== 'student') continue;
    materializeOwner({
      ownerType: 'student',
      ownerId: stu.id,
      ownerLabel: stu.name,
      schoolId: stu.schoolId,
      languageCode: stu.activeLanguage ?? activeLanguage ?? 'en',
      teacherId: stu.assignedTeacherId,
      slots: stu.recurringSchedule,
      fixedClassroom: stu.fixedClassroom,
    });
  }

  return generated.sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));
}

export function canManageLiveSession(
  actor: UserProfile | null,
  session: LiveSessionRecord,
): boolean {
  if (!actor || actor.role !== 'teacher') return false;
  if (actor.isMasterAdmin || isMasterAdminEmail(actor.email)) return true;
  if (actor.isSchoolAdmin) {
    return (
      !session.schoolId ||
      resolveUserSchoolId(actor) === session.schoolId
    );
  }
  return !session.teacherId || session.teacherId === actor.id;
}

export function canManageStudentSchedule(
  actor: UserProfile | null,
  student: UserProfile,
  classes: ClassGroup[] = [],
): boolean {
  if (!actor || actor.role !== 'teacher' || student.role !== 'student') return false;
  if (actor.isMasterAdmin || isMasterAdminEmail(actor.email)) return true;
  const actorSchool = resolveUserSchoolId(actor);
  const studentSchool = resolveUserSchoolId(student);
  if (actor.isSchoolAdmin) {
    return actorSchool === studentSchool;
  }
  if (student.assignedTeacherId === actor.id) return true;
  if (student.classId) {
    const cls = classes.find((c) => c.id === student.classId);
    if (cls && cls.teacherId === actor.id) return true;
  }
  return false;
}

export function canManageClassSchedule(
  actor: UserProfile | null,
  cls: ClassGroup,
): boolean {
  if (!actor || actor.role !== 'teacher') return false;
  if (actor.isMasterAdmin || isMasterAdminEmail(actor.email)) return true;
  if (actor.isSchoolAdmin) {
    return !cls.schoolId || resolveUserSchoolId(actor) === cls.schoolId;
  }
  return !cls.teacherId || cls.teacherId === actor.id;
}
