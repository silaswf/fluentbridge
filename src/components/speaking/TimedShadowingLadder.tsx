/**
 * @file src/components/speaking/TimedShadowingLadder.tsx
 * @description Escada cronometrada de Shadowing em 3 estágios progressivos (0.85x, 1.0x, 1.15x) com timer integrado.
 * @exports TimedShadowingLadder
 */
import { useEffect, useState } from 'react';
import { Play, RotateCcw, Timer, Volume2 } from 'lucide-react';
import { speakText } from '../../utils/speech';

const LADDER_STAGES = [
  { rate: 0.85, label: '0.85x', titlePt: 'Aquecimento' },
  { rate: 1.0, label: '1.0x', titlePt: 'Ritmo Nativo' },
  { rate: 1.15, label: '1.15x', titlePt: 'Fluência Rápida' },
] as const;

interface TimedShadowingLadderProps {
  targetText: string;
  dialectCode: string;
  currentSpeed?: number;
  onSelectSpeed?: (speed: number) => void;
}

export function TimedShadowingLadder({
  targetText,
  dialectCode,
  currentSpeed,
  onSelectSpeed,
}: TimedShadowingLadderProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeStage = LADDER_STAGES[stageIdx] ?? LADDER_STAGES[0];

  const handleSelectStage = (idx: number) => {
    const stage = LADDER_STAGES[idx];
    if (!stage) return;
    setStageIdx(idx);
    onSelectSpeed?.(stage.rate);
  };

  const handlePlayStage = () => {
    setTimerRunning(true);
    onSelectSpeed?.(activeStage.rate);
    speakText(targetText, {
      langCode: dialectCode,
      rate: activeStage.rate,
    });
  };

  const formattedTime = `${String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:${String(
    elapsedSec % 60,
  ).padStart(2, '0')}`;

  return (
    <div
      data-testid="timed-shadowing-ladder"
      className="rounded-xl border border-indigo-200/80 bg-white/90 p-3 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-800">
          <Timer className="h-3.5 w-3.5 text-indigo-600" />
          <span>Escada Cronometrada de Shadowing</span>
        </span>
        <div className="flex items-center gap-1.5">
          <span
            data-testid="shadowing-ladder-timer"
            className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-800"
          >
            {formattedTime}
          </span>
          <button
            type="button"
            onClick={() => setTimerRunning((v) => !v)}
            className="rounded-md border border-slate-200 bg-white dark:bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {timerRunning ? 'Pausar' : 'Iniciar Timer'}
          </button>
          <button
            type="button"
            onClick={() => {
              setTimerRunning(false);
              setElapsedSec(0);
            }}
            aria-label="Resetar timer"
            className="rounded-md border border-slate-200 bg-white dark:bg-slate-900 p-1 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {LADDER_STAGES.map((stage, idx) => {
          const isCurrent = stageIdx === idx || currentSpeed === stage.rate;
          return (
            <button
              key={stage.label}
              type="button"
              onClick={() => handleSelectStage(idx)}
              className={`rounded-lg border px-2.5 py-2 text-left transition cursor-pointer ${
                isCurrent
                  ? 'border-indigo-500 bg-indigo-600 text-white shadow-2xs'
                  : 'border-indigo-100 bg-indigo-50/50 text-indigo-900 hover:bg-indigo-100/70'
              }`}
            >
              <p className="font-mono text-xs font-extrabold">{stage.label}</p>
              <p className="text-[10px] opacity-90">{stage.titlePt}</p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePlayStage}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-800 ring-1 ring-indigo-200 hover:bg-indigo-100 cursor-pointer"
        >
          <Volume2 className="h-3.5 w-3.5" />
          <span>Ouvir estágio {activeStage.label}</span>
        </button>

        {stageIdx < LADDER_STAGES.length - 1 && (
          <button
            type="button"
            onClick={() => handleSelectStage(stageIdx + 1)}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <Play className="h-3 w-3 fill-white" />
            <span>Avançar para {LADDER_STAGES[stageIdx + 1].label}</span>
          </button>
        )}
      </div>
    </div>
  );
}
