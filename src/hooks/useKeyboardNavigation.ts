/**
 * @file src/hooks/useKeyboardNavigation.ts
 * @description Hook global de atalhos de teclado (?, Escape) para abrir o guia de atalhos e fechar modais ou lições ativas.
 * @exports useKeyboardNavigation
 */
import { useEffect, type Dispatch, type SetStateAction } from 'react';
import { loadLessonShortcutsEnabled } from '../utils/accessibility';

export interface UseKeyboardNavigationOptions {
  setShowShortcutsModal: Dispatch<SetStateAction<boolean>>;
  onEscape?: () => void;
}

export function useKeyboardNavigation({
  setShowShortcutsModal,
  onEscape,
}: UseKeyboardNavigationOptions) {
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === '?' && !isEditable && loadLessonShortcutsEnabled()) {
        e.preventDefault();
        setShowShortcutsModal((v) => !v);
        return;
      }

      if (e.key === 'Escape' && !isEditable && onEscape) {
        onEscape();
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [setShowShortcutsModal, onEscape]);
}
