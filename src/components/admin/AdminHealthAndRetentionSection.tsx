/**
 * @file src/components/admin/AdminHealthAndRetentionSection.tsx
 * @description Seções de Retenção Automática de Áudios (60 dias), Segurança RLS Supabase e Observabilidade/Health Check no Painel Admin.
 * @exports AdminHealthAndRetentionSection
 */
import { useState } from 'react';
import {
  Check,
  Copy,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import type { StudentSubmission } from '../../types/learning';
import {
  AUDIO_RETENTION_DAYS,
  getAudioRetentionSummary,
} from '../../utils/audioRetention';
import type { SecurityAuditStatus } from '../../utils/relationalSync';
import type { SyntheticHealthResult, TelemetryErrorLog } from '../../utils/telemetry';

interface AdminHealthAndRetentionSectionProps {
  submissions: StudentSubmission[];
  secStatus: SecurityAuditStatus | null;
  hasR2?: boolean;
  healthChecks: SyntheticHealthResult[];
  runningHealthCheck: boolean;
  telemetryLogs: TelemetryErrorLog[];
  onRunAudioRetentionCleanup?: () => Promise<string>;
  onRunHealthCheck: () => void;
  onRefreshTelemetry: () => void;
  onRequestConfirm: (pending: {
    title: string;
    description: string;
    warningBox?: string;
    confirmLabel: string;
    tone: 'danger' | 'warning' | 'primary';
    action: () => void;
  }) => void;
}

export function AdminHealthAndRetentionSection({
  submissions,
  secStatus,
  hasR2,
  healthChecks,
  runningHealthCheck,
  telemetryLogs,
  onRunAudioRetentionCleanup,
  onRunHealthCheck,
  onRefreshTelemetry,
  onRequestConfirm,
}: AdminHealthAndRetentionSectionProps) {
  const [rlsCopied, setRlsCopied] = useState(false);
  const audioStats = getAudioRetentionSummary(submissions);

  return (
    <>
      <section className="rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Volume2 className="h-4.5 w-4.5 text-blue-600" />
              <span>Retenção Automática de Áudios ({AUDIO_RETENTION_DAYS} dias)</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Áudios de Speaking ficam no bucket <code className="font-mono">fb-audio</code> (Supabase Storage) e no{' '}
              <code className="font-mono">IndexedDB</code> local. Após {AUDIO_RETENTION_DAYS} dias, apenas os arquivos de áudio são removidos automaticamente —{' '}
              <strong>transcrições, notas, rubricas e feedbacks escritos permanecem 100% preservados</strong>.
            </p>
          </div>
          {onRunAudioRetentionCleanup && (
            <button
              type="button"
              onClick={() =>
                onRequestConfirm({
                  title: `Executar limpeza de áudios (> ${AUDIO_RETENTION_DAYS} dias)?`,
                  description: `Remove ${audioStats.expiredPendingCount} áudio(s) expirado(s) do Supabase Storage e IndexedDB local.`,
                  warningBox:
                    'Feedbacks escritos, transcrições, notas e selos dos professores NÃO serão removidos.',
                  confirmLabel: 'Limpar áudios expirados',
                  tone: 'warning',
                  action: () => {
                    void onRunAudioRetentionCleanup();
                  },
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Executar limpeza agora</span>
            </button>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="font-mono text-lg font-extrabold text-slate-900">
              {audioStats.activeAudioCount}
            </p>
            <p className="text-[11px] font-semibold text-slate-500">Áudios ativos</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
            <p className="font-mono text-lg font-extrabold text-amber-700">
              {audioStats.expiringWithin7Days}
            </p>
            <p className="text-[11px] font-semibold text-amber-800">Expiram em ≤ 7 dias</p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
            <p className="font-mono text-lg font-extrabold text-rose-700">
              {audioStats.expiredPendingCount}
            </p>
            <p className="text-[11px] font-semibold text-rose-800">Expirados (prontos)</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
            <p className="font-mono text-lg font-extrabold text-emerald-700">
              {audioStats.archivedCount}
            </p>
            <p className="text-[11px] font-semibold text-emerald-800">Arquivados (feedback ok)</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
              <span>Segurança &amp; Migração SQL Supabase (v9.2+)</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Armazenamento esparso + sincronização relacional autenticada com políticas RLS para os 17 idiomas, bucket <code className="font-mono">fb-audio</code> e RPC LGPD (<code className="font-mono">supabase_schema.sql</code> Seção 11).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const sqlSnippet = `-- Cole no SQL Editor do Supabase (Seção 11 do supabase_schema.sql - v9.2+)\nalter table public.profiles drop constraint if exists profiles_active_language_check;\nalter table public.profiles add constraint profiles_active_language_check check (active_language in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));\nalter table public.assignments drop constraint if exists assignments_language_code_check;\nalter table public.assignments add constraint assignments_language_code_check check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));\nalter table public.exam_attempts drop constraint if exists exam_attempts_language_code_check;\nalter table public.exam_attempts add constraint exam_attempts_language_code_check check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));\nalter table public.community_posts drop constraint if exists community_posts_language_code_check;\nalter table public.community_posts add constraint community_posts_language_code_check check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));\nalter table public.live_sessions drop constraint if exists live_sessions_language_code_check;\nalter table public.live_sessions add constraint live_sessions_language_code_check check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));\nalter table public.vocab_progress drop constraint if exists vocab_progress_language_code_check;\nalter table public.vocab_progress add constraint vocab_progress_language_code_check check (language_code in ('en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'));`;
              void navigator.clipboard?.writeText(sqlSnippet);
              setRlsCopied(true);
              window.setTimeout(() => setRlsCopied(false), 2500);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
          >
            {rlsCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{rlsCopied ? 'SQL v9.2+ copiado!' : 'Copiar SQL Migração v9.2+'}</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
            <p className="font-bold text-slate-800">Sessão Supabase Auth (JWT)</p>
            <p className="mt-0.5 text-slate-600">
              {secStatus?.authenticated
                ? `Autenticado (${secStatus.userEmail})`
                : 'Modo local/demo (sem JWT ativo)'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
            <p className="font-bold text-slate-800">Sync Relacional Estrito</p>
            <p className="mt-0.5 text-slate-600">
              {secStatus?.relationalReady
                ? 'Ativo (profiles, student_progress, submissions, certificates)'
                : 'Pronto (aguardando login Supabase Auth)'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
            <p className="font-bold text-slate-800">Compactação Esparsa</p>
            <p className="mt-0.5 font-semibold text-emerald-700">
              Ativa (~95% menor no Supabase)
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
            <p className="font-bold text-slate-800">Cache Persistente Cloudflare R2</p>
            <p className="mt-0.5 font-semibold text-emerald-700">
              {hasR2 ? 'Ativo (fluentbridge-media)' : 'Verificando...'}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <ShieldAlert className="h-4.5 w-4.5 text-amber-600" />
              <span>Observabilidade &amp; Erros em Produção</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Últimos eventos capturados automaticamente pelo Worker Edge (<code className="font-mono">/api/telemetry</code>).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="admin-run-healthcheck-btn"
              disabled={runningHealthCheck}
              onClick={onRunHealthCheck}
              className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-50 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {runningHealthCheck ? 'Testando...' : 'Executar Health Check Ao Vivo'}
              </span>
            </button>
            <button
              type="button"
              onClick={onRefreshTelemetry}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Atualizar</span>
            </button>
          </div>
        </div>
        {healthChecks.length > 0 && (
          <div
            data-testid="admin-healthcheck-results"
            className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3"
          >
            {healthChecks.map((hc) => (
              <div
                key={hc.name}
                className={`rounded-xl border p-3 text-xs ${
                  hc.ok
                    ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                    : 'border-rose-200 bg-rose-50/70 text-rose-950'
                }`}
              >
                <p className="font-bold">{hc.name}</p>
                <p className="mt-0.5 font-mono text-[11px]">
                  HTTP {hc.status} · {hc.latencyMs}ms · {hc.detail}
                </p>
              </div>
            ))}
          </div>
        )}
        {telemetryLogs.length === 0 ? (
          <p className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs font-semibold text-emerald-800">
            Nenhum erro de cliente registrado recentemente.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {telemetryLogs.slice(0, 10).map((log) => (
              <div
                key={log.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-[11px]"
              >
                <div className="flex flex-wrap items-center justify-between gap-1 font-bold text-slate-800">
                  <span>{log.message}</span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {log.platform} · v{log.version} · {log.timestamp.slice(0, 16).replace('T', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
