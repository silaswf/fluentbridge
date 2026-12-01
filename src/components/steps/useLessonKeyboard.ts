/**
 * @file src/components/steps/useLessonKeyboard.ts
 * @description Hook de atalhos de teclado do LessonPlayer (Escape para sair/fechar, 1-4 para alternativas, R para repetir áudio, Enter para verificar/avançar).
 * @exports useLessonKeyboard
 */
import { useEffect } from 'react';
import type { LessonStep } from '../../types/learning';
import { speakText, stopSpeaking } from '../../utils/speech';

interface UseLessonKeyboardArgs {
  isCompletedScreen: boolean;
  currentStep?: LessonStep;
  showHeartRecovery: boolean;
  showHint: boolean;
  checkedStatus: 'idle' | 'correct' | 'incorrect';
  selectedOption: number | null;
  dictationText: string;
  pickedIndicesLength: number;
  dialectCode: string;
  onCloseHeartRecovery: () => void;
  onCloseHint: () => void;
  onClose: () => void;
  onSelectOption: (idx: number) => void;
  onNext: () => void;
  onCheck: () => void;
}

export function useLessonKeyboard({
  isCompletedScreen,
  currentStep,
  showHeartRecovery,
  showHint,
  checkedStatus,
  selectedOption,
  dictationText,
  pickedIndicesLength,
  dialectCode,
  onCloseHeartRecovery,
  onCloseHint,
  onClose,
  onSelectOption,
  onNext,
  onCheck,
}: UseLessonKeyboardArgs) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isCompletedScreen || !currentStep) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        if (e.key === 'Escape') target.blur();
        return;
      }

      if (e.key === 'Escape') {
        if (showHeartRecovery) {
          onCloseHeartRecovery();
        } else if (showHint) {
          onCloseHint();
        } else {
          stopSpeaking();
          onClose();
        }
        return;
      }

      if (
        (currentStep.type === 'listening' ||
          currentStep.type === 'reading' ||
          currentStep.type === 'fill_blank' ||
          currentStep.type === 'minimal_pairs' ||
          currentStep.type === 'story') &&
        checkedStatus === 'idle' &&
        ['1', '2', '3', '4'].includes(e.key)
      ) {
        const idx = Number(e.key) - 1;
        if (idx < currentStep.options.length) {
          onSelectOption(idx);
        }
        return;
      }

      if (
        (e.key === 'r' || e.key === 'R') &&
        (currentStep.type === 'listening' ||
          currentStep.type === 'speaking' ||
          currentStep.type === 'dictation' ||
          currentStep.type === 'minimal_pairs')
      ) {
        const text =
          currentStep.type === 'listening' || currentStep.type === 'dictation'
            ? currentStep.audioText
            : currentStep.type === 'minimal_pairs'
              ? currentStep.targetWord
              : currentStep.targetSentence;
        speakText(text, { langCode: dialectCode });
        return;
      }

      if (e.key === 'Enter') {
        if (
          currentStep.type === 'vocab_intro' ||
          currentStep.type === 'tip' ||
          checkedStatus !== 'idle'
        ) {
          e.preventDefault();
          onNext();
        } else if (
          (currentStep.type === 'listening' ||
            currentStep.type === 'reading' ||
            currentStep.type === 'fill_blank' ||
            currentStep.type === 'minimal_pairs' ||
            currentStep.type === 'story') &&
          selectedOption !== null
        ) {
          e.preventDefault();
          onCheck();
        } else if (
          currentStep.type === 'dictation' &&
          dictationText.trim().length > 0
        ) {
          e.preventDefault();
          onCheck();
        } else if (
          currentStep.type === 'writing_builder' &&
          pickedIndicesLength > 0
        ) {
          e.preventDefault();
          onCheck();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });
}
