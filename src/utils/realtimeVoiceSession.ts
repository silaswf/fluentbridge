/**
 * @file src/utils/realtimeVoiceSession.ts
 * @description Cliente de sessão de voz de baixa latência (POST /api/voice-session com fallback offline) e telemetria de RTT por turno.
 * @exports RealtimeVoiceStatus, RealtimeVoiceSnapshot, RealtimeVoiceSession, createRealtimeVoiceSession
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { fetchWorkerWithAuth } from './workerApiClient';

export type RealtimeVoiceStatus = 'idle' | 'connecting' | 'connected' | 'fallback';

export interface RealtimeVoiceSnapshot {
  status: RealtimeVoiceStatus;
  transport: 'streaming_duplex' | 'webrtc' | 'fallback';
  sessionId: string | null;
  lastRttMs: number | null;
  avgRttMs: number | null;
  turnCount: number;
}

export interface RealtimeVoiceSession {
  connect: () => Promise<RealtimeVoiceSnapshot>;
  recordTurnLatency: (ms: number) => RealtimeVoiceSnapshot;
  getSnapshot: () => RealtimeVoiceSnapshot;
  close: () => void;
}

export function createRealtimeVoiceSession(apiBase = DEFAULT_BACKEND_API_URL): RealtimeVoiceSession {
  let status: RealtimeVoiceStatus = 'idle';
  let transport: 'streaming_duplex' | 'webrtc' | 'fallback' = 'fallback';
  let sessionId: string | null = null;
  let lastRttMs: number | null = null;
  let avgRttMs: number | null = null;
  const turnLatencies: number[] = [];

  const getSnapshot = (): RealtimeVoiceSnapshot => ({
    status,
    transport,
    sessionId,
    lastRttMs,
    avgRttMs,
    turnCount: turnLatencies.length,
  });

  const recordTurnLatency = (ms: number): RealtimeVoiceSnapshot => {
    const safeMs = Number.isFinite(ms) && ms >= 0 ? Math.round(ms) : 0;
    turnLatencies.push(safeMs);
    lastRttMs = safeMs;
    const sum = turnLatencies.reduce((acc, v) => acc + v, 0);
    avgRttMs = Math.round(sum / turnLatencies.length);
    return getSnapshot();
  };

  const connect = async (): Promise<RealtimeVoiceSnapshot> => {
    status = 'connecting';
    const base = (apiBase || DEFAULT_BACKEND_API_URL).replace(/\/+$/, '');
    const url = `${base}/api/voice-session`;
    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 6000) : null;

    try {
      if (typeof fetch !== 'function') {
        status = 'fallback';
        transport = 'fallback';
        return getSnapshot();
      }
      const res = await fetchWorkerWithAuth(
        url,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ mode: 'full-duplex' }),
          ...(controller ? { signal: controller.signal } : {}),
        },
        { respectAuthCooldown: true },
      );
      const elapsed =
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt;

      const contentType = res?.headers?.get?.('content-type') || '';
      if (!res || !res.ok || (contentType && !contentType.toLowerCase().includes('application/json'))) {
        status = 'fallback';
        transport = 'fallback';
        return getSnapshot();
      }

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        sessionId?: string;
        transport?: string;
      } | null;
      if (!data || data.ok !== true || typeof data.sessionId !== 'string' || !data.sessionId.trim()) {
        status = 'fallback';
        transport = 'fallback';
        return getSnapshot();
      }
      sessionId = data.sessionId.trim();
      status = 'connected';
      transport = data.transport === 'webrtc' ? 'webrtc' : 'streaming_duplex';
      if (lastRttMs === null) {
        recordTurnLatency(elapsed);
      }
      return getSnapshot();
    } catch {
      status = 'fallback';
      transport = 'fallback';
      return getSnapshot();
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  const close = () => {
    status = 'idle';
    sessionId = null;
  };

  return {
    connect,
    recordTurnLatency,
    getSnapshot,
    close,
  };
}
