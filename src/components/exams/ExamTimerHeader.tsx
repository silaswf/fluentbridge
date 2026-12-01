/**
 * @file src/components/exams/ExamTimerHeader.tsx
 * @description Barra superior fixa de cronômetro, indicador de Modo Prova Real e confirmação de saída do MockExamHub.
 * @exports ExamTimerHeader
 */
import { Award, Lock, Timer } from 'lucide-react';
import type {
  ExamPracticeCategory,
  ExamTypeMeta,
  MockExam,
} from '../../types/exams';
import { ConfirmDialog } from '../ConfirmDialog';
import { CATEGORY_OPTIONS, formatExamTimer } from './examHelpers';

interface ExamTimerHeaderProps {
  activeExam: MockExam;
  activeMeta: ExamTypeMeta;
  selectedCategory: ExamPracticeCategory;
  realExamMode: boolean;
  hasResult: boolean;
  secondsLeft: number;
  showExitConfirm: boolean;
  onFinishExam: () => void;
  onRequestExit: () => void;
  onConfirmExit: () => void;
  onCancelExit: () => void;
}

export function ExamTimerHeader({
  activeExam,
  activeMeta,
  selectedCategory,
  realExamMode,
  hasResult,
  secondsLeft,
  showExitConfirm,
  onFinishExam,
  onRequestExit,
  onConfirmExit,
  onCancelExit,
}: ExamTimerHeaderProps) {
  return (
    <>
      <div className="sticky top-14 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-md backdrop-blur-xs lg:top-4">
        <div>
          <p className="text-[11px] font-bold tracking-wider text-blue-600 uppercase">
            {activeMeta.name} · Simulado {activeExam.simulationNumber}/4 ·{' '}
            {CATEGORY_OPTIONS.find((c) => c.id === selectedCategory)?.short}
          </p>
          <h2 className="font-display text-base font-extrabold text-slate-900">
            {activeExam.title}
          </h2>
          {realExamMode && (
            <span
              data-testid="real-exam-active-badge"
              className="mt-1 inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-800 ring-1 ring-rose-200"
            >
              <Lock className="h-3 w-3" />
              <span>Modo Prova Real · Dicas Bloqueadas</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {!hasResult && (
            <>
              <div
                data-testid="exam-timer"
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-extrabold ${
                  secondsLeft <= 120
                    ? 'bg-rose-100 text-rose-700 animate-pulse'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                <Timer className="h-4 w-4" />
                <span>{formatExamTimer(secondsLeft)}</span>
              </div>
              <button
                type="button"
                data-testid="finish-exam-btn"
                onClick={onFinishExam}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
              >
                <Award className="h-3.5 w-3.5" />
                <span>Finalizar</span>
              </button>
            </>
          )}
          <button
            type="button"
            data-testid="exit-exam-btn"
            onClick={onRequestExit}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            Sair
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={showExitConfirm}
        title="Sair do Modo Prova Real?"
        description="Você está no meio de um simulado oficial cronometrado. Se sair agora, suas respostas e o tempo restante serão perdidos."
        confirmLabel="Sim, sair da prova"
        cancelLabel="Continuar prova"
        tone="danger"
        onConfirm={onConfirmExit}
        onCancel={onCancelExit}
      />
    </>
  );
}
