/**
 * @file src/components/exams/ExamWritingSection.tsx
 * @description Seção de Redação Cronometrada (Writing) do MockExamHub com timer, contagem de palavras/caracteres/parágrafos e hook opcional para Writing Coach IA.
 * @exports ExamWritingSection, ExamWritingStats
 */
import { FileText, Loader2, Sparkles, Timer } from 'lucide-react';
import type { AnalyticalWritingRubric, ExamWritingTask } from '../../types/exams';
import type { LanguageCode } from '../../types/learning';
import { isRtlLanguage } from '../../utils/platform';
import { toBcp47Lang } from '../../utils/i18n';

export interface ExamWritingStats {
  wordCount: number;
  charCount: number;
  paragraphCount: number;
  progressPercent: number;
  status: 'Abaixo do mínimo' | 'Meta atingida ✓' | 'Extensão avançada ★';
}

export interface ExamWritingSectionProps {
  writingTask: ExamWritingTask;
  languageCode: LanguageCode;
  languageNamePt: string;
  writingResponse: string;
  onChangeWritingResponse: (value: string) => void;
  writingSecondsLeft: number;
  formatTimer: (secs: number) => string;
  writingStats: ExamWritingStats;
  realExamMode?: boolean;
  onRunCoach?: () => void | Promise<void>;
  isRunningCoach?: boolean;
  coachResult?: AnalyticalWritingRubric | null;
}

export function ExamWritingSection({
  writingTask,
  languageCode,
  languageNamePt,
  writingResponse,
  onChangeWritingResponse,
  writingSecondsLeft,
  formatTimer,
  writingStats,
  realExamMode = false,
  onRunCoach,
  isRunningCoach = false,
  coachResult,
}: ExamWritingSectionProps) {
  return (
    <div
      data-testid="exam-writing-section"
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 uppercase dark:bg-amber-950/60 dark:text-amber-200">
          <FileText className="h-3 w-3" />
          Writing · Redação Cronometrada
        </span>
        <span
          data-testid="writing-timer-badge"
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 font-mono text-xs font-extrabold ${
            writingSecondsLeft <= 120
              ? 'animate-pulse bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-200'
              : 'bg-amber-50 text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800'
          }`}
        >
          <Timer className="h-3.5 w-3.5" />
          <span>{formatTimer(writingSecondsLeft)}</span>
        </span>
      </div>

      <p
        dir={isRtlLanguage(languageCode) ? 'rtl' : 'ltr'}
        lang={toBcp47Lang(languageCode)}
        className="mt-2 font-display text-sm font-bold text-slate-900 dark:text-slate-100"
      >
        {writingTask.prompt}
      </p>

      {!realExamMode && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {writingTask.rubricCriteria.map((crit, cIdx) => (
            <li
              key={cIdx}
              className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              ✓ {crit}
            </li>
          ))}
        </ul>
      )}

      <textarea
        rows={6}
        value={writingResponse}
        onChange={(e) => onChangeWritingResponse(e.target.value)}
        dir={isRtlLanguage(languageCode) ? 'rtl' : 'ltr'}
        lang={toBcp47Lang(languageCode)}
        placeholder={`Escreva pelo menos ${writingTask.minWords} palavras em ${languageNamePt}...`}
        className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />

      <div className="mt-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              Palavras: <strong>{writingStats.wordCount}</strong> / mín.{' '}
              {writingTask.minWords}
            </span>
            <span>
              Caracteres: <strong>{writingStats.charCount}</strong>
            </span>
            <span>
              Parágrafos: <strong>{writingStats.paragraphCount}</strong>
            </span>
          </div>
          <span
            data-testid="writing-status-badge"
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              writingStats.status === 'Abaixo do mínimo'
                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                : writingStats.status === 'Extensão avançada ★'
                  ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                  : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
            }`}
          >
            {writingStats.status}
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all ${
              writingStats.progressPercent >= 100
                ? 'bg-emerald-500'
                : 'bg-amber-500'
            }`}
            style={{ width: `${writingStats.progressPercent}%` }}
          />
        </div>
      </div>

      {onRunCoach && (
        <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              data-testid="writing-coach-btn"
              disabled={isRunningCoach || !writingResponse.trim()}
              onClick={() => void onRunCoach()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {isRunningCoach ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Analisando redação...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Avaliar com Writing Coach IA</span>
                </>
              )}
            </button>
          </div>

          {coachResult && (
            <div
              data-testid="writing-coach-result"
              className="space-y-2.5 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs dark:border-indigo-800 dark:bg-indigo-950/30"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-indigo-950 dark:text-indigo-100">
                  Writing Coach IA · {coachResult.estimatedBandLabel}
                </span>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono font-bold text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                  {coachResult.overallPercent}%
                </span>
              </div>
              {coachResult.criteria.length > 0 && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {coachResult.criteria.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-indigo-100 bg-white/80 p-2.5 dark:border-indigo-900 dark:bg-slate-900/70"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-100">
                        <span>{c.name}</span>
                        <span>{c.score}%</span>
                      </div>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        {c.commentPt}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-emerald-800 dark:text-emerald-300">
                <strong>Pontos fortes:</strong> {coachResult.strengthsPt}
              </p>
              <p className="text-amber-800 dark:text-amber-300">
                <strong>Melhorias:</strong> {coachResult.improvementsPt}
              </p>
              {coachResult.c1c2Rewrite && (
                <div className="rounded-xl border border-indigo-200 bg-white p-2.5 dark:border-indigo-800 dark:bg-slate-900">
                  <p className="font-bold text-indigo-800 dark:text-indigo-300">
                    Reescrita C1/C2 sugerida:
                  </p>
                  <p className="mt-1 text-slate-700 dark:text-slate-200">
                    {coachResult.c1c2Rewrite}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
