/**
 * @file src/components/admin/SecurityCompliancePanel.tsx
 * @description Painel de Governança Enterprise, SOC2 & Segurança (#112): status RLS (31 tabelas / 105 políticas), saúde de segredos/VAPID/PITR, bloqueios WAF/Rate Limit, snapshots PITR e trilha RBAC.
 * @exports SecurityCompliancePanel
 */
import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  DatabaseBackup,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { DEFAULT_BACKEND_API_URL } from '../../config/appConfig';
import { isRelationalPrimarySyncEnabled } from '../../config/curriculumFlags';
import type { AdminAuditLogEntry } from '../../types/learning';
import type { SecurityAuditStatus } from '../../utils/relationalSync';
import { fetchWorkerWithAuth } from '../../utils/workerApiClient';
import { ConfirmDialog } from '../ConfirmDialog';

interface PitrSnapshotMeta {
  id: string;
  key: string;
  size: number;
  createdAt: string | null;
  sha256: string | null;
  backupMode?: string;
  totalRows?: number | null;
  retentionDays: number;
  encrypted: boolean;
  storage: string;
}

export interface SecurityCompliancePanelProps {
  secStatus: SecurityAuditStatus | null;
  auditLogs?: AdminAuditLogEntry[];
}

export function SecurityCompliancePanel({
  secStatus,
  auditLogs = [],
}: SecurityCompliancePanelProps) {
  const [snapshots, setSnapshots] = useState<PitrSnapshotMeta[]>([]);
  const [rateLimitTotal, setRateLimitTotal] = useState<number>(0);
  const [secretsAudit, setSecretsAudit] = useState<Record<string, boolean | string>>({});
  const [pitrBusy, setPitrBusy] = useState(false);
  const [pitrMessage, setPitrMessage] = useState<string | null>(null);
  const [pendingReencryptTarget, setPendingReencryptTarget] = useState<'pitr' | 'oauth' | null>(null);
  const relationalPrimaryOn = isRelationalPrimarySyncEnabled();

  const apiBase = DEFAULT_BACKEND_API_URL.replace(/\/+$/, '');

  const loadComplianceTelemetry = useCallback(async () => {
    if (!apiBase || typeof fetch === 'undefined') return;
    try {
      const [pitrRes, quotasRes] = await Promise.all([
        fetchWorkerWithAuth(`${apiBase}/api/admin/pitr/list`).catch(() => null),
        fetchWorkerWithAuth(`${apiBase}/api/admin/quotas?days=7`).catch(() => null),
      ]);

      if (pitrRes?.ok) {
        const pitrData = (await pitrRes.json()) as {
          ok?: boolean;
          snapshots?: PitrSnapshotMeta[];
        };
        if (Array.isArray(pitrData.snapshots)) {
          setSnapshots(pitrData.snapshots);
        }
      }

      if (quotasRes?.ok) {
        const qData = (await quotasRes.json()) as {
          rateLimitBlocks?: { totalBlocked?: number };
          secretsAudit?: Record<string, boolean | string>;
        };
        setRateLimitTotal(Number(qData.rateLimitBlocks?.totalBlocked || 0));
        if (qData.secretsAudit) {
          setSecretsAudit(qData.secretsAudit);
        }
      }
    } catch {
      // Ignore network errors in offline/local mode
    }
  }, [apiBase]);

  useEffect(() => {
    void loadComplianceTelemetry();
  }, [loadComplianceTelemetry]);

  const handleRunPitrSnapshot = async () => {
    if (!apiBase) {
      setPitrMessage('Backend API não configurado para snapshot PITR.');
      return;
    }
    setPitrBusy(true);
    setPitrMessage(null);
    try {
      const res = await fetchWorkerWithAuth(`${apiBase}/api/admin/pitr/snapshot`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ retentionDays: 30 }),
      });
      if (!res) {
        setPitrMessage('Sessão de nuvem expirada.');
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        sha256?: string;
        error?: string;
      };
      if (res.ok && data.ok) {
        setPitrMessage(
          `Snapshot ${data.id} criado e criptografado (SHA-256: ${String(data.sha256 || '').slice(0, 12)}…).`,
        );
        await loadComplianceTelemetry();
      } else {
        setPitrMessage(data.error || `Falha ao gerar snapshot (HTTP ${res.status}).`);
      }
    } catch (err) {
      setPitrMessage(
        err instanceof Error ? err.message : 'Erro de rede ao acionar PITR.',
      );
    } finally {
      setPitrBusy(false);
    }
  };

  const handleVerifyLatestSnapshot = async () => {
    if (!apiBase) return;
    setPitrBusy(true);
    setPitrMessage(null);
    try {
      const latest = snapshots[0];
      const res = await fetchWorkerWithAuth(`${apiBase}/api/admin/pitr/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(latest ? { key: latest.key, id: latest.id } : {}),
      });
      if (!res) {
        setPitrMessage('Sessão de nuvem expirada.');
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        valid?: boolean;
        byteLength?: number;
        error?: string;
      };
      if (res.ok && data.ok && data.valid) {
        setPitrMessage(
          `Integridade AES-256-GCM + SHA-256 verificada (${data.byteLength ?? 0} bytes).`,
        );
      } else {
        setPitrMessage(data.error || 'Nenhum snapshot disponível ou falha na verificação.');
      }
    } catch (err) {
      setPitrMessage(
        err instanceof Error ? err.message : 'Erro ao verificar snapshot PITR.',
      );
    } finally {
      setPitrBusy(false);
    }
  };

  const handleRunReencrypt = async (target: 'pitr' | 'oauth') => {
    if (!apiBase) {
      setPitrMessage('Backend API não configurado para rotação de chaves.');
      return;
    }
    const endpoint =
      target === 'pitr' ? '/api/admin/pitr/reencrypt' : '/api/admin/oauth/reencrypt';
    setPitrBusy(true);
    setPitrMessage(null);
    setPendingReencryptTarget(null);
    try {
      const res = await fetchWorkerWithAuth(`${apiBase}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dryRun: false }),
      });
      if (!res) {
        setPitrMessage('Sessão de nuvem expirada.');
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        reencrypted?: number;
        message?: string;
        error?: string;
      };
      if (res.ok && data.ok) {
        setPitrMessage(
          data.message ||
            `Rotação ${target.toUpperCase()} concluída (${data.reencrypted ?? 0} item(ns)).`,
        );
      } else {
        setPitrMessage(data.error || `Falha na rotação ${target.toUpperCase()} (HTTP ${res.status}).`);
      }
    } catch (err) {
      setPitrMessage(
        err instanceof Error ? err.message : `Erro de rede ao rotacionar ${target.toUpperCase()}.`,
      );
    } finally {
      setPitrBusy(false);
    }
  };

  const recentAuditLogs = auditLogs.slice(0, 5);
  const rlsActive = secStatus ? Boolean(secStatus.relationalReady) : null;

  return (
    <section
      data-testid="security-compliance-panel"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
            <span>Governança SOC2, RLS, PITR &amp; Segurança</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Postura de isolamento multi-tenant, criptografia de backups, bloqueios WAF/Rate Limit e auditoria RBAC.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="pitr-run-snapshot-btn"
            disabled={pitrBusy}
            onClick={() => void handleRunPitrSnapshot()}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50 cursor-pointer"
          >
            <DatabaseBackup className="h-3.5 w-3.5" />
            <span>Gerar Snapshot PITR</span>
          </button>
          <button
            type="button"
            data-testid="pitr-verify-snapshot-btn"
            disabled={pitrBusy}
            onClick={() => void handleVerifyLatestSnapshot()}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
            <span>Verificar Integridade</span>
          </button>
          <button
            type="button"
            data-testid="pitr-reencrypt-btn"
            disabled={pitrBusy}
            onClick={() => setPendingReencryptTarget('pitr')}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50 cursor-pointer"
          >
            <KeyRound className="h-3.5 w-3.5 text-amber-700" />
            <span>Rotacionar Chave PITR</span>
          </button>
          <button
            type="button"
            data-testid="oauth-reencrypt-btn"
            disabled={pitrBusy}
            onClick={() => setPendingReencryptTarget('oauth')}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50 cursor-pointer"
          >
            <KeyRound className="h-3.5 w-3.5 text-amber-700" />
            <span>Rotacionar Tokens OAuth</span>
          </button>
          <button
            type="button"
            onClick={() => void loadComplianceTelemetry()}
            aria-label="Atualizar painel de segurança"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${pitrBusy ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {pitrMessage && (
        <p
          data-testid="pitr-status-message"
          className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-900"
        >
          {pitrMessage}
        </p>
      )}

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900">Row-Level Security</span>
            <Lock className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-mono text-lg font-extrabold text-emerald-700">
            31 tabelas · 105 políticas
          </p>
          <p className="mt-1 text-[11px] text-slate-600">
            Status: {rlsActive === null ? 'Não verificado' : rlsActive ? 'Ativo e verificado' : 'Requer revisão'} · Sync:{' '}
            {relationalPrimaryOn ? 'Relacional Primário' : 'Modo Híbrido (JSONB + Relacional)'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900">Segredos / VAPID / PITR</span>
            <KeyRound className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="mt-2 font-mono text-lg font-extrabold text-slate-900">
            {secretsAudit.strictJwtMode === true || secretsAudit.supabaseJwtSecret
              ? 'JWT OK'
              : Object.keys(secretsAudit).length === 0
                ? 'Não verificado'
                : 'JWT Pendente'}
          </p>
          <p className="mt-1 text-[11px] text-slate-600">
            Gemini: {secretsAudit.geminiKey ? 'OK' : 'Pendente'} · Snapshots: {snapshots.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900">Rate Limit &amp; WAF</span>
            <ShieldAlert className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 font-mono text-lg font-extrabold text-slate-900">
            {rateLimitTotal} bloqueio(s)
          </p>
          <p className="mt-1 text-[11px] text-slate-600">
            Proteção ativa nas rotas IA &amp; Admin
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900">Backup Lógico (R2 AES-256-GCM)</span>
            <DatabaseBackup className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 font-mono text-sm font-extrabold text-slate-900">
            {snapshots[0]?.backupMode === 'supabase_logical_export'
              ? `${snapshots[0].totalRows ?? 0} linhas reais`
              : snapshots[0]
                ? 'Modo não-relacional'
                : 'Não configurado'}
          </p>
          <p className="mt-1 text-[11px] text-slate-600">
            {snapshots[0]?.createdAt
              ? `Último: ${snapshots[0].createdAt.slice(0, 16).replace('T', ' ')}`
              : 'PITR físico (WAL) depende do plano Supabase'}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/50 p-3.5">
        <h3 className="text-xs font-bold text-slate-900">
          Eventos Recentes de Auditoria RBAC ({auditLogs.length})
        </h3>
        {recentAuditLogs.length === 0 ? (
          <p className="mt-1.5 text-xs text-slate-500">
            Nenhum evento RBAC registrado nesta sessão.
          </p>
        ) : (
          <ul className="mt-2 space-y-1.5 text-xs">
            {recentAuditLogs.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 border border-slate-100"
              >
                <span className="font-semibold text-slate-800">
                  {entry.action} — <span className="text-slate-600">{entry.targetLabel}</span>
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  {entry.actorEmail} · {entry.createdAt.slice(0, 19).replace('T', ' ')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <ConfirmDialog
        open={pendingReencryptTarget !== null}
        title={
          pendingReencryptTarget === 'pitr'
            ? 'Rotacionar chave dos snapshots PITR?'
            : 'Rotacionar criptografia dos tokens OAuth?'
        }
        description={
          pendingReencryptTarget === 'pitr'
            ? 'Aciona POST /api/admin/pitr/reencrypt no Worker para recriptografar snapshots R2 com a chave atual.'
            : 'Aciona POST /api/admin/oauth/reencrypt no Worker para recriptografar tokens Google Meet/Calendar com a chave atual.'
        }
        confirmLabel="Executar rotação"
        tone="warning"
        onCancel={() => setPendingReencryptTarget(null)}
        onConfirm={() => {
          if (pendingReencryptTarget) {
            void handleRunReencrypt(pendingReencryptTarget);
          }
        }}
      />
    </section>
  );
}
