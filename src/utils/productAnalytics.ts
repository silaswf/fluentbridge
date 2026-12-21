/**
 * @file src/utils/productAnalytics.ts
 * @description Telemetria de produto anonimizada (zero PII, armazenamento local) para acompanhar engajamento, conclusão de lições, placement sem áudio, revisões SM-2 e tempo médio de correção do professor (ENG-03, ENG-06, ADP-03, PROF-07).
 * @exports ProductMetricsSnapshot, AnonymizedCohortSummary, loadProductMetrics, recordProductMetric, getAverageTeacherGradingMs, exportAnonymizedCohortSummary, flushAnonymizedCohortSummary, resetProductMetrics
 */

export interface ProductMetricsSnapshot {
  lessonsStarted: number;
  lessonsCompleted: number;
  placementsCompleted: number;
  placementsSkippedListening: number;
  sm2ReviewsCompleted: number;
  teacherGradingsCount: number;
  teacherGradingTotalMs: number;
  pushOptInCount: number;
  activeDays: string[];
  updatedAt: string;
}

const STORAGE_KEY = 'fb_product_metrics_v1';
const MAX_ACTIVE_DAYS = 90;

export type ProductMetricEvent =
  | { type: 'lesson_started' }
  | { type: 'lesson_completed' }
  | { type: 'placement_completed'; skippedListening?: boolean }
  | { type: 'sm2_review_completed'; count?: number }
  | { type: 'teacher_grading_completed'; durationMs?: number }
  | { type: 'push_opt_in' };

function emptySnapshot(): ProductMetricsSnapshot {
  return {
    lessonsStarted: 0,
    lessonsCompleted: 0,
    placementsCompleted: 0,
    placementsSkippedListening: 0,
    sm2ReviewsCompleted: 0,
    teacherGradingsCount: 0,
    teacherGradingTotalMs: 0,
    pushOptInCount: 0,
    activeDays: [],
    updatedAt: new Date().toISOString(),
  };
}

let memorySnapshot: ProductMetricsSnapshot = emptySnapshot();

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function loadProductMetrics(): ProductMetricsSnapshot {
  if (typeof window === 'undefined') {
    return { ...memorySnapshot, activeDays: [...memorySnapshot.activeDays] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptySnapshot();
    const parsed = JSON.parse(raw) as Partial<ProductMetricsSnapshot>;
    return {
      ...emptySnapshot(),
      ...parsed,
      activeDays: Array.isArray(parsed.activeDays)
        ? parsed.activeDays.filter((d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)).slice(-MAX_ACTIVE_DAYS)
        : [],
    };
  } catch {
    return emptySnapshot();
  }
}

export function recordProductMetric(event: ProductMetricEvent): ProductMetricsSnapshot {
  const snap = loadProductMetrics();
  const today = todayKey();
  if (!snap.activeDays.includes(today)) {
    snap.activeDays = [...snap.activeDays, today].slice(-MAX_ACTIVE_DAYS);
  }

  switch (event.type) {
    case 'lesson_started':
      snap.lessonsStarted += 1;
      break;
    case 'lesson_completed':
      snap.lessonsCompleted += 1;
      break;
    case 'placement_completed':
      snap.placementsCompleted += 1;
      if (event.skippedListening) snap.placementsSkippedListening += 1;
      break;
    case 'sm2_review_completed':
      snap.sm2ReviewsCompleted += Math.max(1, Math.round(event.count ?? 1));
      break;
    case 'teacher_grading_completed':
      snap.teacherGradingsCount += 1;
      if (typeof event.durationMs === 'number' && Number.isFinite(event.durationMs) && event.durationMs > 0) {
        snap.teacherGradingTotalMs += Math.round(event.durationMs);
      }
      break;
    case 'push_opt_in':
      snap.pushOptInCount += 1;
      break;
  }

  snap.updatedAt = new Date().toISOString();
  memorySnapshot = { ...snap, activeDays: [...snap.activeDays] };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snap));
    } catch {
      // Ignore quota errors
    }
  }
  return snap;
}

export function getAverageTeacherGradingMs(snap = loadProductMetrics()): number | null {
  if (snap.teacherGradingsCount <= 0) return null;
  return Math.round(snap.teacherGradingTotalMs / snap.teacherGradingsCount);
}

export interface AnonymizedCohortSummary {
  schemaVersion: 1;
  generatedAt: string;
  activeDaysCount: number;
  lessonCompletionRate: number;
  placementAudioSkipRate: number;
  sm2ReviewsTotal: number;
  teacherGradingsCount: number;
  avgTeacherGradingMs: number | null;
  pushOptInCount: number;
}

/**
 * ENG-02 / ADP-03 (v25.0.0) — Exporta resumo agregado e totalmente anonimizado (zero PII)
 * pronto para análise de retenção/engajamento ou envio opcional de telemetria agregada.
 */
export function exportAnonymizedCohortSummary(
  snap = loadProductMetrics(),
): AnonymizedCohortSummary {
  const lessonCompletionRate =
    snap.lessonsStarted > 0
      ? Number(Math.min(1, snap.lessonsCompleted / snap.lessonsStarted).toFixed(4))
      : 0;
  const placementAudioSkipRate =
    snap.placementsCompleted > 0
      ? Number(
          Math.min(1, snap.placementsSkippedListening / snap.placementsCompleted).toFixed(4),
        )
      : 0;

  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    activeDaysCount: snap.activeDays.length,
    lessonCompletionRate,
    placementAudioSkipRate,
    sm2ReviewsTotal: snap.sm2ReviewsCompleted,
    teacherGradingsCount: snap.teacherGradingsCount,
    avgTeacherGradingMs: getAverageTeacherGradingMs(snap),
    pushOptInCount: snap.pushOptInCount,
  };
}

const LAST_FLUSH_KEY = 'fb_product_metrics_last_flush_v1';

/**
 * Ciclo 12 (ENG-12) — Envia resumo agregado e zero-PII para `/api/telemetry`
 * no máximo uma vez por dia (dedupe local), com AbortController (5s) e falha silenciosa segura.
 */
export async function flushAnonymizedCohortSummary(
  apiBaseUrl?: string,
  opts: { force?: boolean; fetchImpl?: typeof fetch; timeoutMs?: number } = {},
): Promise<{ sent: boolean; reason?: string; status?: number }> {
  const base = (apiBaseUrl ?? '').trim().replace(/\/+$/, '');
  if (!base) return { sent: false, reason: 'missing_api_base' };

  const today = todayKey();
  if (!opts.force && typeof window !== 'undefined') {
    try {
      if (window.localStorage.getItem(LAST_FLUSH_KEY) === today) {
        return { sent: false, reason: 'already_flushed_today' };
      }
    } catch {
      // Ignore storage access errors
    }
  }

  const fetchFn = opts.fetchImpl ?? (typeof fetch === 'function' ? fetch : undefined);
  if (!fetchFn) return { sent: false, reason: 'fetch_unavailable' };

  const summary = exportAnonymizedCohortSummary();
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer =
    controller !== null
      ? globalThis.setTimeout(() => controller.abort(), opts.timeoutMs ?? 5000)
      : undefined;

  try {
    const res = await fetchFn(`${base}/api/telemetry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'cohort_summary', payload: summary }),
      signal: controller?.signal,
    });
    if (res.ok && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LAST_FLUSH_KEY, today);
      } catch {
        // Ignore quota errors
      }
    }
    return { sent: res.ok, status: res.status, reason: res.ok ? undefined : `http_${res.status}` };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : 'network_error',
    };
  } finally {
    if (timer !== undefined) globalThis.clearTimeout(timer);
  }
}

export function resetProductMetrics(): void {
  memorySnapshot = emptySnapshot();
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
