/**
 * @file src/utils/__tests__/curriculumBaseline.test.ts
 * @description F0 — Baseline congelado do currículo de inglês: registra no console as métricas atuais (cards, novos por nível, reciclagem, texto e pré-requisitos) para diff consciente, sem falhar por variação editorial.
 */
import { describe, expect, it } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import { auditLanguage } from '../curriculum/contentAudit';

describe('F0 — baseline de auditoria (EN)', () => {
  it('documenta as métricas atuais sem bloquear mudanças editoriais', async () => {
    const bundle = await loadLanguageCourseData('en');
    const report = auditLanguage('en', bundle.topics, bundle.vocab, bundle.diagnostics);

    console.info(
      '[curriculum-baseline]',
      JSON.stringify(
        {
          topics: report.topicCount,
          vocabCards: report.vocabCards,
          uniqueWords: report.uniqueWords,
          crossTopicRepeatedCards: report.crossTopicRepeatedCards,
          newCards: report.newCards,
          duplicatedNewRate: report.duplicatedNewRate,
          maxNewPerUnit: report.maxNewPerUnit,
          prerequisiteCoverage: report.prerequisiteCoverage,
          moduleCount: report.moduleCount,
          readingP50: Object.fromEntries(
            Object.entries(report.textLengths).map(([level, values]) => [
              level,
              values.reading.p50,
            ]),
          ),
          ptHeuristicB2C1: `${report.ptHeuristicB2C1Steps}/${report.b2c1Steps}`,
        },
        null,
        2,
      ),
    );

    expect(report.topicCount).toBe(bundle.topics.length);
    expect(report.topicCount).toBeGreaterThanOrEqual(140);
    expect(report.vocabCards).toBeGreaterThan(0);
    expect(report.moduleCount).toBe(bundle.modules?.length ?? report.moduleCount);
    expect(report.moduleCount).toBeGreaterThanOrEqual(25);
    expect(report.stepTypeCounts.tip).toBeGreaterThan(0);
  }, 120000);
});
