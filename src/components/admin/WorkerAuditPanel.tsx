/**
 * @file src/components/admin/WorkerAuditPanel.tsx
 * @description Painel de auditoria do Cloudflare Worker (#55): consulta /api/admin/quotas e exibe bloqueios de rate limit, saúde dos feeds de notícias, uso do R2 e status booleano dos segredos.
 * @exports WorkerAuditPanel
 */
import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Database,
  Gauge,
  KeyRound,
  Newspaper,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { DEFAULT_BACKEND_API_URL } from '../../config/appConfig';
import {
  fetchRumSummary,
  type RumMetricName,
  type RumSummary,
} from '../../utils/observability';
import { fetchWorkerWithAuth } from '../../utils/workerApiClient';

interface RateLimitRouteEntry {
  blockedCount: number;
  lastBlockedAt?: string;
}

interface WorkerAuditPayload {
  ok?: boolean;
  rateLimitBlocks?: {
    totalBlocked: number;
    routes: Record<string, RateLimitRouteEntry>;
  };
  newsFeedsHealth?: {
    connected: boolean;
    status: string;
    today?: string;
    todayLanguagesCount: number;
    latestDate: string | null;
    sampledObjects?: number;
    truncated?: boolean;
  };
  r2Usage?: {
    connected: boolean;
    totalObjects: number;
    totalBytes: number;
    prefixes: Record<
      string,
      { objects: number; bytes: number; truncated?: boolean }
    >;
  };
  secretsAudit?: {
  azureSpeechKey?: boolean;
    geminiKey?: boolean;
    aiBinding?: boolean;
    strictJwtMode?: boolean;
    supabaseAuthDelegated?: boolean;
    supabaseServiceRoleKey?: boolean;
    pitrEncryptionKey?: boolean;
    pitrPreviousKeyConfigured?: boolean;
    googleMeetOAuth?: boolean;
    stripeSecret?: boolean;
    mercadoPagoToken?: boolean;
    workerVersion?: string;
  };
  generatedAt?: string;
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const SECRET_LABELS: Array<{
  key: keyof NonNullable<WorkerAuditPayload['secretsAudit']>;
  label: string;
}> = [
  { key: 'geminiKey', label: 'GEMINI_API_KEY' },
  { key: 'azureSpeechKey', label: 'AZURE_SPEECH_KEY' },
  { key: 'aiBinding', label: 'Workers AI Binding' },
  { key: 'strictJwtMode', label: 'REQUIRE_SUPABASE_JWT (Strict)' },
  { key: 'supabaseAuthDelegated', label: 'Supabase /auth/v1/user' },
  { key: 'supabaseServiceRoleKey', label: 'SUPABASE_SERVICE_ROLE_KEY (Reset Admin)' },
  { key: 'pitrEncryptionKey', label: 'PITR_ENCRYPTION_KEY' },
  { key: 'googleMeetOAuth', label: 'Google Meet OAuth' },
  { key: 'stripeSecret', label: 'STRIPE_SECRET_KEY' },
  { key: 'mercadoPagoToken', label: 'MERCADOPAGO_ACCESS_TOKEN' },
];

export function WorkerAuditPanel() {
  const [audit, setAudit] = useState<WorkerAuditPayload | null>(null);
  const [rum, setRum] = useState<RumSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAudit = useCallback(async () => {
    const base = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
    if (!base || typeof fetch === 'undefined') {
      setError('Backend Worker URL não configurada.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [res, rumSummary] = await Promise.all([
        fetchWorkerWithAuth(`${base}/api/admin/quotas?days=7`),
        fetchRumSummary(),
      ]);
      setRum(rumSummary);
      if (!res || !res.ok) {
        setError(`Worker retornou HTTP ${res?.status ?? 401}`);
        return;
      }
      const data = (await res.json()) as WorkerAuditPayload;
      setAudit(data);
    } catch {
      setError('Falha ao consultar /api/admin/quotas no Worker.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAudit();
  }, [loadAudit]);

  const rateLimitEntries = Object.entries(audit?.rateLimitBlocks?.routes ?? {});
  const r2PrefixEntries = Object.entries(audit?.r2Usage?.prefixes ?? {});

  return (
    <section
      data-testid="admin-worker-audit-panel"
      className="fb-card-primary space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200">
            <Activity className="h-3.5 w-3.5" />
            Auditoria Cloudflare Worker
          </span>
          <h2 className="mt-2 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
            Rate Limit, Feeds de Notícias, R2 &amp; Segredos
          </h2>
        </div>

        <button
          type="button"
          onClick={() => void loadAudit()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Atualizando...' : 'Atualizar Auditoria'}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Rate Limit Blocks */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
              <ShieldAlert className="h-4 w-4 text-rose-600 dark:text-rose-400" />
              Rate Limit Blocks
            </span>
            <span className="rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
              Total: {audit?.rateLimitBlocks?.totalBlocked ?? 0}
            </span>
          </div>
          {rateLimitEntries.length === 0 ? (
            <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
              Nenhum bloqueio de rate limit registrado na janela atual do Worker.
            </p>
          ) : (
            <ul className="mt-2.5 space-y-1.5 text-xs">
              {rateLimitEntries.map(([routeKey, entry]) => (
                <li
                  key={routeKey}
                  className="flex items-center justify-between rounded-xl bg-white px-3 py-1.5 font-mono text-[11px] text-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span>{routeKey}</span>
                  <span className="font-bold text-rose-700 dark:text-rose-300">
                    {entry.blockedCount} bloqueio(s)
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* News Feeds Health */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
              <Newspaper className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Saúde dos Feeds de Notícias
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                audit?.newsFeedsHealth?.status === 'healthy'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200'
                  : 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200'
              }`}
            >
              {audit?.newsFeedsHealth?.status ?? 'desconhecido'}
            </span>
          </div>
          <div className="mt-2.5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <p>
              Idiomas atualizados hoje:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">
                {audit?.newsFeedsHealth?.todayLanguagesCount ?? 0}/17
              </strong>
            </p>
            <p>
              Último snapshot:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">
                {audit?.newsFeedsHealth?.latestDate ?? '—'}
              </strong>
            </p>
          </div>
        </div>

        {/* R2 Usage */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
              <Database className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Uso do Bucket R2
            </span>
            <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
              {audit?.r2Usage?.totalObjects ?? 0} objs ·{' '}
              {formatBytes(audit?.r2Usage?.totalBytes ?? 0)}
            </span>
          </div>
          {r2PrefixEntries.length === 0 ? (
            <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
              Sem métricas de prefixos R2 disponíveis.
            </p>
          ) : (
            <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
              {r2PrefixEntries.map(([prefix, stats]) => (
                <div
                  key={prefix}
                  className="rounded-xl bg-white px-2.5 py-1.5 font-mono text-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span className="font-bold">{prefix}</span>:{' '}
                  {stats.objects} ({formatBytes(stats.bytes)})
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Secrets Audit (Booleans Only) */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
              <KeyRound className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              Auditoria de Segredos (Booleano)
            </span>
            {audit?.secretsAudit?.workerVersion && (
              <span className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                v{audit.secretsAudit.workerVersion}
              </span>
            )}
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {SECRET_LABELS.map(({ key, label }) => {
              const configured = Boolean(audit?.secretsAudit?.[key]);
              return (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-xl bg-white px-2.5 py-1.5 text-[11px] dark:bg-slate-900"
                >
                  <span className="truncate font-mono text-slate-700 dark:text-slate-200">
                    {label}
                  </span>
                  {configured ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      OK
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-slate-500 dark:text-slate-400">
                      <XCircle className="h-3.5 w-3.5" />
                      Ausente
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Observabilidade & Web Vitals RUM */}
      <div
        data-testid="worker-audit-rum"
        className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-100">
            <Gauge className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            Observabilidade &amp; Web Vitals RUM
          </span>
          <span className="rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
            Amostras: {rum?.count ?? 0}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {(['LCP', 'CLS', 'INP', 'FCP', 'TTFB'] as RumMetricName[]).map((metric) => {
            const entry = rum?.metrics?.[metric];
            const unit = metric === 'CLS' ? '' : 'ms';
            const p50Label =
              entry?.p50 !== null && entry?.p50 !== undefined
                ? `${entry.p50}${unit}`
                : '—';
            const p75Label =
              entry?.p75 !== null && entry?.p75 !== undefined
                ? `${entry.p75}${unit}`
                : '—';
            return (
              <div
                key={metric}
                className="rounded-xl bg-white px-3 py-2 text-xs dark:bg-slate-900"
              >
                <div className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-200">
                  {metric}
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  p50: <strong className="text-slate-900 dark:text-slate-100">{p50Label}</strong>
                </div>
                <div className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  p75: <strong className="text-slate-900 dark:text-slate-100">{p75Label}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
