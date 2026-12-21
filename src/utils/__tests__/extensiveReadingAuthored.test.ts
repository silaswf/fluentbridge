/**
 * @file src/utils/__tests__/extensiveReadingAuthored.test.ts
 * @description F5 Onda A — verifica `extensive_reading` AUTORAL real (en/es B1–C1): perfil de comprimento, `wordCount` ±2%, `targetWords` verbatim, glossário=8, 4 questões (literal/inferência/vocab/propósito), idioma-alvo, merge no `courseLoader`.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import { EXTENSIVE_READING_EN } from '../../data/curriculum/extensiveReading/ext_en';
import { EXTENSIVE_READING_ES } from '../../data/curriculum/extensiveReading/ext_es';
import { EXTENSIVE_READING_BY_LANG } from '../../data/curriculum/extensiveReading';
import { countWords } from '../curriculum/text';
import { applyExtensiveReadingValidation, TEXT_PROFILE } from '../curriculum/textProfile';
import { mergeExtensiveReading } from '../curriculum/extensiveReadingMerge';
import type { CEFRLevel, Topic } from '../../types/learning';

const KINDS = ['literal', 'inference', 'vocab_in_context', 'purpose'] as const;

interface ExtensiveReadingQuestionEntry {
  kind?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface ExtensiveReadingEntry {
  level?: CEFRLevel;
  paragraphs: string[];
  wordCount: number;
  targetWords?: string[];
  glossary?: Array<{ word: string; translation: string }>;
  questions: ExtensiveReadingQuestionEntry[];
  source?: string;
}

function checkRegistry(name: string, registry: Record<string, ExtensiveReadingEntry>) {
  const keys = Object.keys(registry);
  expect(keys.length, `${name}: 90 unidades`).toBe(90);

  const perLevel: Record<string, number> = { B1: 0, B2: 0, C1: 0 };
  for (const [id, data] of Object.entries(registry)) {
    const level = data.level as CEFRLevel;
    perLevel[level] = (perLevel[level] ?? 0) + 1;
    expect(['B1', 'B2', 'C1'], `${name}:${id} nível`).toContain(level);

    // 3-5 parágrafos reais
    expect(Array.isArray(data.paragraphs)).toBe(true);
    expect(data.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(data.paragraphs.length).toBeLessThanOrEqual(5);
    for (const p of data.paragraphs) expect(typeof p === 'string' && p.trim().length > 0).toBe(true);

    // wordCount real ±2%
    const real = data.paragraphs.reduce((a: number, p: string) => a + countWords(p), 0);
    expect(Math.abs(data.wordCount - real)).toBeLessThanOrEqual(Math.max(1, real * 0.02));

    // perfil de comprimento
    const min = TEXT_PROFILE[level].reading.min;
    const max = TEXT_PROFILE[level].reading.max;
    expect(real, `${name}:${id} ${real} palavras`).toBeGreaterThanOrEqual(min);
    expect(real, `${name}:${id} ${real} palavras`).toBeLessThanOrEqual(max);

    // targetWords 5-8 verbatim
    const targetWords = data.targetWords ?? [];
    expect(Array.isArray(data.targetWords)).toBe(true);
    expect(targetWords.length).toBeGreaterThanOrEqual(5);
    expect(targetWords.length).toBeLessThanOrEqual(8);
    const haystack = data.paragraphs.join(' ').toLowerCase();
    for (const w of targetWords) expect(haystack.includes(String(w).toLowerCase()), `${name}:${id} target ${w}`).toBe(true);

    // glossário = 8
    const glossary = data.glossary ?? [];
    expect(Array.isArray(data.glossary)).toBe(true);
    expect(glossary.length).toBe(8);
    for (const g of glossary) {
      expect(typeof g.word === 'string' && g.word.trim().length > 0).toBe(true);
      expect(typeof g.translation === 'string' && g.translation.trim().length > 0).toBe(true);
    }

    // 4 questões ordenadas
    expect(data.questions.length).toBe(4);
    data.questions.forEach((q, i) => {
      expect(q.kind ?? KINDS[i]).toBe(KINDS[i]);
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(typeof q.prompt === 'string' && q.prompt.trim().length > 0).toBe(true);
      expect(typeof q.explanation === 'string' && q.explanation.trim().length > 0).toBe(true);
    });

    // fonte autoral
    expect(data.source).toBe('FluentBridge autoral');

    // validação oficial da plataforma
    const step = { id: `${id}-ext`, type: 'extensive_reading', ...data };
    expect(applyExtensiveReadingValidation({ id, level, steps: [step] } as unknown as Topic).ok, `${name}:${id} applyExtensiveReadingValidation`).toBe(true);
  }
  expect(perLevel.B1).toBe(30);
  expect(perLevel.B2).toBe(30);
  expect(perLevel.C1).toBe(30);
}

describe('F5 Onda A — extensive_reading autoral (en/es B1–C1)', () => {
  it('en: 90 passagens longas reais', () => checkRegistry('en', EXTENSIVE_READING_EN));
  it('es: 90 passagens longas reais', () => checkRegistry('es', EXTENSIVE_READING_ES));

  it('registro por idioma expõe en + es', () => {
    expect(Object.keys(EXTENSIVE_READING_BY_LANG)).toEqual(expect.arrayContaining(['en', 'es']));
    expect(Object.keys(EXTENSIVE_READING_BY_LANG.en!).length).toBe(90);
    expect(Object.keys(EXTENSIVE_READING_BY_LANG.es!).length).toBe(90);
  });

  it('mergeExtensiveReading é idempotente e insere passo autoral', () => {
    const topic = { id: Object.keys(EXTENSIVE_READING_EN)[0], level: 'B1', titlePt: 'x', titleEn: 'x', steps: [], languageCode: 'en' } as unknown as Topic;
    const once = mergeExtensiveReading('en', [topic], EXTENSIVE_READING_EN);
    const twice = mergeExtensiveReading('en', once, EXTENSIVE_READING_EN);
    expect(once[0].steps.filter((s) => s.type === 'extensive_reading').length).toBe(1);
    expect(twice[0].steps.filter((s) => s.type === 'extensive_reading').length).toBe(1);
    // sem registro: no-op
    expect(mergeExtensiveReading('fr', [topic], {}).length).toBe(1);
  });
});
