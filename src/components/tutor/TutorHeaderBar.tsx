/**
 * @file src/components/tutor/TutorHeaderBar.tsx
 * @description Cabeçalho da sessão ativa do Tutor IA com botão voltar, badge CEFR, contador de XP, botão Chamada Full-Duplex e Áudio automático.
 * @exports TutorHeaderBar
 */
import { ArrowLeft, Brain, PhoneCall, Volume2, VolumeX, Zap } from 'lucide-react';
import type { AITutorScenario } from '../../types/learning';

interface TutorHeaderBarProps {
  scenario: AITutorScenario;
  sessionAwarded: boolean;
  studentTurns: number;
  callMode: boolean;
  autoSpeak: boolean;
  memoryDrawerOpen?: boolean;
  episodicCount90d?: number;
  onBack: () => void;
  onToggleCallMode: () => void;
  onToggleAutoSpeak: () => void;
  onToggleMemoryDrawer?: () => void;
}

export function TutorHeaderBar({
  scenario,
  sessionAwarded,
  studentTurns,
  callMode,
  autoSpeak,
  memoryDrawerOpen = false,
  episodicCount90d = 0,
  onBack,
  onToggleCallMode,
  onToggleAutoSpeak,
  onToggleMemoryDrawer,
}: TutorHeaderBarProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/70 px-4 py-3.5 dark:border-slate-700 dark:bg-slate-800/70 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
          aria-label="Voltar para cenários"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 sm:text-base">
              {scenario.personaName} · {scenario.titlePt}
            </h2>
            <span className="rounded-full bg-blue-100 px-2 py-0.5 font-mono text-[10px] font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              {scenario.level}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {scenario.personaRole}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {sessionAwarded ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
            <Zap className="h-3.5 w-3.5" />
            +35 XP ganhos!
          </span>
        ) : (
          <span className="rounded-full bg-slate-200/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {studentTurns}/3 falas p/ +35 XP
          </span>
        )}
        <button
          type="button"
          data-testid="toggle-full-duplex-call"
          onClick={onToggleCallMode}
          className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
            callMode
              ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`}
          title="Chamada Full-Duplex VAD: detecta sua fala e envia automaticamente ao pausar"
        >
          <PhoneCall
            className={`h-3.5 w-3.5 ${
              callMode ? 'animate-pulse text-emerald-600 dark:text-emerald-400' : ''
            }`}
          />
          <span className="hidden sm:inline">
            {callMode ? 'Chamada Ao Vivo ON' : 'Chamada IA'}
          </span>
        </button>
        {onToggleMemoryDrawer && (
          <button
            type="button"
            data-testid="open-tutor-memory-btn"
            aria-expanded={memoryDrawerOpen}
            onClick={onToggleMemoryDrawer}
            title="Memória Episódica 7/30/90d"
            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
              memoryDrawerOpen
                ? 'border-violet-400 bg-violet-100 text-violet-900 dark:border-violet-600 dark:bg-violet-900/60 dark:text-violet-100'
                : 'border-violet-200 bg-violet-50 text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-200 dark:hover:bg-violet-900/60'
            }`}
          >
            <Brain className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Memória</span>
            {episodicCount90d > 0 && (
              <span className="font-mono text-[10px]">{episodicCount90d}</span>
            )}
          </button>
        )}
        <button
          type="button"
          onClick={onToggleAutoSpeak}
          className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
            autoSpeak
              ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
              : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
          }`}
          title="Ler respostas em voz alta automaticamente"
        >
          {autoSpeak ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">Áudio auto</span>
        </button>
      </div>
    </header>
  );
}
