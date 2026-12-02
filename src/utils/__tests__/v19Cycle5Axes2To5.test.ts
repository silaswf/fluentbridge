/**
 * @file src/utils/__tests__/v19Cycle5Axes2To5.test.ts
 * @description Testes unitários da v19.0.0 (Ciclo 5 Eixos II–V: #95–#114): materialização 14d, Outlook/WhatsApp, presença automática, memória episódica 7/30/90d, proctoring SHA-256, ata->micro-lição, debate multi-locutor, VAPID base64url, LGPD v2 e assetlinks.
 * @exports
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { suggestAttendanceFromDuration } from '../../components/live/LiveAttendancePanel';
import { getDebateScenariosForLanguage } from '../../data/multiAccentDialogues';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { LiveSessionRecord, UserProfile } from '../../types/learning';
import { buildOutlookCalendarUrl } from '../calendarExport';
import { buildOralProctoringAudit } from '../chainedOralExamEngine';
import { buildLgpdV2Package } from '../lgpdExportEngine';
import { buildWhatsAppReminderUrl, findDueLiveReminders } from '../liveReminderEngine';
import { buildMicroLessonFromLiveNotes } from '../microLessonEngine';
import { urlBase64ToUint8Array } from '../pushNotifications';
import { materializeUpcomingSessions } from '../recurringScheduleEngine';
import { buildEpisodicMemoryProfile } from '../tutorMemory';

const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');

function makeUser(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    ...DEFAULT_PLATFORM_STATE.users[0],
    id: 'stu-1',
    name: 'Maria Clara',
    email: 'maria@escola.com',
    role: 'student',
    isMasterAdmin: false,
    isSchoolAdmin: false,
    ...overrides,
  };
}

describe('v19.0.0 — Eixo II: Sala ao Vivo 3.0 (#95–#99)', () => {
  it('materializa ocorrências de 14 dias sem duplicar nem ressuscitar sessões excluídas (#95)', () => {
    const stu = makeUser({
      recurringSchedule: [
        { id: 'slot-1', dayOfWeek: 'tue', startTime: '19:00', durationMin: 50, languageCode: 'en' },
      ],
      fixedClassroom: {
        provider: 'jitsi',
        meetingUrl: 'https://meet.jit.si/FluentBridge-VIP-Maria',
        roomSlug: 'FluentBridge-VIP-Maria',
      },
    });
    const now = new Date(2026, 11, 1, 10, 0, 0); // Tuesday 2026-12-01
    const firstBatch = materializeUpcomingSessions({
      users: [stu],
      classes: [],
      existingSessions: [],
      horizonDays: 14,
      now,
    });
    expect(firstBatch.length).toBeGreaterThanOrEqual(2);
    expect(firstBatch[0].meetingUrl).toBe('https://meet.jit.si/FluentBridge-VIP-Maria');

    // Re-run with existing + one deleted -> must not duplicate or resurrect
    const deletedId = firstBatch[0].id;
    const secondBatch = materializeUpcomingSessions({
      users: [stu],
      classes: [],
      existingSessions: firstBatch.slice(1),
      deletedLiveSessionIds: [deletedId],
      horizonDays: 14,
      now,
    });
    expect(secondBatch.length).toBe(0);
  });

  it('gera link Outlook Calendar (#96), lembretes T-15m + WhatsApp (#97) e sugere presença (#99)', () => {
    const now = new Date('2026-12-02T18:50:00');
    const sess: LiveSessionRecord = {
      id: 'live-97',
      languageCode: 'en',
      teacherId: 't1',
      teacherName: 'Silas',
      title: 'Speaking VIP',
      scheduledAt: '2026-12-02T19:00',
      durationMin: 50,
      roomSlug: 'FluentBridge-VIP',
      meetingUrl: 'https://meet.jit.si/FluentBridge-VIP',
      status: 'scheduled',
      notes: 'although / even though\nmispronounced comfortable',
      createdAt: '2026-12-01',
    };

    const outlook = buildOutlookCalendarUrl(sess);
    expect(outlook).toContain('outlook.live.com/calendar/0/deeplink/compose');

    const due = findDueLiveReminders([sess], now, 15);
    expect(due.length).toBe(1);
    expect(due[0].dedupeKey).toContain('live-97');

    const wa = buildWhatsAppReminderUrl(sess);
    expect(wa).toContain('https://wa.me/?text=');
    expect(wa).toContain('FluentBridge-VIP');

    expect(suggestAttendanceFromDuration(35, 50, 0)).toBe('present');
    expect(suggestAttendanceFromDuration(25, 50, 15)).toBe('late');
    expect(suggestAttendanceFromDuration(1, 50, 0)).toBe('absent');
  });
});

describe('v19.0.0 — Eixo III: Tutor IA 4.0 & Avaliação Oral (#100–#104)', () => {
  it('constrói memória episódica 7/30/90d respeitando teto de 420 chars (#100)', () => {
    const stu = makeUser({
      mistakeBank: [
        {
          id: 'm1',
          languageCode: 'en',
          topicId: 'u1',
          topicTitle: 'Past Simple',
          skill: 'grammar',
          prompt: 'Go yesterday',
          studentAnswer: 'I goed',
          expectedAnswer: 'I went',
          explanation: 'Irregular verb',
          createdAt: new Date().toISOString(),
          reviewCount: 2,
        },
      ],
    });
    const mem = buildEpisodicMemoryProfile('en', stu.vocab, stu.mistakeBank, []);
    expect(mem.patterns7d.length).toBeGreaterThan(0);
    expect(mem.promptInjection.length).toBeLessThanOrEqual(420);
  });

  it('gera trilha SHA-256 no proctoring oral (#101), ata->micro-lição (#103) e debates multi-locutor (#104)', async () => {
    const audit = await buildOralProctoringAudit(
      [
        { part: 1, examinerPrompt: 'Tell me about your work', studentResponse: 'I work as a software engineer in Brazil.' },
        { part: 2, examinerPrompt: 'Describe a challenge', studentResponse: 'Last year we migrated our cloud platform.' },
      ],
      true,
      'en',
    );
    expect(audit.micVerified).toBe(true);
    expect(audit.turnHashes.length).toBe(2);
    expect(audit.auditFingerprint).toMatch(/^[0-9a-f]{64}$/);

    const micro = buildMicroLessonFromLiveNotes({
      id: 'l1',
      languageCode: 'en',
      teacherId: 't1',
      teacherName: 'Silas',
      title: 'Business English',
      scheduledAt: '2026-12-02T19:00',
      durationMin: 50,
      roomSlug: 'r1',
      status: 'completed',
      notes: '- leverage: alavancar resultados\n- deadline: prazo final',
      createdAt: '2026-12-01',
    });
    expect(micro.extractedTerms.length).toBeGreaterThanOrEqual(2);
    expect(micro.challenges.length).toBeGreaterThan(0);

    const debates = getDebateScenariosForLanguage('en');
    expect(debates.length).toBeGreaterThan(0);
    expect(debates[0].personas.length).toBeGreaterThanOrEqual(2);
  });
});

describe('v19.0.0 — Eixos IV & V: App Links, VAPID & LGPD v2 (#105, #108, #110, #111)', () => {
  it('valida assetlinks.json (#105), conversão base64url VAPID (#108) e LGPD v2 SHA-256 (#111)', async () => {
    const assetLinksPath = path.join(ROOT_DIR, 'public', '.well-known', 'assetlinks.json');
    expect(fs.existsSync(assetLinksPath)).toBe(true);
    const assetLinks = JSON.parse(fs.readFileSync(assetLinksPath, 'utf8'));
    expect(assetLinks[0].target.package_name).toBe('com.fluentbridge.app');

    const bytes = urlBase64ToUint8Array('SGVsbG8');
    expect(bytes).toBeInstanceOf(Uint8Array);
    expect(bytes.length).toBe(5);

    const pkg = await buildLgpdV2Package(makeUser(), [], []);
    expect(pkg.integritySha256).toMatch(/^[0-9a-f]{64}$/);
    expect(pkg.profile.email).toBe('maria@escola.com');

    expect(fs.existsSync(path.join(ROOT_DIR, 'scripts', 'restore-pitr.mjs'))).toBe(true);
  });
});
