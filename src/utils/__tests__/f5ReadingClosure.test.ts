/**
 * @file src/utils/__tests__/f5ReadingClosure.test.ts
 * @description F5 §10.5 — Validação de fechamento integral de leitura: `countWords` CJK, `mergeA1A2Reading` + `extensive_reading` e `reading.p50` dentro de `TEXT_PROFILE` por nível CEFR.
 * @exports (testes)
 */
import { describe, expect, it } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import { auditLanguage, evaluateCurriculumAudit } from '../curriculum/contentAudit';
import { countWords } from '../curriculum/text';
import { TEXT_PROFILE } from '../curriculum/textProfile';
import type { CEFRLevel, LanguageCode } from '../../types/learning';

describe('F5 §10.5 — Fechamento Integral de Leitura por CEFR', () => {
  it('countWords mede prosa CJK não-espaçada sem alterar contagem de textos tokenizados', () => {
    const unspacedJa = '朝ごはんを食べてから駅まで歩きました。電車に乗って会社へ行きます。';
    expect(countWords(unspacedJa)).toBeGreaterThanOrEqual(12);

    const spacedJa = '朝 ごはん を 食べ て から 駅 まで 歩き まし た 。';
    expect(countWords(spacedJa)).toBe(12);
  });

  it.each(['en', 'pt', 'ja', 'ar', 'nb'] as LanguageCode[])(
    '%s atinge readingProfileOk em todas as 150 unidades e p50 dentro de TEXT_PROFILE em A1–C1',
    async (lang) => {
      const bundle = await loadLanguageCourseData(lang);
      const report = auditLanguage(lang, bundle.topics, bundle.vocab, bundle.diagnostics);
      const thresholds = evaluateCurriculumAudit([report], {
        enforcePrerequisites: true,
        enforceExamples: true,
      });
      expect(thresholds.failures).toEqual([]);

      for (const level of ['A1', 'A2', 'B1', 'B2', 'C1'] as CEFRLevel[]) {
        const p50 = report.textLengths[level].reading.p50;
        const range = TEXT_PROFILE[level].reading;
        expect(p50, `${lang}:${level}`).toBeGreaterThanOrEqual(range.min);
        expect(p50, `${lang}:${level}`).toBeLessThanOrEqual(range.max);
      }
      for (const topic of bundle.topics) {
        expect(topic.textProfile?.readingProfileOk, topic.id).toBe(true);
      }
    },
    30_000,
  );
});
