/**
 * @file src/components/OfflineConflictModal.tsx
 * @description Modal de resolução de conflitos de sincronização offline (#58): compara progresso local vs nuvem e permite escolher Manter Progresso Local, Usar Nuvem ou Mesclar Inteligente (Recomendado).
 * @exports OfflineConflictModal
 */
import { Cloud, GitMerge, HardDrive, X } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import type { UserProfile } from '../types/learning';
import {
  resolveOfflineConflict,
  type OfflineSyncConflict,
} from '../utils/offlineOutbox';

export interface OfflineConflictModalProps {
  open: boolean;
  localUser: UserProfile;
  cloudUser: UserProfile;
  conflicts: OfflineSyncConflict[];
  onResolve: (
    resolvedUser: UserProfile,
    strategy: 'local' | 'cloud' | 'merge',
  ) => void;
  onClose: () => void;
}

export function OfflineConflictModal({
  open,
  localUser,
  cloudUser,
  conflicts,
  onResolve,
  onClose,
}: OfflineConflictModalProps) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });
  if (!open) return null;

  const handleChoose = (strategy: 'local' | 'cloud' | 'merge') => {
    const resolved = resolveOfflineConflict(localUser, cloudUser, strategy);
    onResolve(resolved, strategy);
  };

  return (
    <div
      data-testid="offline-conflict-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-labelledby="offline-conflict-title"
        className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900 dark:bg-amber-950/70 dark:text-amber-200">
              <GitMerge className="h-3.5 w-3.5" />
              Sincronização Offline
            </span>
            <h2
              id="offline-conflict-title"
              className="mt-2 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100"
            >
              Diferenças encontradas entre este dispositivo e a nuvem
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Escolha como deseja consolidar seu progresso antes de continuar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar resolução de conflito"
            className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 max-h-56 space-y-2 overflow-y-auto pr-1">
          {conflicts.map((conflict) => (
            <div
              key={conflict.field}
              className="grid grid-cols-3 items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-700 dark:bg-slate-800/80"
            >
              <span className="font-bold text-slate-800 dark:text-slate-100">
                {conflict.labelPt}
              </span>
              <div className="text-center">
                <span className="block text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Local
                </span>
                <span className="font-mono font-bold text-blue-700 dark:text-blue-300">
                  {conflict.localValue}
                </span>
              </div>
              <div className="text-center">
                <span className="block text-[10px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                  Nuvem
                </span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">
                  {conflict.cloudValue}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            data-testid="offline-conflict-merge-btn"
            onClick={() => handleChoose('merge')}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 cursor-pointer"
          >
            <GitMerge className="h-4 w-4" />
            <span>Mesclar Inteligente (Recomendado)</span>
          </button>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              data-testid="offline-conflict-local-btn"
              onClick={() => handleChoose('local')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <HardDrive className="h-3.5 w-3.5" />
              <span>Manter Progresso Local</span>
            </button>
            <button
              type="button"
              data-testid="offline-conflict-cloud-btn"
              onClick={() => handleChoose('cloud')}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Cloud className="h-3.5 w-3.5" />
              <span>Usar Nuvem</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
