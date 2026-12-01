/**
 * @file src/utils/studentReportEngine.ts
 * @description Motor de relatório individual de aluno (B2B 4.0): consolida habilidades CEFR, frequência, entregas, simulados, provas customizadas e exporta em CSV (UTF-8 BOM) ou impressão/PDF.
 * @exports StudentIndividualReport, BuildStudentReportOptions, buildStudentIndividualReport, exportStudentReportCsv, openPrintableStudentReport
 */
import type {
  CEFRLevel,
  LanguageCode,
  PlatformState,
  SkillType,
} from '../types/learning';

export interface StudentIndividualReport {
  schoolName: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  className: string;
  teacherName: string;
  languageCode: LanguageCode;
  cefrLevel: CEFRLevel;
  xp: number;
  streakDays: number;
  completedUnits: number;
  skillScores: Record<SkillType, number>;
  vocabTotal: number;
  vocabMastered: number;
  submissionsTotal: number;
  submissionsReviewed: number;
  examAttemptsCount: number;
  avgExamScore: number;
  customAssessmentsCount: number;
  avgCustomAssessmentScore: number;
  attendancePresent: number;
  attendanceTotal: number;
  attendanceRatePercent: number;
  teacherNote: string;
  generatedAt: string;
}

export interface BuildStudentReportOptions {
  teacherNote?: string;
  languageCode?: LanguageCode;
}

/**
 * Consolida os indicadores individuais de um aluno a partir do `PlatformState`.
 */
export function buildStudentIndividualReport(
  state: PlatformState,
  studentId: string,
  options?: BuildStudentReportOptions,
): StudentIndividualReport | null {
  const student = (state.users ?? []).find(
    (u) => u.id === studentId && u.role === 'student',
  );
  if (!student) return null;

  const languageCode = options?.languageCode ?? student.activeLanguage;
  const cefrLevel: CEFRLevel =
    student.recommendedLevelByLanguage?.[languageCode] ??
    student.recommendedLevel ??
    'A1';

  const cls = student.classId
    ? (state.classes ?? []).find((c) => c.id === student.classId)
    : undefined;
  const effectiveTeacherId = student.assignedTeacherId || cls?.teacherId;
  const teacher = effectiveTeacherId
    ? (state.users ?? []).find((u) => u.id === effectiveTeacherId)
    : undefined;

  const school = student.schoolId
    ? (state.schools ?? []).find((s) => s.id === student.schoolId)
    : undefined;

  const vocabList = (student.vocab ?? []).filter(
    (v) => !v.languageCode || v.languageCode === languageCode,
  );
  const vocabMastered = vocabList.filter(
    (v) => v.strength === 'mastered',
  ).length;

  const studentSubs = (state.submissions ?? []).filter(
    (s) =>
      s.studentId === student.id &&
      (!s.languageCode || s.languageCode === languageCode),
  );
  const submissionsReviewed = studentSubs.filter(
    (s) => s.status === 'reviewed',
  ).length;

  const examAttempts = (student.examAttempts ?? []).filter(
    (e) => e.languageCode === languageCode,
  );
  const avgExamScore =
    examAttempts.length > 0
      ? Math.round(
          examAttempts.reduce((sum, a) => sum + (a.rawPercent || 0), 0) /
            examAttempts.length,
        )
      : 0;

  const customAttempts = (state.assessmentAttempts ?? []).filter(
    (a) => a.studentId === student.id,
  );
  const avgCustomAssessmentScore =
    customAttempts.length > 0
      ? Math.round(
          customAttempts.reduce((sum, a) => sum + (a.scorePercent || 0), 0) /
            customAttempts.length,
        )
      : 0;

  let attendancePresent = 0;
  let attendanceTotal = 0;
  for (const session of state.liveSessions ?? []) {
    const status = session.attendance?.[student.id];
    if (status) {
      attendanceTotal += 1;
      if (status === 'present' || status === 'late') {
        attendancePresent += 1;
      }
    }
  }
  const attendanceRatePercent =
    attendanceTotal > 0
      ? Math.round((attendancePresent / attendanceTotal) * 100)
      : 0;

  return {
    schoolName: school?.name || state.schoolName || 'FluentBridge Academy',
    studentId: student.id,
    studentName: student.name,
    studentEmail: student.email,
    className: cls?.name || 'Individual',
    teacherName:
      teacher?.teacherDisplayName ||
      teacher?.name ||
      state.teacherName ||
      'Sem professor',
    languageCode,
    cefrLevel,
    xp: options?.languageCode
      ? (student.xpByLanguage?.[languageCode] ?? student.xp ?? 0)
      : (student.xp ?? 0),
    streakDays: student.streakDays ?? 0,
    completedUnits: student.completedTopicIds?.length ?? 0,
    skillScores: {
      listening: student.skillScores?.listening ?? 0,
      reading: student.skillScores?.reading ?? 0,
      speaking: student.skillScores?.speaking ?? 0,
      writing: student.skillScores?.writing ?? 0,
    },
    vocabTotal: vocabList.length,
    vocabMastered,
    submissionsTotal: studentSubs.length,
    submissionsReviewed,
    examAttemptsCount: examAttempts.length,
    avgExamScore,
    customAssessmentsCount: customAttempts.length,
    avgCustomAssessmentScore,
    attendancePresent,
    attendanceTotal,
    attendanceRatePercent,
    teacherNote: options?.teacherNote?.trim() ?? '',
    generatedAt: new Date().toISOString(),
  };
}

function escapeCsvCell(value: string | number | boolean): string {
  const raw = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  if (/[",\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

/**
 * Exporta o relatório individual do aluno em CSV compatível com Excel (UTF-8 BOM).
 */
export function exportStudentReportCsv(report: StudentIndividualReport): string {
  const headers = [
    'Escola',
    'Aluno',
    'E-mail',
    'Turma',
    'Professor',
    'Idioma',
    'Nível CEFR',
    'XP',
    'Ofensiva (dias)',
    'Unidades Concluídas',
    'Listening (%)',
    'Reading (%)',
    'Speaking (%)',
    'Writing (%)',
    'Vocabulário Dominado',
    'Vocabulário Total',
    'Entregas Avaliadas',
    'Entregas Totais',
    'Simulados (%)',
    'Provas Customizadas (%)',
    'Frequência (%)',
    'Observação do Professor',
  ];

  const row = [
    report.schoolName,
    report.studentName,
    report.studentEmail,
    report.className,
    report.teacherName,
    report.languageCode,
    report.cefrLevel,
    report.xp,
    report.streakDays,
    report.completedUnits,
    report.skillScores.listening,
    report.skillScores.reading,
    report.skillScores.speaking,
    report.skillScores.writing,
    report.vocabMastered,
    report.vocabTotal,
    report.submissionsReviewed,
    report.submissionsTotal,
    report.avgExamScore,
    report.avgCustomAssessmentScore,
    report.attendanceRatePercent,
    report.teacherNote,
  ];

  const lines = [
    headers.map(escapeCsvCell).join(','),
    row.map(escapeCsvCell).join(','),
  ];

  return `\uFEFF${lines.join('\r\n')}`;
}

function escapeHtml(text: string | number): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Abre uma janela de impressão/PDF formatada com o relatório individual do aluno.
 */
export function openPrintableStudentReport(
  report: StudentIndividualReport,
  primaryColor = '#116DFF',
): boolean {
  if (typeof window === 'undefined' || typeof window.open !== 'function') {
    return false;
  }

  const win = window.open('', '_blank');
  if (!win) {
    return false;
  }

  const accent = /^#[0-9a-fA-F]{3,8}$/.test(primaryColor)
    ? primaryColor
    : '#116DFF';

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Relatório Individual - ${escapeHtml(report.studentName)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; margin: 28px; }
    .header { border-bottom: 3px solid ${accent}; padding-bottom: 12px; margin-bottom: 20px; }
    .header h1 { margin: 0; font-size: 20px; color: ${accent}; }
    .header p { margin: 4px 0 0; font-size: 12px; color: #475569; }
    .grid { display: grid; grid-template-columns: repeat(4, minmax(120px, 1fr)); gap: 12px; margin-bottom: 20px; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 12px; }
    .card span { display: block; font-size: 11px; color: #64748b; }
    .card strong { font-size: 18px; }
    .note { border-left: 4px solid ${accent}; background: #f8fafc; padding: 12px; margin-top: 16px; font-size: 13px; }
    @media print { body { margin: 12px; } }
  </style>
</head>
<body>
  <div class="header">
    <h1>${escapeHtml(report.schoolName)} — Relatório Individual</h1>
    <p>${escapeHtml(report.studentName)} (${escapeHtml(report.studentEmail)}) · Turma: ${escapeHtml(report.className)} · Prof.: ${escapeHtml(report.teacherName)} · CEFR ${escapeHtml(report.cefrLevel)}</p>
  </div>
  <div class="grid">
    <div class="card"><span>Listening</span><strong>${report.skillScores.listening}%</strong></div>
    <div class="card"><span>Reading</span><strong>${report.skillScores.reading}%</strong></div>
    <div class="card"><span>Speaking</span><strong>${report.skillScores.speaking}%</strong></div>
    <div class="card"><span>Writing</span><strong>${report.skillScores.writing}%</strong></div>
    <div class="card"><span>Unidades</span><strong>${report.completedUnits}</strong></div>
    <div class="card"><span>Simulados</span><strong>${report.avgExamScore}%</strong></div>
    <div class="card"><span>Provas Turma</span><strong>${report.avgCustomAssessmentScore}%</strong></div>
    <div class="card"><span>Frequência</span><strong>${report.attendanceRatePercent}%</strong></div>
  </div>
  ${
    report.teacherNote
      ? `<div class="note"><strong>Observação do Professor:</strong><br/>${escapeHtml(report.teacherNote)}</div>`
      : ''
  }
  <script>window.print();</script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
  return true;
}
