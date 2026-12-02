/**
 * @file src/components/tutor/TutorMemoryDrawer.tsx
 * @description Painel expansível de Memória Pedagógica e Episódica (7/30/90 dias) da IA com palavras fracas do SRS e erros recorrentes monitorados.
 * @exports TutorMemoryDrawer
 */
import { useEffect, useState } from 'react';
import { Brain, ChevronDown, Clock } from 'lucide-react';
import type { EpisodicErrorPattern, EpisodicMemoryProfile } from '../../utils/tutorMemory';
import type { ParsedPedagogicalMemory } from './tutorHelpers';

interface TutorMemoryDrawerProps {
  parsedMemory: ParsedPedagogicalMemory;
  episodicProfile?: EpisodicMemoryProfile;
  defaultOpen?: boolean;
  isOpen?: boolean;
  forceRender?: boolean;
  onToggleOpen?: (nextOpen: boolean) => void;
}

export function TutorMemoryDrawer({
  parsedMemory,
  episodicProfile,
  defaultOpen = false,
  isOpen,
  forceRender = false,
  onToggleOpen,
}: TutorMemoryDrawerProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [activeWindow, setActiveWindow] = useState<'7d' | '30d' | '90d'>('7d');

  useEffect(() => {
    if (isOpen !== undefined) {
      setInternalOpen(isOpen);
    }
  }, [isOpen]);

  const memoryOpen = isOpen !== undefined ? isOpen : internalOpen;

  const weakWords = Array.from(
    new Set([
      ...(episodicProfile?.weakWords ?? []),
      ...parsedMemory.weakWords,
    ]),
  );

  const activePatterns: EpisodicErrorPattern[] = episodicProfile
    ? activeWindow === '7d'
      ? episodicProfile.patterns7d
      : activeWindow === '30d'
        ? episodicProfile.patterns30d
        : episodicProfile.patterns90d
    : [];

  const memoryCount =
    weakWords.length +
    parsedMemory.recentMistakes.length +
    (episodicProfile?.allPatterns.length ?? 0);

  if (memoryCount === 0 && !forceRender && !memoryOpen) return null;

  const handleToggle = () => {
    const next = !memoryOpen;
    setInternalOpen(next);
    onToggleOpen?.(next);
  };

  return (
    <div
      data-testid="tutor-memory-drawer"
      className="rounded-2xl border border-violet-200 bg-violet-50/70 px-4 py-2.5 text-xs dark:border-violet-800 dark:bg-violet-950/40"
    >
      <div data-testid="ai-tutor-memory-panel">
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={memoryOpen}
          className="flex w-full items-center justify-between gap-2 text-left font-bold text-violet-950 dark:text-violet-100 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <Brain className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <span>Memória Episódica &amp; Pedagógica da IA</span>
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
          <div className="mt-2.5 space-y-3 border-t border-violet-200/80 pt-2.5 text-violet-950 dark:border-violet-800 dark:text-violet-100">
            {episodicProfile && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wider text-violet-700 uppercase dark:text-violet-300">
                    <Clock className="h-3 w-3" />
                    <span>Padrões de Erro (7 / 30 / 90 dias)</span>
                  </p>
                  <div className="flex items-center gap-1">
                    {(['7d', '30d', '90d'] as const).map((win) => {
                      const count =
                        win === '7d'
                          ? episodicProfile.summaryCounts.d7
                          : win === '30d'
                            ? episodicProfile.summaryCounts.d30
                            : episodicProfile.summaryCounts.d90;
                      return (
                        <button
                          key={win}
                          type="button"
                          onClick={() => setActiveWindow(win)}
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold transition cursor-pointer ${
                            activeWindow === win
                              ? 'bg-violet-700 text-white dark:bg-violet-500'
                              : 'bg-white/90 text-violet-800 ring-1 ring-violet-200 dark:bg-slate-900 dark:text-violet-200 dark:ring-violet-700'
                          }`}
                        >
                          {win} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activePatterns.length > 0 ? (
                  <ul className="mt-1.5 space-y-1">
                    {activePatterns.slice(0, 5).map((p) => {
                      const count =
                        activeWindow === '7d'
                          ? p.count7d
                          : activeWindow === '30d'
                            ? p.count30d
                            : p.count90d;
                      return (
                        <li
                          key={`${p.category}-${p.pattern}`}
                          className="flex items-center justify-between gap-2 rounded-lg bg-white/90 px-2.5 py-1 text-[11px] text-violet-900 ring-1 ring-violet-200/70 dark:bg-slate-900 dark:text-violet-200 dark:ring-violet-700"
                        >
                          <span className="truncate font-semibold">{p.pattern}</span>
                          <span className="shrink-0 rounded-md bg-violet-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-violet-800 dark:bg-violet-900/70 dark:text-violet-200">
                            {p.category} · {count}x
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="mt-1 text-[11px] text-violet-700 dark:text-violet-300">
                    Nenhum erro recorrente registrado na janela de {activeWindow}.
                  </p>
                )}
              </div>
            )}

            {weakWords.length > 0 && (
              <div>
                <p className="text-[10px] font-extrabold tracking-wider text-violet-700 uppercase dark:text-violet-300">
                  Palavras fracas / SRS em foco
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {weakWords.map((word) => (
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

            {memoryCount === 0 && (
              <p className="text-[11px] text-violet-800 dark:text-violet-200">
                Ainda não há erros recorrentes ou vocabulário fraco rastreado neste idioma. Continue praticando para alimentar a memória episódica da IA.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
