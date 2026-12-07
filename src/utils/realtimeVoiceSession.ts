/**
 * @file src/utils/realtimeVoiceSession.ts
 * @description Cliente de sessão de voz de baixa latência (POST /api/voice-session com fallback offline) e telemetria de RTT por turno.
 * @exports RealtimeVoiceStatus, RealtimeVoiceSnapshot, RealtimeVoiceSession, createRealtimeVoiceSession
 */
import { getSupabaseAccessToken } from './supabaseAuth';

export type RealtimeVoiceStatus = 'idle' | 'connecting' | 'connected' | 'fallback';

export interface RealtimeVoiceSnapshot {
  status: RealtimeVoiceStatus;
  transport: 'webrtc' | 'fallback';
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

export function createRealtimeVoiceSession(apiBase = ''): RealtimeVoiceSession {
  let status: RealtimeVoiceStatus = 'idle';
  let transport: 'webrtc' | 'fallback' = 'fallback';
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
    const base = apiBase.replace(/\/+$/, '');
    const url = `${base}/api/voice-session`;
    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();

    try {
      if (typeof fetch !== 'function') {
        status = 'fallback';
        transport = 'fallback';
        return getSnapshot();
      }
      let token: string | null = null;
      try {
        token = await getSupabaseAccessToken();
      } catch {
        token = null;
      }
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ mode: 'full-duplex' }),
      });
      const elapsed =
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt;

      if (!res.ok) {
        status = 'fallback';
        transport = 'fallback';
        return getSnapshot();
      }

      const data = (await res.json().catch(() => ({}))) as { sessionId?: string };
      sessionId = data.sessionId ?? `rt-${Date.now()}`;
      status = 'connected';
      transport = 'webrtc';
      if (lastRttMs === null) {
        recordTurnLatency(elapsed);
      }
      return getSnapshot();
    } catch {
      status = 'fallback';
      transport = 'fallback';
      return getSnapshot();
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
