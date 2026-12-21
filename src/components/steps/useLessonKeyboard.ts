/**
 * @file src/components/steps/useLessonKeyboard.ts
 * @description Hook de atalhos de teclado do LessonPlayer (Escape para sair/fechar, 1-4 para alternativas, R para repetir áudio, Enter para verificar/avançar).
 * @exports useLessonKeyboard
 */
import { useEffect, useRef } from 'react';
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
  shortcutsEnabled?: boolean;
  onCloseHeartRecovery: () => void;
  onCloseHint: () => void;
  onClose: () => void;
  onSelectOption: (idx: number) => void;
  onNext: () => void;
  onCheck: () => void;
}

export function useLessonKeyboard(args: UseLessonKeyboardArgs) {
  const argsRef = useRef(args);
  argsRef.current = args;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const {
        isCompletedScreen,
        currentStep,
        showHeartRecovery,
        showHint,
        checkedStatus,
        selectedOption,
        dictationText,
        pickedIndicesLength,
        dialectCode,
        shortcutsEnabled = true,
        onCloseHeartRecovery,
        onCloseHint,
        onClose,
        onSelectOption,
        onNext,
        onCheck,
      } = argsRef.current;

      if (isCompletedScreen || !currentStep) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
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

      // A11Y-NEW-05: não colidir com atalhos do navegador/SO (Ctrl/Meta/Alt).
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (
        shortcutsEnabled &&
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
        shortcutsEnabled &&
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
        // A11Y-NEW-05: preservar ativação nativa em botões, links e controles interativos.
        if (
          target?.closest?.('button, a, [role="button"], summary, [contenteditable="true"]')
        ) {
          return;
        }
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
  }, []);
}
