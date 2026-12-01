/**
 * @file src/components/tutor/VoiceCallOverlay.tsx
 * @description Barra de chamada full-duplex com VAD e detector de barge-in vocal natural (< 150 ms) integrado ao AudioContext.
 * @exports VoiceCallOverlay
 */
import { useEffect, useState } from 'react';
import { Mic } from 'lucide-react';
import type { VadSessionState } from '../../utils/voiceVadEngine';
import type { RealtimeVoiceStatus } from '../../utils/realtimeVoiceSession';
import { createVoiceBargeInMonitor } from '../../utils/voiceBargeIn';
import { stopSpeaking } from '../../utils/speech';

interface VoiceCallOverlayProps {
  vadState: VadSessionState;
  audioBars: number[];
  vadSilenceMs: 700 | 950 | 1400;
  bargeInEnabled: boolean;
  isTutorSpeaking: boolean;
  realtimeStatus?: RealtimeVoiceStatus;
  lastRttMs?: number | null;
  avgRttMs?: number | null;
  onChangeVadSilenceMs: (ms: 700 | 950 | 1400) => void;
  onToggleBargeIn: () => void;
  onBargeInTriggered: () => void;
  onEndCall: () => void;
}

export function VoiceCallOverlay({
  vadState,
  audioBars,
  vadSilenceMs,
  bargeInEnabled,
  isTutorSpeaking,
  realtimeStatus = 'idle',
  lastRttMs = null,
  avgRttMs = null,
  onChangeVadSilenceMs,
  onToggleBargeIn,
  onBargeInTriggered,
  onEndCall,
}: VoiceCallOverlayProps) {
  const [vadAdvancedOpen, setVadAdvancedOpen] = useState(false);
  const [bargeInActiveNotice, setBargeInActiveNotice] = useState(false);

  useEffect(() => {
    if (!isTutorSpeaking || !bargeInEnabled) {
      return undefined;
    }

    let cancelled = false;
    let noticeTimer: number | undefined;
    const monitor = createVoiceBargeInMonitor({
      onBargeIn: () => {
        if (cancelled) return;
        stopSpeaking();
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis?.cancel();
        }
        setBargeInActiveNotice(true);
        if (noticeTimer) window.clearTimeout(noticeTimer);
        noticeTimer = window.setTimeout(() => {
          if (!cancelled) setBargeInActiveNotice(false);
        }, 2500);
        onBargeInTriggered();
      },
    });

    void monitor.start();

    return () => {
      cancelled = true;
      if (noticeTimer) window.clearTimeout(noticeTimer);
      monitor.stop();
    };
  }, [isTutorSpeaking, bargeInEnabled, onBargeInTriggered]);

  return (
    <div
      data-testid="full-duplex-call-bar"
      className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-200 bg-emerald-50/70 px-4 py-2.5 dark:border-emerald-800 dark:bg-emerald-950/40 sm:px-6"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-7 items-end gap-0.5 rounded-lg bg-white/90 px-2 py-1 ring-1 ring-emerald-200 dark:bg-slate-900 dark:ring-emerald-700">
          {audioBars.map((bar, idx) => (
            <span
              key={idx}
              className={`w-1 rounded-full transition-all duration-75 ${
                vadState === 'speaking'
                  ? 'bg-emerald-600 dark:bg-emerald-400'
                  : 'bg-blue-500/70'
              }`}
              style={{ height: `${Math.max(18, bar)}%` }}
            />
          ))}
        </div>
        <div>
          <p className="text-xs font-extrabold text-emerald-900 dark:text-emerald-200">
            {vadState === 'speaking'
              ? 'Captando sua voz...'
              : vadState === 'processing'
                ? 'Transcrevendo Whisper + Prosódia...'
                : 'Chamada Full-Duplex ativa — fale naturalmente sem apertar botão'}
          </p>
          <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
            Pausa automática ({vadSilenceMs}ms) · Barge-in{' '}
            {bargeInEnabled ? 'ativo' : 'pausado'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span
          data-testid="voice-realtime-badge"
          className="inline-flex items-center gap-1 rounded-lg bg-white/90 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-200 dark:ring-emerald-700"
          title={
            avgRttMs !== null
              ? `Latência média: ${avgRttMs} ms`
              : 'Sessão de voz de baixa latência'
          }
        >
          <span>
            {realtimeStatus === 'connected'
              ? 'WebRTC'
              : realtimeStatus === 'connecting'
                ? 'Conectando...'
                : 'Offline Fallback'}
          </span>
          <span>·</span>
          <span>{lastRttMs !== null ? `${lastRttMs} ms` : '-- ms'}</span>
        </span>
        {bargeInActiveNotice && (
          <span
            data-testid="barge-in-indicator"
            className="inline-flex items-center gap-1 rounded-lg bg-amber-100 px-2.5 py-1 text-[10px] font-extrabold text-amber-900 ring-1 ring-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:ring-amber-700"
          >
            <Mic className="h-3 w-3 animate-pulse" />
            <span>Interrupção detectada · Ouvindo você</span>
          </span>
        )}
        <button
          type="button"
          data-testid="barge-in-toggle"
          onClick={onToggleBargeIn}
          aria-pressed={bargeInEnabled}
          className={`rounded-lg px-2.5 py-1 text-[10px] font-bold cursor-pointer ${
            bargeInEnabled
              ? 'bg-blue-600 text-white'
              : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'
          }`}
          title="Permite interromper a fala da IA ao começar a falar"
        >
          Barge-In (Interrupção Natural): {bargeInEnabled ? 'ON' : 'OFF'}
        </button>
        <button
          type="button"
          data-testid="vad-advanced-toggle"
          onClick={() => setVadAdvancedOpen((v) => !v)}
          className={`rounded-lg px-2.5 py-1 text-[10px] font-bold cursor-pointer ${
            vadAdvancedOpen
              ? 'bg-emerald-700 text-white'
              : 'bg-white text-emerald-800 ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-200 dark:ring-emerald-700'
          }`}
          title="Ajustes avançados de microfone e interrupção"
        >
          ⚙️ Avançado
        </button>
        {vadAdvancedOpen && (
          <>
            {([700, 950, 1400] as const).map((ms) => (
              <button
                key={ms}
                type="button"
                onClick={() => onChangeVadSilenceMs(ms)}
                className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold cursor-pointer ${
                  vadSilenceMs === ms
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-emerald-800 ring-1 ring-emerald-200 dark:bg-slate-900 dark:text-emerald-200 dark:ring-emerald-700'
                }`}
              >
                {ms === 700 ? 'Rápido' : ms === 950 ? 'Normal' : 'Calmo'}
              </button>
            ))}
          </>
        )}
        <button
          type="button"
          onClick={onEndCall}
          className="rounded-lg bg-rose-600 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-rose-700 cursor-pointer"
        >
          Encerrar
        </button>
      </div>
    </div>
  );
}
