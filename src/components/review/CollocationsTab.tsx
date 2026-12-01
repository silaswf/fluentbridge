/**
 * @file src/components/review/CollocationsTab.tsx
 * @description Caderno interativo de Collocations, Phrasal Verbs e Expressões Idiomáticas com filtro por categoria, áudio neural e prática de preenchimento rápido.
 * @exports CollocationsTab
 */
import { useMemo, useState } from 'react';
import { BookOpenCheck, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type { LanguageCode, Topic, VocabCard } from '../../types/learning';
import { buildCollocationsNotebook, type CollocationEntry } from '../../utils/collocationsEngine';
import { DualAudioButtons } from '../DualAudioButtons';

type CategoryFilter = 'all' | CollocationEntry['category'];

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: 'Todas',
  phrasal_verb: 'Phrasal Verbs',
  idiom: 'Expressões Idiomáticas',
  collocation: 'Colocações',
};

const CATEGORY_BADGES: Record<CollocationEntry['category'], string> = {
  phrasal_verb:
    'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800',
  idiom:
    'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  collocation:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
};

interface CollocationsTabProps {
  languageCode: LanguageCode;
  cards: VocabCard[];
  topics?: Topic[];
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildQuickFillPrompt(entry: CollocationEntry): {
  maskedSentence: string;
  answer: string;
} {
  const phrase = entry.phrase.trim();
  const sentence = entry.exampleTarget.trim();
  if (!sentence) {
    return { maskedSentence: '______', answer: phrase };
  }
  const exactRegex = new RegExp(escapeRegExp(phrase), 'i');
  if (exactRegex.test(sentence)) {
    return {
      maskedSentence: sentence.replace(exactRegex, '______'),
      answer: phrase,
    };
  }
  const firstToken = phrase.split(/\s+/)[0] ?? phrase;
  const tokenRegex = new RegExp(`\\b${escapeRegExp(firstToken)}\\b`, 'i');
  if (tokenRegex.test(sentence)) {
    return {
      maskedSentence: sentence.replace(tokenRegex, '______'),
      answer: firstToken,
    };
  }
  return {
    maskedSentence: `${sentence} (Complete com: ______)`,
    answer: phrase,
  };
}

export function CollocationsTab({
  languageCode,
  cards,
  topics = [],
}: CollocationsTabProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [practiceId, setPracticeId] = useState<string | null>(null);
  const [fillInput, setFillInput] = useState('');
  const [fillStatus, setFillStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const entries = useMemo(
    () => buildCollocationsNotebook(languageCode, cards, topics),
    [languageCode, cards, topics],
  );

  const filteredEntries = useMemo(
    () =>
      category === 'all'
        ? entries
        : entries.filter((e) => e.category === category),
    [entries, category],
  );

  const counts = useMemo(
    () => ({
      all: entries.length,
      phrasal_verb: entries.filter((e) => e.category === 'phrasal_verb').length,
      idiom: entries.filter((e) => e.category === 'idiom').length,
      collocation: entries.filter((e) => e.category === 'collocation').length,
    }),
    [entries],
  );

  const openPractice = (entryId: string) => {
    setPracticeId((prev) => (prev === entryId ? null : entryId));
    setFillInput('');
    setFillStatus('idle');
  };

  const checkQuickFill = (expected: string) => {
    const normalizedUser = fillInput.trim().toLowerCase().replace(/[’']/g, "'");
    const normalizedExpected = expected.trim().toLowerCase().replace(/[’']/g, "'");
    if (!normalizedUser) return;
    setFillStatus(normalizedUser === normalizedExpected ? 'correct' : 'incorrect');
  };

  return (
    <div data-testid="collocations-notebook" className="space-y-4">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              <BookOpenCheck className="h-3.5 w-3.5" />
              Caderno de Collocations &amp; Expressões
            </span>
            <h2 className="mt-1.5 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
              Phrasal Verbs, Idioms e Colocações Naturais ({entries.length})
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Combine palavras como falantes nativos, ouça a pronúncia neural e pratique no modo de preenchimento rápido.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(['all', 'phrasal_verb', 'idiom', 'collocation'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              data-testid={`collocations-filter-${cat}`}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                category === cat
                  ? 'bg-slate-900 text-white dark:bg-blue-600'
                  : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {CATEGORY_LABELS[cat]} ({counts[cat]})
            </button>
          ))}
        </div>
      </div>

      {filteredEntries.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
            Nenhuma expressão encontrada nesta categoria ainda.
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            Estude novas lições para extrair colocações automaticamente ou selecione “Todas”.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredEntries.map((entry) => {
            const isPracticing = practiceId === entry.id;
            const quickFill = isPracticing ? buildQuickFillPrompt(entry) : null;

            return (
              <div
                key={entry.id}
                data-testid={`collocation-card-${entry.id}`}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                          CATEGORY_BADGES[entry.category]
                        }`}
                      >
                        {CATEGORY_LABELS[entry.category]}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {entry.level}
                      </span>
                      {entry.source === 'extracted' && (
                        <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                          Do seu curso
                        </span>
                      )}
                    </div>
                    <DualAudioButtons
                      text={entry.exampleTarget || entry.phrase}
                      languageCode={languageCode}
                      size="xs"
                    />
                  </div>

                  <div>
                    <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                      {entry.phrase}
                    </h3>
                    <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                      {entry.translationPt}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-2.5 text-xs dark:bg-slate-800/70">
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      “{entry.exampleTarget}”
                    </p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-300">
                      {entry.examplePt}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                  <button
                    type="button"
                    data-testid={`collocation-practice-btn-${entry.id}`}
                    onClick={() => openPractice(entry.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-[11px] font-bold text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{isPracticing ? 'Fechar Prática' : 'Prática Rápida'}</span>
                  </button>

                  {isPracticing && quickFill && (
                    <div className="space-y-2 rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 dark:border-indigo-800 dark:bg-indigo-950/30">
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                        {quickFill.maskedSentence}
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={fillInput}
                          onChange={(e) => {
                            setFillInput(e.target.value);
                            if (fillStatus !== 'idle') setFillStatus('idle');
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              checkQuickFill(quickFill.answer);
                            }
                          }}
                          placeholder="Digite a expressão..."
                          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        />
                        <button
                          type="button"
                          onClick={() => checkQuickFill(quickFill.answer)}
                          className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 cursor-pointer"
                        >
                          Verificar
                        </button>
                      </div>
                      {fillStatus === 'correct' && (
                        <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" />
                          Perfeito! Expressão aplicada corretamente.
                        </p>
                      )}
                      {fillStatus === 'incorrect' && (
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
                          <span className="flex items-center gap-1.5">
                            <XCircle className="h-4 w-4" />
                            Esperado: <strong>{quickFill.answer}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setFillInput('');
                              setFillStatus('idle');
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:underline dark:text-slate-300 cursor-pointer"
                          >
                            <RotateCcw className="h-3 w-3" /> Tentar novamente
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
