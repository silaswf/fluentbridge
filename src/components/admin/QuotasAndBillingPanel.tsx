/**
 * @file src/components/admin/QuotasAndBillingPanel.tsx
 * @description Subcomponente do AdminPanel para monitoramento em tempo real de cotas IA (Cloudflare R2 + latência avgMs/p95Ms) e motor de planos/assinaturas.
 * @exports QuotasAndBillingPanel
 */
import { useState } from 'react';
import {
  Activity,
  Building2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  RefreshCw,
} from 'lucide-react';
import type { BillingConfig, SchoolTenant } from '../../types/learning';
import {
  calculateSchoolMonthlyInvoice,
  DEFAULT_SCHOOL_BILLING_AUTOMATION,
  evaluateInvoiceDelinquency,
  generateDelinquencyReminderEmail,
} from '../../utils/schoolBillingAutomation';
import {
  DEFAULT_BILLING_CONFIG,
  resolveUserEntitlements,
  SUBSCRIPTION_PLANS,
  type BillingPlansApiResponse,
} from '../../utils/subscriptionEngine';
import {
  getAverageTeacherGradingMs,
  loadProductMetrics,
} from '../../utils/productAnalytics';
import { estimateTutorSessionCostUsd } from '../../utils/tutorCostEstimator';
import type { AdminQuotaRouteStat, AdminQuotaSnapshot } from '../../utils/telemetry';

export type AdminQuotaRouteWithLatency = AdminQuotaRouteStat & {
  avgMs?: number;
  p95Ms?: number;
};

export interface TenantCostProjection {
  tenantId: string;
  tenantName: string;
  projectedMonthlyGeminiTokens: number;
  projectedMonthlyTtsChars: number;
  projectedMonthlyR2Mb: number;
  estimatedMonthlyUsd: number;
  alertLevel: 'healthy' | 'warning' | 'critical';
}

export type AdminQuotaSnapshotWithProjections = AdminQuotaSnapshot & {
  tenantProjections?: TenantCostProjection[];
};

export interface PendingAdminConfirm {
  tone?: 'primary' | 'warning' | 'danger';
  title: string;
  description: string;
  warningBox?: string;
  confirmLabel: string;
  action: () => void;
}

export interface QuotasAndBillingPanelProps {
  quotasSnapshot: AdminQuotaSnapshotWithProjections | null;
  loadingQuotas: boolean;
  onRefreshQuotas: () => void;
  billingConfig?: BillingConfig;
  billingStatus: BillingPlansApiResponse | null;
  onUpdateBillingConfig?: (cfg: BillingConfig) => void;
  onRequestConfirm: (pending: PendingAdminConfirm) => void;
}

const DEFAULT_QUOTA_ROUTES: AdminQuotaRouteWithLatency[] = [
  {
    key: 'stt',
    label: 'Transcrição Whisper STT',
    endpoint: '/api/stt',
    usedToday: 0,
    limitPerActor: 200,
    activeActorsToday: 0,
    sevenDayTotal: 0,
  },
  {
    key: 'gemini',
    label: 'Tutor IA & Corretor',
    endpoint: '/api/gemini-tutor',
    usedToday: 0,
    limitPerActor: 250,
    activeActorsToday: 0,
    sevenDayTotal: 0,
  },
  {
    key: 'translate',
    label: 'Tradutor Bidirecional',
    endpoint: '/api/translate',
    usedToday: 0,
    limitPerActor: 300,
    activeActorsToday: 0,
    sevenDayTotal: 0,
  },
  {
    key: 'youtube',
    label: 'YouTube Study Lab',
    endpoint: '/api/youtube-study',
    usedToday: 0,
    limitPerActor: 100,
    activeActorsToday: 0,
    sevenDayTotal: 0,
  },
];

export function QuotasAndBillingPanel({
  quotasSnapshot,
  loadingQuotas,
  onRefreshQuotas,
  billingConfig,
  billingStatus,
  onUpdateBillingConfig,
  onRequestConfirm,
}: QuotasAndBillingPanelProps) {
  const routes: AdminQuotaRouteWithLatency[] =
    (quotasSnapshot?.routes as AdminQuotaRouteWithLatency[] | undefined) ??
    DEFAULT_QUOTA_ROUTES;
  const tenantProjections: TenantCostProjection[] =
    quotasSnapshot?.tenantProjections && quotasSnapshot.tenantProjections.length > 0
      ? quotasSnapshot.tenantProjections
      : [
          {
            tenantId: 'default-platform',
            tenantName: 'Plataforma Global (Projeção Local)',
            projectedMonthlyGeminiTokens:
              (routes.find((r) => r.key === 'gemini')?.sevenDayTotal ?? 0) * 4 * 650,
            projectedMonthlyTtsChars:
              (routes.find((r) => r.key === 'translate')?.sevenDayTotal ?? 0) * 4 * 180,
            projectedMonthlyR2Mb: 0,
            estimatedMonthlyUsd: 0,
            alertLevel: 'healthy',
          },
        ];
  const billingCfg = billingConfig ?? DEFAULT_BILLING_CONFIG;
  const isBillingOn = Boolean(billingCfg.billingEnabled);
  const tutorRouteStat = routes.find((r) => r.endpoint.includes('gemini-tutor'));
  const tutorCallsToday = Math.max(0, tutorRouteStat?.usedToday ?? 0);
  const tutorCostPerSession = estimateTutorSessionCostUsd({
    geminiInputTokens: 2400,
    geminiOutputTokens: 900,
    azureTtsChars: 1400,
    whisperSeconds: 45,
    cacheHitRatio: 0.65,
  });
  const tutorDailyEstimatedUsd = Number(
    (tutorCostPerSession.totalUsd * tutorCallsToday).toFixed(4),
  );
  const productMetrics = loadProductMetrics();
  const avgGradingMs = getAverageTeacherGradingMs(productMetrics);
  const freeEntitlements = resolveUserEntitlements(
    {
      id: 'preview-student',
      name: 'Preview',
      email: 'preview@example.test',
      password: '',
      role: 'student',
      avatarColor: '#2563EB',
      activeLanguage: 'en',
      accent: 'en-US',
      dialectByLanguage: {},
      xp: 0,
      streakDays: 0,
      todayMinutes: 0,
      dailyGoalMinutes: 15,
      completedTopicIds: [],
      vocab: [],
      skillScores: { listening: 0, reading: 0, speaking: 0, writing: 0 },
      dailyQuests: {
        lessonsCompletedToday: 0,
        vocabReviewedToday: 0,
        tutorSessionsToday: 0,
        claimedQuestIds: [],
      },
      issuedCertificates: [],
      createdAt: '',
    },
    billingCfg,
  );
  const [b2bExpanded, setB2bExpanded] = useState(false);
  const [simSeats, setSimSeats] = useState(35);
  const [simPrice, setSimPrice] = useState(
    DEFAULT_SCHOOL_BILLING_AUTOMATION.pricePerSeatBrl,
  );
  const [simDaysOverdue, setSimDaysOverdue] = useState(7);

  const simSchool: SchoolTenant = {
    id: 'school-sim',
    slug: 'escola-modelo',
    name: 'Escola Parceira Modelo',
    inviteCode: 'MODELO2026',
    ownerEmail: 'financeiro@escolamodelo.edu.br',
    billingAutomation: {
      ...DEFAULT_SCHOOL_BILLING_AUTOMATION,
      enabled: true,
      pricePerSeatBrl: simPrice,
    },
    status: 'active',
    createdAt: '2026-01-01T00:00:00Z',
  };
  const currentMonth = new Date().toISOString().slice(0, 7);
  const simInvoice = calculateSchoolMonthlyInvoice(
    simSchool,
    simSeats,
    currentMonth,
  );
  const simToday = new Date(
    new Date(simInvoice.dueDate + 'T00:00:00Z').getTime() +
      simDaysOverdue * 86400000,
  )
    .toISOString()
    .slice(0, 10);
  const simDelinquency = evaluateInvoiceDelinquency(
    simInvoice,
    DEFAULT_SCHOOL_BILLING_AUTOMATION.gracePeriodDays,
    simToday,
  );
  const simReminder = generateDelinquencyReminderEmail(simSchool, simInvoice);

  return (
    <>
      {/* Consumo Diário de Cotas IA (Cloudflare R2) */}
      <section
        data-testid="admin-quotas-panel"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Activity className="h-4.5 w-4.5 text-indigo-600" />
              <span>Consumo Diário de Cotas IA (Cloudflare R2)</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Monitoramento em tempo real das cotas persistentes no R2 (
              {quotasSnapshot?.date ?? 'hoje'}) e acumulado de{' '}
              {quotasSnapshot?.days ?? 7} dias.
            </p>
          </div>
          <button
            type="button"
            disabled={loadingQuotas}
            onClick={onRefreshQuotas}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loadingQuotas ? 'animate-spin' : ''}`}
            />
            <span>Atualizar cotas</span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r) => {
            const pct = Math.min(
              100,
              Math.round((r.usedToday / Math.max(1, r.limitPerActor)) * 100),
            );
            const barColor =
              pct >= 85
                ? 'bg-rose-500'
                : pct >= 60
                  ? 'bg-amber-500'
                  : 'bg-emerald-500';
            const hasLatency =
              typeof r.avgMs === 'number' || typeof r.p95Ms === 'number';

            return (
              <div
                key={r.key}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-slate-900">{r.label}</span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {r.endpoint}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between font-mono">
                  <span className="text-base font-extrabold text-slate-900">
                    {r.usedToday}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    / {r.limitPerActor} por usuário/dia
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-2 text-[10px] text-slate-500">
                  {r.activeActorsToday} ativo(s) hoje · {r.sevenDayTotal} reqs em{' '}
                  {quotasSnapshot?.days ?? 7}d
                </p>
                {hasLatency && (
                  <p className="mt-1 font-mono text-[10px] font-semibold text-indigo-700">
                    Latência: avg {r.avgMs ?? '—'}ms / p95 {r.p95Ms ?? '—'}ms
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Observabilidade Preditiva de Custo e Cota por Tenant (#114) */}
        <div
          data-testid="tenant-cost-observability-card"
          className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-slate-900">
              Observabilidade Preditiva de Custo &amp; Cota por Tenant (30 dias)
            </h3>
            <span className="font-mono text-[10px] text-slate-500">
              Projeção mensal Gemini · TTS · R2
            </span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {tenantProjections.map((tp) => {
              const badgeCls =
                tp.alertLevel === 'critical'
                  ? 'bg-rose-100 text-rose-800'
                  : tp.alertLevel === 'warning'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-emerald-100 text-emerald-800';
              return (
                <div
                  key={tp.tenantId}
                  className="rounded-lg border border-slate-200 bg-white p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{tp.tenantName}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${badgeCls}`}>
                      {tp.alertLevel}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-700">
                    <span>Gemini: {tp.projectedMonthlyGeminiTokens.toLocaleString('pt-BR')} tok</span>
                    <span>TTS: {tp.projectedMonthlyTtsChars.toLocaleString('pt-BR')} chars</span>
                    <span>R2: {tp.projectedMonthlyR2Mb} MB</span>
                    <span className="font-bold text-indigo-700">
                      Est.: US$ {tp.estimatedMonthlyUsd.toFixed(2)}/mês
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Estimador Transparente de Custo do Tutor IA (IA-08) & KPIs de Produto */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div
            data-testid="tutor-cost-estimate-card"
            className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-bold text-indigo-950">
                Estimativa de Referência por Sessão (não fatura real)
              </h3>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  tutorCostPerSession.withinFreeTierEstimate
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {tutorCostPerSession.withinFreeTierEstimate
                  ? 'Dentro do free tier'
                  : 'Acima da referência'}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-700">
              <span>Gemini: US$ {tutorCostPerSession.geminiUsd.toFixed(5)}</span>
              <span>TTS: US$ {tutorCostPerSession.ttsUsd.toFixed(5)}</span>
              <span>STT: US$ {tutorCostPerSession.sttUsd.toFixed(5)}</span>
              <span className="font-bold text-indigo-800">
                Total/sessão: US$ {tutorCostPerSession.totalUsd.toFixed(5)}
              </span>
            </div>
            <p className="mt-2 text-[10px] text-slate-600">
              {tutorCallsToday > 0
                ? `${tutorCallsToday} sessão(ões) hoje · estimativa diária US$ ${tutorDailyEstimatedUsd.toFixed(4)}`
                : 'Referência unitária: 2.4k/0.9k tokens Gemini + 1.4k chars TTS (65% cache) + 45s STT.'}
            </p>
          </div>

          <div
            data-testid="product-analytics-kpi-card"
            className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs"
          >
            <h3 className="font-bold text-slate-900">
              KPIs Locais de Produto &amp; Correção Docente
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-700">
              <span>Lições iniciadas: {productMetrics.lessonsStarted}</span>
              <span>Lições concluídas: {productMetrics.lessonsCompleted}</span>
              <span>Revisões SM-2: {productMetrics.sm2ReviewsCompleted}</span>
              <span>Placements: {productMetrics.placementsCompleted}</span>
            </div>
            <p className="mt-2 text-[10px] text-slate-600">
              Tempo médio de correção docente:{' '}
              <strong>
                {avgGradingMs !== null
                  ? `${Math.round(avgGradingMs / 1000)}s`
                  : 'Sem medições ainda'}
              </strong>
              {' · '}Dias ativos (90d): {productMetrics.activeDays.length}
            </p>
          </div>
        </div>
      </section>

      {/* Motor de Planos & Assinaturas (Pronto para ativação futura) */}
      <section
        data-testid="admin-billing-panel"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                <CreditCard className="h-4.5 w-4.5 text-emerald-600" />
                <span>Motor de Planos &amp; Assinaturas</span>
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  isBillingOn
                    ? 'bg-amber-100 text-amber-900'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {isBillingOn
                  ? 'Cobrança Ativa'
                  : '100% Gratuito (Cobrança Desativada)'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Estrutura pronta (Stripe / Mercado Pago + tabelas Supabase + rotas{' '}
              <code className="font-mono">/api/billing/*</code>). Acesso efetivo atual:{' '}
              <strong>{freeEntitlements.badgeLabel}</strong> ({freeEntitlements.canUseAiTutor ? 'Tutor IA' : 'Tutor limitado'} ·{' '}
              {freeEntitlements.canUseMockExams ? 'Simulados' : 'Simulados limitados'} ·{' '}
              {freeEntitlements.canUseAllLanguages ? '17 idiomas' : 'Parcial'}). Enquanto estiver
              desativada, <strong>nenhum aluno vê paywall</strong> e todos têm
              acesso irrestrito. Alunos vinculados a professores mantêm{' '}
              <code className="font-mono">school_grant</code> gratuito.
            </p>
          </div>
          {onUpdateBillingConfig && (
            <button
              type="button"
              onClick={() =>
                onRequestConfirm({
                  tone: isBillingOn ? 'primary' : 'warning',
                  title: isBillingOn
                    ? 'Voltar para modo 100% gratuito?'
                    : 'Ativar motor de cobrança?',
                  description: isBillingOn
                    ? 'Todos os usuários voltarão imediatamente para acesso gratuito irrestrito.'
                    : 'Exigirá chaves STRIPE_SECRET_KEY ou MERCADOPAGO_ACCESS_TOKEN no Worker para checkout real. Alunos da escola/VIP continuam gratuitos.',
                  confirmLabel: isBillingOn
                    ? 'Ativar modo gratuito'
                    : 'Confirmar ativação',
                  action: () =>
                    onUpdateBillingConfig({
                      ...billingCfg,
                      billingEnabled: !isBillingOn,
                      updatedAt: new Date().toISOString(),
                    }),
                })
              }
              className={`rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
                isBillingOn
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isBillingOn
                ? 'Voltar p/ 100% Gratuito'
                : 'Ativar cobrança (futuro)'}
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[10px] font-bold text-slate-700">
            Worker Mode: {billingStatus?.mode ?? 'free'}
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold ${
              billingStatus?.providers.stripe
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Stripe Secret:{' '}
            {billingStatus?.providers.stripe ? 'Configurado' : 'Pendente'}
          </span>
          <span
            className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold ${
              billingStatus?.providers.mercadopago
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Mercado Pago:{' '}
            {billingStatus?.providers.mercadopago ? 'Configurado' : 'Pendente'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-bold text-slate-900">{plan.badgePt}</span>
                <span className="font-mono text-[10px] text-slate-500">
                  {plan.referencePricePt}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-snug text-slate-600">
                {plan.summaryPt}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Automação B2B de Assentos e Inadimplência — Opcional (#77) */}
      <section
        data-testid="b2b-billing-automation-section"
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Building2 className="h-4.5 w-4.5 text-indigo-600" />
              <span>Automação B2B de Assentos e Inadimplência — Opcional</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              {isBillingOn
                ? 'Régua de faturamento por assento ativo e lembretes automáticos para escolas parceiras.'
                : 'Modo 100% Gratuito Ativo: nenhuma cobrança automática B2B é enviada enquanto billingEnabled estiver desativado.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setB2bExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <span>{b2bExpanded ? 'Ocultar simulador' : 'Abrir simulador B2B'}</span>
            {b2bExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {b2bExpanded && (
          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-xs">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <label className="block">
                <span className="font-semibold text-slate-700">
                  Assentos ativos (simulação)
                </span>
                <input
                  type="number"
                  min={0}
                  value={simSeats}
                  onChange={(e) => setSimSeats(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900"
                />
              </label>
              <label className="block">
                <span className="font-semibold text-slate-700">
                  Valor por assento (R$)
                </span>
                <input
                  type="number"
                  min={0}
                  step="0.1"
                  value={simPrice}
                  onChange={(e) => setSimPrice(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900"
                />
              </label>
              <label className="block">
                <span className="font-semibold text-slate-700">
                  Dias após vencimento
                </span>
                <input
                  type="number"
                  min={0}
                  value={simDaysOverdue}
                  onChange={(e) =>
                    setSimDaysOverdue(Math.max(0, Number(e.target.value)))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs text-slate-900"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">
                  Prévia da Fatura ({simInvoice.referenceMonth})
                </p>
                <p className="mt-1 font-mono text-sm font-extrabold text-indigo-700">
                  {simInvoice.amountBrl.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </p>
                <p className="mt-1 text-[11px] text-slate-600">
                  {simInvoice.activeSeats} assentos · Vencimento {simInvoice.dueDate} ·{' '}
                  {simDelinquency.isOverdue
                    ? `${simDelinquency.daysPastDue}d em atraso (${
                        simDelinquency.shouldSuspendAccess
                          ? 'fora da carência'
                          : 'dentro da carência'
                      })`
                    : 'Em dia'}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="font-bold text-slate-900">
                  Prévia de Lembrete Automático
                </p>
                <p className="mt-1 truncate font-mono text-[11px] text-slate-700">
                  Para: {simReminder.to}
                </p>
                <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-800">
                  {simReminder.subject}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
