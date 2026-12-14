/**
 * @file src/components/teacher/StudentIndividualReportModal.tsx
 * @description Modal de Boletim Individual 1:1 do aluno (B2B 4.0) com nota opcional do professor, exportação CSV (UTF-8 BOM) e impressão/PDF.
 * @exports StudentIndividualReportModal
 */
import { useMemo, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import type { LanguageCode, PlatformState } from '../../types/learning';
import {
  buildStudentIndividualReport,
  exportStudentReportCsv,
  openPrintableStudentReport,
} from '../../utils/studentReportEngine';

interface StudentIndividualReportModalProps {
  open: boolean;
  state: PlatformState;
  studentId: string | null;
  languageCode?: LanguageCode;
  primaryColor?: string;
  onClose: () => void;
}

export function StudentIndividualReportModal({
  open,
  state,
  studentId,
  languageCode,
  primaryColor,
  onClose,
}: StudentIndividualReportModalProps) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open: open && Boolean(studentId), onClose });
  const [teacherNote, setTeacherNote] = useState('');

  const report = useMemo(() => {
    if (!open || !studentId) return null;
    return buildStudentIndividualReport(state, studentId, {
      teacherNote,
      languageCode,
    });
  }, [open, state, studentId, teacherNote, languageCode]);

  if (!open || !report) return null;

  const handleDownloadCsv = () => {
    const csv = exportStudentReportCsv(report);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `boletim-${report.studentName.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      data-testid="student-individual-report-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label={`Boletim individual de ${report.studentName}`}
        className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200">
              Boletim Individual 1:1 · CEFR {report.cefrLevel}
            </span>
            <h2 className="mt-1.5 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {report.studentName}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {report.schoolName} · Turma: {report.className} · Prof. {report.teacherName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar boletim"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Listening</p>
            <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {report.skillScores.listening}%
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Reading</p>
            <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {report.skillScores.reading}%
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Speaking</p>
            <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {report.skillScores.speaking}%
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Writing</p>
            <p className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-slate-100">
              {report.skillScores.writing}%
            </p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
          <div className="rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Unidades: </span>
            <strong className="font-mono text-slate-900 dark:text-slate-100">{report.completedUnits}</strong>
          </div>
          <div className="rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Simulados: </span>
            <strong className="font-mono text-slate-900 dark:text-slate-100">{report.avgExamScore}%</strong>
          </div>
          <div className="rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Provas Turma: </span>
            <strong className="font-mono text-slate-900 dark:text-slate-100">{report.avgCustomAssessmentScore}%</strong>
          </div>
          <div className="rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Frequência: </span>
            <strong className="font-mono text-slate-900 dark:text-slate-100">{report.attendanceRatePercent}%</strong>
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="student-report-teacher-note"
            className="text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            Observação do Professor (opcional — incluída no CSV e PDF)
          </label>
          <textarea
            id="student-report-teacher-note"
            rows={3}
            value={teacherNote}
            onChange={(e) => setTeacherNote(e.target.value)}
            placeholder="Ex: Excelente evolução em Speaking; reforçar tempos verbais no próximo módulo."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          >
            Fechar
          </button>
          <button
            type="button"
            data-testid="student-report-csv-btn"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-200 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exportar CSV</span>
          </button>
          <button
            type="button"
            data-testid="student-report-print-btn"
            onClick={() => openPrintableStudentReport(report, primaryColor)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Imprimir / PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
