/**
 * @file src/utils/observability.ts
 * @description Observabilidade distribuída (X-Correlation-Id) e coleta nativa de Web Vitals RUM (LCP, CLS, INP, FCP, TTFB) via PerformanceObserver para POST/GET /api/rum.
 * @exports generateCorrelationId, getSessionCorrelationId, createTraceHeaders, initWebVitalsRum, fetchRumSummary, RumMetricName, RumMetricPercentile, RumSummary
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { fetchWorkerWithAuth } from './workerApiClient';

export type RumMetricName = 'LCP' | 'CLS' | 'INP' | 'FCP' | 'TTFB';

export interface RumMetricPercentile {
  p50: number | null;
  p75: number | null;
  count: number;
}

export interface RumSummary {
  ok: boolean;
  count: number;
  metrics: Record<RumMetricName, RumMetricPercentile>;
  updatedAt?: string;
}

const SESSION_CORRELATION_KEY = 'fb_correlation_id';
let memoryCorrelationId: string | null = null;
let rumInitialized = false;

export function generateCorrelationId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
  } catch {
    // Fallback below
  }
  return `fb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getSessionCorrelationId(): string {
  if (memoryCorrelationId) return memoryCorrelationId;
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const existing = window.sessionStorage.getItem(SESSION_CORRELATION_KEY);
      if (existing && existing.trim()) {
        memoryCorrelationId = existing.trim();
        return memoryCorrelationId;
      }
      const created = generateCorrelationId();
      window.sessionStorage.setItem(SESSION_CORRELATION_KEY, created);
      memoryCorrelationId = created;
      return created;
    }
  } catch {
    // Ignore storage access errors
  }
  memoryCorrelationId = generateCorrelationId();
  return memoryCorrelationId;
}

export function createTraceHeaders(
  extra: Record<string, string> = {},
): Record<string, string> {
  return {
    'X-Correlation-Id': getSessionCorrelationId(),
    ...extra,
  };
}

export function initWebVitalsRum(): void {
  if (rumInitialized) return;
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    typeof PerformanceObserver === 'undefined'
  ) {
    return;
  }

  rumInitialized = true;
  const collected: Partial<Record<RumMetricName, number>> = {};
  let clsValue = 0;
  let maxInp = 0;
  let flushed = false;
  const observers: PerformanceObserver[] = [];

  const observeType = (
    type: string,
    handler: (entries: PerformanceEntryList) => void,
    extraOptions: Record<string, unknown> = {},
  ) => {
    try {
      const observer = new PerformanceObserver((list) => {
        handler(list.getEntries());
      });
      observer.observe({ type, buffered: true, ...extraOptions } as PerformanceObserverInit);
      observers.push(observer);
    } catch {
      // Unsupported entryType in current browser
    }
  };

  observeType('largest-contentful-paint', (entries) => {
    const last = entries[entries.length - 1];
    if (last && typeof last.startTime === 'number') {
      collected.LCP = Math.round(last.startTime);
    }
  });

  observeType('layout-shift', (entries) => {
    for (const entry of entries) {
      const shift = entry as PerformanceEntry & {
        value?: number;
        hadRecentInput?: boolean;
      };
      if (!shift.hadRecentInput && typeof shift.value === 'number') {
        clsValue += shift.value;
      }
    }
    collected.CLS = Number(clsValue.toFixed(4));
  });

  observeType(
    'event',
    (entries) => {
      for (const entry of entries) {
        const evt = entry as PerformanceEntry & {
          interactionId?: number;
          duration?: number;
        };
        if (evt.interactionId && typeof evt.duration === 'number') {
          if (evt.duration > maxInp) {
            maxInp = evt.duration;
            collected.INP = Math.round(maxInp);
          }
        }
      }
    },
    { durationThreshold: 40 },
  );

  observeType('paint', (entries) => {
    for (const entry of entries) {
      if (entry.name === 'first-contentful-paint') {
        collected.FCP = Math.round(entry.startTime);
      }
    }
  });

  observeType('navigation', (entries) => {
    const nav = entries[0] as PerformanceNavigationTiming | undefined;
    if (nav && typeof nav.responseStart === 'number') {
      const ttfb = Math.max(0, nav.responseStart - (nav.requestStart || 0));
      collected.TTFB = Math.round(ttfb);
    }
  });

  const flushRum = async () => {
    if (flushed) return;
    const hasAnyMetric = Object.keys(collected).length > 0;
    if (!hasAnyMetric) return;
    flushed = true;

    for (const obs of observers) {
      try {
        obs.disconnect();
      } catch {
        // Ignore disconnect errors
      }
    }

    const apiBase = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
    if (!apiBase || typeof fetch === 'undefined') return;

    const payload = {
      correlationId: getSessionCorrelationId(),
      route: window.location.pathname || '/',
      metrics: collected,
      timestamp: new Date().toISOString(),
    };

    try {
      void fetchWorkerWithAuth(`${apiBase}/api/rum`, {
        method: 'POST',
        headers: createTraceHeaders({
          'Content-Type': 'application/json',
        }),
        body: JSON.stringify(payload),
        keepalive: true,
      }, { retryOn401: false }).catch(() => {});
    } catch {
      // Ignore network errors during unload
    }
  };

  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      void flushRum();
    }
  };
  const cleanupListeners = () => {
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
  const originalFlushRum = flushRum;
  const flushRumAndCleanup = () => {
    cleanupListeners();
    return originalFlushRum();
  };

  window.addEventListener('pagehide', flushRumAndCleanup, { once: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.setTimeout(flushRumAndCleanup, 12000);
}

export async function fetchRumSummary(): Promise<RumSummary | null> {
  if (typeof fetch === 'undefined') return null;
  const apiBase = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
  if (!apiBase) return null;

  try {
    const res = await fetchWorkerWithAuth(`${apiBase}/api/rum`, {
      headers: createTraceHeaders(),
    });
    if (!res || !res.ok) return null;
    const data = (await res.json()) as RumSummary;
    if (!data?.ok || !data.metrics) return null;
    return data;
  } catch {
    return null;
  }
}
