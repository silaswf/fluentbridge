/**
 * @file src/components/steps/lessonStepHelpers.tsx
 * @description Funções auxiliares compartilhadas entre o LessonPlayer e seus subcomponentes (embaralhamento determinístico, normalização, glossário interativo e faixa de vocabulário da unidade).
 * @exports deterministicShuffle, normalizeAnswer, renderInteractivePassage, renderUnitVocabInUseStrip, FORMAT_LABELS
 */
import { BookOpen, Volume2 } from 'lucide-react';
import type { GlossWord, ReadingStep, VocabCard } from '../../types/learning';

export function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  if (arr.length > 1 && arr.every((el, idx) => el === items[idx])) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

export function normalizeAnswer(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?;:¿¡]+$/g, '')
    .replace(/\s+/g, ' ');
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function renderInteractivePassage(
  text: string,
  glossary: GlossWord[],
  selectedWord: GlossWord | null,
  onSelectWord: (word: GlossWord) => void,
) {
  if (glossary.length === 0) {
    return <span className="whitespace-pre-line">{text}</span>;
  }

  const sortedGlossary = [...glossary].sort((a, b) => b.word.length - a.word.length);
  const pattern = sortedGlossary.map((g) => escapeRegExp(g.word)).join('|');
  const isCjkOrArabic = sortedGlossary.some((g) =>
    /[\u3040-\u30ff\u4e00-\u9fff\u0600-\u06ff]/.test(g.word),
  );
  let regex: RegExp;
  if (isCjkOrArabic) {
    regex = new RegExp(`(${pattern})`, 'giu');
  } else {
    try {
      regex = new RegExp(`(?<![\\p{L}\\p{N}])(${pattern})(?![\\p{L}\\p{N}])`, 'giu');
    } catch {
      regex = new RegExp(`(\\b(?:${pattern})\\b)`, 'gi');
    }
  }

  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, lineIdx) => {
        const parts = line.split(regex);
        return (
          <p key={lineIdx} className="leading-relaxed">
            {parts.map((part, partIdx) => {
              const matched = sortedGlossary.find(
                (g) => g.word.toLowerCase() === part.toLowerCase(),
              );
              if (!matched) {
                return <span key={partIdx}>{part}</span>;
              }
              const isSelected =
                selectedWord?.word.toLowerCase() === matched.word.toLowerCase();
              return (
                <button
                  key={partIdx}
                  type="button"
                  onClick={() => onSelectWord(matched)}
                  data-selected={isSelected ? 'true' : 'false'}
                  className="reading-gloss-chip mx-0.5 inline rounded-md px-1 py-0.5 font-semibold transition cursor-pointer"
                  title={`Ver tradução de "${matched.word}"`}
                >
                  {part}
                </button>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}

export function renderUnitVocabInUseStrip(
  text: string,
  topicVocab: VocabCard[],
  onPlayWord: (word: string) => void,
) {
  if (!text || topicVocab.length === 0) return null;
  const lowerText = text.toLowerCase();
  const usedCards = topicVocab
    .filter((c) => c.word.trim().length > 0 && lowerText.includes(c.word.toLowerCase()))
    .slice(0, 6);
  if (usedCards.length === 0) return null;

  return (
    <div
      data-testid="unit-vocab-in-use"
      className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3"
    >
      <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-600 uppercase">
        <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
        Vocabulário da unidade em uso
      </p>
      <div className="flex flex-wrap gap-1.5">
        {usedCards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onPlayWord(card.word)}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer"
            title={`${card.word} — ${card.translation}`}
          >
            <Volume2 className="h-3 w-3 text-indigo-600" />
            <span>{card.word}</span>
            <span className="text-[11px] font-normal text-slate-500">
              · {card.translation}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export const FORMAT_LABELS: Record<ReadingStep['format'], string> = {
  chat: 'Mensagem no Grupo',
  menu: 'Cardápio / Aviso',
  email: 'E-mail / Recado',
  boarding_pass: 'Cartão de Embarque',
  article: 'Texto & Contexto',
};
