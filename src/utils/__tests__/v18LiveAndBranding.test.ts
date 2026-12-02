/**
 * @file src/utils/__tests__/v18LiveAndBranding.test.ts
 * @description Testes unitários da v18.0.0: ícones oficiais multiplataforma (Google OAuth 120x120, Windows .ico/.png, Android mipmaps, iOS 180x180, manifest), agenda semanal recorrente, sala fixa permanente, RBAC e reagendamento/exclusão de aulas ao vivo.
 * @exports
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type {
  ClassGroup,
  LiveSessionRecord,
  RecurringClassSlot,
  UserProfile,
} from '../../types/learning';
import { mergePlatformStates } from '../cloudSync/stateMerge';
import {
  buildDefaultFixedJitsiRoom,
  canManageClassSchedule,
  canManageLiveSession,
  canManageStudentSchedule,
  formatRecurringSchedulePt,
  getNextSlotOccurrence,
} from '../recurringScheduleEngine';

const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');

function makeUser(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    ...DEFAULT_PLATFORM_STATE.users[0],
    id: 'user-1',
    name: 'Aluno Exemplo',
    email: 'aluno@escola.com',
    role: 'student',
    isMasterAdmin: false,
    isSchoolAdmin: false,
    schoolId: 'school-a',
    ...overrides,
  };
}

describe('v18.0.0 — Ícones Oficiais Multiplataforma', () => {
  it('gera e mantém todos os ícones oficiais (Google OAuth 120x120, Windows .ico/.png, iOS 180x180, Web & Android)', () => {
    const requiredFiles = [
      'assets/branding/fluentbridge-icon-master.png',
      'assets/branding/google-oauth-icon-120.png',
      'public/icons/google-oauth-120.png',
      'public/icons/icon-120.png',
      'public/icons/icon-180.png',
      'public/icons/icon-192.png',
      'public/icons/icon-512.png',
      'public/icons/icon-maskable-512.png',
      'public/apple-touch-icon.png',
      'public/favicon.png',
      'public/favicon.ico',
      'build/icon.png',
      'build/icon.ico',
      'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png',
    ];

    for (const rel of requiredFiles) {
      const full = path.join(ROOT_DIR, rel);
      expect(fs.existsSync(full), `Missing icon file: ${rel}`).toBe(true);
      expect(fs.statSync(full).size).toBeGreaterThan(500);
    }

    const manifest = JSON.parse(
      fs.readFileSync(path.join(ROOT_DIR, 'public', 'manifest.webmanifest'), 'utf8'),
    );
    expect(Array.isArray(manifest.icons)).toBe(true);
    expect(manifest.icons.length).toBeGreaterThanOrEqual(4);
  });
});

describe('v18.0.0 — Agenda Recorrente, Sala Fixa & Reagendamento/Exclusão', () => {
  it('gera sala fixa Jitsi determinística e formata agenda semanal', () => {
    const room = buildDefaultFixedJitsiRoom('student', 'stu-99', 'João Silva', 'school-alpha');
    expect(room.provider).toBe('jitsi');
    expect(room.meetingUrl).toMatch(/^https:\/\/meet\.jit\.si\/FluentBridge-/);
    expect(room.roomSlug).toContain('VIP');

    const slots: RecurringClassSlot[] = [
      { id: 's2', dayOfWeek: 'wed', startTime: '19:00', durationMin: 50 },
      { id: 's1', dayOfWeek: 'mon', startTime: '18:30', durationMin: 60 },
    ];
    expect(formatRecurringSchedulePt(slots)).toBe('Seg 18:30 (60m) · Qua 19:00 (50m)');
  });

  it('detecta aula AO VIVO AGORA dentro da janela de 15 min antes até o fim', () => {
    // 2026-12-01 is a Tuesday ('tue')
    const now = new Date(2026, 11, 1, 18, 50, 0);
    const slots: RecurringClassSlot[] = [
      { id: 's1', dayOfWeek: 'tue', startTime: '19:00', durationMin: 50 },
    ];
    const next = getNextSlotOccurrence(slots, now);
    expect(next).not.toBeNull();
    expect(next?.isLiveNow).toBe(true);
    expect(next?.labelPt).toBe('AO VIVO AGORA');
  });

  it('aplica RBAC estrito para sessões ao vivo e agendas de alunos/turmas', () => {
    const master = makeUser({ id: 'm1', email: 'silaswf@gmail.com', role: 'teacher', isMasterAdmin: true });
    const coordA = makeUser({ id: 'cA', role: 'teacher', isSchoolAdmin: true, schoolId: 'school-a' });
    const teacherA = makeUser({ id: 'tA', role: 'teacher', schoolId: 'school-a' });
    const teacherB = makeUser({ id: 'tB', role: 'teacher', schoolId: 'school-b' });
    const stuA = makeUser({ id: 'stuA', role: 'student', schoolId: 'school-a', assignedTeacherId: 'tA' });
    const clsA: ClassGroup = {
      id: 'clsA',
      schoolId: 'school-a',
      teacherId: 'tA',
      name: 'Turma A',
      code: 'A-01',
      level: 'A2',
      schedule: 'Seg 19h',
      description: 'Desc',
      createdAt: '2026-01-01',
    };
    const sessA: LiveSessionRecord = {
      id: 'live-1',
      schoolId: 'school-a',
      languageCode: 'en',
      teacherId: 'tA',
      teacherName: 'Prof. A',
      title: 'Aula 1',
      scheduledAt: '2026-12-05T19:00',
      durationMin: 50,
      roomSlug: 'room-1',
      status: 'scheduled',
      notes: '',
      createdAt: '2026-12-01',
    };

    expect(canManageLiveSession(master, sessA)).toBe(true);
    expect(canManageLiveSession(coordA, sessA)).toBe(true);
    expect(canManageLiveSession(teacherA, sessA)).toBe(true);
    expect(canManageLiveSession(teacherB, sessA)).toBe(false);
    expect(canManageLiveSession(stuA, sessA)).toBe(false);

    expect(canManageStudentSchedule(coordA, stuA, [clsA])).toBe(true);
    expect(canManageStudentSchedule(teacherA, stuA, [clsA])).toBe(true);
    expect(canManageStudentSchedule(teacherB, stuA, [clsA])).toBe(false);
    expect(canManageStudentSchedule(stuA, stuA, [clsA])).toBe(false);

    expect(canManageClassSchedule(coordA, clsA)).toBe(true);
    expect(canManageClassSchedule(teacherB, clsA)).toBe(false);
  });

  it('preserva reagendamento mais recente e respeita deletedLiveSessionIds no merge', () => {
    const oldSess: LiveSessionRecord = {
      id: 'live-10',
      languageCode: 'en',
      teacherId: 't1',
      teacherName: 'Prof',
      title: 'Aula',
      scheduledAt: '2026-12-05T19:00',
      durationMin: 50,
      roomSlug: 'r1',
      status: 'scheduled',
      notes: '',
      createdAt: '2026-12-01',
    };
    const reschedSess: LiveSessionRecord = {
      ...oldSess,
      scheduledAt: '2026-12-06T20:00',
      previousScheduledAt: '2026-12-05T19:00',
      rescheduledAt: '2026-12-02T10:00:00.000Z',
    };

    const merged = mergePlatformStates(
      { ...DEFAULT_PLATFORM_STATE, liveSessions: [reschedSess] },
      { ...DEFAULT_PLATFORM_STATE, liveSessions: [oldSess] },
      'remote',
    );
    expect(merged.liveSessions?.find((s) => s.id === 'live-10')?.scheduledAt).toBe('2026-12-06T20:00');

    const afterDelete = mergePlatformStates(
      { ...DEFAULT_PLATFORM_STATE, liveSessions: [], deletedLiveSessionIds: ['live-10'] },
      { ...DEFAULT_PLATFORM_STATE, liveSessions: [reschedSess] },
      'remote',
    );
    expect(afterDelete.liveSessions?.some((s) => s.id === 'live-10')).toBe(false);
  });
});
