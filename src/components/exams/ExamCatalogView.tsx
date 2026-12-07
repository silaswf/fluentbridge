/**
 * @file src/components/exams/ExamCatalogView.tsx
 * @description Catálogo de simulados oficiais do MockExamHub com filtro de categoria, Modo Prova Real e painel de evolução comparativa.
 * @exports ExamCatalogView
 */
import { BarChart3, Clock, Lock, Mic, Play } from 'lucide-react';
import type {
  ExamPracticeCategory,
  ExamTypeMeta,
  MockExam,
} from '../../types/exams';
import type { ExamAttemptRecord, LanguageCourse } from '../../types/learning';
import { loadStoredUiLocale } from '../../utils/i18n';
import {
  getExamTextProfile,
  getExamTextProfileHint,
  getExamTextProfileLabel,
} from '../../utils/exams/examTextProfile';
import { ExamEvolutionPanel } from './ExamEvolutionPanel';
import { CATEGORY_OPTIONS } from './examHelpers';

interface ExamCatalogViewProps {
  activeCourse: LanguageCourse;
  examTypes: ExamTypeMeta[];
  exams: MockExam[];
  pastAttempts: ExamAttemptRecord[];
  selectedCategory: ExamPracticeCategory;
  realExamMode: boolean;
  showEvolutionPanel: boolean;
  onSelectCategory: (cat: ExamPracticeCategory) => void;
  onToggleRealExamMode: () => void;
  onToggleEvolutionPanel: () => void;
  onOpenChainedOralExam?: () => void;
  onStartSimulation: (exam: MockExam) => void;
}

export function ExamCatalogView({
  activeCourse,
  examTypes,
  exams,
  pastAttempts,
  selectedCategory,
  realExamMode,
  showEvolutionPanel,
  onSelectCategory,
  onToggleRealExamMode,
  onToggleEvolutionPanel,
  onOpenChainedOralExam,
  onStartSimulation,
}: ExamCatalogViewProps) {
  const uiLocale = loadStoredUiLocale();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200">
          <Clock className="h-3.5 w-3.5" />
          Simulados Oficiais Completos · Reading, Listening, Use, Writing &amp; Speaking
        </span>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
          Simulados de Proficiência — {activeCourse.flag} {activeCourse.namePt}
        </h1>
        <p className="mt-0.5 text-sm text-slate-600">
          Escolha praticar a <strong>Prova Completa</strong> (todas as habilidades juntas) ou filtre por uma categoria específica para treino focado.
        </p>
      </div>

      {/* Practice Category Filter + Real Exam Mode + Evolution Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xs">
          {CATEGORY_OPTIONS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              data-testid={`exam-category-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="real-exam-mode-toggle"
            aria-pressed={realExamMode}
            onClick={onToggleRealExamMode}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
              realExamMode
                ? 'border-rose-300 bg-rose-50 text-rose-800 shadow-2xs'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>
              {realExamMode ? 'Modo Prova Real: ATIVO' : 'Modo Prova Real'}
            </span>
          </button>

          <button
            type="button"
            data-testid="toggle-evolution-panel-btn"
            aria-pressed={showEvolutionPanel}
            onClick={onToggleEvolutionPanel}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
              showEvolutionPanel
                ? 'border-blue-300 bg-blue-600 text-white shadow-2xs'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Evolução Comparativa ({pastAttempts.length})</span>
          </button>

          {onOpenChainedOralExam && (
            <button
              type="button"
              data-testid="open-chained-oral-exam-btn"
              onClick={onOpenChainedOralExam}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2.5 text-xs font-bold text-white shadow-2xs transition hover:bg-emerald-800 cursor-pointer"
            >
              <Mic className="h-3.5 w-3.5" />
              <span>Exame Oral Encadeado</span>
            </button>
          )}
        </div>
      </div>

      {showEvolutionPanel ? (
        <ExamEvolutionPanel
          attempts={pastAttempts}
          languageNamePt={activeCourse.namePt}
        />
      ) : (
        <div className="space-y-5">
          {examTypes.map((meta) => {
            const typeExams = exams.filter((e) => e.examTypeId === meta.id);
            return (
              <section
                key={meta.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-extrabold text-slate-900">
                      {meta.name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {meta.officialOrg} · Escala: <strong>{meta.scaleLabel}</strong> ·{' '}
                      {meta.durationMinutes} min
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{meta.passingRulePt}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {typeExams.map((sim) => {
                    const best = pastAttempts.find((a) => a.examId === sim.id);
                    const textProfile = getExamTextProfile(sim);
                    return (
                      <div
                        key={sim.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-blue-800">
                              Simulado {sim.simulationNumber}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-slate-500">
                              {sim.targetCefr}
                            </span>
                          </div>
                          <h3 className="mt-2 text-xs font-bold text-slate-900">{sim.title}</h3>
                          <p className="mt-1 text-[11px] text-slate-500">
                            {sim.questions.length} questões + Writing + Speaking ({sim.speakingTask?.parts.length ?? 3} partes)
                          </p>
                          {best && (
                            <p className="mt-1.5 rounded-lg bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-800">
                              Última nota: {best.officialScoreLabel}
                            </p>
                          )}
                          {textProfile.pending && (
                            <p
                              data-testid={`exam-text-pending-${sim.id}`}
                              title={getExamTextProfileHint(uiLocale)}
                              className="mt-1.5 rounded-lg bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-800"
                            >
                              {getExamTextProfileLabel(uiLocale)} · {textProfile.totalWords}/
                              {textProfile.range.min} palavras
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          data-testid={`start-exam-${sim.id}`}
                          onClick={() => onStartSimulation(sim)}
                          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-blue-600 cursor-pointer"
                        >
                          <Play className="h-3.5 w-3.5" />
                          <span>
                            Iniciar{' '}
                            {selectedCategory === 'full'
                              ? `(${sim.durationMinutes} min)`
                              : `(${CATEGORY_OPTIONS.find((c) => c.id === selectedCategory)?.short})`}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
