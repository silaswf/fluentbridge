/**
 * @file src/utils/__tests__/errorTaxonomy.test.ts
 * @description F8.1 — Testes da taxonomia conservadora de erros: 10 KNOWN_PITFALLS, paráfrases -> unknown, proibição estrita de `pronunciation` sem evidência acústica/fonética.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import {
  KNOWN_PITFALLS,
  classifyError,
  getRecurringErrorTags,
} from '../tutor/errorTaxonomy';
import type { MistakeEntry } from '../../types/learning';

describe('F8.1 — Taxonomia Conservadora de Erros', () => {
  it('preserva todas as 10 regras históricas em KNOWN_PITFALLS', () => {
    expect(KNOWN_PITFALLS.length).toBe(10);
  });

  it('retorna unknown para paráfrases válidas com sentido equivalente (não inventa erro)', () => {
    expect(
      classifyError(
        'I want to get one ticket.',
        'I would like to buy a ticket.',
        'en',
      ),
    ).toEqual(['register']); // nota: "I want" dispara regra de cortesia register, não vocabulary/word_order

    expect(
      classifyError(
        "I'd love to purchase a ticket.",
        'I would like to buy a ticket.',
        'en',
      ),
    ).toEqual(['unknown']);
  });

  it('NUNCA diagnostica pronunciation a partir de texto escrito ou transcrição STT isolada', () => {
    expect(
      classifyError('I tink dis is good', 'I think this is good', 'en'),
    ).not.toContain('pronunciation');

    expect(
      classifyError(
        'I tink dis is good',
        'I think this is good',
        'en',
        { source: 'stt_only', sttTranscript: 'I tink dis is good', confidence: 0.95 },
      ),
    ).not.toContain('pronunciation');
  });

  it('emite pronunciation SOMENTE quando há evidência acústica/fonética validada abaixo do limiar', () => {
    const tags = classifyError('thought', 'thought', 'en', {
      source: 'acoustic',
      phoneticScore: 0.42,
      confidence: 0.88,
      sttTranscript: 'thought',
    });
    expect(tags).toContain('pronunciation');
  });

  it('detecta preposição/artigo/ortografia apenas com evidência inequívoca e tolera mistakeBank vazio', () => {
    expect(classifyError('It depends of you', 'It depends on you', 'en')).toContain(
      'preposition',
    );
    expect(classifyError('I bought an car', 'I bought a car', 'en')).toContain(
      'article',
    );
    expect(classifyError('I need informaton today', 'I need information today', 'en')).toContain(
      'spelling',
    );
    expect(getRecurringErrorTags([], 'en')).toEqual([]);
    expect(getRecurringErrorTags(undefined, 'ja')).toEqual([]);

    const bank: MistakeEntry[] = [
      {
        id: '1',
        languageCode: 'en',
        topicId: 't1',
        topicTitle: 'T1',
        skill: 'writing',
        prompt: 'p',
        studentAnswer: 'a',
        expectedAnswer: 'b',
        explanation: 'e',
        createdAt: '2026-12-06',
        reviewCount: 0,
        errorTag: 'preposition',
      },
      {
        id: '2',
        languageCode: 'en',
        topicId: 't2',
        topicTitle: 'T2',
        skill: 'writing',
        prompt: 'p2',
        studentAnswer: 'a2',
        expectedAnswer: 'b2',
        explanation: 'e2',
        createdAt: '2026-12-06',
        reviewCount: 0,
        errorTag: 'preposition',
      },
      {
        id: '3',
        languageCode: 'en',
        topicId: 't3',
        topicTitle: 'T3',
        skill: 'writing',
        prompt: 'p3',
        studentAnswer: 'a3',
        expectedAnswer: 'b3',
        explanation: 'e3',
        createdAt: '2026-12-06',
        reviewCount: 0,
        errorTag: 'unknown',
      },
    ];
    expect(getRecurringErrorTags(bank, 'en')).toEqual([
      { tag: 'preposition', count: 2 },
    ]);
  });
});
