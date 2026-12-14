/**
 * @file src/components/tips/PragmaticRegisterPanel.tsx
 * @description Painel de contrastes pragmáticos (Formal vs Neutro vs Coloquial/Regional), notas sociolinguísticas e áudio via speakText.
 * @exports PragmaticRegisterPanel
 */
import { useMemo, useState } from 'react';
import { Globe2, MessageSquareQuote, Search, Volume2 } from 'lucide-react';
import type { LanguageCode } from '../../types/learning';
import {
  getPragmaticContrastsByLanguage,
  type PragmaticRegisterLevel,
} from '../../utils/pragmaticRegisterEngine';
import { speakText } from '../../utils/speech';

interface PragmaticRegisterPanelProps {
  languageCode: LanguageCode;
  activeDialect?: string;
}

const REGISTER_STYLES: Record<
  PragmaticRegisterLevel,
  { badge: string; border: string; bg: string }
> = {
  formal: {
    badge: 'bg-indigo-100 text-indigo-800',
    border: 'border-indigo-200',
    bg: 'bg-indigo-50/40',
  },
  neutral: {
    badge: 'bg-emerald-100 text-emerald-800',
    border: 'border-emerald-200',
    bg: 'bg-emerald-50/40',
  },
  colloquial: {
    badge: 'bg-amber-100 text-amber-800',
    border: 'border-amber-200',
    bg: 'bg-amber-50/40',
  },
};

export function PragmaticRegisterPanel({
  languageCode,
  activeDialect,
}: PragmaticRegisterPanelProps) {
  const [query, setQuery] = useState('');
  const items = useMemo(
    () => getPragmaticContrastsByLanguage(languageCode),
    [languageCode],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.situationPt.toLowerCase().includes(q) ||
        item.sociolinguisticNotePt.toLowerCase().includes(q) ||
        item.variants.some(
          (v) =>
            v.phrase.toLowerCase().includes(q) ||
            v.translationPt.toLowerCase().includes(q),
        ),
    );
  }, [items, query]);

  return (
    <div data-testid="pragmatic-register-panel" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-teal-200 bg-teal-50/60 p-4">
        <div>
          <h2 className="flex items-center gap-1.5 font-display text-base font-extrabold text-teal-950">
            <Globe2 className="h-4.5 w-4.5 text-teal-600" />
            <span>Registro Pragmático &amp; Expressões Culturais</span>
          </h2>
          <p className="text-xs text-teal-900/80">
            Compare como dizer a mesma ideia nos registros Formal, Neutro e Coloquial/Regional com notas sociolinguísticas reais.
          </p>
        </div>
        <span className="rounded-full bg-white dark:bg-slate-900 px-3 py-1 text-xs font-bold text-teal-800 ring-1 ring-teal-200">
          {items.length} cenários · {languageCode.toUpperCase()}
        </span>
      </div>

      <div className="relative">
        <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar situação ou expressão cultural..."
          className="w-full rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 py-2.5 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 focus:outline-none"
        />
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {item.situationPt}
                </h3>
                {item.regionTag && (
                  <p className="text-[11px] font-semibold text-slate-500">
                    Contexto regional: {item.regionTag}
                  </p>
                )}
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                {item.level}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {item.variants.map((variant) => {
                const st = REGISTER_STYLES[variant.register];
                return (
                  <div
                    key={`${item.id}-${variant.register}`}
                    className={`flex flex-col justify-between rounded-2xl border p-3.5 ${st.border} ${st.bg}`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${st.badge}`}
                        >
                          {variant.labelPt}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            speakText(variant.phrase, {
                              langCode: languageCode,
                              accent: activeDialect,
                            })
                          }
                          aria-label={`Ouvir variante ${variant.labelPt}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-900 px-2 py-1 text-[11px] font-bold text-slate-700 shadow-2xs ring-1 ring-slate-200 hover:bg-slate-50 cursor-pointer"
                        >
                          <Volume2 className="h-3 w-3 text-teal-600" />
                          <span>Ouvir</span>
                        </button>
                      </div>

                      <p className="font-display text-sm font-extrabold text-slate-900">
                        {variant.phrase}
                      </p>
                      {variant.romanization && (
                        <p className="font-mono text-[11px] text-slate-500">
                          {variant.romanization}
                        </p>
                      )}
                      <p className="text-xs text-slate-700">{variant.translationPt}</p>
                    </div>

                    <p className="mt-2 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
                      <strong>Quando usar:</strong> {variant.whenToUsePt}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex items-start gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              <p>
                <strong className="text-slate-900">Nota sociolinguística:</strong>{' '}
                {item.sociolinguisticNotePt}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
