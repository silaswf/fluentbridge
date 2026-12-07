/**
 * @file src/components/tutor/TutorOfflineBanner.tsx
 * @description F9 — Banner persistente do modo offline do Tutor IA: informa que a IA está indisponível, oferece o drill da unidade e um botão explícito de nova tentativa. Nunca simula conversa.
 * @exports TutorOfflineBanner
 */
import { RefreshCw, WifiOff } from 'lucide-react';
import type { CEFRLevel, LanguageCode } from '../../types/learning';
import { getOfflineNotice } from '../../utils/tutor/tutorOfflineDrill';

interface TutorOfflineBannerProps {
  languageCode: LanguageCode;
  level: CEFRLevel;
  onRetry?: () => void;
  retrying?: boolean;
}

export function TutorOfflineBanner({
  languageCode,
  level,
  onRetry,
  retrying = false,
}: TutorOfflineBannerProps) {
  const notice = getOfflineNotice(languageCode);
  return (
    <div
      data-testid="tutor-offline-banner"
      role="status"
      aria-live="polite"
      className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100 sm:px-6"
    >
      <span className="inline-flex min-w-0 items-center gap-1.5 font-bold">
        <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="truncate">Modo offline · IA indisponível</span>
      </span>
      <span className="min-w-0 flex-1 basis-48 break-words">
        {notice.target}
      </span>
      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
        {languageCode.toUpperCase()} · {level}
      </span>
      {onRetry && (
        <button
          type="button"
          data-testid="tutor-offline-retry"
          onClick={onRetry}
          disabled={retrying}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-1 font-bold text-amber-900 hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:opacity-60 dark:border-amber-700 dark:bg-amber-900/40 dark:text-amber-100 dark:hover:bg-amber-900/70"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${retrying ? 'animate-spin' : ''}`} aria-hidden="true" />
          Tentar IA novamente
        </button>
      )}
    </div>
  );
}
