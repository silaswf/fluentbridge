/**
 * @file src/utils/__tests__/paraphrase.test.ts
 * @description F7 — suporte estrutural ao tipo ParaphraseStep (Etapa 1).
 */
import { describe, it, expect } from 'vitest';
import { collectPracticedSkills } from '../../components/steps/lessonCheckUtils';
import { evaluateParaphraseAnswer } from '../../components/steps/ParaphraseStepView';
import { extractPedagogicalTexts } from '../curriculum/text';
import type { ParaphraseStep, Topic } from '../../types/learning';

describe('ParaphraseStep', () => {
  it('collectPracticedSkills registra writing para paraphrase', () => {
    const step: ParaphraseStep = {
      id: 'p1',
      type: 'paraphrase',
      promptPt: 'Reescreva',
      sourceSentence: 'The cat is on the mat.',
      targetMeaning: 'gato no tapete',
      acceptedKeywords: ['cat', 'mat'],
      modelAnswer: 'The cat sits on the mat.',
      explanation: 'ok',
    };
    expect(collectPracticedSkills([step])).toContain('writing');
  });
  it('tipo é válido no union LessonStep', () => {
    const step: ParaphraseStep = {
      id: 'p2',
      type: 'paraphrase',
      promptPt: 'Reescreva',
      sourceSentence: 'Hello.',
      targetMeaning: 'olá',
      acceptedKeywords: [],
      modelAnswer: 'Hi.',
      explanation: 'ok',
    };
    expect(step.type).toBe('paraphrase');
  });

  it('evaluateParaphraseAnswer bloqueia cópia exata/vazia e aprova paráfrase válida', () => {
    const step: ParaphraseStep = {
      id: 'p3',
      type: 'paraphrase',
      promptPt: 'Reescreva com outras palavras',
      sourceSentence: 'The cat is sleeping on the sofa.',
      targetMeaning: 'O gato está dormindo no sofá.',
      acceptedKeywords: ['cat', 'sofa'],
      modelAnswer: 'The cat naps on the couch.',
      explanation: 'ok',
    };
    expect(evaluateParaphraseAnswer('', step).valid).toBe(false);
    expect(evaluateParaphraseAnswer('The cat is sleeping on the sofa.', step).valid).toBe(false);
    expect(evaluateParaphraseAnswer('A cat rests on the sofa.', step).valid).toBe(true);
  });

  it('extractPedagogicalTexts inclui campos de paraphrase', () => {
    const step: ParaphraseStep = {
      id: 'p4',
      type: 'paraphrase',
      promptPt: 'Rewrite the sentence',
      sourceSentence: 'They postponed the meeting.',
      targetMeaning: 'Delayed meeting',
      acceptedKeywords: ['meeting'],
      modelAnswer: 'The meeting was delayed.',
      explanation: 'Passive paraphrase.',
    };
    const texts = extractPedagogicalTexts({ id: 't1', level: 'B2', steps: [step] } as unknown as Topic);
    expect(texts.some((t) => t.field === 'promptPt')).toBe(true);
    expect(texts.some((t) => t.field === 'modelAnswer')).toBe(true);
  });
});