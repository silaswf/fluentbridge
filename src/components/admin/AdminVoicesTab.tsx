/**
 * @file src/components/admin/AdminVoicesTab.tsx
 * @description Painel de saúde dos serviços (Supabase, Worker Edge, R2) e diagnóstico interativo de vozes neurais dos 17 idiomas.
 * @exports AdminVoicesTab
 */
import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { DEFAULT_BACKEND_API_URL } from '../../config/appConfig';
import {
  getAllVoiceDiagnostics,
  getLastTtsPlayback,
  speakText,
  subscribeTtsPlayback,
  type TtsPlaybackTelemetryEvent,
} from '../../utils/speech';

interface AdminVoicesTabProps {
  supabaseUrl?: string;
  autoSyncState?: string;
  workerHealth: {
    version?: string;
    languagesCount?: number;
    accentCount?: number;
    hasAi?: boolean;
    hasGemini?: boolean;
    hasAzureSpeech?: boolean;
    hasR2?: boolean;
  } | null;
  azureQuotaSummary?: {
    usedTodayChars: number;
    dailyLimitChars: number;
    projectedMonthlyChars: number;
    monthlyFreeLimitChars: number;
    freeQuotaPercent: number;
    alertLevel: 'healthy' | 'warning' | 'critical';
  } | null;
}

export function AdminVoicesTab({
  supabaseUrl,
  autoSyncState,
  workerHealth,
  azureQuotaSummary,
}: AdminVoicesTabProps) {
  const voiceDiagnostics = getAllVoiceDiagnostics();
  const [lastPlayback, setLastPlayback] = useState<TtsPlaybackTelemetryEvent | null>(() =>
    getLastTtsPlayback(),
  );

  useEffect(() => {
    return subscribeTtsPlayback((ev) => setLastPlayback(ev));
  }, []);

  return (
    <section
      data-testid="admin-voice-health-panel"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-6 dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
          <Volume2 className="h-5 w-5 text-blue-600" />
          <span>Saúde dos Serviços & Vozes Neurais</span>
        </h2>
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200">
          {voiceDiagnostics.length}/17 idiomas ativos
        </span>
      </div>
      <div className="mt-3 space-y-2.5 text-xs">
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
          <span className="font-semibold text-slate-700">Supabase Cloud</span>
          <span className="font-mono font-bold text-emerald-700">
            {supabaseUrl ? `Conectado (${autoSyncState ?? 'pronto'})` : 'Offline'}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
          <span className="font-semibold text-slate-700">Worker Edge API</span>
          <span className="truncate font-mono text-[11px] font-bold text-blue-700">
            {DEFAULT_BACKEND_API_URL}
            {workerHealth?.version ? ` · v${workerHealth.version}` : ''}
            {workerHealth?.accentCount ? ` · ${workerHealth.accentCount} sotaques` : ''}
          </span>
        </div>
        {workerHealth && (
          <div className="flex flex-wrap gap-1.5">
            <span
              className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${
                workerHealth.hasAi
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              Workers AI: {workerHealth.hasAi ? 'OK' : 'OFF'}
            </span>
            <span
              className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${
                workerHealth.hasGemini
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              Gemini Key: {workerHealth.hasGemini ? 'OK' : 'OFF'}
            </span>
            <span
              data-testid="worker-health-azure-badge"
              className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${
                workerHealth.hasAzureSpeech
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              Azure Speech F0: {workerHealth.hasAzureSpeech ? 'OK' : 'OFF'}
            </span>
            <span
              className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${
                workerHealth.hasR2
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-rose-50 text-rose-700'
              }`}
            >
              R2 Bucket: {workerHealth.hasR2 ? 'OK' : 'OFF'}
            </span>
          </div>
        )}
        {azureQuotaSummary && (
          <div
            data-testid="azure-quota-summary-bar"
            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-[11px] ${
              azureQuotaSummary.alertLevel === 'critical'
                ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                : azureQuotaSummary.alertLevel === 'warning'
                  ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                  : 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200'
            }`}
          >
            <span className="font-bold">
              Cota Azure F0: {azureQuotaSummary.usedTodayChars.toLocaleString('pt-BR')} /{' '}
              {azureQuotaSummary.dailyLimitChars.toLocaleString('pt-BR')} chars/dia
            </span>
            <span className="font-mono text-[10px]">
              Proj. {Math.round(azureQuotaSummary.projectedMonthlyChars / 1000)}k /{' '}
              {Math.round(azureQuotaSummary.monthlyFreeLimitChars / 1000)}k mês (
              {azureQuotaSummary.freeQuotaPercent}%)
            </span>
          </div>
        )}
        {lastPlayback && (
          <div
            data-testid="tts-live-telemetry-bar"
            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-[11px] ${
              lastPlayback.isFallback
                ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
            }`}
          >
            <span className="font-bold">
              Última síntese: {lastPlayback.provider} · Tier {lastPlayback.tier}
            </span>
            <span className="font-mono text-[10px]">
              {lastPlayback.locale} · {lastPlayback.cacheStatus} · {lastPlayback.latencyMs}ms
              {lastPlayback.isFallback && lastPlayback.fallbackReason
                ? ` · ${lastPlayback.fallbackReason}`
                : ''}
            </span>
          </div>
        )}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 pt-1">
          {voiceDiagnostics.map((item) => (
            <div
              key={item.code}
              data-testid={`voice-health-${item.code}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <p className="font-bold text-slate-800">
                    <span className="mr-1 rounded bg-slate-200 px-1 py-0.5 font-mono text-[10px] text-slate-800">
                      {item.symbol}
                    </span>
                    {item.namePt}
                  </p>
                  <span className="font-mono text-[10px] text-slate-500">
                    {item.dialectsLabel}
                  </span>
                </div>
                <p className="mt-1 text-[10px] leading-snug text-slate-600">
                  {item.providerLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakText(item.sampleText, { langCode: item.primaryDialect })
                }
                className="mt-2 inline-flex items-center justify-center gap-1 rounded-lg border border-blue-200 bg-white px-2 py-1 text-[10px] font-bold text-blue-700 hover:bg-blue-50 cursor-pointer"
              >
                <Volume2 className="h-3 w-3" />
                <span>Testar voz</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
