/**
 * @file src/utils/tutorCostEstimator.ts
 * @description Estimador transparente de custo por sessão do Tutor IA em USD (IA-08 / v25.0.0), baseado em tokens Gemini, caracteres Azure TTS e segundos STT Whisper, útil para monitoramento de orçamento mesmo no modo gratuito.
 * @exports TutorSessionUsage, TutorCostRatesUsd, TutorCostEstimate, DEFAULT_TUTOR_COST_RATES_USD, estimateTutorSessionCostUsd
 */

export interface TutorSessionUsage {
  geminiInputTokens: number;
  geminiOutputTokens: number;
  azureTtsChars?: number;
  whisperSeconds?: number;
  cacheHitRatio?: number;
}

export interface TutorCostRatesUsd {
  geminiInputPer1MTokens: number;
  geminiOutputPer1MTokens: number;
  azureTtsPer1MChars: number;
  whisperPerMinute: number;
}

export interface TutorCostEstimate {
  geminiUsd: number;
  ttsUsd: number;
  sttUsd: number;
  totalUsd: number;
  withinFreeTierEstimate: boolean;
}

/**
 * Tarifas públicas de referência (USD) usadas apenas para estimativa interna.
 * Ajustáveis quando o billing real for ativado (`BILLING_ENABLED=true`).
 */
export const DEFAULT_TUTOR_COST_RATES_USD: TutorCostRatesUsd = {
  geminiInputPer1MTokens: 0.1,
  geminiOutputPer1MTokens: 0.4,
  azureTtsPer1MChars: 16.0,
  whisperPerMinute: 0.006,
};

function clampNonNeg(val: number | undefined): number {
  if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) return 0;
  return val;
}

export function estimateTutorSessionCostUsd(
  usage: TutorSessionUsage,
  rates: TutorCostRatesUsd = DEFAULT_TUTOR_COST_RATES_USD,
): TutorCostEstimate {
  const inputTokens = clampNonNeg(usage.geminiInputTokens);
  const outputTokens = clampNonNeg(usage.geminiOutputTokens);
  const rawTtsChars = clampNonNeg(usage.azureTtsChars);
  const cacheRatio = Math.min(1, clampNonNeg(usage.cacheHitRatio));
  const billableTtsChars = rawTtsChars * (1 - cacheRatio);
  const whisperMinutes = clampNonNeg(usage.whisperSeconds) / 60;

  const geminiUsd =
    (inputTokens / 1_000_000) * rates.geminiInputPer1MTokens +
    (outputTokens / 1_000_000) * rates.geminiOutputPer1MTokens;
  const ttsUsd = (billableTtsChars / 1_000_000) * rates.azureTtsPer1MChars;
  const sttUsd = whisperMinutes * rates.whisperPerMinute;
  const totalUsd = geminiUsd + ttsUsd + sttUsd;

  const round = (n: number) => Number(n.toFixed(6));
  return {
    geminiUsd: round(geminiUsd),
    ttsUsd: round(ttsUsd),
    sttUsd: round(sttUsd),
    totalUsd: round(totalUsd),
    withinFreeTierEstimate: totalUsd < 0.05,
  };
}
