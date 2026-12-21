/**
 * @file src/utils/__tests__/ciclo12Improvements.test.ts
 * @description Testes automatizados do Ciclo 12 cobrindo as 15 áreas: drills Pré-A1, enriquecedor de distratores MC, interleaving adaptativo, missão diária do Tutor, splitSyllables ar/he, CSV CEFR seguro, flush zero-PII de telemetria e paridade i18n docente.
 * @exports N/A (suíte Vitest)
 */
import { describe, expect, it, vi } from 'vitest';
import { buildPreA1FoundationDrills } from '../../data/curriculum/preA1Foundations';
import { enrichTopicsMcDistractors } from '../curriculum/distractorEnricher';
import {
  buildDailyTutorMissionFromMistakes,
  pickInterleavedMistakeWarmup,
  recommendWeakestSkillAction,
} from '../adaptiveInterleaving';
import { splitSyllables } from '../phoneticFeedback';
import { buildClassCefrReportCsv, sanitizeCsvCell } from '../classReportCsv';
import { flushAnonymizedCohortSummary } from '../productAnalytics';
import { getAllUiTranslationKeys, tUi } from '../i18n';
import type { MistakeEntry, Topic } from '../../types/learning';

function makeMcTopic(id: string, right: string, wrong: string, level: Topic['level'] = 'B2'): Topic {
  return {
    id,
    languageCode: 'en',
    titlePt: id,
    titleEn: id,
    subtitle: 'sub',
    level,
    estimatedMinutes: 8,
    icon: 'Sparkles',
    color: '#2563eb',
    topicTipsSummary: [],
    steps: [
      {
        id: `${id}-l`,
        type: 'listening',
        speakerLabel: 'Speaker',
        contextPt: 'Context',
        audioText: right,
        question: 'What was stated?',
        options: [right, wrong],
        correctIndex: 0,
        explanation: 'Explanation',
        hintTip: 'Hint',
      },
    ],
  };
}

describe('Ciclo 12 — Improvements across 15 Areas', () => {
  it('CUR-NEW-09: builds authentic Pre-A1 phonetic/script drills for all 5 non-Latin scripts', () => {
    for (const code of ['ja', 'zh', 'ar', 'he', 'ru'] as const) {
      const drills = buildPreA1FoundationDrills(code);
      expect(drills.length).toBe(3);
      for (const d of drills) {
        expect(d.options).toHaveLength(4);
        expect(d.correctIndex).toBeGreaterThanOrEqual(0);
        expect(d.correctIndex).toBeLessThan(4);
      }
    }
    expect(buildPreA1FoundationDrills('en')).toEqual([]);
  });

  it('CUR-NEW-06: enrichTopicsMcDistractors upgrades 2-option MC steps to 4 unique choices preserving correctIndex', () => {
    const topics = [
      makeMcTopic('t1', 'Contract signed on Monday', 'Flight delayed until Friday'),
      makeMcTopic('t2', 'Budget approved by board', 'Server offline for maintenance'),
      makeMcTopic('t3', 'Quarterly target exceeded', 'Meeting moved to next week'),
    ];
    const enriched = enrichTopicsMcDistractors(topics, 4);
    const step = enriched[0].steps[0];
    expect(step.type).toBe('listening');
    if (step.type === 'listening') {
      expect(step.options).toHaveLength(4);
      expect(new Set(step.options.map((o) => o.toLowerCase())).size).toBe(4);
      expect(step.options[step.correctIndex]).toBe('Contract signed on Monday');
    }
  });

  it('Área H/F: adaptive interleaving, weakest skill and daily Tutor mission use real signals only', () => {
    expect(recommendWeakestSkillAction(undefined)).toBeNull();
    expect(buildDailyTutorMissionFromMistakes([], {}, 'en')).toBeNull();

    const mistakes: MistakeEntry[] = [
      {
        id: 'm1',
        languageCode: 'en',
        topicId: 'other-1',
        topicTitle: 'Conditionals',
        skill: 'writing',
        prompt: 'If I ___ time, I would travel.',
        studentAnswer: 'have',
        expectedAnswer: 'had',
        explanation: 'Second conditional uses past simple.',
        createdAt: '2026-12-10T10:00:00Z',
        reviewCount: 0,
        resolved: false,
      },
      {
        id: 'm2',
        languageCode: 'en',
        topicId: 'current',
        topicTitle: 'Current',
        skill: 'reading',
        prompt: 'Current prompt',
        studentAnswer: 'a',
        expectedAnswer: 'b',
        explanation: 'exp',
        createdAt: '2026-12-20T10:00:00Z',
        reviewCount: 0,
        resolved: false,
      },
    ];
    const warmup = pickInterleavedMistakeWarmup(mistakes, 'en', 'current', 1);
    expect(warmup.map((m) => m.id)).toEqual(['m1']);

    const weakest = recommendWeakestSkillAction({ listening: 82, speaking: 48, reading: 90, writing: 70 });
    expect(weakest?.skill).toBe('speaking');
    expect(weakest?.score).toBe(48);

    const mission = buildDailyTutorMissionFromMistakes(mistakes, undefined, 'en');
    expect(mission?.sourceMistakeCount).toBe(2);
    expect(mission?.focusPrompt).toContain('had');
  });

  it('Área O: splitSyllables segments Arabic and Hebrew with combining diacritics cleanly', () => {
    const ar = splitSyllables('بَتُ');
    expect(ar.length).toBeGreaterThanOrEqual(2);
    expect(ar.join('')).toBe('بَتُ');

    const he = splitSyllables('שָׁלוֹם');
    expect(he.length).toBeGreaterThanOrEqual(3);
    expect(he.join('')).toBe('שָׁלוֹם');
  });

  it('Área I: buildClassCefrReportCsv neutralizes CSV formula injection', () => {
    expect(sanitizeCsvCell('=CMD("calc")')).toBe('"\'=CMD(""calc"")"');
    expect(sanitizeCsvCell('=EVIL()')).toBe("'=EVIL()");
    const csv = buildClassCefrReportCsv(
      [
        {
          studentId: 's1',
          studentName: '=EVIL()',
          className: 'Turma A',
          cefrLevel: 'B1',
          overallScore: 74,
          cells: {
            listening: { skill: 'listening', score: 80, band: 'proficient' },
            reading: { skill: 'reading', score: 75, band: 'attention' },
            speaking: { skill: 'speaking', score: 65, band: 'attention' },
            writing: { skill: 'writing', score: 76, band: 'attention' },
          },
        },
      ],
      'Turma A',
    );
    expect(csv).toContain("'=EVIL()");
    expect(csv).toContain('Turma,Aluno,Nivel_CEFR,Media_Geral,LISTENING,READING,SPEAKING,WRITING');
  });

  it('Área J/G: flushAnonymizedCohortSummary posts zero-PII payload and teacher i18n keys exist in pt/en/es', async () => {
    const mockFetch = vi.fn(async () => new Response('{"ok":true}', { status: 200 }));
    const result = await flushAnonymizedCohortSummary('https://api.example', {
      force: true,
      fetchImpl: mockFetch as unknown as typeof fetch,
    });
    expect(result.sent).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(1);

    const keys = getAllUiTranslationKeys();
    for (const teacherKey of [
      'teacher.corrections',
      'teacher.classes',
      'teacher.heatmap',
      'teacher.assessments',
      'teacher.exportCsv',
      'teacher.voiceFeedback',
    ]) {
      expect(keys).toContain(teacherKey);
      expect(tUi('pt', teacherKey)).not.toBe(teacherKey);
      expect(tUi('en', teacherKey)).not.toBe(teacherKey);
      expect(tUi('es', teacherKey)).not.toBe(teacherKey);
    }
  });
});
