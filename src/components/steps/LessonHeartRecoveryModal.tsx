/**
 * @file src/components/steps/LessonHeartRecoveryModal.tsx
 * @description Modal de recuperação de vidas ou ativação do modo Sem Pressão quando o aluno zera os corações no LessonPlayer.
 * @exports LessonHeartRecoveryModal
 */
import { Heart } from 'lucide-react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';

interface LessonHeartRecoveryModalProps {
  open: boolean;
  onRecoverHearts: () => void;
  onEnableRelaxedMode: () => void;
}

export function LessonHeartRecoveryModal({
  open,
  onRecoverHearts,
  onEnableRelaxedMode,
}: LessonHeartRecoveryModalProps) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose: onEnableRelaxedMode });
  if (!open) return null;

  return (
    <div className="safe-top safe-bottom fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label="Recuperar vidas da lição"
        className="animate-fade-up w-full max-w-md rounded-3xl border border-rose-200 bg-white p-6 text-center shadow-2xl dark:border-rose-800 dark:bg-slate-900"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
          <Heart className="h-7 w-7 fill-rose-600" />
        </div>
        <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900">
          Suas vidas acabaram!
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
          Sem problemas — errar faz parte da aprendizagem! Escolha se quer recuperar +3 vidas revisando com calma ou ativar o modo <strong>Sem Pressão (∞)</strong>.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={onRecoverHearts}
            className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
          >
            Recuperar +3 ❤️ e abrir Dica do Professor
          </button>
          <button
            type="button"
            onClick={onEnableRelaxedMode}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Ativar Modo Sem Pressão (❤️ Infinitas)
          </button>
        </div>
      </div>
    </div>
  );
}
