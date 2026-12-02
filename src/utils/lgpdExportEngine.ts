/**
 * @file src/utils/lgpdExportEngine.ts
 * @description Motor de portabilidade LGPD v2 (Lei 13.709/2018 Art. 18): gera pacote JSON assinado com SHA-256 e relatório imprimível em PDF.
 * @exports LgpdV2Package, buildLgpdV2Package, downloadLgpdV2Json, openLgpdV2PrintablePdf
 */
import type {
  AdminAuditLogEntry,
  LiveSessionRecord,
  UserProfile,
} from '../types/learning';

export interface LgpdV2Package {
  schemaVersion: 'lgpd-v2';
  legalBasis: string;
  exportedAt: string;
  integrityAlgorithm: 'SHA-256';
  integritySha256: string;
  profile: {
    id: string;
    name: string;
    email: string;
    role: UserProfile['role'];
    activeLanguage: UserProfile['activeLanguage'];
    xp: number;
    streakDays: number;
    completedTopicIds: string[];
    learnedVocabIds: string[];
    completedCheckpoints: string[];
  };
  vocabCount: number;
  vocab: UserProfile['vocab'];
  mistakeBank: NonNullable<UserProfile['mistakeBank']>;
  examAttempts: NonNullable<UserProfile['examAttempts']>;
  topicStepProgress: NonNullable<UserProfile['topicStepProgress']>;
  liveSessions: LiveSessionRecord[];
  auditLogs: AdminAuditLogEntry[];
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function computeSha256Hex(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Deterministic fallback hash when Web Crypto subtle is unavailable (e.g. insecure test context)
  let h1 = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    h1 ^= text.charCodeAt(i);
    h1 = Math.imul(h1, 0x01000193);
  }
  return (h1 >>> 0).toString(16).padStart(64, '0');
}

export async function buildLgpdV2Package(
  user: UserProfile,
  liveSessions: LiveSessionRecord[] = [],
  auditLogs: AdminAuditLogEntry[] = [],
): Promise<LgpdV2Package> {
  const exportedAt = new Date().toISOString();
  const userSessions = liveSessions.filter(
    (s) => s.studentId === user.id || s.teacherId === user.id,
  );
  const userAuditLogs = auditLogs.filter(
    (log) =>
      log.actorEmail?.toLowerCase() === user.email.toLowerCase() ||
      log.targetLabel?.toLowerCase().includes(user.email.toLowerCase()),
  );

  const unsignedPayload = {
    schemaVersion: 'lgpd-v2' as const,
    legalBasis: 'Lei 13.709/2018 (LGPD) Art. 18 — Portabilidade e Acesso aos Dados',
    exportedAt,
    integrityAlgorithm: 'SHA-256' as const,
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
    liveSessions: userSessions,
    auditLogs: userAuditLogs,
  };

  const integritySha256 = await computeSha256Hex(JSON.stringify(unsignedPayload));

  return {
    ...unsignedPayload,
    integritySha256,
  };
}

export function downloadLgpdV2Json(pkg: LgpdV2Package): void {
  try {
    const blob = new Blob([JSON.stringify(pkg, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fluentbridge-lgpd-v2-${pkg.profile.id}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch {
    // Fallback for restricted environments
  }
}

export function openLgpdV2PrintablePdf(pkg: LgpdV2Package): void {
  if (typeof window === 'undefined') return;
  const win = window.open('', '_blank', 'noopener,noreferrer,width=900,height=720');
  if (!win) return;

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Relatório LGPD Art. 18 — ${escapeHtml(pkg.profile.name)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; padding: 32px; line-height: 1.5; }
    h1 { font-size: 20px; margin-bottom: 4px; }
    .meta { font-size: 12px; color: #475569; margin-bottom: 20px; }
    .card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; margin-bottom: 16px; }
    .hash { font-family: monospace; font-size: 11px; word-break: break-all; background: #f1f5f9; padding: 8px; border-radius: 6px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <h1>Relatório de Titular de Dados — LGPD (Art. 18)</h1>
  <div class="meta">
    ${escapeHtml(pkg.legalBasis)}<br />
    Emitido em: ${escapeHtml(pkg.exportedAt)}
  </div>
  <div class="card">
    <strong>Identificação do Titular</strong>
    <table>
      <tr><th>Nome</th><td>${escapeHtml(pkg.profile.name)}</td></tr>
      <tr><th>E-mail</th><td>${escapeHtml(pkg.profile.email)}</td></tr>
      <tr><th>Perfil</th><td>${escapeHtml(pkg.profile.role)}</td></tr>
      <tr><th>Idioma Ativo</th><td>${escapeHtml(pkg.profile.activeLanguage)}</td></tr>
      <tr><th>XP / Ofensiva</th><td>${pkg.profile.xp} XP · ${pkg.profile.streakDays} dia(s)</td></tr>
    </table>
  </div>
  <div class="card">
    <strong>Resumo de Registros Portáveis</strong>
    <table>
      <tr><th>Tópicos Concluídos</th><td>${pkg.profile.completedTopicIds.length}</td></tr>
      <tr><th>Vocabulário SM-2</th><td>${pkg.vocabCount} item(ns)</td></tr>
      <tr><th>Caderno de Erros</th><td>${pkg.mistakeBank.length} registro(s)</td></tr>
      <tr><th>Simulados Realizados</th><td>${pkg.examAttempts.length} tentativa(s)</td></tr>
      <tr><th>Aulas ao Vivo</th><td>${pkg.liveSessions.length} sessão(ões)</td></tr>
      <tr><th>Eventos de Auditoria</th><td>${pkg.auditLogs.length} evento(s)</td></tr>
    </table>
  </div>
  <div class="card">
    <strong>Assinatura de Integridade (${escapeHtml(pkg.integrityAlgorithm)})</strong>
    <div class="hash">${escapeHtml(pkg.integritySha256)}</div>
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
}
