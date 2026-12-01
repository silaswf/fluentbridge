/**
 * @file src/utils/__tests__/p2MediaAndLive.test.ts
 * @description Testes unitários para exportação de calendário (.ics / Google Calendar) de aulas ao vivo e resolução de dialetos do AccentComparatorBar.
 * @exports none
 */
import { describe, expect, it } from 'vitest';
import { resolveAccentDialects } from '../../components/AccentComparatorBar';
import type { LiveSessionRecord } from '../../types/learning';
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  resolveSessionMeetingUrl,
} from '../calendarExport';

const baseSession: LiveSessionRecord = {
  id: 'sess-123',
  languageCode: 'en',
  teacherId: 'teacher-1',
  teacherName: 'Prof. Ana',
  title: 'Mentoria Speaking CELPIP, Parte 1',
  scheduledAt: '2026-12-10T18:00:00Z',
  durationMin: 60,
  roomSlug: 'FB-en-abc',
  provider: 'jitsi',
  status: 'scheduled',
  notes: 'Focar em entonação',
  createdAt: '2026-12-01T10:00:00Z',
};

describe('calendarExport (P2 #21)', () => {
  it('resolves meeting URLs for jitsi, google_meet, and ms_teams', () => {
    expect(resolveSessionMeetingUrl(baseSession)).toBe(
      'https://meet.jit.si/FB-en-abc',
    );
    expect(
      resolveSessionMeetingUrl({
        ...baseSession,
        provider: 'google_meet',
        meetingUrl: undefined,
      }),
    ).toBe('https://meet.google.com/new');
    expect(
      resolveSessionMeetingUrl({
        ...baseSession,
        provider: 'ms_teams',
        meetingUrl: 'https://teams.microsoft.com/l/meetup-join/123',
      }),
    ).toBe('https://teams.microsoft.com/l/meetup-join/123');
  });

  it('builds valid RFC 5545 .ics content with escaped summary and UTC timestamps', () => {
    const ics = buildIcsContent(baseSession);
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('UID:sess-123@fluentbridge.app');
    expect(ics).toContain('DTSTART:20261210T180000Z');
    expect(ics).toContain('DTEND:20261210T190000Z');
    expect(ics).toContain('SUMMARY:Mentoria Speaking CELPIP\\, Parte 1');
    expect(ics).toContain('LOCATION:https://meet.jit.si/FB-en-abc');
    expect(ics).toContain('END:VEVENT');
    expect(ics).toContain('END:VCALENDAR');
  });

  it('builds Google Calendar template URL with encoded event details', () => {
    const gcalUrl = buildGoogleCalendarUrl({
      ...baseSession,
      provider: 'google_meet',
      meetingUrl: 'https://meet.google.com/abc-defg-hij',
    });
    const parsed = new URL(gcalUrl);
    expect(parsed.origin + parsed.pathname).toBe(
      'https://calendar.google.com/calendar/render',
    );
    expect(parsed.searchParams.get('action')).toBe('TEMPLATE');
    expect(parsed.searchParams.get('text')).toBe(
      'Mentoria Speaking CELPIP, Parte 1',
    );
    expect(parsed.searchParams.get('dates')).toBe(
      '20261210T180000Z/20261210T190000Z',
    );
    expect(parsed.searchParams.get('location')).toBe(
      'https://meet.google.com/abc-defg-hij',
    );
    expect(parsed.searchParams.get('details')).toContain('Prof. Ana');
  });
});

describe('resolveAccentDialects (P2 #12)', () => {
  it('returns regional accents for en, es, fr, and pt', () => {
    expect(resolveAccentDialects('en').map((d) => d.code)).toEqual([
      'en-US',
      'en-GB',
      'en-AU',
    ]);
    expect(resolveAccentDialects('es').map((d) => d.code)).toEqual([
      'es-MX',
      'es-ES',
      'es-AR',
    ]);
    expect(resolveAccentDialects('fr').map((d) => d.code)).toEqual([
      'fr-FR',
      'fr-CA',
    ]);
    expect(resolveAccentDialects('pt').map((d) => d.code)).toEqual([
      'pt-BR',
      'pt-PT',
    ]);
  });

  it('falls back to LANGUAGE_COURSES_META dialects for other languages', () => {
    const jaDialects = resolveAccentDialects('ja');
    expect(jaDialects.length).toBeGreaterThanOrEqual(2);
    expect(jaDialects[0].code).toBe('ja-JP');

    const deDialects = resolveAccentDialects('de');
    expect(deDialects.map((d) => d.code)).toEqual(['de-DE', 'de-AT']);
  });
});
