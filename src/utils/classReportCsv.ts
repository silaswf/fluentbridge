/**
 * @file src/utils/classReportCsv.ts
 * @description Exportador seguro de CSV do Mapa de Calor CEFR da turma (PROF-12 / Ciclo 12) com neutralização contra CSV Formula Injection.
 * @exports sanitizeCsvCell, buildClassCefrReportCsv, triggerCsvDownload
 */
import type { CefrHeatmapRow, CefrSkillKey } from './cefrHeatmapEngine';

const SKILLS: CefrSkillKey[] = ['listening', 'reading', 'speaking', 'writing'];

/**
 * Neutraliza caracteres perigosos de fórmula em planilhas (`=`, `+`, `-`, `@`, `\t`, `\r`)
 * e aplica escaping RFC 4180.
 */
export function sanitizeCsvCell(raw: unknown): string {
  let str = String(raw ?? '');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return /[",\n\r]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

export function buildClassCefrReportCsv(
  rows: CefrHeatmapRow[],
  classLabel?: string,
): string {
  const header = [
    'Turma',
    'Aluno',
    'Nivel_CEFR',
    'Media_Geral',
    ...SKILLS.map((s) => s.toUpperCase()),
  ].join(',');

  const lines = rows.map((row) => {
    const scoreOf = (skill: CefrSkillKey): string | number => {
      const cell = row.cells?.[skill];
      return cell && typeof cell.score === 'number' ? cell.score : '';
    };
    return [
      classLabel ?? row.className,
      row.studentName,
      row.cefrLevel,
      typeof row.overallScore === 'number' ? row.overallScore : '',
      ...SKILLS.map(scoreOf),
    ]
      .map(sanitizeCsvCell)
      .join(',');
  });

  return [header, ...lines].join('\n');
}

export function triggerCsvDownload(filename: string, csvContent: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  globalThis.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
