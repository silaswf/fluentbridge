/**
 * @file src/components/exams/ExamResultView.tsx
 * @description Tela de resultado detalhado do simulado com escala oficial, comparação com tentativa anterior, rubricas analíticas de Writing/Speaking e gabarito comentado.
 * @exports ExamResultView
 */
import {
  CheckCircle2,
  FileText,
  Loader2,
  Mic,
  RotateCcw,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import type {
  AnalyticalWritingRubric,
  ExamTypeMeta,
  MockExam,
  SpeakingEvaluationResult,
} from '../../types/exams';
import type { ExamAttemptRecord } from '../../types/learning';
import type { GradedExamResult } from '../../utils/examScoring';

interface ExamResultViewProps {
  activeExam: MockExam;
  activeMeta: ExamTypeMeta;
  result: GradedExamResult;
  previousAttempt: ExamAttemptRecord | null;
  isAiGrading: boolean;
  includeReading: boolean;
  includeListening: boolean;
  includeLangUse: boolean;
  includeWriting: boolean;
  includeSpeaking: boolean;
  writingRubric: AnalyticalWritingRubric | null;
  speakingEval: SpeakingEvaluationResult | null;
  answers: Record<string, number>;
  onRestart: () => void;
}

export function ExamResultView({
  activeExam,
  activeMeta,
  result,
  previousAttempt,
  isAiGrading,
  includeReading,
  includeListening,
  includeLangUse,
  includeWriting,
  includeSpeaking,
  writingRubric,
  speakingEval,
  answers,
  onRestart,
}: ExamResultViewProps) {
  return (
    <div className="space-y-6">
      <div
        data-testid="exam-result-card"
        className={`rounded-3xl border p-6 shadow-sm ${
          result.passed
            ? 'border-emerald-200 bg-emerald-50/70'
            : 'border-amber-200 bg-amber-50/70'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-slate-900 px-3 py-1 text-xs font-bold text-slate-800 shadow-2xs">
              {result.passed ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              ) : (
                <XCircle className="h-4 w-4 text-amber-600" />
              )}
              {result.passed
                ? 'Desempenho Aprovado / Competente'
                : 'Abaixo da Nota de Corte'}
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
              {result.officialLabel}
            </h2>
            <p className="mt-1 text-xs font-semibold text-slate-700">
              Faixa Equivalente: <strong>{result.matchedBand.label}</strong> (CEFR{' '}
              <strong>{result.matchedBand.cefr}</strong>) — {result.matchedBand.meaningPt}
            </p>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Refazer Simulado</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {(['reading', 'listening', 'language_use', 'writing', 'speaking'] as const).map(
            (sec) => (
              <div
                key={sec}
                className="rounded-2xl bg-white dark:bg-slate-900 p-3 text-center shadow-2xs"
              >
                <p className="text-[10px] font-bold text-slate-500 uppercase">
                  {sec === 'language_use' ? 'Use of Lang' : sec}
                </p>
                <p className="mt-1 font-mono text-xl font-extrabold text-slate-900">
                  {sec === 'speaking' && speakingEval
                    ? `${speakingEval.overallPercent}%`
                    : `${result.sectionBreakdown[sec].percent}%`}
                </p>
              </div>
            ),
          )}
        </div>
      </div>

      {previousAttempt && (
        <div
          data-testid="previous-attempt-comparison"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-4 shadow-2xs"
        >
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase">
              Comparação com Tentativa Anterior ({previousAttempt.completedAt})
            </p>
            <p className="mt-0.5 text-xs font-semibold text-slate-700">
              Anterior: <strong>{previousAttempt.officialScoreLabel}</strong> ({previousAttempt.rawPercent}%) · Atual: <strong>{result.officialLabel}</strong> ({result.rawPercent}%)
            </p>
          </div>
          {(() => {
            const delta = result.rawPercent - previousAttempt.rawPercent;
            return (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs font-extrabold ${
                  delta > 0
                    ? 'bg-emerald-100 text-emerald-800'
                    : delta < 0
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-slate-100 text-slate-700'
                }`}
              >
                {delta >= 0 ? (
                  <TrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5" />
                )}
                <span>
                  {delta >= 0 ? '+' : ''}
                  {delta}%
                </span>
              </span>
            );
          })()}
        </div>
      )}

      {isAiGrading && (
        <div className="flex items-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-xs font-bold text-indigo-800">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Analisando Redação &amp; Speaking nos critérios oficiais via IA...</span>
        </div>
      )}

      {includeWriting && writingRubric && (
        <div
          data-testid="writing-analytical-rubric"
          className="space-y-4 rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-slate-900">
                <FileText className="h-4.5 w-4.5 text-amber-600" />
                <span>Rubrica Analítica de Redação (Writing)</span>
              </h3>
              <p className="text-xs text-slate-500">
                {writingRubric.usedAi
                  ? 'Avaliação detalhada por examinador IA (/api/gemini-tutor)'
                  : 'Avaliação analítica local por critério oficial'}
                {' · '}Estimativa: <strong>{writingRubric.estimatedBandLabel}</strong>
              </p>
            </div>
            <span className="rounded-full bg-amber-100 px-3 py-1 font-mono text-xs font-extrabold text-amber-900">
              {writingRubric.overallPercent}%
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {writingRubric.criteria.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <span>{c.name}</span>
                  <span className="font-mono text-blue-700">{c.score}/100</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${c.score}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-600">{c.commentPt}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-emerald-950">
              <p className="font-bold">Pontos Fortes:</p>
              <p className="mt-1">{writingRubric.strengthsPt}</p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-3.5 text-amber-950">
              <p className="font-bold">Como Elevar sua Nota:</p>
              <p className="mt-1">{writingRubric.improvementsPt}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 text-xs text-slate-800">
            <p className="font-bold text-indigo-900">
              ✨ Reescrita Banda C1/C2 (IA) / Modelo Oficial:
            </p>
            <p className="mt-1.5 whitespace-pre-line leading-relaxed italic">
              {writingRubric.c1c2Rewrite}
            </p>
          </div>
        </div>
      )}

      {includeSpeaking && speakingEval && (
        <div
          data-testid="speaking-analytical-rubric"
          className="space-y-3 rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xs"
        >
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-slate-900">
              <Mic className="h-4.5 w-4.5 text-emerald-600" />
              <span>Avaliação Oral (Speaking · {speakingEval.wpm} WPM)</span>
            </h3>
            <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono text-xs font-extrabold text-emerald-900">
              {speakingEval.overallPercent}%
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {speakingEval.criteria.map((c) => (
              <div
                key={c.name}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3"
              >
                <div className="flex justify-between text-xs font-bold">
                  <span>{c.name}</span>
                  <span className="font-mono text-emerald-700">{c.score}/100</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-600">{c.commentPt}</p>
              </div>
            ))}
          </div>
          <p className="text-xs font-medium text-slate-700">{speakingEval.feedbackPt}</p>
        </div>
      )}

      {/* Official Reference Table */}
      <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-2xs">
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
          <ShieldCheck className="h-4.5 w-4.5 text-blue-600" />
          <span>Tabela Oficial de Referência — {activeMeta.name}</span>
        </h3>
        <p className="mt-1 text-xs text-slate-500">{activeMeta.passingRulePt}</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3">Pontuação / Faixa</th>
                <th className="py-2 pr-3">CEFR</th>
                <th className="py-2">Significado Oficial</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeMeta.referenceTable.map((band) => {
                const isMine = band.label === result.matchedBand.label;
                return (
                  <tr
                    key={band.label}
                    className={isMine ? 'bg-blue-50 font-semibold' : ''}
                  >
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-900">
                      {band.label} {isMine && '← Você'}
                    </td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">
                      {band.cefr}
                    </td>
                    <td className="py-2.5 text-slate-700">{band.meaningPt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Answer Key Review */}
      {(includeReading || includeListening || includeLangUse) && (
        <div className="space-y-3 rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-5">
          <h3 className="font-display text-base font-bold text-slate-900">
            Gabarito Comentado
          </h3>
          {activeExam.questions
            .filter(
              (q) =>
                (q.section === 'reading' && includeReading) ||
                (q.section === 'listening' && includeListening) ||
                (q.section === 'language_use' && includeLangUse),
            )
            .map((q, idx) => {
              const picked = answers[q.id];
              const isOk = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-4 text-xs ${
                    isOk
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-rose-200 bg-rose-50/40'
                  }`}
                >
                  <p className="font-bold text-slate-900">
                    {idx + 1}. {q.prompt}
                  </p>
                  <p className="mt-1 text-slate-700">
                    Sua resposta:{' '}
                    <strong>
                      {picked !== undefined ? q.options[picked] : 'Em branco'}
                    </strong>{' '}
                    · Correta:{' '}
                    <strong className="text-emerald-800">
                      {q.options[q.correctIndex]}
                    </strong>
                  </p>
                  <p className="mt-1 text-slate-600">{q.explanation}</p>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
