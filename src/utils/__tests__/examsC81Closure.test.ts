/**
 * @file src/utils/__tests__/examsC81Closure.test.ts
 * @description C8.1 (CUR-01..CUR-03) — Fechamento integral dos simulados: `modelAnswer` ≥ `minWords` nos 100 simulados, partes de speaking com ≥3 bullets, gabarito A–D na faixa 22%–28% (global e equilibrado por exame) e duração simulada = duração oficial do catálogo; testes de unidade do `rebalanceMockExamAnswers` (preserva texto correto/explicação, guardas de ordem/duplicata e idempotência).
 */
import { describe, expect, it } from 'vitest';
import { ALL_MOCK_EXAMS } from '../../data/exams';
import { EXAM_TYPES } from '../../data/exams/examCatalog';
import { rebalanceMockExamAnswers } from '../../data/exams/examEnrichment';
import type { ExamQuestion, MockExam } from '../../types/exams';
import { countWords } from '../curriculum/text';

function distributionOf(questions: ExamQuestion[]): [number, number, number, number] {
  const counts: [number, number, number, number] = [0, 0, 0, 0];
  for (const q of questions) {
    if (Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3) {
      counts[q.correctIndex] += 1;
    }
  }
  return counts;
}

function targetCounts(n: number): [number, number, number, number] {
  return [0, 1, 2, 3].map((i) => Math.floor(n / 4) + (i < n % 4 ? 1 : 0)) as [
    number,
    number,
    number,
    number,
  ];
}

describe('C8.1 CUR-01 — writing: modelAnswer ≥ minWords nos 100 simulados', () => {
  it('nenhum simulado com modelAnswer abaixo do mínimo', () => {
    const belowMin = ALL_MOCK_EXAMS.filter(
      (e) => e.writingTask && countWords(e.writingTask.modelAnswer) < e.writingTask.minWords,
    ).map((e) => e.id);
    expect(belowMin).toEqual([]);
  });
});

describe('C8.1 CUR-02 — speaking: toda parte oral com ≥3 bullets', () => {
  it('nenhuma parte (de 300) abaixo de 3 bulletPoints', () => {
    const shortParts: string[] = [];
    for (const exam of ALL_MOCK_EXAMS) {
      for (const part of exam.speakingTask?.parts ?? []) {
        if ((part.bulletPoints ?? []).length < 3) shortParts.push(part.id);
      }
    }
    expect(shortParts).toEqual([]);
  });
});

describe('C8.1 CUR-03 — gabarito equilibrado e duração oficial (dados reais)', () => {
  it('distribuição global A–D dentro de 22%–28% e sem correctIndex inválido', () => {
    const total = ALL_MOCK_EXAMS.reduce((acc, e) => acc + e.questions.length, 0);
    const counts = distributionOf(ALL_MOCK_EXAMS.flatMap((e) => e.questions));
    expect(counts[0] + counts[1] + counts[2] + counts[3]).toBe(total);
    for (const count of counts) {
      const pct = (count / total) * 100;
      expect(pct).toBeGreaterThanOrEqual(22);
      expect(pct).toBeLessThanOrEqual(28);
    }
  });

  it('cada exame atinge a meta de distribuição do seu tamanho (3/3/3/3 em 12 questões)', () => {
    const unbalanced = ALL_MOCK_EXAMS.filter(
      (e) => JSON.stringify(distributionOf(e.questions)) !== JSON.stringify(targetCounts(e.questions.length)),
    ).map((e) => e.id);
    expect(unbalanced).toEqual([]);
  });

  it('toda duração simulada é a duração oficial do formato no catálogo', () => {
    const official = new Map(EXAM_TYPES.map((t) => [t.id, t.durationMinutes]));
    const mismatched = ALL_MOCK_EXAMS.filter((e) => e.durationMinutes !== official.get(e.examTypeId)).map(
      (e) => e.id,
    );
    expect(mismatched).toEqual([]);
  });

  it('toda questão real mantém correctIndex válido com 4 opções', () => {
    const invalid = ALL_MOCK_EXAMS.flatMap((e) =>
      e.questions
        .filter((q) => q.options.length !== 4 || q.correctIndex < 0 || q.correctIndex > 3)
        .map((q) => q.id),
    );
    expect(invalid).toEqual([]);
  });
});

function makeQuestion(id: string, correctIndex: number, extra?: Partial<ExamQuestion>): ExamQuestion {
  return {
    id,
    section: 'reading',
    prompt: `Prompt ${id}`,
    options: [`right-${id}`, `wrong-${id}-a`, `wrong-${id}-b`, `wrong-${id}-c`].map((text, i) =>
      i === correctIndex ? text : `distractor-${id}-${i}`,
    ),
    correctIndex,
    explanation: `Explanation for ${id} describes the content without referencing letters.`,
    ...extra,
  };
}

function makeExam(id: string, questions: ExamQuestion[]): MockExam {
  return {
    id,
    examTypeId: 'ielts',
    languageCode: 'en',
    simulationNumber: 1,
    title: id,
    targetCefr: 'B2',
    durationMinutes: 35,
    questions,
    writingTask: {
      prompt: 'Write an essay',
      minWords: 10,
      rubricCriteria: [],
      expectedKeywords: [],
      modelAnswer: 'Short model answer here.',
    },
  };
}

describe('C8.1 CUR-03 — rebalanceMockExamAnswers (unidade)', () => {
  it('balanceia exame enviesado preservando texto correto, opções e explicação', () => {
    const skewedIndexes = [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 2, 3];
    const exam = makeExam(
      'synthetic-skewed',
      skewedIndexes.map((ci, i) => makeQuestion(`sq-${i}`, ci)),
    );
    const [result] = rebalanceMockExamAnswers([exam]);
    expect(distributionOf(result.questions)).toEqual([3, 3, 3, 3]);
    result.questions.forEach((after, i) => {
      const before = exam.questions[i];
      expect(after.options[after.correctIndex]).toBe(before.options[before.correctIndex]);
      expect(after.options.slice().sort()).toEqual(before.options.slice().sort());
      expect(after.explanation).toBe(before.explanation);
      expect(after.prompt).toBe(before.prompt);
    });
  });

  it('nunca troca questões sensíveis à ordem ("All of the above")', () => {
    const skewedIndexes = [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 2, 3];
    const exam = makeExam(
      'synthetic-guarded',
      skewedIndexes.map((ci, i) =>
        i < 6
          ? makeQuestion(`gq-${i}`, ci, {
              options: [`right-gq-${i}`, 'All of the above', `other-gq-${i}-a`, `other-gq-${i}-b`],
            })
          : makeQuestion(`gq-${i}`, ci),
      ),
    );
    const [result] = rebalanceMockExamAnswers([exam]);
    for (let i = 0; i < 6; i++) {
      expect(result.questions[i].correctIndex).toBe(1);
      expect(result.questions[i].options).toEqual(exam.questions[i].options);
    }
    // As duas questões B livres trocam para letras deficitárias.
    expect(distributionOf(result.questions)[1]).toBe(6);
  });

  it('nunca troca questões com texto correto duplicado nem com opções ≠ 4', () => {
    const dup = makeQuestion('dup-0', 1, { options: ['alpha', 'same text', 'same text', 'omega'] });
    const three = makeQuestion('three-0', 1, { options: ['alpha', 'beta', 'gamma'] });
    const exam = makeExam('synthetic-dup', [
      dup,
      three,
      makeQuestion('n-0', 1),
      makeQuestion('n-1', 1),
      makeQuestion('n-2', 1),
      makeQuestion('n-3', 1),
      makeQuestion('n-4', 0),
      makeQuestion('n-5', 0),
      makeQuestion('n-6', 0),
      makeQuestion('n-7', 2),
      makeQuestion('n-8', 2),
      makeQuestion('n-9', 3),
    ]);
    const [result] = rebalanceMockExamAnswers([exam]);
    expect(result.questions[0]).toEqual(exam.questions[0]);
    expect(result.questions[1]).toEqual(exam.questions[1]);
  });

  it('é idempotente: rebalancear exame já balanceado não altera nada', () => {
    const skewedIndexes = [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 2, 3];
    const exam = makeExam(
      'synthetic-idempotent',
      skewedIndexes.map((ci, i) => makeQuestion(`iq-${i}`, ci)),
    );
    const [once] = rebalanceMockExamAnswers([exam]);
    const [twice] = rebalanceMockExamAnswers([once]);
    expect(twice.questions.map((q) => q.correctIndex)).toEqual(once.questions.map((q) => q.correctIndex));
    expect(twice.questions.map((q) => q.options)).toEqual(once.questions.map((q) => q.options));
  });

  it('tolera exame sem questões', () => {
    const [result] = rebalanceMockExamAnswers([makeExam('synthetic-empty', [])]);
    expect(result.questions).toEqual([]);
  });
});
