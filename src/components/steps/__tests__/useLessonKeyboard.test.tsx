// @vitest-environment jsdom
/**
 * @file src/components/steps/__tests__/useLessonKeyboard.test.tsx
 * @description Testes unitários do hook useLessonKeyboard (A11Y-NEW-05: Ctrl/Meta/Alt ignorados, Enter em botões preservado, toggle shortcutsEnabled).
 */
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { LessonStep } from '../../../types/learning';
import { useLessonKeyboard } from '../useLessonKeyboard';

afterEach(() => cleanup());

const mcStep: LessonStep = {
  id: 'step-1',
  type: 'reading',
  title: 'Leitura',
  format: 'article',
  text: 'Hello world',
  glossary: [],
  question: 'Pergunta?',
  options: ['A', 'B', 'C'],
  correctIndex: 0,
  explanation: 'Exp',
  hintTip: 'Dica',
};

function Harness({
  shortcutsEnabled = true,
  onSelectOption = vi.fn(),
  onClose = vi.fn(),
  onNext = vi.fn(),
  onCheck = vi.fn(),
}: {
  shortcutsEnabled?: boolean;
  onSelectOption?: (idx: number) => void;
  onClose?: () => void;
  onNext?: () => void;
  onCheck?: () => void;
}) {
  useLessonKeyboard({
    isCompletedScreen: false,
    currentStep: mcStep,
    showHeartRecovery: false,
    showHint: false,
    checkedStatus: 'idle',
    selectedOption: 0,
    dictationText: '',
    pickedIndicesLength: 0,
    dialectCode: 'en-US',
    shortcutsEnabled,
    onCloseHeartRecovery: vi.fn(),
    onCloseHint: vi.fn(),
    onClose,
    onSelectOption,
    onNext,
    onCheck,
  });
  return <button type="button" data-testid="inner-btn">Dica</button>;
}

describe('useLessonKeyboard (A11Y-NEW-05)', () => {
  it('ignores Ctrl+R / Meta+1 / Alt+1 shortcuts', () => {
    const onSelectOption = vi.fn();
    render(<Harness onSelectOption={onSelectOption} />);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '1', ctrlKey: true }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '1', metaKey: true }));
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '1', altKey: true }));
    expect(onSelectOption).not.toHaveBeenCalled();
  });

  it('does not hijack Enter when focus is inside a button', () => {
    const onCheck = vi.fn();
    const { getByTestId } = render(<Harness onCheck={onCheck} />);
    const btn = getByTestId('inner-btn');
    btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(onCheck).not.toHaveBeenCalled();
  });

  it('disables 1-4 shortcuts when shortcutsEnabled=false while keeping Escape active', () => {
    const onSelectOption = vi.fn();
    const onClose = vi.fn();
    render(<Harness shortcutsEnabled={false} onSelectOption={onSelectOption} onClose={onClose} />);
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '2' }));
    expect(onSelectOption).not.toHaveBeenCalled();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
