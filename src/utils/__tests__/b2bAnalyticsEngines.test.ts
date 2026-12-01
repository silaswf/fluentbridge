/**
 * @file src/utils/__tests__/b2bAnalyticsEngines.test.ts
 * @description Testes unitários para o mapa de calor CEFR da turma (cefrHeatmapEngine) e relatório individual do aluno (studentReportEngine).
 * @exports none
 */
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { PlatformState, UserProfile } from '../../types/learning';
import { buildClassCefrHeatmap } from '../cefrHeatmapEngine';
import {
  buildStudentIndividualReport,
  exportStudentReportCsv,
  openPrintableStudentReport,
} from '../studentReportEngine';

function makeStudent(overrides: Partial<UserProfile>): UserProfile {
  const base = DEFAULT_PLATFORM_STATE.users[0];
  return {
    ...base,
    id: overrides.id ?? 'stu-1',
    name: overrides.name ?? 'Aluno Teste',
    email: overrides.email ?? 'aluno@teste.com',
    role: 'student',
    isMasterAdmin: false,
    schoolId: 'school-a',
    activeLanguage: 'en',
    recommendedLevel: 'B1',
    completedTopicIds: ['t1', 't2'],
    examAttempts: [],
    vocab: [],
    ...overrides,
  };
}

function makeState(students: UserProfile[]): PlatformState {
  return {
    ...DEFAULT_PLATFORM_STATE,
    schoolName: 'Escola Horizonte',
    classes: [
      {
        id: 'cls-b1',
        schoolId: 'school-a',
        languageCode: 'en',
        teacherId: 'prof-1',
        name: 'Turma B1 Noite',
        code: 'B1N',
        level: 'B1',
        schedule: 'Ter/Qui 19h',
        description: 'Turma B1',
        createdAt: '2026-01-10T00:00:00.000Z',
      },
    ],
    users: [
      {
        ...DEFAULT_PLATFORM_STATE.users[0],
        id: 'prof-1',
        name: 'Prof. Clara',
        email: 'clara@escola.com',
        role: 'teacher',
        schoolId: 'school-a',
      },
      ...students,
    ],
    submissions: [
      {
        id: 'sub-1',
        schoolId: 'school-a',
        languageCode: 'en',
        type: 'writing',
        studentId: 'stu-1',
        studentName: 'Ana',
        topicId: 't1',
        topicTitle: 'Intro',
        promptPt: 'Escreva um texto',
        responseText: 'Hello world',
        createdAt: '2026-12-01',
        status: 'reviewed',
      },
    ],
    liveSessions: [
      {
        id: 'ls-1',
        schoolId: 'school-a',
        languageCode: 'en',
        teacherId: 'prof-1',
        teacherName: 'Prof. Clara',
        classId: 'cls-b1',
        title: 'Aula 1',
        scheduledAt: '2026-12-01T19:00:00.000Z',
        durationMin: 60,
        roomSlug: 'b1-aula-1',
        status: 'completed',
        notes: '',
        attendance: { 'stu-1': 'present', 'stu-2': 'absent' },
        createdAt: '2026-12-01T18:00:00.000Z',
      },
    ],
    assessmentAttempts: [
      {
        id: 'att-1',
        assessmentId: 'as-1',
        schoolId: 'school-a',
        studentId: 'stu-1',
        studentName: 'Ana',
        scorePercent: 90,
        correctCount: 9,
        totalQuestions: 10,
        answers: [0],
        completedAt: '2026-12-01T20:00:00.000Z',
      },
    ],
  };
}

describe('cefrHeatmapEngine', () => {
  it('calcula médias por habilidade, bandas e gargalos ordenados do pior para o melhor', () => {
    const s1 = makeStudent({
      id: 'stu-1',
      name: 'Ana',
      classId: 'cls-b1',
      skillScores: { listening: 40, reading: 80, speaking: 45, writing: 75 },
    });
    const s2 = makeStudent({
      id: 'stu-2',
      name: 'Bruno',
      classId: 'cls-b1',
      skillScores: { listening: 50, reading: 84, speaking: 35, writing: 79 },
    });

    const heatmap = buildClassCefrHeatmap(makeState([s1, s2]), {
      classId: 'cls-b1',
      languageCode: 'en',
    });

    expect(heatmap.rows).toHaveLength(2);
    expect(heatmap.skillAverages.listening).toBe(45);
    expect(heatmap.skillAverages.speaking).toBe(40);
    expect(heatmap.skillAverages.reading).toBe(82);
    expect(heatmap.skillAverages.writing).toBe(77);

    expect(heatmap.rows[0].cells.listening.band).toBe('critical');
    expect(heatmap.rows[0].cells.reading.band).toBe('proficient');

    expect(heatmap.bottlenecks[0].skill).toBe('speaking');
    expect(heatmap.bottlenecks[0].severity).toBe('high');
    expect(heatmap.bottlenecks[1].skill).toBe('listening');
  });
});

describe('studentReportEngine', () => {
  it('consolida relatório individual, exporta CSV com BOM UTF-8 e escape seguro e abre impressão', () => {
    const s1 = makeStudent({
      id: 'stu-1',
      name: '=Ana',
      email: 'ana@escola.com',
      classId: 'cls-b1',
      assignedTeacherId: 'prof-1',
      xp: 450,
      streakDays: 6,
      skillScores: { listening: 70, reading: 85, speaking: 65, writing: 80 },
      examAttempts: [
        {
          id: 'ex-1',
          examId: 'mock-1',
          examTypeId: 'ielts',
          languageCode: 'en',
          officialScoreLabel: 'B1',
          rawPercent: 78,
          passed: true,
          sectionScores: {},
          completedAt: '2026-12-01T10:00:00.000Z',
        },
      ],
    });

    const report = buildStudentIndividualReport(makeState([s1]), 'stu-1', {
      teacherNote: 'Excelente evolução em leitura.',
    });

    expect(report).not.toBeNull();
    expect(report!.className).toBe('Turma B1 Noite');
    expect(report!.teacherName).toBe('Prof. Clara');
    expect(report!.avgExamScore).toBe(78);
    expect(report!.avgCustomAssessmentScore).toBe(90);
    expect(report!.attendanceRatePercent).toBe(100);
    expect(report!.submissionsReviewed).toBe(1);

    const csv = exportStudentReportCsv(report!);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain("'=Ana");
    expect(csv).toContain('Excelente evolução em leitura.');

    const writeMock = vi.fn();
    const openMock = vi.fn(() => ({
      document: { open: vi.fn(), write: writeMock, close: vi.fn() },
    }));
    vi.stubGlobal('window', { open: openMock });
    try {
      expect(openPrintableStudentReport(report!)).toBe(true);
      expect(writeMock).toHaveBeenCalledTimes(1);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
