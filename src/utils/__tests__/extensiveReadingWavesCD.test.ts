/**
 * @file src/utils/__tests__/extensiveReadingWavesCD.test.ts
 * @description F5 Ondas C + D — `extensive_reading` autoral real: Onda C `ru`/`ja`/`zh`/`ar` e Onda D `nl`/`af`/`sv`/`tr`/`he`/`nb`/`da` (B1–C1). Perfil `TEXT_PROFILE.reading`, `wordCount` ±2%, `targetWords` verbatim, glossário=8, 4 questões ordenadas, idioma-alvo, `applyExtensiveReadingValidation`, `EXTENSIVE_READING_BY_LANG` com as Ondas A–D.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import { EXTENSIVE_READING_BY_LANG } from '../../data/curriculum/extensiveReading';
import { applyExtensiveReadingValidation, TEXT_PROFILE } from '../curriculum/textProfile';
import { countWords } from '../curriculum/text';
import type { CEFRLevel, LanguageCode, Topic } from '../../types/learning';

const WAVES_CD: LanguageCode[] = ['ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da'];
const KINDS = ['literal', 'inference', 'vocab_in_context', 'purpose'] as const;

describe('F5 Ondas C + D — extensive_reading autoral (11 idiomas B1–C1)', () => {
  for (const lang of WAVES_CD) {
    it(`${lang}: 90 unidades reais, perfil, wordCount, targetWords, glossário, 4 questões`, () => {
      const registry = EXTENSIVE_READING_BY_LANG[lang]!;
      const keys = Object.keys(registry);
      expect(keys.length, `${lang} 90`).toBe(90);
      const perLevel: Record<string, number> = { B1: 0, B2: 0, C1: 0 };

      for (const [id, data] of Object.entries(registry)) {
        const level = data.level as CEFRLevel;
        perLevel[level] += 1;
        expect(['B1', 'B2', 'C1']).toContain(level);
        expect(data.paragraphs.length).toBeGreaterThanOrEqual(3);
        expect(data.paragraphs.length).toBeLessThanOrEqual(5);

        const real = data.paragraphs.reduce((a: number, p: string) => a + countWords(p), 0);
        expect(Math.abs(data.wordCount - real)).toBeLessThanOrEqual(Math.max(1, real * 0.02));
        const min = TEXT_PROFILE[level].reading.min;
        const max = TEXT_PROFILE[level].reading.max;
        expect(real, `${lang}:${id} ${real}`).toBeGreaterThanOrEqual(min);
        expect(real, `${lang}:${id} ${real}`).toBeLessThanOrEqual(max);

        const haystack = data.paragraphs.join(' ').toLowerCase();
        const targetWords = data.targetWords ?? [];
        const glossary = data.glossary ?? [];
        expect(targetWords.length).toBeGreaterThanOrEqual(5);
        expect(targetWords.length).toBeLessThanOrEqual(8);
        for (const w of targetWords) expect(haystack.includes(String(w).toLowerCase()), `${lang}:${id} target ${w}`).toBe(true);

        expect(glossary.length).toBe(8);
        expect(data.questions.length).toBe(4);
        data.questions.forEach((q, i) => {
          expect(q.kind).toBe(KINDS[i]);
          expect(q.options.length).toBeGreaterThanOrEqual(3);
          expect(new Set(q.options).size).toBe(q.options.length);
          expect(q.options.some((o: string) => /^opcao-\d+$/i.test(o.trim()))).toBe(false);
          expect(q.correctIndex).toBeGreaterThanOrEqual(0);
          expect(q.correctIndex).toBeLessThan(q.options.length);
          expect(q.prompt.trim().length).toBeGreaterThan(0);
          expect(q.explanation.trim().length).toBeGreaterThan(0);
        });
        expect(data.source).toBe('FluentBridge autoral');

        const step = { id: `${id}-ext`, type: 'extensive_reading' as const, ...data };
        const result = applyExtensiveReadingValidation({ id, level, steps: [step] } as unknown as Topic);
        expect(result.ok, `${lang}:${id} ${result.violations.map((v) => v.message).join('; ')}`).toBe(true);
      }
      expect(perLevel.B1).toBe(30);
      expect(perLevel.B2).toBe(30);
      expect(perLevel.C1).toBe(30);
    });
  }

  it('registro expõe Ondas A–D completas (17 idiomas com autoral)', () => {
    const expected: LanguageCode[] = ['en', 'es', 'fr', 'it', 'de', 'pt', 'ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da'];
    for (const lang of expected) {
      expect(EXTENSIVE_READING_BY_LANG[lang], lang).toBeTruthy();
      expect(Object.keys(EXTENSIVE_READING_BY_LANG[lang]!).length, `${lang} 90`).toBe(90);
    }
  });
});
