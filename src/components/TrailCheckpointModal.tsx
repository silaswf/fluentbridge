/**
 * @file src/components/TrailCheckpointModal.tsx
 * @description Modal de avaliação de Checkpoint entre blocos da trilha de estudos. F4: `kind: 'quiz' | 'podcast' | 'video'`, `CheckpointQuizView`, `onComplete` só com score real, sem `score=100` sem responder; `complete-checkpoint-btn` preservado.
 * @exports TrailCheckpointTarget, TrailCheckpointModal
 */
import { useEffect, useRef } from 'react';
import { CheckCircle2, Clapperboard, Headphones, X } from 'lucide-react';
import type { CEFRLevel, LanguageCode } from '../types/learning';
import { InteractiveVideoView } from './InteractiveVideoView';
import { PodcastImmersionView } from './PodcastImmersionView';
import { CheckpointQuizView } from './steps/CheckpointQuizView';
import type { BuiltModuleCheckpoint } from '../utils/curriculum/checkpointEngine';

export interface TrailCheckpointTarget {
  id: string;
  kind: 'podcast' | 'video' | 'quiz';
  level: CEFRLevel;
  titlePt: string;
  mediaId?: string;
  /** F4 — checkpoint cumulativo gerado por `checkpointEngine`. */
  checkpoint?: BuiltModuleCheckpoint;
  /** F4 — `checkpointVersion` no momento da conclusão. */
  checkpointVersion?: number;
}

interface TrailCheckpointModalProps {
  checkpoint: TrailCheckpointTarget;
  languageCode: LanguageCode;
  alreadyCompleted: boolean;
  onComplete: (checkpointId: string, scorePercent: number, level?: CEFRLevel, checkpointVersion?: number) => void;
  onClose: () => void;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  );
}

export function TrailCheckpointModal({
  checkpoint,
  languageCode,
  alreadyCompleted,
  onComplete,
  onClose,
}: TrailCheckpointModalProps) {
  const quiz = checkpoint.kind === 'quiz' ? checkpoint.checkpoint : undefined;
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (dialog) {
      const focusables = getFocusableElements(dialog);
      focusables[0]?.focus();
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [onClose]);

  return (
    <div
      data-testid="trail-checkpoint-modal"
      className="safe-top safe-bottom fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-xs sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="trail-checkpoint-modal-title"
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-4 dark:border-slate-700 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
              {checkpoint.kind === 'podcast' ? (
                <Headphones className="h-5 w-5" />
              ) : checkpoint.kind === 'quiz' ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <Clapperboard className="h-5 w-5" />
              )}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Ponto de Verificação · Nível {checkpoint.level}
              </p>
              <h2
                id="trail-checkpoint-modal-title"
                className="truncate font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 sm:text-base"
              >
                {checkpoint.titlePt}
              </h2>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {alreadyCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Concluído
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar ponto de verificação"
              data-testid="close-checkpoint-modal-btn"
              className="rounded-xl border border-transparent p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {checkpoint.kind === 'quiz' ? (
            quiz ? (
              <CheckpointQuizView
                checkpoint={quiz}
                onComplete={(scorePercent) => onComplete(checkpoint.id, scorePercent, checkpoint.level, quiz?.checkpointVersion ?? checkpoint.checkpointVersion)}
                onClose={onClose}
              />
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">Checkpoint indisponível.</p>
            )
          ) : checkpoint.kind === 'podcast' ? (
            <PodcastImmersionView
              languageCode={languageCode}
              initialEpisodeId={checkpoint.mediaId}
              onCompleteEpisode={(_epId, score) =>
                onComplete(checkpoint.id, score, checkpoint.level)
              }
            />
          ) : (
            <InteractiveVideoView
              languageCode={languageCode}
              initialClipId={checkpoint.mediaId}
              onCompleteClip={(_clipId, score) =>
                onComplete(checkpoint.id, score, checkpoint.level)
              }
            />
          )}
        </div>

        {checkpoint.kind !== 'quiz' && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/80 sm:px-5">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Responda às checagens durante o diálogo ou feche após praticar. O score enviado vem das checagens reais.
            </p>
            <button
              type="button"
              data-testid="complete-checkpoint-btn"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Fechar ponto de verificação</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

