/**
 * @file src/utils/__tests__/b2bV12Engines.test.ts
 * @description Testes unitários para o boletim mensal escolar (classReportEngine), histórico de alocação e transferência em lote (tenantEngine) e correção automática de provas customizadas (StudentAssessmentModal).
 * @exports none
 */
import { describe, expect, it } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type {
  ClassGroup,
  CustomAssessment,
  LiveSessionRecord,
  UserProfile,
} from '../../types/learning';
import { gradeCustomAssessment } from '../../components/StudentAssessmentModal';
import {
  buildSchoolMonthlyReport,
  exportMonthlyReportCsv,
  openPrintableMonthlyReport,
} from '../classReportEngine';
import {
  allocateUserToSchool,
  bulkReassignStudentsInSchool,
  reassignStudentTeacherInSchool,
} from '../tenantEngine';

function makeUser(overrides: Partial<UserProfile>): UserProfile {
  const base = DEFAULT_PLATFORM_STATE.users[0];
  return {
    ...base,
    id: overrides.id ?? 'u-1',
    name: overrides.name ?? 'Aluno Teste',
    email: overrides.email ?? 'aluno@teste.com',
    role: overrides.role ?? 'student',
    isMasterAdmin: overrides.isMasterAdmin ?? false,
    schoolId: overrides.schoolId ?? 'school-a',
    examAttempts: overrides.examAttempts ?? [],
    completedTopicIds: overrides.completedTopicIds ?? [],
    ...overrides,
  };
}

describe('classReportEngine (Boletim Mensal Escolar)', () => {
  it('detecta risco de evasão (> 7 dias inativo), calcula média de simulados e presenças', () => {
    const nowMs = Date.parse('2026-12-10T12:00:00.000Z');
    const teacher = makeUser({
      id: 'prof-1',
      name: 'Prof. Helena',
      email: 'helena@escola.com',
      role: 'teacher',
      schoolId: 'school-a',
    });

    const activeStudent = makeUser({
      id: 'stu-active',
      name: 'Lucas Ativo',
      email: 'lucas@escola.com',
      schoolId: 'school-a',
      assignedTeacherId: 'prof-1',
      classId: 'cls-1',
      xp: 320,
      streakDays: 5,
      completedTopicIds: ['t1', 't2'],
      lastStudyDate: '2026-12-06', // 4 dias atrás -> não está em risco
      examAttempts: [
        {
          id: 'ex-1',
          examId: 'mock-1',
          examTypeId: 'ielts',
          languageCode: 'en',
          officialScoreLabel: 'B2',
          rawPercent: 80,
          passed: true,
          sectionScores: {},
          completedAt: '2026-12-05T10:00:00.000Z',
        },
        {
          id: 'ex-2',
          examId: 'mock-2',
          examTypeId: 'ielts',
          languageCode: 'en',
          officialScoreLabel: 'B2',
          rawPercent: 90,
          passed: true,
          sectionScores: {},
          completedAt: '2026-12-06T10:00:00.000Z',
        },
      ],
    });

    const riskStudent = makeUser({
      id: 'stu-risk',
      name: 'Mariana, "Ausente"',
      email: 'mariana@escola.com',
      schoolId: 'school-a',
      assignedTeacherId: 'prof-1',
      xp: 100,
      streakDays: 0,
      completedTopicIds: ['t1'],
      lastStudyDate: '2026-11-30', // 10 dias atrás -> risco de evasão
      examAttempts: [
        {
          id: 'ex-3',
          examId: 'mock-1',
          examTypeId: 'ielts',
          languageCode: 'en',
          officialScoreLabel: 'B1',
          rawPercent: 60,
          passed: false,
          sectionScores: {},
          completedAt: '2026-11-29T10:00:00.000Z',
        },
      ],
    });

    const otherSchoolStudent = makeUser({
      id: 'stu-other',
      name: 'Intruso Beta',
      schoolId: 'school-b',
      lastStudyDate: '2026-10-01',
    });

    const classes: ClassGroup[] = [
      {
        id: 'cls-1',
        schoolId: 'school-a',
        teacherId: 'prof-1',
        name: 'Turma B1 Noite',
        code: 'B1N',
        level: 'B1',
        schedule: 'Seg/Qua 19h',
        description: 'Inglês B1',
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    ];

    const liveSessions: LiveSessionRecord[] = [
      {
        id: 'ls-1',
        schoolId: 'school-a',
        languageCode: 'en',
        teacherId: 'prof-1',
        teacherName: 'Prof. Helena',
        title: 'Aula 1',
        scheduledAt: '2026-12-04T19:00:00.000Z',
        durationMin: 60,
        roomSlug: 'room-1',
        status: 'completed',
        notes: '',
        attendance: {
          'stu-active': 'present',
          'stu-risk': 'absent',
        },
        createdAt: '2026-12-01T00:00:00.000Z',
      },
    ];

    const report = buildSchoolMonthlyReport({
      schoolName: 'Escola Alpha',
      schoolId: 'school-a',
      users: [teacher, activeStudent, riskStudent, otherSchoolStudent],
      classes,
      liveSessions,
      nowMs,
    });

    expect(report.totalStudents).toBe(2);
    expect(report.atRiskCount).toBe(1);
    expect(report.totalCompletedUnits).toBe(3);
    // Média de 85 (Lucas) e 60 (Mariana) -> 73
    expect(report.avgExamScore).toBe(73);

    const lucasRow = report.rows.find((r) => r.studentId === 'stu-active')!;
    expect(lucasRow.atDropoutRisk).toBe(false);
    expect(lucasRow.avgExamScore).toBe(85);
    expect(lucasRow.attendanceCount).toBe(1);
    expect(lucasRow.className).toBe('Turma B1 Noite');

    const marianaRow = report.rows.find((r) => r.studentId === 'stu-risk')!;
    expect(marianaRow.atDropoutRisk).toBe(true);
    expect(marianaRow.daysInactive).toBe(10);
    expect(marianaRow.attendanceCount).toBe(0);

    const csv = exportMonthlyReportCsv(report);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('"Mariana, ""Ausente"""');
    expect(csv).toContain('Turma B1 Noite');
    expect(csv).toContain('Risco de Evasão');

    // Ambiente Node sem window.open não deve lançar erro
    expect(openPrintableMonthlyReport(report)).toBe(false);
  });
});

describe('tenantEngine (Histórico de Alocação & Transferência em Lote)', () => {
  it('registra histórico em allocateUserToSchool, reassignStudentTeacherInSchool e isola bulkReassignStudentsInSchool por escola', () => {
    const profA1 = makeUser({
      id: 'prof-a1',
      name: 'Prof A1',
      role: 'teacher',
      schoolId: 'school-a',
    });
    const profA2 = makeUser({
      id: 'prof-a2',
      name: 'Prof A2',
      role: 'teacher',
      schoolId: 'school-a',
    });
    const stuA1 = makeUser({
      id: 'stu-a1',
      name: 'Aluno A1',
      schoolId: 'school-a',
      assignedTeacherId: 'prof-a1',
      enrollmentType: 'vip',
    });
    const stuA2 = makeUser({
      id: 'stu-a2',
      name: 'Aluno A2',
      schoolId: 'school-a',
      assignedTeacherId: 'prof-a1',
      enrollmentType: 'vip',
    });
    const stuB1 = makeUser({
      id: 'stu-b1',
      name: 'Aluno B1',
      schoolId: 'school-b',
      assignedTeacherId: 'prof-b1',
      enrollmentType: 'vip',
    });

    // 1. Transferência em lote na school-a tentando incluir stu-b1 (outra escola)
    const afterBulk = bulkReassignStudentsInSchool(
      [profA1, profA2, stuA1, stuA2, stuB1],
      ['stu-a1', 'stu-a2', 'stu-b1'],
      'school-a',
      'prof-a2',
      'cls-a2',
      'coord@school-a.com',
    );

    const updatedA1 = afterBulk.find((u) => u.id === 'stu-a1')!;
    const updatedA2 = afterBulk.find((u) => u.id === 'stu-a2')!;
    const untouchedB1 = afterBulk.find((u) => u.id === 'stu-b1')!;

    expect(updatedA1.assignedTeacherId).toBe('prof-a2');
    expect(updatedA1.classId).toBe('cls-a2');
    expect(updatedA1.enrollmentType).toBe('class');
    expect(updatedA1.allocationHistory).toHaveLength(1);
    expect(updatedA1.allocationHistory?.[0]).toMatchObject({
      changedBy: 'coord@school-a.com',
      fromSchoolId: 'school-a',
      toSchoolId: 'school-a',
      fromTeacherId: 'prof-a1',
      toTeacherId: 'prof-a2',
    });

    expect(updatedA2.assignedTeacherId).toBe('prof-a2');
    expect(updatedA2.allocationHistory).toHaveLength(1);

    // Multi-tenant: aluno da school-b permanece intacto
    expect(untouchedB1.assignedTeacherId).toBe('prof-b1');
    expect(untouchedB1.classId).toBeUndefined();
    expect(untouchedB1.allocationHistory).toBeUndefined();

    // 2. Troca individual também grava histórico
    const singleRes = reassignStudentTeacherInSchool(
      afterBulk,
      'stu-a1',
      'prof-a1',
      'admin@school-a.com',
    );
    expect(singleRes.ok).toBe(true);
    const a1AfterSingle = singleRes.users.find((u) => u.id === 'stu-a1')!;
    expect(a1AfterSingle.allocationHistory).toHaveLength(2);
    expect(a1AfterSingle.allocationHistory?.[1].toTeacherId).toBe('prof-a1');

    // 3. Alocação de escola grava histórico e limpa vínculos da escola antiga
    const afterSchoolMove = allocateUserToSchool(
      singleRes.users,
      [],
      'stu-a1',
      'school-b',
      'master@fluentbridge.com',
    );
    const a1InB = afterSchoolMove.find((u) => u.id === 'stu-a1')!;
    expect(a1InB.schoolId).toBe('school-b');
    expect(a1InB.assignedTeacherId).toBeUndefined();
    expect(a1InB.allocationHistory).toHaveLength(3);
    expect(a1InB.allocationHistory?.[2]).toMatchObject({
      fromSchoolId: 'school-a',
      toSchoolId: 'school-b',
      changedBy: 'master@fluentbridge.com',
    });
  });
});

describe('StudentAssessmentModal (Correção Automática de Provas)', () => {
  it('calcula scorePercent, correctCount e XP proporcional corretamente', () => {
    const assessment: CustomAssessment = {
      id: 'assess-1',
      schoolId: 'school-a',
      teacherId: 'prof-a1',
      languageCode: 'en',
      title: 'Quiz A2',
      questions: [
        {
          id: 'q1',
          prompt: 'She ___ to school every day.',
          options: ['go', 'goes', 'going', 'gone'],
          correctIndex: 1,
          explanation: 'Terceira pessoa do singular usa -es.',
        },
        {
          id: 'q2',
          prompt: 'Yesterday I ___ a movie.',
          options: ['watch', 'watching', 'watched', 'watches'],
          correctIndex: 2,
        },
        {
          id: 'q3',
          prompt: 'They ___ happy.',
          options: ['is', 'am', 'are', 'be'],
          correctIndex: 2,
        },
        {
          id: 'q4',
          prompt: 'We have ___ here since 2020.',
          options: ['live', 'lived', 'living', 'lives'],
          correctIndex: 1,
        },
      ],
      createdAt: '2026-12-01T10:00:00.000Z',
    };

    // 3 de 4 corretas -> 75%, 60 XP (75% de 4*20=80)
    const { attempt, xpEarned } = gradeCustomAssessment(
      assessment,
      [1, 2, 0, 1],
      { id: 'stu-1', name: 'Carlos', schoolId: 'school-a' },
    );

    expect(attempt.assessmentId).toBe('assess-1');
    expect(attempt.studentId).toBe('stu-1');
    expect(attempt.correctCount).toBe(3);
    expect(attempt.totalQuestions).toBe(4);
    expect(attempt.scorePercent).toBe(75);
    expect(attempt.answers).toEqual([1, 2, 0, 1]);
    expect(xpEarned).toBe(60);
  });
});
