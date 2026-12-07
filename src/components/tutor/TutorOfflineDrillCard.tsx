/**
 * @file src/components/tutor/TutorOfflineDrillCard.tsx
 * @description F9 — Cartão do drill offline do Tutor IA: renderiza as 3 tarefas determinísticas (ordenar frase, completar lacuna e dizer em voz alta) com correção local, feedback imediato e modo acessível por texto. Substitui o composer livre enquanto a IA está indisponível.
 * @exports TutorOfflineDrillCard
 */
import { Check, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  evaluateOfflineDrill,
  type TutorOfflineDrill,
  type TutorOfflineEvaluation,
} from '../../utils/tutor/tutorOfflineDrill';

interface TutorOfflineDrillCardProps {
  drill: TutorOfflineDrill;
  onFinish?: (evaluation: TutorOfflineEvaluation) => void;
  onRestart?: () => void;
}

export function TutorOfflineDrillCard({
  drill,
  onFinish,
  onRestart,
}: TutorOfflineDrillCardProps) {
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [evaluation, setEvaluation] = useState<TutorOfflineEvaluation | null>(null);

  const answeredAll = useMemo(
    () => drill.tasks.every((task) => (responses[task.id] ?? '').trim().length > 0),
    [drill.tasks, responses],
  );

  const update = (taskId: string, value: string) =>
    setResponses((prev) => ({ ...prev, [taskId]: value }));

  const submit = () => {
    const result = evaluateOfflineDrill(drill, responses);
    setEvaluation(result);
    onFinish?.(result);
  };

  const restart = () => {
    setResponses({});
    setEvaluation(null);
    onRestart?.();
  };

  return (
    <section
      data-testid="tutor-offline-drill"
      aria-label="Drill offline da unidade"
      className="border-t border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-700 dark:bg-slate-900/70 sm:px-6"
    >
      <header className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="min-w-0 text-xs font-extrabold uppercase tracking-wide text-slate-600 dark:text-slate-300">
          Drill da unidade · 3 tarefas
        </h3>
        {drill.targetWordsUsed.length > 0 && (
          <span
            data-testid="tutor-offline-drill-words"
            className="min-w-0 truncate rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
          >
            {drill.targetWordsUsed.length} palavra(s)-alvo: {drill.targetWordsUsed.join(', ')}
          </span>
        )}
      </header>

      <ol className="space-y-3">
        {drill.tasks.map((task, index) => {
          const result = evaluation?.results.find((item) => item.taskId === task.id);
          return (
            <li
              key={task.id}
              data-testid={`tutor-offline-task-${task.type}`}
              className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950/60"
            >
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white dark:bg-slate-100 dark:text-slate-900">
                  {index + 1}
                </span>
                <p className="min-w-0 flex-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {task.instruction}
                </p>
                {result && (
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      result.correct
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-100'
                    }`}
                  >
                    {result.correct ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    {result.correct ? 'Correto' : 'Reveja'}
                  </span>
                )}
              </div>

              {task.type === 'word_bank' && (
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1" aria-hidden="true">
                    {task.tokens.map((token, tokenIndex) => (
                      <span
                        key={`${task.id}-tok-${tokenIndex}`}
                        className="max-w-full truncate rounded-lg border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {token}
                      </span>
                    ))}
                  </div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    <span className="sr-only">{task.instruction}</span>
                    <input
                      type="text"
                      value={responses[task.id] ?? ''}
                      onChange={(event) => update(task.id, event.target.value)}
                      disabled={Boolean(evaluation)}
                      placeholder="Digite a frase na ordem correta"
                      autoComplete="off"
                      className="min-h-9 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:opacity-70 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                </div>
              )}

              {task.type === 'gap_fill' && (
                <div className="space-y-2">
                  <p className="break-words text-sm text-slate-800 dark:text-slate-100">
                    {task.sentence}
                  </p>
                  <div role="group" aria-label={task.instruction} className="flex flex-wrap gap-1.5">
                    {task.options.map((option) => {
                      const selected = responses[task.id] === option;
                      return (
                        <button
                          key={`${task.id}-opt-${option}`}
                          type="button"
                          aria-pressed={selected}
                          disabled={Boolean(evaluation)}
                          onClick={() => update(task.id, option)}
                          className={`min-h-9 max-w-full truncate rounded-xl border px-2.5 py-1 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${
                            selected
                              ? 'border-violet-600 bg-violet-600 text-white'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {task.type === 'speak_aloud' && (
                <div className="space-y-2">
                  <p className="break-words text-sm text-slate-800 dark:text-slate-100">{task.target}</p>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Transcrição (modo acessível usa o mesmo limiar de fala)
                    <input
                      type="text"
                      value={responses[task.id] ?? ''}
                      onChange={(event) => update(task.id, event.target.value)}
                      disabled={Boolean(evaluation)}
                      autoComplete="off"
                      className="mt-1 min-h-9 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:opacity-70 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                </div>
              )}

              {result && !result.correct && (
                <p className="mt-1.5 break-words text-[11px] text-slate-600 dark:text-slate-300">
                  Resposta esperada: <strong>{result.expected}</strong>
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!evaluation ? (
          <button
            type="button"
            data-testid="tutor-offline-drill-submit"
            onClick={submit}
            disabled={!answeredAll}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:opacity-50"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Corrigir drill
          </button>
        ) : (
          <>
            <span
              data-testid="tutor-offline-drill-result"
              className="text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              {evaluation.correct}/{evaluation.total} corretas · {evaluation.percent}% · +{evaluation.xp} XP
            </span>
            <button
              type="button"
              onClick={restart}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Refazer (sem XP)
            </button>
          </>
        )}
      </div>
    </section>
  );
}
