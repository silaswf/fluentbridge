/**
 * @file src/hooks/useWebPushReminderSync.ts
 * @description Sincroniza automaticamente 1× por sessão o próximo lembrete Web Push (aula ao vivo T-15m ou revisão SRS pendente) para usuários com inscrição ativa (ENG-06/ENG-08).
 * @exports useWebPushReminderSync
 */
import { useEffect, useRef } from 'react';
import type { LiveSessionRecord, UserProfile } from '../types/learning';
import { scheduleWebPushReminder } from '../utils/pushNotifications';
import { hasKnownCloudSession } from '../utils/supabaseAuth';

export function useWebPushReminderSync(
  user: UserProfile | null,
  liveSessions: LiveSessionRecord[] = [],
): void {
  const lastScheduledKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!user?.id) {
      lastScheduledKeyRef.current = null;
      return;
    }
    if (typeof navigator !== 'undefined' && navigator.webdriver === true) return;
    if (!hasKnownCloudSession()) return;
    if (typeof window === 'undefined' || !('Notification' in window) || window.Notification.permission !== 'granted') {
      return;
    }

    const nowMs = Date.now();
    const horizonMs = nowMs + 24 * 60 * 60 * 1000;
    // AUD-P2-12: filtra sessões ao vivo pela escola, turma ou aluno 1:1 do usuário atual
    const upcomingLiveTs = liveSessions
      .filter((s) => {
        if (s.status === 'cancelled' || !s.scheduledAt) return false;
        if (user.role === 'student') {
          if (s.schoolId && user.schoolId && s.schoolId !== user.schoolId) return false;
          if (s.studentId && s.studentId !== user.id) return false;
        }
        return true;
      })
      .map((s) => Date.parse(s.scheduledAt) - 15 * 60 * 1000)
      .filter((ts) => Number.isFinite(ts) && ts > nowMs && ts <= horizonMs)
      .sort((a, b) => a - b)[0];

    const dueSrsCount = (user.vocab ?? []).filter((c) => {
      if (!c.nextReviewAt) return false;
      const t = Date.parse(c.nextReviewAt);
      return Number.isFinite(t) && t <= nowMs;
    }).length;

    let nextReminderAt: number | null = null;
    let reminderKind: 'live' | 'srs_review' = 'live';
    let reminderTitle = 'FluentBridge · Lembrete de Estudo';
    let reminderBody = 'Hora de continuar sua prática!';

    if (upcomingLiveTs) {
      nextReminderAt = upcomingLiveTs;
      reminderKind = 'live';
      reminderTitle = 'Sua aula ao vivo começa em 15 minutos';
      reminderBody = 'Entre na sala FluentBridge para não perder o início.';
    } else if (dueSrsCount > 0 && user.reminderEnabled !== false) {
      nextReminderAt = nowMs + 4 * 60 * 60 * 1000;
      reminderKind = 'srs_review';
      reminderTitle = `Você tem ${dueSrsCount} cartões para revisar`;
      reminderBody = 'Uma revisão rápida de 3 minutos mantém sua ofensiva ativa.';
    }

    if (!nextReminderAt) return;
    const syncKey = `${user.id}:${reminderKind}:${Math.floor(nextReminderAt / 300000)}`;
    if (lastScheduledKeyRef.current === syncKey) return;
    lastScheduledKeyRef.current = syncKey;

    void scheduleWebPushReminder({
      nextReminderAt,
      reminderKind,
      reminderTitle,
      reminderBody,
    });
  }, [user, liveSessions]);
}
