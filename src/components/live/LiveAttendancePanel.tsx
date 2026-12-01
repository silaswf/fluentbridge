/**
 * @file src/components/live/LiveAttendancePanel.tsx
 * @description Diário de classe e lista de presença com pontuação de participação (1-5) e exportação CSV para aulas ao vivo.
 * @exports LiveAttendancePanel
 */
import { ClipboardList, Download } from 'lucide-react';
import type { LiveSessionRecord, UserProfile } from '../../types/learning';

export type AttendanceStatus = 'present' | 'absent' | 'late';

interface LiveAttendancePanelProps {
  session: LiveSessionRecord;
  students: UserProfile[];
  attendance: Record<string, AttendanceStatus>;
  participation: Record<string, number>;
  onUpdateAttendance: (studentId: string, status: AttendanceStatus) => void;
  onUpdateParticipation: (studentId: string, score: number) => void;
}

export function LiveAttendancePanel({
  session,
  students,
  attendance,
  participation,
  onUpdateAttendance,
  onUpdateParticipation,
}: LiveAttendancePanelProps) {
  const sessionStudents = session.studentId
    ? students.filter((st) => st.id === session.studentId)
    : session.classId
      ? students.filter((st) => st.classId === session.classId)
      : students;

  const handleExportAttendanceCsv = () => {
    const statusLabel = (s?: AttendanceStatus) =>
      s === 'present'
        ? 'Presente'
        : s === 'late'
          ? 'Atraso'
          : s === 'absent'
            ? 'Falta'
            : 'Não marcado';
    const header = 'Sessao,Data,Aluno,Email,Presenca,Participacao';
    const rows = sessionStudents.map((st) =>
      [
        `"${session.title.replace(/"/g, '""')}"`,
        `"${session.scheduledAt}"`,
        `"${st.name.replace(/"/g, '""')}"`,
        `"${st.email}"`,
        `"${statusLabel(attendance[st.id])}"`,
        participation[st.id] ?? '',
      ].join(','),
    );
    const blob = new Blob([[header, ...rows].join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `presenca-${session.roomSlug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      data-testid="live-session-attendance-panel"
      className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
          <ClipboardList className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>Diário de Classe &amp; Lista de Presença</span>
        </h4>
        <button
          type="button"
          onClick={handleExportAttendanceCsv}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Exportar Presença CSV</span>
        </button>
      </div>

      {sessionStudents.length === 0 ? (
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Nenhum aluno vinculado a esta sessão.
        </p>
      ) : (
        <div className="space-y-2">
          {sessionStudents.map((st) => {
            const stStatus = attendance[st.id];
            const stScore = participation[st.id] ?? 0;
            return (
              <div
                key={st.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-100">{st.name}</p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">{st.email}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                    {(
                      [
                        ['present', 'Presente'],
                        ['late', 'Atraso'],
                        ['absent', 'Falta'],
                      ] as const
                    ).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => onUpdateAttendance(st.id, val)}
                        className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                          stStatus === val
                            ? val === 'present'
                              ? 'bg-emerald-600 text-white'
                              : val === 'late'
                                ? 'bg-amber-500 text-white'
                                : 'bg-rose-600 text-white'
                            : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1" aria-label={`Participação de ${st.name}`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => onUpdateParticipation(st.id, n)}
                        className={`h-6 w-6 rounded-md font-mono text-[11px] font-bold cursor-pointer ${
                          stScore === n
                            ? 'bg-indigo-600 text-white'
                            : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
