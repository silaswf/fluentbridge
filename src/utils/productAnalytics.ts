/**
 * @file src/utils/productAnalytics.ts
 * @description Telemetria de produto anonimizada (zero PII, armazenamento local) para acompanhar engajamento, conclusão de lições, placement sem áudio, revisões SM-2 e tempo médio de correção do professor (ENG-03, ENG-06, ADP-03, PROF-07).
 * @exports ProductMetricsSnapshot, AnonymizedCohortSummary, loadProductMetrics, recordProductMetric, getAverageTeacherGradingMs, exportAnonymizedCohortSummary, resetProductMetrics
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

export function resetProductMetrics(): void {
  memorySnapshot = emptySnapshot();
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
