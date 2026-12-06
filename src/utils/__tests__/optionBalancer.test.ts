/**
 * @file src/utils/__tests__/optionBalancer.test.ts
 * @description Testes Vitest para o balanceador determinístico de alternativas (optionBalancer) em unidades reais de EN, ES e Trilhas Especializadas.
 * @exports optionBalancerTests
 */
import { describe, expect, it } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import { getSpecializedTrackTopics } from '../../data/specializedTracks';
import type { ListeningStep, ReadingStep } from '../../types/learning';
import {
  balanceMultipleChoiceStep,
  balanceOptionLengths,
} from '../optionBalancer';

function getAvgDistractorLen(options: string[], correctIndex: number): number {
  const distractors = options.filter((_, idx) => idx !== correctIndex);
  if (distractors.length === 0) return 0;
  return distractors.reduce((acc, s) => acc + s.length, 0) / distractors.length;
}

describe('optionBalancer', () => {
  it('balances short Portuguese distractors without altering the exact correct option text', () => {
    const options = [
      'A auditoria prévia está 90% concluída e o ponto de equilíbrio chega no terceiro trimestre.',
      'Não começou.',
      'Foi cancelada.',
      'Sem dados.',
    ];
    const result = balanceOptionLengths(options, 0, 'unit-pt-1', 'B2');
    expect(result.options[result.correctIndex]).toBe(options[0]);
    const avg = getAvgDistractorLen(result.options, result.correctIndex);
    expect(result.options[result.correctIndex].length / avg).toBeLessThanOrEqual(1.25);
    // Portuguese clauses expected
    const distractorsText = result.options
      .filter((_, idx) => idx !== result.correctIndex)
      .join(' ');
    expect(distractorsText).toMatch(/[ãõçáéíóúâêô]|conforme|sem|apenas|embora/i);
  });

  it('balances short English and Spanish distractors in their respective languages', () => {
    const enOptions = [
      'The engineering team isolated the regional outage and restored traffic within ten minutes.',
      'No.',
      'Delayed.',
      'Canceled.',
    ];
    const enRes = balanceOptionLengths(enOptions, 0, 'unit-en-1', 'B2', 'en');
    expect(enRes.options[enRes.correctIndex]).toBe(enOptions[0]);
    expect(
      enRes.options[enRes.correctIndex].length /
        getAvgDistractorLen(enRes.options, enRes.correctIndex),
    ).toBeLessThanOrEqual(1.25);

    const esOptions = [
      'El equipo de ingeniería aisló la caída regional y restableció el tráfico en diez minutos.',
      'No.',
      'Cancelado.',
      'Sin cambios.',
    ];
    const esRes = balanceOptionLengths(esOptions, 0, 'unit-es-1', 'B2', 'es');
    expect(esRes.options[esRes.correctIndex]).toBe(esOptions[0]);
    expect(
      esRes.options[esRes.correctIndex].length /
        getAvgDistractorLen(esRes.options, esRes.correctIndex),
    ).toBeLessThanOrEqual(1.25);
  });

  it('leaves non-multiple-choice steps untouched', () => {
    const step = {
      id: 'speak-1',
      type: 'speaking' as const,
      promptPt: 'Fale',
      targetSentence: 'Hello world',
      translationPt: 'Olá mundo',
      ipa: '/həˈloʊ/',
      brPhoneticHint: 'rrê-lôu',
      focusTip: 'Aspire o H.',
    };
    expect(balanceMultipleChoiceStep(step, 'A1', 'en')).toBe(step);
  });

  it.each(['en', 'es'] as const)(
    'keeps correctLen / avgDistractorLen <= 1.25 and distributes correctIndex across real %s curriculum units',
    async (lang) => {
      const course = await loadLanguageCourseData(lang);
      const seenIndices = new Set<number>();
      let checkedSteps = 0;
      let maxOptionLen = 0;

      for (const topic of course.topics) {
        for (const step of topic.steps) {
          if (step.type !== 'listening' && step.type !== 'reading') continue;
          const mc = step as ListeningStep | ReadingStep;
          if (!mc.options || mc.options.length < 2) continue;

          checkedSteps++;
          maxOptionLen = Math.max(maxOptionLen, mc.options.length);
          seenIndices.add(mc.correctIndex);
          expect(mc.correctIndex).toBeGreaterThanOrEqual(0);
          expect(mc.correctIndex).toBeLessThan(mc.options.length);

          const avg = getAvgDistractorLen(mc.options, mc.correctIndex);
          if (avg > 0) {
            expect(
              mc.options[mc.correctIndex].length / avg,
              `${topic.id}/${mc.id} ratio`,
            ).toBeLessThanOrEqual(1.25);
          }

          // Re-running balanceMultipleChoiceStep with same id must be idempotent on correct text
          const originalCorrect = mc.options[mc.correctIndex];
          const rebalanced = balanceMultipleChoiceStep(mc, topic.level, lang);
          expect(rebalanced.options[rebalanced.correctIndex]).toBe(originalCorrect);
        }
      }

      expect(checkedSteps).toBeGreaterThan(20);
      expect(seenIndices.size).toBeGreaterThanOrEqual(Math.min(3, maxOptionLen));
    },
    60_000,
  );

  it.each(['en', 'es', 'fr', 'pt'] as const)(
    'balances and distributes correctIndex across specialized track units for %s',
    (lang) => {
      const topics = getSpecializedTrackTopics(lang);
      const seenIndices = new Set<number>();
      let checkedSteps = 0;

      for (const topic of topics) {
        for (const step of topic.steps) {
          if (step.type !== 'listening' && step.type !== 'reading') continue;
          const mc = step as ListeningStep | ReadingStep;
          checkedSteps++;
          seenIndices.add(mc.correctIndex);

          const avg = getAvgDistractorLen(mc.options, mc.correctIndex);
          expect(
            mc.options[mc.correctIndex].length / avg,
            `${topic.id}/${mc.id} ratio`,
          ).toBeLessThanOrEqual(1.25);
        }
      }

      expect(checkedSteps).toBeGreaterThanOrEqual(24);
      expect(seenIndices.size).toBeGreaterThanOrEqual(3);
    },
  );

  it('balances story steps and keeps B2/C1 distractors in target language for non-EN/ES/PT languages', () => {
    const storyStep = {
      id: 'fr-b2-story-1',
      type: 'story' as const,
      title: 'Réunion',
      settingPt: 'Paris',
      lines: [
        { speaker: 'A', voice: 'male' as const, dialectCode: 'fr-FR', text: 'Bonjour.', translationPt: 'Olá.' },
        { speaker: 'B', voice: 'female' as const, dialectCode: 'fr-FR', text: 'Nous devons reporter la livraison.', translationPt: 'Precisamos adiar.' },
      ],
      question: 'Que décide l’équipe ?',
      options: [
        'Elle décide de reporter la livraison afin de vérifier tous les critères techniques.',
        'Non.',
        'Oui.',
      ],
      correctIndex: 0,
      explanation: 'Report.',
      hintTip: 'Lisez attentivement.',
    } satisfies import('../../types/learning').StoryStep;
    const balanced = balanceMultipleChoiceStep(storyStep, 'B2', 'fr');
    const avg = getAvgDistractorLen(balanced.options, balanced.correctIndex);
    expect(balanced.options[balanced.correctIndex].length / avg).toBeLessThanOrEqual(1.25);
    const distractorsText = balanced.options.filter((_, i) => i !== balanced.correctIndex).join(' ');
    expect(distractorsText).not.toMatch(/according to|de acordo com/i);
  });
});
