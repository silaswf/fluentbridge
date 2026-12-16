/**
 * @file src/components/review/MistakeBankTab.tsx
 * @description Abas secundárias da Revisão: Caderno de Erros e Histórico/Evolução de Pronúncia.
 * @exports MistakeBankTab
 */
import type {
  LanguageCode,
  MistakeEntry,
  PronunciationHistoryEntry,
  Topic,
} from '../../types/learning';
import { MistakeNotebookView } from '../MistakeNotebookView';

interface MistakeBankTabProps {
  sectionTab: 'mistakes' | 'pronunciation';
  languageCode: LanguageCode;
  mistakes: MistakeEntry[];
  pronunciationHistory: PronunciationHistoryEntry[];
  topics?: Topic[];
  onResolveMistake?: (mistakeId: string, resolved: boolean) => void;
  onPracticeTopic?: (topicId: string) => void;
  /** C8.2 (CUR-05) — deep-link do Caderno de Erros para a regra gramatical do conceito. */
  onOpenGrammarGuide?: (conceptKey: string, languageCode: LanguageCode) => void;
}

export function MistakeBankTab({
  sectionTab,
  languageCode,
  mistakes,
  pronunciationHistory,
  topics = [],
  onResolveMistake,
  onPracticeTopic,
  onOpenGrammarGuide,
}: MistakeBankTabProps) {
  const topicTitleMap = new Map(topics.map((t) => [t.id, t.titlePt]));
  if (sectionTab === 'mistakes' && onResolveMistake) {
    return (
      <MistakeNotebookView
        mistakes={mistakes}
        languageCode={languageCode}
        onResolveMistake={onResolveMistake}
        onOpenGrammarGuide={onOpenGrammarGuide}
      />
    );
  }

  const entries = pronunciationHistory
    .filter((p) => p.languageCode === languageCode)
    .slice()
    .reverse();

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
      <div>
        <h2 className="font-display text-lg font-extrabold text-slate-900">
          Histórico &amp; Evolução de Pronúncia
        </h2>
        <p className="text-xs text-slate-600">
          Acompanhe suas últimas notas de Speaking/Shadowing e palavras que pedem mais treino.
        </p>
      </div>
      {entries.length === 0 ? (
        <p className="rounded-2xl bg-slate-50 p-6 text-center text-xs font-semibold text-slate-500">
          Pratique uma atividade de Speaking ou Modo Shadowing nas lições para registrar sua evolução fonética aqui.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2.5">
              <p className="text-[11px] font-bold text-emerald-700">Média Geral</p>
              <p className="font-mono text-xl font-extrabold text-emerald-900">
                {Math.round(
                  entries.reduce((acc, e) => acc + e.score, 0) / entries.length,
                )}
                %
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
              <p className="text-[11px] font-bold text-slate-500">Treinos Registrados</p>
              <p className="font-mono text-xl font-extrabold text-slate-900">
                {entries.length}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {entries.slice(0, 15).map((e) => (
              <div
                key={e.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100">
                    {topicTitleMap.get(e.topicId) ?? e.topicId}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {e.createdAt}
                    {e.weakWords.length > 0
                      ? ` · Reforçar: ${e.weakWords.slice(0, 4).join(', ')}`
                      : ' · Pronúncia limpa!'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {onPracticeTopic && topicTitleMap.has(e.topicId) && (
                    <button
                      type="button"
                      onClick={() => onPracticeTopic(e.topicId)}
                      className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 hover:bg-blue-100 cursor-pointer"
                    >
                      Praticar unidade
                    </button>
                  )}
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-xs font-extrabold ${
                      e.score >= 85
                        ? 'bg-emerald-100 text-emerald-800'
                        : e.score >= 65
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {e.score}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
