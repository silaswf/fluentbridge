/**
 * @file src/components/news/NewsDictationGapFill.tsx
 * @description Exercício interativo de ditado com lacunas (Dictation Gap-Fill): extrai até 5 frases do nível CEFR ativo, oculta uma palavra-chave (priorizando termos do glossário), oferece áudio neural 0.75x/1.0x, dica de letra inicial + tamanho e correção imediata.
 * @exports NewsDictationGapFill
 */
import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Headphones, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { LanguageCode } from '../../types/learning';
import type { NewsGlossaryItem, NewsLevelVariant } from '../../utils/newsClient';
import { DualAudioButtons } from '../DualAudioButtons';

interface NewsDictationGapFillProps {
  variant: NewsLevelVariant;
  languageCode: LanguageCode;
  preferredAccent?: string;
}

interface DictationGapItem {
  index: number;
  fullSentence: string;
  beforeBlank: string;
  afterBlank: string;
  answer: string;
  hint: string;
}

function normalizeToken(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'«»„“”()[\]]+/g, '');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractSentences(body: string): string[] {
  const raw = body
    .replace(/\n+/g, ' ')
    .split(/(?<=[.!?。！？])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 18);

  if (raw.length > 0) return raw;
  return body
    .split(/\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 10);
}

function pickGapForSentence(
  sentence: string,
  glossary: NewsGlossaryItem[],
): { before: string; after: string; answer: string } | null {
  const sortedGlossary = [...glossary]
    .map((g) => g.word.trim())
    .filter((w) => w.length >= 3 && !w.includes(' '))
    .sort((a, b) => b.length - a.length);

  for (const term of sortedGlossary) {
    const regex = new RegExp(`(^|[\\s"'«»(])(${escapeRegExp(term)})(?=$|[\\s.,!?;:"'«»)])`, 'i');
    const match = sentence.match(regex);
    if (match && match.index !== undefined) {
      const start = match.index + match[1].length;
      const matchedWord = match[2];
      return {
        before: sentence.slice(0, start),
        after: sentence.slice(start + matchedWord.length),
        answer: matchedWord,
      };
    }
  }

  const tokens = sentence.match(/[\p{L}\p{N}-]{4,}/gu) ?? [];
  if (tokens.length === 0) return null;

  const longest = [...tokens].sort((a, b) => b.length - a.length)[0];
  const idx = sentence.indexOf(longest);
  if (idx < 0) return null;

  return {
    before: sentence.slice(0, idx),
    after: sentence.slice(idx + longest.length),
    answer: longest,
  };
}

export function NewsDictationGapFill({
  variant,
  languageCode,
  preferredAccent,
}: NewsDictationGapFillProps) {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [checked, setChecked] = useState(false);

  const items = useMemo<DictationGapItem[]>(() => {
    const sentences = extractSentences(variant.body);
    const result: DictationGapItem[] = [];

    for (const sentence of sentences) {
      if (result.length >= 5) break;
      const picked = pickGapForSentence(sentence, variant.glossary);
      if (!picked) continue;
      const firstChar = Array.from(picked.answer)[0] ?? '';
      result.push({
        index: result.length,
        fullSentence: sentence,
        beforeBlank: picked.before,
        afterBlank: picked.after,
        answer: picked.answer,
        hint: `${firstChar}${'_'.repeat(Math.max(1, picked.answer.length - 1))} (${picked.answer.length} letras)`,
      });
    }

    return result;
  }, [variant.body, variant.glossary]);

  useEffect(() => {
    setInputs({});
    setRevealedHints({});
    setChecked(false);
  }, [variant.body, languageCode]);

  if (items.length === 0) return null;

  const correctCount = checked
    ? items.filter(
        (item) =>
          normalizeToken(inputs[item.index] ?? '') === normalizeToken(item.answer),
      ).length
    : 0;

  const handleReset = () => {
    setInputs({});
    setRevealedHints({});
    setChecked(false);
  };

  return (
    <div
      data-testid="news-dictation-section"
      className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-100">
          <Headphones className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          Ditado com Lacunas ({items.length} frases)
          {checked && (
            <span className="ml-1 rounded-lg bg-indigo-100 px-2 py-0.5 text-[11px] font-extrabold text-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-200">
              {correctCount}/{items.length}
            </span>
          )}
        </p>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reiniciar
        </button>
      </div>

      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        Ouça cada frase da reportagem e digite a palavra que falta na lacuna.
      </p>

      <div className="mt-3 space-y-3">
        {items.map((item) => {
          const userValue = inputs[item.index] ?? '';
          const isCorrect =
            checked && normalizeToken(userValue) === normalizeToken(item.answer);
          const isWrong = checked && !isCorrect;
          const showHint = Boolean(revealedHints[item.index]);

          return (
            <div
              key={item.index}
              className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Frase {item.index + 1}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedHints((prev) => ({
                        ...prev,
                        [item.index]: !prev[item.index],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    <HelpCircle className="h-3 w-3" />
                    Dica
                  </button>

                  <DualAudioButtons
                    text={item.fullSentence}
                    languageCode={languageCode}
                    preferredAccent={preferredAccent}
                    compact
                    showSlow
                    size="xs"
                  />
                </div>
              </div>

              <div className="mt-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                <span>{item.beforeBlank}</span>
                <input
                  type="text"
                  data-testid={`news-dictation-input-${item.index}`}
                  value={userValue}
                  onChange={(e) => {
                    const val = e.target.value;
                    setInputs((prev) => ({ ...prev, [item.index]: val }));
                    if (checked) setChecked(false);
                  }}
                  placeholder="..."
                  aria-label={`Lacuna da frase ${item.index + 1}`}
                  className={`mx-1.5 inline-block w-36 rounded-lg border px-2.5 py-1 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition sm:w-44 ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : isWrong
                        ? 'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200'
                        : 'border-indigo-300 bg-indigo-50/40 text-slate-900 focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400'
                  }`}
                />
                <span>{item.afterBlank}</span>
              </div>

              {showHint && (
                <p className="mt-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  Dica: <span className="font-mono">{item.hint}</span>
                </p>
              )}

              {checked && (
                <div className="mt-2 flex items-center gap-1.5 text-xs font-bold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-800 dark:text-emerald-300">
                        Correto!
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      <span className="text-rose-800 dark:text-rose-300">
                        Resposta esperada: <strong className="underline">{item.answer}</strong>
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-testid="news-dictation-check-btn"
          onClick={() => setChecked(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white shadow-2xs transition hover:bg-indigo-700 cursor-pointer"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          Verificar respostas
        </button>

        {checked && (
          <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
            Resultado: {correctCount} de {items.length} acertos
          </p>
        )}
      </div>
    </div>
  );
}
