/**
 * @file src/utils/liveReminderEngine.ts
 * @description Motor de lembretes pré-aula (janela 0-15 min) com deduplicação e geração de link rápido de lembrete via WhatsApp.
 * @exports DueLiveReminder, findDueLiveReminders, buildWhatsAppReminderUrl
 */
import type { LiveSessionRecord } from '../types/learning';
import { resolveSessionMeetingUrl } from './calendarExport';

export interface DueLiveReminder {
  session: LiveSessionRecord;
  minutesUntilStart: number;
  dedupeKey: string;
}

export function findDueLiveReminders(
  sessions: LiveSessionRecord[],
  now: Date = new Date(),
  windowMinutes: number = 15,
): DueLiveReminder[] {
  const maxWindow = Math.max(1, windowMinutes);
  const nowMs = now.getTime();
  const due: DueLiveReminder[] = [];

  for (const session of sessions) {
    if (session.status === 'cancelled' || session.status === 'completed') {
      continue;
    }
    const startDate = new Date(session.scheduledAt);
    if (Number.isNaN(startDate.getTime())) continue;

    const diffMinutes = Math.round((startDate.getTime() - nowMs) / 60_000);
    if (diffMinutes < 0 || diffMinutes > maxWindow) continue;

    due.push({
      session,
      minutesUntilStart: diffMinutes,
      dedupeKey: `live-reminder:${session.id}:${session.scheduledAt}`,
    });
  }

  return due.sort((a, b) => a.minutesUntilStart - b.minutesUntilStart);
}

export function buildWhatsAppReminderUrl(
  session: LiveSessionRecord,
  fixedUrl?: string,
): string {
  const meetingUrl = fixedUrl?.trim() || resolveSessionMeetingUrl(session);
  const formattedTime = session.scheduledAt.replace('T', ' ');
  const message = [
    `Olá! Lembrete da sua aula ao vivo FluentBridge:`,
    `📚 ${session.title}`,
    `🕒 ${formattedTime} (${session.durationMin} min)`,
    `👨‍🏫 Prof. ${session.teacherName}`,
    `🔗 Acesse a sala: ${meetingUrl}`,
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
