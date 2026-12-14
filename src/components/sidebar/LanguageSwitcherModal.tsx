/**
 * @file src/components/sidebar/LanguageSwitcherModal.tsx
 * @description Seletor dropdown de idiomas da barra lateral desktop com metadados visuais dos 17 cursos.
 * @exports LANGUAGE_BADGE_META, LanguageSwitcherModal
 */
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import { LANGUAGE_COURSES_META as LANGUAGE_COURSES } from '../../data/platformDefaults';
import type { LanguageCode, LanguageCourse } from '../../types/learning';

export const LANGUAGE_BADGE_META: Record<LanguageCode, { symbol: string; accent: string }> = {
  en: { symbol: 'EN', accent: 'bg-blue-600 text-white' },
  es: { symbol: 'ES', accent: 'bg-amber-600 text-white' },
  fr: { symbol: 'FR', accent: 'bg-indigo-600 text-white' },
  it: { symbol: 'IT', accent: 'bg-emerald-600 text-white' },
  de: { symbol: 'DE', accent: 'bg-slate-800 text-amber-300' },
  ru: { symbol: 'РУ', accent: 'bg-sky-700 text-white' },
  ja: { symbol: '日本', accent: 'bg-rose-600 text-white' },
  zh: { symbol: '中文', accent: 'bg-red-700 text-amber-200' },
  ar: { symbol: 'عربي', accent: 'bg-teal-700 text-white' },
  nl: { symbol: 'NL', accent: 'bg-orange-600 text-white' },
  af: { symbol: 'AF', accent: 'bg-green-700 text-white' },
  sv: { symbol: 'SV', accent: 'bg-blue-800 text-yellow-200' },
  tr: { symbol: 'TR', accent: 'bg-red-600 text-white' },
  he: { symbol: 'עב', accent: 'bg-blue-800 text-white' },
  nb: { symbol: 'NB', accent: 'bg-rose-700 text-white' },
  da: { symbol: 'DA', accent: 'bg-red-700 text-white' },
  pt: { symbol: 'PT', accent: 'bg-emerald-800 text-yellow-200' },
};

interface LanguageSwitcherModalProps {
  activeCourse: LanguageCourse;
  onChangeLanguage: (code: LanguageCode) => void;
}

export function LanguageSwitcherModal({
  activeCourse,
  onChangeLanguage,
}: LanguageSwitcherModalProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const { dialogRef, dialogProps } = useAccessibleModal({
    open: langMenuOpen,
    onClose: () => setLangMenuOpen(false),
  });

  useEffect(() => {
    if (!langMenuOpen) return undefined;
    const onDocClick = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [langMenuOpen]);

  const activeLangBadge = LANGUAGE_BADGE_META[activeCourse.code] ?? {
    symbol: activeCourse.code.toUpperCase(),
    accent: 'bg-blue-600 text-white',
  };

  return (
    <div ref={langMenuRef} className="relative mt-4">
      <p className="mb-1.5 px-1 text-[10px] font-bold tracking-wider text-slate-600 uppercase dark:text-slate-300">
        Idioma em estudo
      </p>
      <button
        type="button"
        data-testid="language-switcher-trigger"
        aria-expanded={langMenuOpen}
        onClick={() => setLangMenuOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2.5 rounded-2xl border border-slate-200/90 bg-slate-50/80 px-3 py-2.5 text-left transition hover:border-blue-300 hover:bg-white cursor-pointer"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[11px] font-extrabold tracking-tight shadow-2xs ${activeLangBadge.accent}`}
          >
            {activeLangBadge.symbol}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-extrabold text-slate-900">
              {activeCourse.namePt}
            </p>
            <p className="truncate text-[11px] font-medium text-slate-500">
              {activeCourse.nativeName} · {LANGUAGE_COURSES.length} idiomas
            </p>
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
            langMenuOpen ? 'rotate-180 text-blue-600' : ''
          }`}
        />
      </button>

      {langMenuOpen && (
        <div
          ref={dialogRef}
          {...dialogProps}
          aria-label="Selecionar idioma em estudo"
          data-testid="language-switcher-menu"
          className="animate-fade-up absolute inset-x-0 top-full z-40 mt-1.5 max-h-72 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900"
        >
          {LANGUAGE_COURSES.map((course) => {
            const selected = course.code === activeCourse.code;
            const badge = LANGUAGE_BADGE_META[course.code] ?? {
              symbol: course.code.toUpperCase(),
              accent: 'bg-slate-600 text-white',
            };
            return (
              <button
                key={course.code}
                type="button"
                data-testid={`lang-option-${course.code}`}
                title={`${course.namePt} (${course.nativeName})`}
                onClick={() => {
                  onChangeLanguage(course.code);
                  setLangMenuOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                  selected
                    ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${badge.accent}`}
                  >
                    {badge.symbol}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-bold">
                      {course.namePt}
                    </span>
                    <span className="block truncate text-[10px] text-slate-500">
                      {course.nativeName}
                    </span>
                  </span>
                </span>
                {selected && <Check className="h-4 w-4 shrink-0 text-blue-600" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
