/**
 * @file src/utils/__tests__/tutorPromptBuilder.test.ts
 * @description F8.3 — Testes do Prompt Builder pedagógico: uso natural ao longo da missão, fallbacks para dados ausentes, imersão (incl. PT invertida) e limite de 1 erro/turno.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import {
  buildTutorPrompt,
  buildTutorSystemInstruction,
} from '../tutor/tutorPromptBuilder';
import { AI_TUTOR_SCENARIOS } from '../../data/tutorScenarios';

describe('F8.3 — Prompt Builder Natural & Resiliente', () => {
  const sampleScenario = AI_TUTOR_SCENARIOS[0];

  it('inclui contexto da unidade, modelo do aluno e incentivo natural sem cota rígida por turno', () => {
    const sys = buildTutorSystemInstruction({
      languageCode: 'en',
      level: 'B1',
      scenario: sampleScenario,
      learner: { weakWords: [], recentMistakes: [], mastery: {} },
      turn: 1,
      immersion: false,
    });
    expect(sys).toMatch(/~3 target words over the whole conversation/i);
    expect(sys).toMatch(/at most ONE confirmed error per turn/i);
    expect(sys).toMatch(/Do NOT diagnose pronunciation from written text or raw STT alone/i);

    const prompt = buildTutorPrompt({
      languageCode: 'en',
      level: 'B1',
      scenario: sampleScenario,
      unit: {
        id: 'en-b1-1',
        titlePt: 'Aeroporto Internacional',
        canDoPt: 'Fazer check-in e despachar bagagem',
        targetWords: ['boarding pass', 'luggage', 'gate'],
        grammarFocus: ['Would like vs Want'],
      },
      learner: {
        weakWords: ['luggage'],
        recentMistakes: [
          { errorTag: 'agreement', expected: 'luggage', actual: 'luggages' },
        ],
        recurringTags: [{ tag: 'agreement', count: 3 }],
        mastery: { 'en-b1-1': 0.6 },
      },
      turn: 2,
      immersion: false,
    });
    expect(prompt).toContain('boarding pass, luggage, gate');
    expect(prompt).toContain('Would like vs Want');
    expect(prompt).toContain('agreement (3x)');
  });

  it('tolera canDoPt, grammarFocus, targetWords e mistakeBank ausentes sem inventar regras', () => {
    const prompt = buildTutorPrompt({
      languageCode: 'ja',
      level: 'A1',
      scenario: sampleScenario,
      unit: {
        id: 'ja-a1-1',
        titlePt: 'Saudações',
        targetWords: [],
      },
      learner: {
        weakWords: [],
        recentMistakes: [],
        mastery: {},
      },
      turn: 1,
      immersion: false,
    });
    expect(prompt).toContain('Mission Objective: Saudações');
    expect(prompt).not.toContain('Target Vocabulary');
    expect(prompt).not.toContain('Grammar Focus');
    expect(prompt).not.toContain('[LEARNER MODEL]');
  });

  it('respeita regra de imersão (B2/C1 100% idioma-alvo e PT A1-B1 com andaime em inglês)', () => {
    const sysB2 = buildTutorSystemInstruction({
      languageCode: 'fr',
      level: 'B2',
      scenario: sampleScenario,
      learner: { weakWords: [], recentMistakes: [], mastery: {} },
      turn: 1,
      immersion: true,
    });
    expect(sysB2).toContain('IMMERSION RULE (STRICT)');
    expect(sysB2).toContain('100% in French');

    const sysPtA2 = buildTutorSystemInstruction({
      languageCode: 'pt',
      level: 'A2',
      scenario: sampleScenario,
      learner: { weakWords: [], recentMistakes: [], mastery: {} },
      turn: 1,
      immersion: false,
    });
    expect(sysPtA2).toContain('pedagogical feedback in English');
  });
});
