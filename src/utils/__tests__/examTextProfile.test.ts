/**
 * @file src/utils/__tests__/examTextProfile.test.ts
 * @description E2 — Testes do perfil de texto dos Simulados: ranges por CEFR, detecção de passagem abaixo do perfil, deduplicação de passagens repetidas, cálculo de palavras faltantes e rótulos honestos de "conteúdo em expansão".
 * @exports examTextProfileTests
 */
import { describe, expect, it } from 'vitest';
import type { MockExam } from '../../types/exams';
import { countWords } from '../curriculum/text';
import { TEXT_PROFILE } from '../curriculum/textProfile';
import {
  getExamTextProfile,
  getExamTextProfileHint,
  getExamTextProfileLabel,
} from '../exams/examTextProfile';

function words(count: number, seed = 'word'): string {
  return Array.from({ length: count }, (_, index) => `${seed}${index + 1}`).join(' ');
}

function makeExam(overrides: Partial<MockExam> = {}): MockExam {
  return {
    id: 'synthetic-exam',
    examTypeId: 'synthetic',
    languageCode: 'en',
    simulationNumber: 1,
    title: 'Synthetic exam',
    targetCefr: 'B2',
    durationMinutes: 60,
    questions: [
      {
        id: 'q1',
        section: 'reading',
        passageTitle: 'Passage',
        passageText: words(60),
        prompt: 'What is the main idea?',
        options: ['A', 'B', 'C', 'D'],
        correctIndex: 0,
        explanation: 'Because.',
      },
    ],
    writingTask: {
      prompt: 'Write an essay.',
      minWords: 120,
      rubricCriteria: ['Cohesion'],
      expectedKeywords: ['cohesion'],
      modelAnswer: words(120),
    },
    ...overrides,
  };
}

describe('E2 — Perfil de texto dos Simulados', () => {
  it('marca passagem abaixo do perfil e calcula as palavras faltantes', () => {
    const profile = getExamTextProfile(makeExam());
    const range = TEXT_PROFILE.B2.reading;
    expect(profile.range).toEqual(range);
    expect(profile.passages).toHaveLength(1);
    expect(profile.passages[0].words).toBe(countWords(words(60)));
    expect(profile.passages[0].belowMin).toBe(true);
    expect(profile.pending).toBe(true);
    expect(profile.pendingPassages).toBe(1);
    expect(profile.wordsNeeded).toBe(range.min - profile.passages[0].words);
  });

  it('aprova passagem dentro do perfil do nível', () => {
    const exam = makeExam({
      targetCefr: 'B2',
      questions: [
        {
          id: 'q1',
          section: 'reading',
          passageText: words(TEXT_PROFILE.B2.reading.min),
          prompt: 'Question?',
          options: ['A', 'B', 'C', 'D'],
          correctIndex: 0,
          explanation: 'Because.',
        },
      ],
    });
    const profile = getExamTextProfile(exam);
    expect(profile.passages[0].ok).toBe(true);
    expect(profile.pending).toBe(false);
    expect(profile.wordsNeeded).toBe(0);
  });

  it('conta passagem repetida entre questões uma única vez', () => {
    const shared = words(50, 'shared');
    const exam = makeExam({
      questions: [
        {
          id: 'q1',
          section: 'reading',
          passageTitle: 'Same',
          passageText: shared,
          prompt: 'Q1?',
          options: ['A', 'B', 'C', 'D'],
          correctIndex: 0,
          explanation: 'Because.',
        },
        {
          id: 'q2',
          section: 'reading',
          passageTitle: 'Same',
          passageText: shared,
          prompt: 'Q2?',
          options: ['A', 'B', 'C', 'D'],
          correctIndex: 1,
          explanation: 'Because.',
        },
      ],
    });
    const profile = getExamTextProfile(exam);
    expect(profile.passages).toHaveLength(1);
    expect(profile.totalWords).toBe(countWords(shared));
  });

  it('exame sem passagem de leitura fica pendente', () => {
    const profile = getExamTextProfile(makeExam({ questions: [] }));
    expect(profile.passages).toHaveLength(0);
    expect(profile.pending).toBe(true);
    expect(profile.wordsNeeded).toBe(0);
  });

  it('rótulos honestos existem em PT, EN e ES', () => {
    expect(getExamTextProfileLabel('pt')).toBe('Conteúdo em expansão');
    expect(getExamTextProfileLabel('en')).toBe('Content in expansion');
    expect(getExamTextProfileLabel('es')).toBe('Contenido en expansión');
    expect(getExamTextProfileHint('pt')).toContain('autorais');
    expect(getExamTextProfileHint('en')).toContain('authored');
    expect(getExamTextProfileHint('es')).toContain('autoría');
  });
});
