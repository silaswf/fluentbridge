/**
 * @file src/components/teacher/ClassCefrHeatmapTab.tsx
 * @description Mapa de Calor CEFR por turma e idioma (B2B 4.0): exibe matriz de habilidades, gargalos pedagógicos e botão Boletim 1:1 por aluno.
 * @exports ClassCefrHeatmapTab
 */
import { useMemo, useState } from 'react';
import { AlertTriangle, Download, FileText, Flame, TrendingUp } from 'lucide-react';
import type { LanguageCode, PlatformState } from '../../types/learning';
import { LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import { buildClassCefrReportCsv, triggerCsvDownload } from '../../utils/classReportCsv';
import {
  buildClassCefrHeatmap,
  type CefrHeatmapBand,
  type CefrSkillKey,
} from '../../utils/cefrHeatmapEngine';

interface ClassCefrHeatmapTabProps {
  state: PlatformState;
  classes?: PlatformState['classes'];
  onOpenStudentReport: (studentId: string, languageCode?: LanguageCode) => void;
}

const SKILL_LABELS: Record<CefrSkillKey, string> = {
  listening: 'Listening',
  reading: 'Reading',
  speaking: 'Speaking',
  writing: 'Writing',
};

const BAND_STYLES: Record<CefrHeatmapBand, string> = {
  critical:
    'bg-rose-100 text-rose-900 ring-1 ring-rose-300 dark:bg-rose-950/80 dark:text-rose-100 dark:ring-rose-700',
  attention:
    'bg-amber-100 text-amber-950 ring-1 ring-amber-300 dark:bg-amber-950/80 dark:text-amber-100 dark:ring-amber-700',
  proficient:
    'bg-emerald-100 text-emerald-950 ring-1 ring-emerald-300 dark:bg-emerald-950/80 dark:text-emerald-100 dark:ring-emerald-700',
};

export function ClassCefrHeatmapTab({
  state,
  classes,
  onOpenStudentReport,
}: ClassCefrHeatmapTabProps) {
  const availableClasses = classes ?? state.classes;
  const [selectedClassId, setSelectedClassId] = useState<string>('');
  const [selectedLang, setSelectedLang] = useState<LanguageCode | ''>('');

  const heatmap = useMemo(
    () =>
      buildClassCefrHeatmap(state, {
        classId: selectedClassId || undefined,
        languageCode: selectedLang || undefined,
      }),
    [state, selectedClassId, selectedLang],
  );

  return (
    <div data-testid="cefr-heatmap-view" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
        <div>
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
            <Flame className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <span>Mapa de Calor CEFR da Turma</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Diagnóstico por habilidade (Listening, Reading, Speaking, Writing) e detecção de gargalos pedagógicos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filtrar turma no mapa de calor"
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">Todas as turmas</option>
            {availableClasses.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name} ({cls.level})
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar idioma no mapa de calor"
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value as LanguageCode | '')}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">Todos os idiomas</option>
            {LANGUAGE_COURSES_META.map((course) => (
              <option key={course.code} value={course.code}>
                {course.flag} {course.namePt}
              </option>
            ))}
          </select>

          <button
            type="button"
            data-testid="export-class-csv-btn"
            disabled={heatmap.rows.length === 0}
            onClick={() => {
              const cls = availableClasses.find((c) => c.id === selectedClassId);
              const csv = buildClassCefrReportCsv(heatmap.rows, cls?.name);
              const slug = (cls?.name ?? 'turmas').toLowerCase().replace(/[^a-z0-9]+/g, '-');
              triggerCsvDownload(`fluentbridge-cefr-${slug}.csv`, csv);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Exportar CSV</span>
          </button>
        </div>
      </div>

      {/* Averages & Bottlenecks */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
          {(['listening', 'reading', 'speaking', 'writing'] as CefrSkillKey[]).map(
            (skill) => {
              const avg = heatmap.skillAverages[skill];
              return (
                <div
                  key={skill}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                    <span>{SKILL_LABELS[skill]}</span>
                    <TrendingUp className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="mt-2 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-100">
                    {avg}%
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Média do grupo
                  </p>
                </div>
              );
            },
          )}
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-800 dark:bg-amber-950/40 lg:col-span-5">
          <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-950 dark:text-amber-100">
            <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-300" />
            <span>Gargalos Prioritários ({heatmap.bottlenecks.length})</span>
          </h3>
          {heatmap.bottlenecks.length === 0 ? (
            <p className="mt-2 text-xs font-medium text-emerald-900 dark:text-emerald-200">
              Nenhum gargalo crítico encontrado neste recorte.
            </p>
          ) : (
            <ul className="mt-2 space-y-2">
              {heatmap.bottlenecks.slice(0, 3).map((b) => (
                <li
                  key={b.skill}
                  className="rounded-xl border border-amber-200/80 bg-white px-3 py-2 text-xs text-slate-800 dark:border-amber-800 dark:bg-slate-900 dark:text-slate-100"
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>
                      {SKILL_LABELS[b.skill]} · Média {b.averageScore}%
                    </span>
                    <span className="font-mono text-[10px] text-rose-700 dark:text-rose-300">
                      {b.belowTargetCount} abaixo de 70%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                    {b.recommendationPt}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Heatmap Matrix Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900">
        {heatmap.rows.length === 0 ? (
          <p className="p-6 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
            Nenhum aluno encontrado para os filtros selecionados.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table
              data-testid="cefr-heatmap-table"
              className="w-full min-w-[680px] border-collapse text-left text-xs"
            >
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <th className="px-4 py-3">Aluno</th>
                  <th className="px-3 py-3">Turma</th>
                  <th className="px-3 py-3 text-center">CEFR</th>
                  <th className="px-3 py-3 text-center">Listening</th>
                  <th className="px-3 py-3 text-center">Reading</th>
                  <th className="px-3 py-3 text-center">Speaking</th>
                  <th className="px-3 py-3 text-center">Writing</th>
                  <th className="px-3 py-3 text-center">Geral</th>
                  <th className="px-4 py-3 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {heatmap.rows.map((row) => (
                  <tr
                    key={row.studentId}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50"
                  >
                    <td className="px-4 py-3 font-bold text-slate-900 dark:text-slate-100">
                      {row.studentName}
                    </td>
                    <td className="px-3 py-3 text-slate-600 dark:text-slate-300">
                      {row.className}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <span className="rounded-full bg-blue-100 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-900 dark:bg-blue-950/70 dark:text-blue-200">
                        {row.cefrLevel}
                      </span>
                    </td>
                    {(['listening', 'reading', 'speaking', 'writing'] as CefrSkillKey[]).map(
                      (skill) => {
                        const cell = row.cells[skill];
                        return (
                          <td key={skill} className="px-3 py-3 text-center">
                            <span
                              className={`inline-block min-w-[48px] rounded-lg px-2 py-1 font-mono text-[11px] font-extrabold ${BAND_STYLES[cell.band]}`}
                            >
                              {cell.score}%
                            </span>
                          </td>
                        );
                      },
                    )}
                    <td className="px-3 py-3 text-center font-mono font-extrabold text-slate-900 dark:text-slate-100">
                      {row.overallScore}%
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenStudentReport(
                            row.studentId,
                            selectedLang || undefined,
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-[11px] font-bold text-indigo-900 hover:bg-indigo-100 dark:border-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-200 dark:hover:bg-indigo-900 cursor-pointer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Boletim 1:1</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
