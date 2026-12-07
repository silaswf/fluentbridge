/**
 * @file src/utils/__tests__/tutorPersistenceLgpd.test.ts
 * @description F8.4 — Testes de persistência seletiva e privacidade LGPD no mistakeBank do Tutor IA.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import { addConfirmedTutorMistake } from '../mistakeBank';

describe('F8.4 — Persistência Seletiva & Privacidade LGPD', () => {
  it('nunca persiste erro `unknown` nem diagnóstico `confirmed === false`', () => {
    const r1 = addConfirmedTutorMistake([], {
      languageCode: 'en',
      topicId: 'en-a1-1',
      topicTitle: 'Café',
      prompt: 'Order a coffee',
      studentAnswer: 'I want coffee',
      expectedAnswer: "I'd like a coffee",
      explanation: 'Politeness',
      errorTag: 'unknown',
    });
    expect(r1).toEqual([]);

    const r2 = addConfirmedTutorMistake([], {
      languageCode: 'en',
      topicId: 'en-a1-1',
      topicTitle: 'Café',
      prompt: 'Order',
      studentAnswer: 'Maybe coffee',
      expectedAnswer: "I'd like a coffee",
      explanation: 'Uncertain',
      errorTag: 'register',
      confirmed: false,
    });
    expect(r2).toEqual([]);
  });

  it('recorta trechos longos (sem armazenar chat completo) e deduplica erros idênticos na mesma sessão', () => {
    const longChat = 'word '.repeat(120);
    const step1 = addConfirmedTutorMistake([], {
      languageCode: 'en',
      topicId: 'en-b1-2',
      topicTitle: 'Hotel',
      prompt: longChat,
      studentAnswer: longChat,
      expectedAnswer: 'It depends on the season',
      explanation: 'Use depend on',
      errorTag: 'preposition',
      conceptKey: 'en:prep:depend',
    });
    expect(step1.length).toBe(1);
    expect(step1[0].prompt.length).toBeLessThanOrEqual(141);
    expect(step1[0].studentAnswer.length).toBeLessThanOrEqual(181);
    expect(step1[0].confirmed).toBe(true);
    expect(step1[0].conceptKey).toBe('en:prep:depend');

    const step2 = addConfirmedTutorMistake(step1, {
      languageCode: 'en',
      topicId: 'en-b1-2',
      topicTitle: 'Hotel',
      prompt: 'Turn 2',
      studentAnswer: 'It depends of the season',
      expectedAnswer: 'It depends on the season',
      explanation: 'Use depend on',
      errorTag: 'preposition',
      conceptKey: 'en:prep:depend',
    });
    expect(step2.length).toBe(1);
  });
});
