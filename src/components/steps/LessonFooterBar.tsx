/**
 * @file src/components/steps/LessonFooterBar.tsx
 * @description Rodapé persistente do LessonPlayer com feedback de acertos/erros, explicação pedagógica e botões de verificação/avanço.
 * @exports LessonFooterBar
 */
import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import type { LessonStep } from '../../types/learning';

interface LessonFooterBarProps {
  currentStep: LessonStep;
  stepIdx: number;
  totalSteps: number;
  checkedStatus: 'idle' | 'correct' | 'incorrect';
  combo: number;
  sentClipToTeacher: boolean;
  submittedToTeacher: boolean;
  pickedIndicesLength: number;
  dictationText: string;
  selectedOption: number | null;
  freeWordCount: number;
  /** CUR-NEW-04: mínimo efetivo de palavras para `writing_free` calibrado por CEFR. */
  freeMinWords?: number;
  /** CUR-NEW-02: progresso por questão em `extensive_reading`. */
  extReadingAnsweredCount?: number;
  extReadingTotalQuestions?: number;
  extReadingActiveChecked?: boolean;
  onNextExtReadingQuestion?: () => void;
  gotItContinueLabel: string;
  checkAnswerLabel: string;
  onNext: () => void;
  onCheck: () => void;
  onCompleteFreeWriting: () => void;
}

export function LessonFooterBar({
  currentStep,
  stepIdx,
  totalSteps,
  checkedStatus,
  combo,
  sentClipToTeacher,
  submittedToTeacher,
  pickedIndicesLength,
  dictationText,
  selectedOption,
  freeWordCount,
  freeMinWords = 6,
  extReadingAnsweredCount = 0,
  extReadingTotalQuestions = 0,
  extReadingActiveChecked = false,
  onNextExtReadingQuestion,
  gotItContinueLabel,
  checkAnswerLabel,
  onNext,
  onCheck,
  onCompleteFreeWriting,
}: LessonFooterBarProps) {
  return (
    <footer
      className={`safe-pb-4 border-t px-4 pt-4 transition-colors sm:px-6 ${
        checkedStatus === 'correct'
          ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40'
          : checkedStatus === 'incorrect'
            ? 'border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40'
            : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      <div className="mx-auto flex max-w-2xl flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="min-w-0 flex-1"
        >
          {currentStep.type === 'tip' && (
            <p className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>Leia a dica e avance para praticar em contexto real.</span>
            </p>
          )}

          {checkedStatus === 'correct' && (
            <div className="flex items-start gap-2.5 text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold">
                  Excelente! {combo >= 3 ? `Combo ${combo}x (+5 XP)!` : 'Resposta registrada.'}
                </p>
                {(currentStep.type === 'listening' ||
                  currentStep.type === 'reading' ||
                  currentStep.type === 'fill_blank' ||
                  currentStep.type === 'writing_builder' ||
                  currentStep.type === 'minimal_pairs' ||
                  currentStep.type === 'story') && (
                  <p className="mt-0.5">{currentStep.explanation}</p>
                )}
                {currentStep.type === 'dictation' && (
                  <p className="mt-0.5">Excelente escuta! Ditado conferido com sucesso.</p>
                )}
                {currentStep.type === 'matching' && (
                  <p className="mt-0.5">Todos os pares conectados corretamente!</p>
                )}
                {currentStep.type === 'speaking' && sentClipToTeacher && (
                  <p className="mt-0.5">
                    Seu áudio foi enviado para o Professor corrigir sua pronúncia!
                  </p>
                )}
                {currentStep.type === 'writing_free' && submittedToTeacher && (
                  <p className="mt-0.5">
                    Sua produção foi salva na fila de correções do Modo Professor!
                  </p>
                )}
              </div>
            </div>
          )}

          {checkedStatus === 'incorrect' && (
            <div className="flex items-start gap-2.5 text-rose-950">
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold">Quase lá! Veja a explicação do professor:</p>
                {(currentStep.type === 'listening' ||
                  currentStep.type === 'reading' ||
                  currentStep.type === 'fill_blank' ||
                  currentStep.type === 'writing_builder' ||
                  currentStep.type === 'minimal_pairs' ||
                  currentStep.type === 'story') && (
                  <>
                    {currentStep.type === 'writing_builder' && (
                      <p className="mt-0.5 font-semibold">
                        Ordem ideal: {currentStep.targetSentence}
                      </p>
                    )}
                    {currentStep.type === 'fill_blank' && (
                      <p className="mt-0.5 font-semibold">
                        Forma correta: {currentStep.options[currentStep.correctIndex]}
                      </p>
                    )}
                    <p className="mt-0.5">{currentStep.explanation}</p>
                  </>
                )}
                {currentStep.type === 'dictation' && (
                  <p className="mt-0.5 font-semibold">
                    Texto correto: “{currentStep.audioText}”
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex shrink-0 justify-end">
          {currentStep.type === 'vocab_intro' ? (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-cyan-700 sm:w-auto cursor-pointer"
            >
              <span>Desbloquear palavras &amp; continuar</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          ) : currentStep.type === 'tip' || currentStep.type === 'script_phonics' ? (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-blue-700 sm:w-auto cursor-pointer"
            >
              <span>{gotItContinueLabel}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          ) : checkedStatus === 'idle' ? (
            currentStep.type === 'extensive_reading' &&
            extReadingTotalQuestions > 1 &&
            extReadingAnsweredCount < extReadingTotalQuestions ? (
              extReadingActiveChecked ? (
                <button
                  type="button"
                  data-testid="ext-reading-next-unanswered-btn"
                  onClick={onNextExtReadingQuestion}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700 sm:w-auto cursor-pointer"
                >
                  <span>
                    Próxima questão ({extReadingAnsweredCount}/{extReadingTotalQuestions})
                  </span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={selectedOption === null}
                  onClick={onCheck}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 sm:w-auto cursor-pointer"
                >
                  {checkAnswerLabel}
                </button>
              )
            ) : currentStep.type === 'listening' ||
            currentStep.type === 'reading' ||
            currentStep.type === 'fill_blank' ||
            currentStep.type === 'writing_builder' ||
            currentStep.type === 'minimal_pairs' ||
            currentStep.type === 'story' ||
            currentStep.type === 'extensive_reading' ||
            currentStep.type === 'dictation' ? (
              <button
                type="button"
                disabled={
                  currentStep.type === 'writing_builder'
                    ? pickedIndicesLength === 0
                    : currentStep.type === 'dictation'
                      ? dictationText.trim().length === 0
                      : selectedOption === null
                }
                onClick={onCheck}
                className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 sm:w-auto cursor-pointer"
              >
                {checkAnswerLabel}
              </button>
            ) : currentStep.type === 'writing_free' ? (
              <button
                type="button"
                disabled={freeWordCount < freeMinWords}
                onClick={onCompleteFreeWriting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 sm:w-auto cursor-pointer"
              >
                <span>Concluir prática</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            ) : currentStep.type === 'matching' ? (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Combine todos os pares acima para avançar
              </span>
            ) : currentStep.type === 'paraphrase' ? (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Escreva sua paráfrase acima e clique em verificar para avançar
              </span>
            ) : currentStep.type === 'word_bank' ? (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Monte a frase acima e clique em verificar para avançar
              </span>
            ) : currentStep.type === 'spot_error' ? (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Selecione a correção correta acima para avançar
              </span>
            ) : currentStep.type === 'picture_choice' ? (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Escolha a imagem correspondente acima para avançar
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                Grave um áudio, teste no mic ou marque como praticado
              </span>
            )
          ) : (
            <button
              type="button"
              onClick={onNext}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-xs transition sm:w-auto cursor-pointer ${
                checkedStatus === 'correct'
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              <span>{stepIdx === totalSteps - 1 ? 'Finalizar lição' : 'Continuar'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
