/**
 * @file src/utils/calendarExport.ts
 * @description Utilitários de exportação de aulas ao vivo para arquivos .ics (iCalendar) e links diretos do Google Calendar e Outlook Calendar.
 * @exports resolveSessionMeetingUrl, buildIcsContent, downloadSessionIcs, buildGoogleCalendarUrl, buildOutlookCalendarUrl
 */
import type { LiveSessionRecord } from '../types/learning';

export function resolveSessionMeetingUrl(
  session: Pick<LiveSessionRecord, 'provider' | 'meetingUrl' | 'roomSlug'>,
): string {
  const custom = session.meetingUrl?.trim();
  if (custom) return custom;
  if (session.provider === 'google_meet') return 'https://meet.google.com/new';
  if (session.provider === 'ms_teams') return 'https://teams.live.com/free';
  return `https://meet.jit.si/${session.roomSlug}`;
}

function parseSessionRange(scheduledAt: string, durationMin: number): { start: Date; end: Date } {
  const parsed = new Date(scheduledAt);
  const start = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  const mins = Number.isFinite(durationMin) && durationMin > 0 ? durationMin : 50;
  const end = new Date(start.getTime() + mins * 60_000);
  return { start, end };
}

function formatUtcIcsDate(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildIcsContent(session: LiveSessionRecord): string {
  const { start, end } = parseSessionRange(session.scheduledAt, session.durationMin);
  const meetingUrl = resolveSessionMeetingUrl(session);
  const providerLabel =
    session.provider === 'google_meet'
      ? 'Google Meet'
      : session.provider === 'ms_teams'
        ? 'Microsoft Teams'
        : 'Jitsi Meet';
  const description = [
    `Aula ao vivo FluentBridge (${providerLabel})`,
    `Professor: ${session.teacherName}`,
    `Link da sala: ${meetingUrl}`,
    session.notes ? `Notas: ${session.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FluentBridge//LiveClassroom//PT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${session.id}@fluentbridge.app`,
    `DTSTAMP:${formatUtcIcsDate(new Date())}`,
    `DTSTART:${formatUtcIcsDate(start)}`,
    `DTEND:${formatUtcIcsDate(end)}`,
    `SUMMARY:${escapeIcsText(session.title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(meetingUrl)}`,
    `URL:${meetingUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.join('\r\n');
}

export function downloadSessionIcs(session: LiveSessionRecord): void {
  const ics = buildIcsContent(session);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `aula-${session.roomSlug || session.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function buildGoogleCalendarUrl(session: LiveSessionRecord): string {
  const { start, end } = parseSessionRange(session.scheduledAt, session.durationMin);
  const meetingUrl = resolveSessionMeetingUrl(session);
  const details = [
    `Aula ao vivo FluentBridge com Prof. ${session.teacherName}`,
    `Acesse a sala: ${meetingUrl}`,
  ].join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: session.title,
    dates: `${formatUtcIcsDate(start)}/${formatUtcIcsDate(end)}`,
    details,
    location: meetingUrl,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildOutlookCalendarUrl(session: LiveSessionRecord): string {
  const { start, end } = parseSessionRange(session.scheduledAt, session.durationMin);
  const meetingUrl = resolveSessionMeetingUrl(session);
  const body = [
    `Aula ao vivo FluentBridge com Prof. ${session.teacherName}`,
    `Acesse a sala: ${meetingUrl}`,
  ].join('\n');

  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: session.title,
    startdt: start.toISOString(),
    enddt: end.toISOString(),
    body,
    location: meetingUrl,
  });

  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}
