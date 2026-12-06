/**
 * @file src/components/steps/__tests__/ParaphraseStepView.test.tsx
 * @description Testes de componente para ParaphraseStepView: ocultação inicial de modelAnswer,
 * validação de entrada vazia/curta/cópia exata (Latino e CJK)/sem palavra-chave,
 * aceitação com revelação de modelo, prevenção de duplo envio e reset ao trocar de step.
 */

// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { ParaphraseStepView } from '../ParaphraseStepView';
import type { ParaphraseStep } from '../../../types/learning';

afterEach(() => {
  cleanup();
});

const LATIN_STEP: ParaphraseStep = {
  id: 'en-b1-1-paraphrase',
  type: 'paraphrase',
  promptPt: 'Reescreva a frase mantendo o sentido.',
  sourceSentence: 'Although the meeting was delayed, the team finished on time.',
  targetMeaning: 'Embora a reunião tenha atrasado, a equipe terminou no prazo.',
  acceptedKeywords: ['despite', 'delay', 'finished', 'time'],
  modelAnswer: 'Despite the delay, the team finished on time.',
  explanation: 'Use "despite" com substantivo para expressar concessão.',
};

const CJK_STEP: ParaphraseStep = {
  id: 'ja-b1-1-paraphrase',
  type: 'paraphrase',
  promptPt: '文の意味を保ったまま言い換えてください。',
  sourceSentence: '雨が降っていますが、出かけます。',
  targetMeaning: 'Embora esteja chovendo, vou sair.',
  acceptedKeywords: ['雨', '出かけ'],
  modelAnswer: '雨にもかかわらず、出かけます。',
  explanation: '「にもかかわらず」は逆接を表します。',
};

describe('ParaphraseStepView', () => {
  it('hides modelAnswer initially and rejects empty, short, exact-copy, and missing-keyword answers', () => {
    const onCompleted = vi.fn();
    const onWrongAttempt = vi.fn();
    render(
      <ParaphraseStepView
        step={LATIN_STEP}
        onCompleted={onCompleted}
        onWrongAttempt={onWrongAttempt}
      />,
    );

    expect(screen.queryByTestId('paraphrase-model-reveal')).toBeNull();

    const input = screen.getByTestId('paraphrase-input');
    const btn = screen.getByTestId('paraphrase-verify-btn');

    // Empty input disables submit button
    expect((btn as HTMLButtonElement).disabled).toBe(true);
    expect(onCompleted).not.toHaveBeenCalled();

    // Too short (single word rejected even if >= 4 chars)
    fireEvent.change(input, { target: { value: 'Last' } });
    fireEvent.click(btn);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(onWrongAttempt).toHaveBeenCalledTimes(1);

    // Exact copy of sourceSentence
    fireEvent.change(input, { target: { value: LATIN_STEP.sourceSentence } });
    fireEvent.click(btn);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(onWrongAttempt).toHaveBeenCalledTimes(2);

    // Missing required keywords
    fireEvent.change(input, { target: { value: 'The weather was sunny and everyone went home early.' } });
    fireEvent.click(btn);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(onWrongAttempt).toHaveBeenCalledTimes(3);
    expect(onCompleted).not.toHaveBeenCalled();
  });

  it('rejects CJK exact copy even when punctuation/spaces differ', () => {
    const onCompleted = vi.fn();
    const onWrongAttempt = vi.fn();
    render(
      <ParaphraseStepView
        step={CJK_STEP}
        onCompleted={onCompleted}
        onWrongAttempt={onWrongAttempt}
      />,
    );

    const input = screen.getByTestId('paraphrase-input');
    const btn = screen.getByTestId('paraphrase-verify-btn');

    fireEvent.change(input, { target: { value: '雨が降っていますが、 出かけます' } });
    fireEvent.click(btn);
    expect(screen.getByRole('alert')).toBeTruthy();
    expect(onWrongAttempt).toHaveBeenCalledTimes(1);
    expect(onCompleted).not.toHaveBeenCalled();
  });

  it('accepts valid paraphrase, reveals modelAnswer, prevents double submit, and resets on step.id change', () => {
    const onCompleted = vi.fn();
    const onWrongAttempt = vi.fn();
    const { rerender } = render(
      <ParaphraseStepView
        step={LATIN_STEP}
        onCompleted={onCompleted}
        onWrongAttempt={onWrongAttempt}
      />,
    );

    const input = screen.getByTestId('paraphrase-input');
    const btn = screen.getByTestId('paraphrase-verify-btn');

    fireEvent.change(input, { target: { value: 'Despite the delay, everyone finished right on time.' } });
    fireEvent.click(btn);

    expect(onCompleted).toHaveBeenCalledTimes(1);
    expect(onWrongAttempt).not.toHaveBeenCalled();
    expect(screen.getByTestId('paraphrase-model-reveal').textContent).toContain(LATIN_STEP.modelAnswer);

    // Button unmounts on success (prevents double-submit in live UI)
    expect(screen.queryByTestId('paraphrase-verify-btn')).toBeNull();
    expect(onCompleted).toHaveBeenCalledTimes(1);

    // Reset on step.id change
    const nextStep: ParaphraseStep = {
      ...LATIN_STEP,
      id: 'en-b1-2-paraphrase',
      modelAnswer: 'Another model answer here.',
    };
    rerender(
      <ParaphraseStepView
        step={nextStep}
        onCompleted={onCompleted}
        onWrongAttempt={onWrongAttempt}
      />,
    );
    expect(screen.queryByTestId('paraphrase-model-reveal')).toBeNull();
    expect((screen.getByTestId('paraphrase-input') as HTMLTextAreaElement).value).toBe('');
  });

  it('matches unvocalized Arabic learner input against vocalized keywords and localizes UI in B2 immersion', () => {
    const onCompleted = vi.fn();
    const arStep: ParaphraseStep = {
      id: 'ar-b2-1-paraphrase',
      type: 'paraphrase',
      promptPt: 'أعد صياغة الجملة بأسلوبك مع الحفاظ على المعنى:',
      sourceSentence: 'تعلّمتُ الكثير من هذه التجربة المهنية.',
      targetMeaning: 'Professional Experience',
      acceptedKeywords: ['تعلّمتُ', 'التجربة'],
      modelAnswer: 'بعبارة أخرى، تعلّمتُ الكثير من هذه التجربة المهنية.',
      explanation: 'إعادة الصياغة المقترحة.',
    };
    render(
      <ParaphraseStepView
        step={arStep}
        languageCode="ar"
        level="B2"
        onCompleted={onCompleted}
      />,
    );

    // UI chrome is localized (not hardcoded PT) in B2 immersion
    expect(screen.getByTestId('paraphrase-verify-btn').textContent).not.toContain('Verificar paráfrase');

    const input = screen.getByTestId('paraphrase-input');
    fireEvent.change(input, { target: { value: 'لقد تعلمت كثيرا من هذه التجربة العملية' } });
    fireEvent.click(screen.getByTestId('paraphrase-verify-btn'));
    expect(onCompleted).toHaveBeenCalledTimes(1);
  });
});
