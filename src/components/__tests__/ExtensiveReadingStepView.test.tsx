// @vitest-environment jsdom
/**
 * @file src/components/__tests__/ExtensiveReadingStepView.test.tsx
 * @description Teste de componente (CUR-NEW-02): comprova que responder Q1 em ExtensiveReadingStepView não trava Q2–Q4.
 */
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import type { ExtensiveReadingStep } from '../../types/learning';
import {
  ExtensiveReadingStepView,
  type ExtensiveReadingAnswerMap,
} from '../lesson/ExtensiveReadingStepView';

afterEach(() => cleanup());

const sampleStep: ExtensiveReadingStep = {
  id: 'er-test-1',
  type: 'extensive_reading',
  level: 'B1',
  wordCount: 40,
  paragraphs: ['Maria went to the market early in the morning.', 'She bought fresh fruit and bread.'],
  questions: [0, 1, 2, 3].map((i) => ({
    kind: 'literal' as const,
    prompt: `Pergunta ${i + 1}`,
    options: [`Opt A-${i}`, `Opt B-${i}`, `Opt C-${i}`],
    correctIndex: 1,
    explanation: `Explicação ${i + 1}`,
  })),
};

function Harness() {
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<ExtensiveReadingAnswerMap>({
    0: { selected: 1, status: 'correct' },
  });
  return (
    <div>
      <ExtensiveReadingStepView
        step={sampleStep}
        checkedStatus={answers[qIdx]?.status ?? 'idle'}
        selectedOption={selected}
        answersByQuestion={answers}
        activeQuestionIndex={qIdx}
        onSelectOption={setSelected}
        onSetQuestionIndex={setQIdx}
      />
      <button
        type="button"
        onClick={() => {
          if (selected !== null) {
            setAnswers((prev) => ({
              ...prev,
              [qIdx]: { selected, status: selected === 1 ? 'correct' : 'incorrect' },
            }));
          }
        }}
      >
        VerificarMock
      </button>
    </div>
  );
}

describe('ExtensiveReadingStepView (CUR-NEW-02)', () => {
  it('permite responder Q2–Q4 mesmo após Q1 ter sido verificada', () => {
    render(<Harness />);
    // Q1 já respondida -> opções desabilitadas
    expect((screen.getByRole('button', { name: 'Opt A-0' }) as HTMLButtonElement).disabled).toBe(true);

    // Avança para Q2 -> opções HABILITADAS!
    fireEvent.click(screen.getByTestId('ext-reading-q-tab-1'));
    const q2Opt = screen.getByRole('button', { name: 'Opt B-1' }) as HTMLButtonElement;
    expect(q2Opt.disabled).toBe(false);
    fireEvent.click(q2Opt);
    fireEvent.click(screen.getByRole('button', { name: 'VerificarMock' }));
    expect(q2Opt.disabled).toBe(true);

    // Q3 também habilitada
    fireEvent.click(screen.getByTestId('ext-reading-q-tab-2'));
    expect((screen.getByRole('button', { name: 'Opt A-2' }) as HTMLButtonElement).disabled).toBe(false);
  });

  it('suporta callback de troca de questão', () => {
    const onSetQuestionIndex = vi.fn();
    render(
      <ExtensiveReadingStepView
        step={sampleStep}
        checkedStatus="idle"
        selectedOption={null}
        onSelectOption={vi.fn()}
        onSetQuestionIndex={onSetQuestionIndex}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Próxima questão' }));
    expect(onSetQuestionIndex).toHaveBeenCalledWith(1);
  });
});
