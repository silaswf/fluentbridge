/**
 * @file src/components/tutor/TutorMemoryDrawer.tsx
 * @description Painel expansível de Memória Pedagógica da IA com palavras fracas do SRS e erros recentes monitorados.
 * @exports TutorMemoryDrawer
 */
import { useState } from 'react';
import { Brain, ChevronDown } from 'lucide-react';
import type { ParsedPedagogicalMemory } from '../AITutor';

interface TutorMemoryDrawerProps {
  parsedMemory: ParsedPedagogicalMemory;
  defaultOpen?: boolean;
}

export function TutorMemoryDrawer({
  parsedMemory,
  defaultOpen = false,
}: TutorMemoryDrawerProps) {
  const [memoryOpen, setMemoryOpen] = useState(defaultOpen);
  const memoryCount =
    parsedMemory.weakWords.length + parsedMemory.recentMistakes.length;

  if (memoryCount === 0) return null;

  return (
    <div
      data-testid="ai-tutor-memory-panel"
      className="rounded-2xl border border-violet-200 bg-violet-50/70 px-4 py-2.5 text-xs dark:border-violet-800 dark:bg-violet-950/40"
    >
      <button
        type="button"
        onClick={() => setMemoryOpen((v) => !v)}
        aria-expanded={memoryOpen}
        className="flex w-full items-center justify-between gap-2 text-left font-bold text-violet-950 dark:text-violet-100 cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          <Brain className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <span>Memória Pedagógica da IA</span>
          <span className="rounded-full bg-violet-200/80 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-900 dark:bg-violet-900 dark:text-violet-200">
            {memoryCount} {memoryCount === 1 ? 'alvo' : 'alvos'}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 text-violet-700 dark:text-violet-300 transition-transform ${
            memoryOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {memoryOpen && (
        <div className="mt-2.5 space-y-2 border-t border-violet-200/80 pt-2.5 text-violet-950 dark:border-violet-800 dark:text-violet-100">
          {parsedMemory.weakWords.length > 0 && (
            <div>
              <p className="text-[10px] font-extrabold tracking-wider text-violet-700 uppercase dark:text-violet-300">
                Palavras fracas / SRS em foco
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {parsedMemory.weakWords.map((word) => (
                  <span
                    key={word}
                    className="rounded-lg bg-white px-2 py-0.5 font-semibold text-violet-900 ring-1 ring-violet-200 dark:bg-slate-900 dark:text-violet-200 dark:ring-violet-700"
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>
          )}
          {parsedMemory.recentMistakes.length > 0 && (
            <div>
              <p className="text-[10px] font-extrabold tracking-wider text-violet-700 uppercase dark:text-violet-300">
                Erros recentes monitorados
              </p>
              <ul className="mt-1 space-y-1">
                {parsedMemory.recentMistakes.map((err, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg bg-white/80 px-2.5 py-1 text-[11px] text-violet-900 ring-1 ring-violet-200/70 dark:bg-slate-900 dark:text-violet-200 dark:ring-violet-700"
                  >
                    {err}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
