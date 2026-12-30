/**
 * @file src/components/TrialMiniLessonModal.tsx
 * @description Mini-lição degustação pré-cadastro ("try before signup", ENG-06 / v26.1.0): 3 passos interativos que salvam +30 XP em localStorage (fb_trial_xp_v1) para crédito após criação de conta.
 * @exports TRIAL_XP_STORAGE_KEY, readPendingTrialXp, clearPendingTrialXp, TrialMiniLessonModal
 */
import { useState } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

export const TRIAL_XP_STORAGE_KEY = 'fb_trial_xp_v1';

interface TrialStep {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const TRIAL_STEPS: TrialStep[] = [
  {
    prompt: 'Como se apresenta de forma natural em inglês?',
    options: ['Nice to meet you!', 'Nice to knowing you!', 'Meet you nice!'],
    correctIndex: 0,
    explanation: '"Nice to meet you!" é a forma natural usada ao conhecer alguém.',
  },
  {
    prompt: 'Qual expressão significa "levar em consideração"?',
    options: ['Take into account', 'Take out of time', 'Carry off'],
    correctIndex: 0,
    explanation: '"Take into account" é uma colocação essencial no nível B1+.',
  },
  {
    prompt: 'Escolha a frase mais educada em um café:',
    options: ['Give me coffee.', 'Could I have a coffee, please?', 'Coffee now!'],
    correctIndex: 1,
    explanation: '"Could I have..., please?" soa natural e cortês em qualquer país.',
  },
];

export function readPendingTrialXp(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const val = Number(window.localStorage.getItem(TRIAL_XP_STORAGE_KEY) || '0');
    return Number.isFinite(val) && val > 0 ? Math.min(30, Math.round(val)) : 0;
  } catch {
    return 0;
  }
}

export function clearPendingTrialXp(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(TRIAL_XP_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function TrialMiniLessonModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  if (!open) return null;
  const step = TRIAL_STEPS[idx];
  const isCorrect = selected === step.correctIndex;

  const handleNext = () => {
    const nextCorrect = correctCount + (isCorrect ? 1 : 0);
    if (idx + 1 < TRIAL_STEPS.length) {
      setCorrectCount(nextCorrect);
      setIdx((v) => v + 1);
      setSelected(null);
      return;
    }
    try {
      // AUD-P2-12: concede XP proporcional aos acertos reais (nunca 30 XP com 0/3)
      window.localStorage.setItem(TRIAL_XP_STORAGE_KEY, String(nextCorrect * 10));
    } catch {
      // Ignore quota errors
    }
    setCorrectCount(nextCorrect);
    setDone(true);
  };

  return (
    <div
      data-testid="trial-mini-lesson-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label="Mini-lição gratuita de demonstração"
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar mini-lição"
          className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!done ? (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Degustação rápida · Passo {idx + 1}/{TRIAL_STEPS.length}</span>
            </div>
            <h2 className="font-display text-lg font-extrabold">{step.prompt}</h2>
            <div className="space-y-2">
              {step.options.map((opt, oIdx) => {
                const active = selected === oIdx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelected(oIdx)}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition cursor-pointer ${
                      active
                        ? oIdx === step.correctIndex
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-rose-400 bg-rose-50 text-rose-900'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <p
                role="status"
                className={`rounded-xl px-3 py-2 text-xs font-medium ${
                  isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'
                }`}
              >
                {step.explanation}
              </p>
            )}
            <button
              type="button"
              disabled={selected === null}
              onClick={handleNext}
              className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-45 cursor-pointer"
            >
              {idx + 1 < TRIAL_STEPS.length ? 'Próximo passo' : 'Concluir (+30 XP)'}
            </button>
          </div>
        ) : (
          <div className="space-y-4 py-3 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
            <h2 className="font-display text-xl font-extrabold">Você ganhou +30 XP!</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Crie sua conta gratuita agora para salvar seu XP e desbloquear os 17 idiomas.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              Criar minha conta grátis
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
