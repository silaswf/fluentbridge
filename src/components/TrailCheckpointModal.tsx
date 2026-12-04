/**
 * @file src/components/TrailCheckpointModal.tsx
 * @description Modal de avaliaÃ§Ã£o de Checkpoint entre blocos da trilha de estudos. F4: `kind: 'quiz' | 'podcast' | 'video'`, `CheckpointQuizView`, `onComplete` sÃ³ com score real, sem `score=100` sem responder; `complete-checkpoint-btn` preservado.
 * @exports TrailCheckpointTarget, TrailCheckpointModal
 */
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
  /** F4 â€” checkpoint cumulativo gerado por `checkpointEngine`. */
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

export function TrailCheckpointModal({
  checkpoint,
  languageCode,
  alreadyCompleted,
  onComplete,
  onClose,
}: TrailCheckpointModalProps) {
  const quiz = checkpoint.kind === 'quiz' ? checkpoint.checkpoint : undefined;

  return (
    <div
      data-testid="trail-checkpoint-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              {checkpoint.kind === 'podcast' ? (
                <Headphones className="h-5 w-5" />
              ) : checkpoint.kind === 'quiz' ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                <Clapperboard className="h-5 w-5" />
              )}
            </span>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                Ponto de VerificaÃ§Ã£o Â· NÃ­vel {checkpoint.level}
              </p>
              <h2 className="font-display text-base font-extrabold text-slate-900">
                {checkpoint.titlePt}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {alreadyCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                ConcluÃ­do
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar ponto de verificaÃ§Ã£o"
              data-testid="complete-checkpoint-btn"
              className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {checkpoint.kind === 'quiz' ? (
            quiz ? (
              <CheckpointQuizView
                checkpoint={quiz}
                onComplete={(scorePercent) => onComplete(checkpoint.id, scorePercent, checkpoint.level, quiz?.checkpointVersion ?? checkpoint.checkpointVersion)}
                onClose={onClose}
              />
            ) : (
              <p className="text-sm text-slate-600">Checkpoint indisponÃ­vel.</p>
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
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3">
            <p className="text-xs text-slate-600">
              Responda Ã s checagens durante o diÃ¡logo ou feche apÃ³s praticar. O score enviado vem das checagens reais.
            </p>
            <button
              type="button"
              data-testid="complete-checkpoint-btn"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-400 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Fechar ponto de verificaÃ§Ã£o</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

