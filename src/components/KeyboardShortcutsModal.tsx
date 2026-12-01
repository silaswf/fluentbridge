/**
 * @file src/components/KeyboardShortcutsModal.tsx
 * @description Modal acessível (role="dialog") com guia universal de atalhos de teclado da plataforma FluentBridge.
 * @exports KeyboardShortcutsModal, DEFAULT_KEYBOARD_SHORTCUTS
 */
import { useEffect } from 'react';
import { Keyboard, X } from 'lucide-react';

export interface KeyboardShortcutItem {
  keys: string;
  description: string;
}

export const DEFAULT_KEYBOARD_SHORTCUTS: KeyboardShortcutItem[] = [
  { keys: 'Space', description: 'Reproduzir áudio da frase ou cartão' },
  { keys: '1–4', description: 'Responder alternativa ou avaliar SRS' },
  { keys: 'R', description: 'Gravar fala ou repetir pronúncia' },
  { keys: 'Enter', description: 'Confirmar etapa ou enviar resposta' },
  { keys: 'Esc', description: 'Fechar modal ou painel ativo' },
  { keys: '?', description: 'Abrir guia de atalhos de teclado' },
];

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  shortcuts?: KeyboardShortcutItem[];
}

export function KeyboardShortcutsModal({
  isOpen,
  onClose,
  shortcuts = DEFAULT_KEYBOARD_SHORTCUTS,
}: KeyboardShortcutsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="keyboard-shortcuts-title"
        data-testid="keyboard-shortcuts-modal"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Keyboard className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="keyboard-shortcuts-title"
                className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100"
              >
                Atalhos de Teclado
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Navegue e estude com agilidade sem tirar as mãos do teclado
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar guia de atalhos"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-slate-50/70 dark:divide-slate-800 dark:border-slate-700 dark:bg-slate-800/50">
          {shortcuts.map((item) => (
            <li
              key={item.keys}
              className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
            >
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {item.description}
              </span>
              <kbd className="shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-slate-800 shadow-2xs dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
                {item.keys}
              </kbd>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
