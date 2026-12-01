/**
 * @file src/components/AccentComparatorBar.tsx
 * @description Barra compacta de comparação de sotaques regionais lado a lado usando síntese de voz neural.
 * @exports AccentComparatorBar, resolveAccentDialects, AccentDialectOption
 */
import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { getLanguageCourseMeta } from '../data/platformDefaults';
import type { LanguageCode } from '../types/learning';
import { speakText } from '../utils/speech';

export interface AccentDialectOption {
  code: string;
  label: string;
  flag: string;
}

const EXTRA_REGIONAL_ACCENTS: Partial<Record<LanguageCode, AccentDialectOption[]>> = {
  en: [
    { code: 'en-US', label: 'Americano', flag: '🇺🇸' },
    { code: 'en-GB', label: 'Britânico', flag: '🇬🇧' },
    { code: 'en-AU', label: 'Australiano', flag: '🇦🇺' },
  ],
  es: [
    { code: 'es-MX', label: 'México', flag: '🇲🇽' },
    { code: 'es-ES', label: 'Espanha', flag: '🇪🇸' },
    { code: 'es-AR', label: 'Argentina', flag: '🇦🇷' },
  ],
  fr: [
    { code: 'fr-FR', label: 'França', flag: '🇫🇷' },
    { code: 'fr-CA', label: 'Canadá', flag: '🇨🇦' },
  ],
  pt: [
    { code: 'pt-BR', label: 'Brasil', flag: '🇧🇷' },
    { code: 'pt-PT', label: 'Portugal', flag: '🇵🇹' },
  ],
};

export function resolveAccentDialects(
  languageCode: LanguageCode,
): AccentDialectOption[] {
  const extra = EXTRA_REGIONAL_ACCENTS[languageCode];
  if (extra && extra.length > 0) {
    return extra.slice(0, 3);
  }
  const meta = getLanguageCourseMeta(languageCode);
  return meta.dialects.slice(0, 3);
}

interface AccentComparatorBarProps {
  text: string;
  languageCode: LanguageCode;
  className?: string;
}

export function AccentComparatorBar({
  text,
  languageCode,
  className = '',
}: AccentComparatorBarProps) {
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const dialects = resolveAccentDialects(languageCode);

  if (!text.trim() || dialects.length === 0) return null;

  const handleSpeak = (langCode: string) => {
    setActiveCode(langCode);
    speakText(text, {
      langCode,
      onEnd: () => setActiveCode((prev) => (prev === langCode ? null : prev)),
    });
  };

  return (
    <div
      data-testid="accent-comparator-bar"
      className={`flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70 ${className}`}
    >
      <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
        Comparar sotaques:
      </span>
      {dialects.map((dialect) => {
        const isPlaying = activeCode === dialect.code;
        return (
          <button
            key={dialect.code}
            type="button"
            data-testid={`accent-btn-${dialect.code}`}
            onClick={() => handleSpeak(dialect.code)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
              isPlaying
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            <span>{dialect.flag}</span>
            <span>{dialect.label}</span>
            <Volume2 className="h-3 w-3 opacity-80" />
          </button>
        );
      })}
    </div>
  );
}
