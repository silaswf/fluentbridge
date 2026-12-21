/**
 * @file src/components/lesson/InterleavedWarmupCard.tsx
 * @description Cartão compacto e dispensável de aquecimento intercalado (Área H / Ciclo 12) exibindo até 2 erros pendentes do mesmo idioma no início da lição.
 * @exports InterleavedWarmupCard
 */
import { useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import type { MistakeEntry } from '../../types/learning';

export function InterleavedWarmupCard({ items }: { items: MistakeEntry[] }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed || items.length === 0) return null;

  return (
    <aside
      data-testid="interleaved-mistake-warmup"
      className="mb-4 rounded-2xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="flex items-center gap-1.5 font-bold">
          <RefreshCw className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>Aquecimento rápido · Revise antes de começar</span>
        </p>
        <button
          type="button"
          aria-label="Dispensar aquecimento"
          onClick={() => setDismissed(true)}
          className="rounded-lg p-1 text-amber-700 hover:bg-amber-100 dark:text-amber-300 dark:hover:bg-amber-900/50 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-xl border border-amber-200/70 bg-white/80 px-2.5 py-1.5 dark:border-amber-800/70 dark:bg-slate-900/60"
          >
            <p className="font-semibold">{item.prompt}</p>
            <p className="mt-0.5 text-[11px] text-emerald-700 dark:text-emerald-300">
              Forma esperada: <strong>{item.expectedAnswer}</strong>
            </p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
