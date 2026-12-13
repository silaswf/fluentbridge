/**
 * @file src/utils/__tests__/curriculumAudit.test.ts
 * @description F0 — Testes das métricas de auditoria (duplicação, teto, pré-requisitos) e dos thresholds bloqueantes das fases F0–F2.
 */
import { describe, expect, it } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import type { CEFRLevel, Topic, VocabCard } from '../../types/learning';
import {
  auditLanguage,
  evaluateCurriculumAudit,
  percentile,
} from '../curriculum/contentAudit';

function topic(id: string, titlePt: string, level: CEFRLevel = 'A1'): Topic {
  return {
    id,
    languageCode: 'en',
    titlePt,
    titleEn: titlePt,
    subtitle: titlePt,
    level,
    estimatedMinutes: 10,
    icon: 'Sparkles',
    color: 'blue',
    conceptKey: `key_${id}`,
    prerequisiteConcepts: id === 't1' ? [] : ['key_t1'],
    moduleTitlePt: `Módulo 1 · Teste`,
    topicTipsSummary: [],
    steps: [],
  };
}

function card(id: string, topicId: string, word: string, recycled = false): VocabCard {
  return {
    id,
    topicId,
    languageCode: 'en',
    word,
    translation: `pt-${word}`,
    ipa: '',
    exampleEn: `I use ${word} every day.`,
    examplePt: `Eu uso ${word} todo dia.`,
    category: 'geral',
    strength: 'weak',
    reviewCount: 0,
    isRecycled: recycled,
    recycledFromTitle: recycled ? 'Base' : undefined,
  };
}

describe('F0 — contentAudit', () => {
  it('reconhece dono único, marca reciclagem e zera taxa de novos duplicados', () => {
    const topics = [topic('t1', 'Base'), topic('t2', 'Revisão')];
    const vocab = [
      card('c1', 't1', 'hello', false),
      card('c2', 't2', 'hello', true),
      card('c3', 't2', 'world', false),
    ];
    const report = auditLanguage('en', topics, vocab);
    expect(report.crossTopicRepeatedCards).toBe(1);
    expect(report.unmarkedRecycledCards).toBe(0);
    expect(report.duplicatedNewRate).toBe(0);
    expect(report.unitsOverCap).toBe(0);
    expect(report.unitsBelowThreeCards).toBe(2);
    expect(report.conceptKeyCoverage).toBe(1);
    expect(report.prerequisiteCoverage).toBe(0.5);
  });

  it('acusa repetição não marcada', () => {
    const topics = [topic('t1', 'Base'), topic('t2', 'Revisão')];
    const vocab = [
      card('c1', 't1', 'hello', false),
      card('c2', 't2', 'hello', false),
    ];
    const report = auditLanguage('en', topics, vocab);
    expect(report.unmarkedRecycledCards).toBe(1);
    const thresholds = evaluateCurriculumAudit([report]);
    expect(thresholds.ok).toBe(false);
    expect(thresholds.failures.some((failure) => failure.metric === 'unmarkedRecycledCards')).toBe(
      true,
    );
  });

  it('calcula percentis de texto', () => {
    expect(percentile([1, 2, 3, 4, 5], 50)).toBe(3);
    expect(percentile([1, 2, 3, 4, 5], 90)).toBe(5);
    expect(percentile([], 50)).toBe(0);
  });

  it('inglês real passa nos thresholds de F0–F2', async () => {
    const bundle = await loadLanguageCourseData('en');
    const report = auditLanguage('en', bundle.topics, bundle.vocab, bundle.diagnostics);
    const thresholds = evaluateCurriculumAudit([report], {
      enforcePrerequisites: true,
      enforceExamples: true,
    });
    expect(thresholds.failures).toEqual([]);
    expect(report.topicCount).toBe(bundle.topics.length);
    expect(report.topicCount).toBeGreaterThanOrEqual(140);
    expect(report.unmarkedRecycledCards).toBe(0);
    expect(report.duplicatedNewRate).toBe(0);
    expect(report.prerequisiteCoverage).toBeGreaterThanOrEqual(0.95);
    expect(report.textLengths.A1.reading.count).toBeGreaterThan(0);
  }, 120000);
});
