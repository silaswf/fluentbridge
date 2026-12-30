/**
 * @file src/components/OfflineSyncBadge.tsx
 * @description Indicador visual discreto da fila de sincronização offline com status (Offline, Sincronizando..., X pendentes, Sincronizado), botão de sincronização imediata e exibição de último erro.
 * @exports OfflineSyncBadge
 */
import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, CloudOff, RefreshCw } from 'lucide-react';

export interface OfflineSyncBadgeProps {
  pendingCount: number;
  isSyncing?: boolean;
  lastError?: string | null;
  lastSyncedAt?: string | null;
  staleAfterMinutes?: number;
  onSyncNow?: () => void | Promise<void>;
  isOnline?: boolean;
  showWhenSynced?: boolean;
  className?: string;
}

export function OfflineSyncBadge({
  pendingCount,
  isSyncing = false,
  lastError = null,
  lastSyncedAt = null,
  staleAfterMinutes = 30,
  onSyncNow,
  isOnline: controlledOnline,
  showWhenSynced = false,
  className = '',
}: OfflineSyncBadgeProps) {
  const [browserOnline, setBrowserOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    if (controlledOnline !== undefined || typeof window === 'undefined') return;
    const handleOnline = () => setBrowserOnline(true);
    const handleOffline = () => setBrowserOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [controlledOnline]);

  const online = controlledOnline ?? browserOnline;
  const isStale = (() => {
    if (!lastSyncedAt || !online) return false;
    const ts = Date.parse(lastSyncedAt);
    if (Number.isNaN(ts)) return false;
    return Date.now() - ts > staleAfterMinutes * 60_000;
  })();
  const shouldRender =
    !online || pendingCount > 0 || isSyncing || Boolean(lastError) || isStale || showWhenSynced;

  if (!shouldRender) {
    return null;
  }

  let statusLabel = lastSyncedAt ? 'Sincronizado' : 'Sincronizado';
  let toneClass =
    'border-emerald-200 bg-emerald-50/90 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200';
  let Icon = CheckCircle2;

  if (!online) {
    statusLabel =
      pendingCount > 0 ? `Offline · ${pendingCount} pendentes` : 'Offline';
    toneClass =
      'border-amber-300 bg-amber-50/95 text-amber-900 dark:border-amber-700 dark:bg-amber-950/70 dark:text-amber-200';
    Icon = CloudOff;
  } else if (isSyncing) {
    statusLabel = 'Sincronizando...';
    toneClass =
      'border-sky-200 bg-sky-50/95 text-sky-900 dark:border-sky-800 dark:bg-sky-950/70 dark:text-sky-200';
    Icon = RefreshCw;
  } else if (lastError) {
    statusLabel = 'Erro na sincronização';
    toneClass =
      'border-rose-200 bg-rose-50/95 text-rose-900 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-200';
    Icon = AlertCircle;
  } else if (pendingCount > 0) {
    statusLabel =
      pendingCount === 1 ? '1 pendente' : `${pendingCount} pendentes`;
    toneClass =
      'border-indigo-200 bg-indigo-50/95 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200';
    Icon = RefreshCw;
  } else if (isStale) {
    statusLabel = 'Sincronização antiga';
    toneClass =
      'border-amber-200 bg-amber-50/90 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200';
    Icon = AlertCircle;
  }

  return (
    <div
      data-testid="offline-sync-badge"
      className={`inline-flex flex-col gap-1 rounded-2xl border px-3 py-1.5 text-xs font-semibold shadow-2xs transition ${toneClass} ${className}`}
    >
      <div className="flex items-center gap-2">
        <Icon className={`h-3.5 w-3.5 shrink-0 ${isSyncing ? 'animate-spin' : ''}`} />
        <span>{statusLabel}</span>

        {onSyncNow && (
          <button
            type="button"
            data-testid="offline-sync-now-btn"
            disabled={!online || isSyncing}
            onClick={() => void onSyncNow()}
            title={
              !online
                ? 'Aguardando conexão para sincronizar'
                : 'Sincronizar fila agora'
            }
            className="ml-1 inline-flex items-center gap-1 rounded-lg bg-white/80 px-2 py-0.5 text-[11px] font-bold text-slate-800 ring-1 ring-slate-200/80 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700 dark:hover:bg-slate-700 cursor-pointer"
          >
            <RefreshCw className={`h-3 w-3 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>Sincronizar</span>
          </button>
        )}
      </div>

      {lastError && (
        <div
          data-testid="offline-sync-error"
          className="flex items-center gap-1 text-[11px] font-medium text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span className="truncate max-w-[260px]" title={lastError}>
            {lastError}
          </span>
        </div>
      )}
    </div>
  );
}
