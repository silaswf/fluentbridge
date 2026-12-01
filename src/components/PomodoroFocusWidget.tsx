/**
 * @file src/components/PomodoroFocusWidget.tsx
 * @description Widget compacto de foco Pomodoro (15 min / 25 min) com play/pause/reset, aviso visual e chime suave ao concluir.
 * @exports PomodoroFocusWidget
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, Timer } from 'lucide-react';

export type PomodoroPresetMinutes = 15 | 25;

interface PomodoroFocusWidgetProps {
  initialMinutes?: PomodoroPresetMinutes;
  onComplete?: (minutes: number) => void;
  className?: string;
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function playSoftChime(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      gain.gain.setValueAtTime(0.06, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.36);
    });
    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Ignore audio context restrictions in headless/muted environments
  }
}

export function PomodoroFocusWidget({
  initialMinutes = 25,
  onComplete,
  className = '',
}: PomodoroFocusWidgetProps) {
  const [preset, setPreset] = useState<PomodoroPresetMinutes>(initialMinutes);
  const [secondsLeft, setSecondsLeft] = useState<number>(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [completedToast, setCompletedToast] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const handleFinish = useCallback(
    (finishedMinutes: number) => {
      setIsRunning(false);
      setCompletedToast(true);
      playSoftChime();
      onCompleteRef.current?.(finishedMinutes);
    },
    [],
  );

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleFinish(preset);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning, preset, handleFinish]);

  useEffect(() => {
    if (!completedToast) return;
    const timeout = window.setTimeout(() => setCompletedToast(false), 5000);
    return () => window.clearTimeout(timeout);
  }, [completedToast]);

  const selectPreset = (minutes: PomodoroPresetMinutes) => {
    setIsRunning(false);
    setCompletedToast(false);
    setPreset(minutes);
    setSecondsLeft(minutes * 60);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCompletedToast(false);
    setSecondsLeft(preset * 60);
  };

  const totalSeconds = preset * 60;
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100)),
  );

  return (
    <section
      data-testid="pomodoro-widget"
      aria-label="Timer de foco Pomodoro"
      className={`rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Timer className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
              Foco Pomodoro
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              Estudo sem distrações
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-0.5 dark:bg-slate-800">
          {([15, 25] as const).map((mins) => (
            <button
              key={mins}
              type="button"
              data-testid={`pomodoro-preset-${mins}`}
              onClick={() => selectPreset(mins)}
              className={`rounded-lg px-2 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                preset === mins
                  ? 'bg-white text-indigo-700 shadow-2xs dark:bg-slate-700 dark:text-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {mins} min
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <span
          data-testid="pomodoro-display"
          className="font-mono text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100"
        >
          {formatTimer(secondsLeft)}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-testid="pomodoro-toggle"
            onClick={() => {
              setCompletedToast(false);
              if (secondsLeft === 0) {
                setSecondsLeft(preset * 60);
              }
              setIsRunning((prev) => !prev);
            }}
            aria-label={isRunning ? 'Pausar timer' : 'Iniciar timer'}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer ${
              isRunning
                ? 'bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600'
                : 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600'
            }`}
          >
            {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isRunning ? 'Pausar' : 'Iniciar'}</span>
          </button>

          <button
            type="button"
            data-testid="pomodoro-reset"
            onClick={handleReset}
            aria-label="Reiniciar timer"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {completedToast && (
        <div
          role="status"
          data-testid="pomodoro-complete-toast"
          className="mt-2.5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>Sessão de {preset} min concluída! Excelente foco.</span>
        </div>
      )}
    </section>
  );
}
