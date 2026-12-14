/**
 * @file src/components/PrivacyLgpdModal.tsx
 * @description Modal de Privacidade & LGPD: exportação completa em JSON, pacote assinado LGPD v2 (SHA-256 + PDF Art. 18) e auto-exclusão definitiva da conta na nuvem.
 * @exports PrivacyLgpdModal
 */
import { useState } from 'react';
import { Download, FileCheck2, Printer, ShieldCheck, Trash2, X } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import type { LegalDocumentType } from '../data/legalDocuments';
import type {
  AdminAuditLogEntry,
  LiveSessionRecord,
  UserProfile,
} from '../types/learning';
import {
  buildLgpdV2Package,
  downloadLgpdV2Json,
  openLgpdV2PrintablePdf,
} from '../utils/lgpdExportEngine';

interface PrivacyLgpdModalProps {
  open: boolean;
  user: UserProfile;
  liveSessions?: LiveSessionRecord[];
  auditLogs?: AdminAuditLogEntry[];
  onRecordAuditLog?: (action: string, targetLabel: string) => void;
  onOpenLegal?: (doc: LegalDocumentType) => void;
  onClose: () => void;
  onDeleteAccount: () => Promise<{ ok: boolean; error?: string } | void>;
}

export function PrivacyLgpdModal({
  open,
  user,
  liveSessions = [],
  auditLogs = [],
  onRecordAuditLog,
  onOpenLegal,
  onClose,
  onDeleteAccount,
}: PrivacyLgpdModalProps) {
  const [exportedDone, setExportedDone] = useState(false);
  const [v2ExportHash, setV2ExportHash] = useState<string | null>(null);
  const [exportingV2, setExportingV2] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  if (!open) return null;

  const handleExportV2Json = async () => {
    setExportingV2(true);
    try {
      const pkg = await buildLgpdV2Package(user, liveSessions, auditLogs);
      downloadLgpdV2Json(pkg);
      setV2ExportHash(pkg.integritySha256);
      setExportedDone(true);
      onRecordAuditLog?.('lgpd_v2_json_export', user.email);
    } finally {
      setExportingV2(false);
    }
  };

  const handleExportV2Pdf = async () => {
    setExportingV2(true);
    try {
      const pkg = await buildLgpdV2Package(user, liveSessions, auditLogs);
      openLgpdV2PrintablePdf(pkg);
      setV2ExportHash(pkg.integritySha256);
      onRecordAuditLog?.('lgpd_v2_pdf_report', user.email);
    } finally {
      setExportingV2(false);
    }
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      lgpdNotice: 'Exportação completa de dados pessoais e progresso FluentBridge Academy.',
      profile: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        activeLanguage: user.activeLanguage,
        xp: user.xp,
        streakDays: user.streakDays,
        completedTopicIds: user.completedTopicIds,
        learnedVocabIds: user.learnedVocabIds ?? [],
        completedCheckpoints: user.completedCheckpoints ?? [],
      },
      vocabCount: user.vocab.length,
      vocab: user.vocab,
      mistakeBank: user.mistakeBank ?? [],
      examAttempts: user.examAttempts ?? [],
      topicStepProgress: user.topicStepProgress ?? {},
    };

    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fluentbridge-lgpd-${user.id}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback for restricted environments
    }
    setExportedDone(true);
  };

  const handleConfirmDelete = async () => {
    if (confirmText.trim().toUpperCase() !== 'EXCLUIR') return;
    setDeleting(true);
    setDeleteError('');
    try {
      const res = await onDeleteAccount();
      if (res && res.ok === false) {
        setDeleteError(
          res.error || 'Não foi possível excluir os dados na nuvem. Tente novamente.',
        );
      }
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : 'Erro ao excluir conta na nuvem.',
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      data-testid="privacy-lgpd-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label="Privacidade e LGPD"
        className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                Privacidade &amp; LGPD
              </h2>
              <p className="text-xs text-slate-500">
                Portabilidade e exclusão de dados pessoais (Lei 13.709/2018)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Privacidade e LGPD"
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="text-sm font-bold text-slate-900">
              1. Portabilidade de Dados
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Baixe um arquivo JSON completo com seu perfil, vocabulário SM-2, histórico de simulados e caderno de erros.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                data-testid="lgpd-export-btn"
                onClick={handleExportJson}
                className="inline-flex min-h-9 items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Exportar Meus Dados (JSON)</span>
              </button>
              <button
                type="button"
                data-testid="lgpd-v2-json-btn"
                disabled={exportingV2}
                onClick={() => void handleExportV2Json()}
                className="inline-flex min-h-9 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
              >
                <FileCheck2 className="h-4 w-4" />
                <span>Exportar JSON Assinado (LGPD v2)</span>
              </button>
              <button
                type="button"
                data-testid="lgpd-v2-pdf-btn"
                disabled={exportingV2}
                onClick={() => void handleExportV2Pdf()}
                className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>Gerar Relatório PDF (Art. 18)</span>
              </button>
            </div>
            {exportedDone && (
              <p
                data-testid="lgpd-export-success"
                className="mt-2 text-xs font-bold text-emerald-700"
              >
                Arquivo JSON gerado com sucesso para {user.email}!
              </p>
            )}
            {v2ExportHash && (
              <p
                data-testid="lgpd-v2-hash"
                className="mt-1.5 break-all rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-[10px] text-slate-700"
              >
                SHA-256: {v2ExportHash}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4">
            <h3 className="text-sm font-bold text-rose-950">
              2. Exclusão Definitiva da Conta
            </h3>
            <p className="mt-1 text-xs text-rose-800">
              Remove seus dados locais, fila offline e solicita limpeza do registro na nuvem. Digite <strong>EXCLUIR</strong> para confirmar.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder="Digite EXCLUIR"
                className="flex-1 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-rose-400 focus:outline-none"
              />
              <button
                type="button"
                data-testid="lgpd-delete-trigger-btn"
                disabled={confirmText.trim().toUpperCase() !== 'EXCLUIR' || deleting}
                onClick={() => void handleConfirmDelete()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{deleting ? 'Excluindo...' : 'Excluir Minha Conta'}</span>
              </button>
            </div>
            {deleteError && (
              <p
                data-testid="lgpd-delete-error"
                className="mt-2 rounded-lg bg-rose-100 px-3 py-1.5 text-xs font-semibold text-rose-900"
              >
                {deleteError}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs dark:border-slate-700">
            <a
              href="./privacidade.html"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="lgpd-privacy-link"
              onClick={(e) => {
                if (onOpenLegal) {
                  e.preventDefault();
                  onOpenLegal('privacy');
                }
              }}
              className="inline-flex min-h-[24px] items-center font-semibold text-blue-700 underline-offset-2 hover:underline dark:text-blue-300"
            >
              Política de Privacidade &amp; Google Limited Use
            </a>
            <a
              href="./termos.html"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="lgpd-terms-link"
              onClick={(e) => {
                if (onOpenLegal) {
                  e.preventDefault();
                  onOpenLegal('terms');
                }
              }}
              className="inline-flex min-h-[24px] items-center font-semibold text-blue-700 underline-offset-2 hover:underline dark:text-blue-300"
            >
              Termos de Serviço
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
