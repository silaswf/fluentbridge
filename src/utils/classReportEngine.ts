/**
 * @file src/utils/classReportEngine.ts
 * @description Motor de boletim mensal automatizado por escola e turma: consolida métricas pedagógicas, risco de evasão, exportação CSV (UTF-8 BOM) e impressão/PDF.
 * @exports StudentMonthlyMetric, SchoolMonthlyReport, BuildSchoolMonthlyReportParams, buildSchoolMonthlyReport, exportMonthlyReportCsv, openPrintableMonthlyReport
 */
import type {
  ClassGroup,
  LiveSessionRecord,
  UserProfile,
} from '../types/learning';
import {
  DEFAULT_SCHOOL_ID,
  resolveEntitySchoolId,
  resolveUserSchoolId,
} from './tenantEngine';

export interface StudentMonthlyMetric {
  studentId: string;
  name: string;
  email: string;
  className: string;
  teacherName: string;
  completedUnits: number;
  xp: number;
  streakDays: number;
  avgExamScore: number;
  attendanceCount: number;
  daysInactive: number;
  atDropoutRisk: boolean;
}

export interface SchoolMonthlyReport {
  schoolName: string;
  monthLabel: string;
  generatedAt: string;
  totalStudents: number;
  atRiskCount: number;
  avgExamScore: number;
  totalCompletedUnits: number;
  rows: StudentMonthlyMetric[];
}

export interface BuildSchoolMonthlyReportParams {
  schoolName: string;
  schoolId: string;
  users: UserProfile[];
  classes: ClassGroup[];
  liveSessions?: LiveSessionRecord[];
  nowMs?: number;
}

const MS_PER_DAY = 86_400_000;

function computeDaysInactive(
  lastStudyDate: string | undefined,
  createdAt: string | undefined,
  nowMs: number,
): number {
  const raw = (lastStudyDate || createdAt || '').trim();
  if (!raw) return 0;
  const parsed = Date.parse(raw);
  if (!Number.isFinite(parsed)) return 0;
  return Math.max(0, Math.floor((nowMs - parsed) / MS_PER_DAY));
}

function formatMonthLabel(nowMs: number): string {
  try {
    const label = new Date(nowMs).toLocaleDateString('pt-BR', {
      month: 'long',
      year: 'numeric',
    });
    return label.charAt(0).toUpperCase() + label.slice(1);
  } catch {
    return new Date(nowMs).toISOString().slice(0, 7);
  }
}

export function buildSchoolMonthlyReport({
  schoolName,
  schoolId,
  users,
  classes,
  liveSessions = [],
  nowMs = Date.now(),
}: BuildSchoolMonthlyReportParams): SchoolMonthlyReport {
  const targetSchoolId = schoolId.trim() || DEFAULT_SCHOOL_ID;

  const schoolUsers = users.filter(
    (u) => resolveUserSchoolId(u) === targetSchoolId,
  );
  const students = schoolUsers.filter((u) => u.role === 'student');
  const teacherById = new Map(
    schoolUsers
      .filter((u) => u.role === 'teacher')
      .map((t) => [t.id, t.teacherDisplayName || t.name]),
  );

  const classById = new Map(
    classes
      .filter((c) => resolveEntitySchoolId(c) === targetSchoolId)
      .map((c) => [c.id, c]),
  );

  const schoolSessions = liveSessions.filter(
    (ls) => resolveEntitySchoolId(ls) === targetSchoolId,
  );

  const rows: StudentMonthlyMetric[] = students.map((student) => {
    const cls = student.classId ? classById.get(student.classId) : undefined;
    const className = cls?.name ?? 'Individual';
    const effectiveTeacherId = student.assignedTeacherId || cls?.teacherId;
    const teacherName =
      (effectiveTeacherId && teacherById.get(effectiveTeacherId)) ||
      'Sem professor';

    const attempts = student.examAttempts ?? [];
    const avgExamScore =
      attempts.length > 0
        ? Math.round(
            attempts.reduce((sum, a) => sum + (a.rawPercent || 0), 0) /
              attempts.length,
          )
        : 0;

    const attendanceCount = schoolSessions.reduce((count, session) => {
      const status = session.attendance?.[student.id];
      return status === 'present' || status === 'late' ? count + 1 : count;
    }, 0);

    const daysInactive = computeDaysInactive(
      student.lastStudyDate,
      student.createdAt,
      nowMs,
    );

    return {
      studentId: student.id,
      name: student.name,
      email: student.email,
      className,
      teacherName,
      completedUnits: student.completedTopicIds?.length ?? 0,
      xp: student.xp ?? 0,
      streakDays: student.streakDays ?? 0,
      avgExamScore,
      attendanceCount,
      daysInactive,
      atDropoutRisk: daysInactive > 7,
    };
  });

  const rowsWithExams = rows.filter((_, idx) => {
    const stu = students[idx];
    return (stu?.examAttempts?.length ?? 0) > 0;
  });

  const avgExamScore =
    rowsWithExams.length > 0
      ? Math.round(
          rowsWithExams.reduce((sum, r) => sum + r.avgExamScore, 0) /
            rowsWithExams.length,
        )
      : 0;

  return {
    schoolName: schoolName.trim() || 'FluentBridge Academy',
    monthLabel: formatMonthLabel(nowMs),
    generatedAt: new Date(nowMs).toISOString(),
    totalStudents: rows.length,
    atRiskCount: rows.filter((r) => r.atDropoutRisk).length,
    avgExamScore,
    totalCompletedUnits: rows.reduce((sum, r) => sum + r.completedUnits, 0),
    rows,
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

export function exportMonthlyReportCsv(report: SchoolMonthlyReport): string {
  const headers = [
    'Aluno',
    'E-mail',
    'Turma',
    'Professor',
    'Unidades Concluídas',
    'XP',
    'Ofensiva (dias)',
    'Média Simulados (%)',
    'Presenças',
    'Dias Inativos',
    'Risco de Evasão',
  ];

  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...report.rows.map((row) =>
      [
        row.name,
        row.email,
        row.className,
        row.teacherName,
        row.completedUnits,
        row.xp,
        row.streakDays,
        row.avgExamScore,
        row.attendanceCount,
        row.daysInactive,
        row.atDropoutRisk ? 'Sim' : 'Não',
      ]
        .map(escapeCsvCell)
        .join(','),
    ),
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

export function openPrintableMonthlyReport(
  report: SchoolMonthlyReport,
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

  const rowsHtml = report.rows
    .map(
      (r) => `
      <tr>
        <td>${escapeHtml(r.name)}<br/><small style="color:#64748b">${escapeHtml(r.email)}</small></td>
        <td>${escapeHtml(r.className)}</td>
        <td>${escapeHtml(r.teacherName)}</td>
        <td style="text-align:center">${r.completedUnits}</td>
        <td style="text-align:center">${r.xp}</td>
        <td style="text-align:center">${r.streakDays}d</td>
        <td style="text-align:center">${r.avgExamScore}%</td>
        <td style="text-align:center">${r.attendanceCount}</td>
        <td style="text-align:center">${r.daysInactive}d</td>
        <td style="text-align:center;font-weight:700;color:${r.atDropoutRisk ? '#dc2626' : '#059669'}">
          ${r.atDropoutRisk ? 'Risco' : 'Ativo'}
        </td>
      </tr>`,
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Boletim Mensal - ${escapeHtml(report.schoolName)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; margin: 28px; }
    .header { border-bottom: 3px solid ${accent}; padding-bottom: 12px; margin-bottom: 20px; }
    .header h1 { margin: 0; font-size: 20px; color: ${accent}; }
    .header p { margin: 4px 0 0; font-size: 12px; color: #475569; }
    .summary { display: flex; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; }
    .card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; min-width: 130px; }
    .card span { display: block; font-size: 11px; color: #64748b; }
    .card strong { font-size: 18px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { border-bottom: 1px solid #e2e8f0; padding: 8px 6px; text-align: left; }
    th { background: #f8fafc; font-weight: 700; color: #334155; }
    @media print { body { margin: 12px; } }
  </style>
</head>
<body>
  <div class="header">
    <h1>${escapeHtml(report.schoolName)} — Boletim Mensal (${escapeHtml(report.monthLabel)})</h1>
    <p>Gerado em ${escapeHtml(new Date(report.generatedAt).toLocaleString('pt-BR'))}</p>
  </div>
  <div class="summary">
    <div class="card"><span>Total de Alunos</span><strong>${report.totalStudents}</strong></div>
    <div class="card"><span>Em Risco (&gt;7d)</span><strong>${report.atRiskCount}</strong></div>
    <div class="card"><span>Média Simulados</span><strong>${report.avgExamScore}%</strong></div>
    <div class="card"><span>Unidades Concluídas</span><strong>${report.totalCompletedUnits}</strong></div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Aluno</th>
        <th>Turma</th>
        <th>Professor</th>
        <th style="text-align:center">Unidades</th>
        <th style="text-align:center">XP</th>
        <th style="text-align:center">Ofensiva</th>
        <th style="text-align:center">Simulados</th>
        <th style="text-align:center">Presenças</th>
        <th style="text-align:center">Inativo</th>
        <th style="text-align:center">Status</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml || '<tr><td colspan="10" style="text-align:center;color:#64748b">Nenhum aluno encontrado.</td></tr>'}
    </tbody>
  </table>
</body>
</html>`;

  try {
    win.document.open();
    win.document.write(html);
    win.document.close();
    win.focus();
    win.print();
    return true;
  } catch {
    return false;
  }
}
