/**
 * @file src/utils/__tests__/v16Cycle4AndRbac.test.ts
 * @description Testes unitários v16.0.0 cobrindo paridade 17/17 idiomas, motores do Ciclo 4 (Fases 13–15), observabilidade e diagnóstico OAuth.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import { getMultiAccentDialogues } from '../../data/multiAccentDialogues';
import type { Topic } from '../../types/learning';
import { createChainedOralSession } from '../chainedOralExamEngine';
import { buildCollocationsNotebook } from '../collocationsEngine';
import { alignIpaPhonemes } from '../ipaAlignmentEngine';
import { buildCurriculumGraph, getAdaptiveNextRecommendation } from '../knowledgeGraphEngine';
import { getL1InterferenceDrills } from '../l1InterferenceEngine';
import { generateMicroLesson } from '../microLessonEngine';
import { createTraceHeaders, generateCorrelationId } from '../observability';
import { getPragmaticContrastsByLanguage } from '../pragmaticRegisterEngine';
import { createRealtimeVoiceSession } from '../realtimeVoiceSession';
import { parseOAuthRedirectError } from '../supabaseAuth';
import { evaluateExamWritingWithCoach } from '../writingCoachEngine';

const ALL_17_LANGUAGES = LANGUAGE_COURSES_META.map((c) => c.code);

describe('v16.0.0 — Paridade 17 Idiomas, Ciclo 4 Fases 13–15 & Auth', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('guarantees 17/17 language parity across collocations, oral exam, writing coach, L1->L2, pragmatic register & multi-accent dialogues', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline-test')));
    expect(ALL_17_LANGUAGES).toHaveLength(17);

    for (const lang of ALL_17_LANGUAGES) {
      const collocations = buildCollocationsNotebook(lang, [], []);
      expect(collocations.length).toBeGreaterThanOrEqual(4);

      const oral = createChainedOralSession(lang, 'B1');
      expect(oral.turns[0].examinerPrompt.length).toBeGreaterThan(15);
      expect(oral.turns[0].examinerPrompt).not.toContain(`(${lang.toUpperCase()} -`);

      const l1Drills = getL1InterferenceDrills(lang);
      expect(l1Drills.length).toBeGreaterThanOrEqual(2);

      const pragmatic = getPragmaticContrastsByLanguage(lang);
      expect(pragmatic.length).toBeGreaterThanOrEqual(1);

      const dialogues = getMultiAccentDialogues(lang);
      expect(dialogues.length).toBeGreaterThanOrEqual(1);
      expect(dialogues[0].lines.length).toBeGreaterThanOrEqual(2);

      const writing = await evaluateExamWritingWithCoach({
        languageCode: lang,
        examTitle: 'Simulado Oficial',
        formatLabel: 'CEFR Essay',
        promptText: 'Discuss urban mobility.',
        studentText: 'Public transport reduces traffic and improves daily life in cities.',
      });
      expect(writing.c1RewriteExample.length).toBeGreaterThan(20);
    }
  });

  it('builds adaptive CEFR knowledge graph and recommends next unlocked unit', () => {
    const topics: Topic[] = [
      {
        id: 't-a1-1',
        languageCode: 'en',
        titlePt: 'Saudações',
        titleEn: 'Greetings',
        subtitle: 'A1',
        level: 'A1',
        estimatedMinutes: 8,
        icon: '👋',
        color: '#2563eb',
        topicTipsSummary: [],
        steps: [],
      },
      {
        id: 't-a1-2',
        languageCode: 'en',
        titlePt: 'Rotina',
        titleEn: 'Daily Routine',
        subtitle: 'A1',
        level: 'A1',
        estimatedMinutes: 10,
        icon: '☀️',
        color: '#2563eb',
        topicTipsSummary: [],
        steps: [],
      },
    ];

    const graph = buildCurriculumGraph(topics);
    expect(graph).toHaveLength(2);

    const rec = getAdaptiveNextRecommendation(topics, {
      activeLanguage: 'en',
      recommendedLevel: 'A1',
      completedTopicIds: ['t-a1-1'],
      mistakeBank: [],
      skillScores: { listening: 45, reading: 45, speaking: 40, writing: 45 },
    });
    expect(rec.topic?.id).toBe('t-a1-2');
  });

  it('generates 4-challenge 3-minute micro-lesson prioritizing mistakes', () => {
    const plan = generateMicroLesson({
      languageCode: 'en',
      mistakeBank: [
        {
          id: 'm1',
          languageCode: 'en',
          topicId: 't1',
          topicTitle: 'Age',
          skill: 'grammar',
          prompt: 'I have 20 years',
          studentAnswer: 'I have 20 years',
          expectedAnswer: 'I am 20 years old',
          explanation: 'Use verb to be for age.',
          reviewCount: 0,
          createdAt: '2026-12-01',
        },
      ],
      newsArticlesReadIds: ['news-1'],
      vocab: [],
    });

    expect(plan.challenges).toHaveLength(4);
    expect(plan.xpReward).toBe(25);
    expect(plan.challenges[0].source).toBe('mistake');
  });

  it('aligns spoken tokens to IPA phonemes and computes latency in realtime voice session', async () => {
    const alignment = alignIpaPhonemes('Hello world', 'Hello', 'en');
    expect(alignment.tokens.length).toBe(2);
    expect(alignment.tokens[0].status).toBe('match');
    expect(alignment.tokens[1].status).toBe('miss');
    expect(alignment.score).toBeGreaterThanOrEqual(40);
    expect(alignment.score).toBeLessThan(100);

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          ok: true,
          sessionId: 'vs-123',
          transport: 'streaming_duplex',
          bargeInThresholdMs: 150,
        }),
      }),
    );
    const session = createRealtimeVoiceSession('https://api.example.com');
    const started = await session.connect();
    expect(started.status).toBe('connected');
    session.recordTurnLatency(120);
    session.recordTurnLatency(180);
    expect(session.getSnapshot().lastRttMs).toBe(180);
    expect(session.getSnapshot().avgRttMs).toBeGreaterThanOrEqual(100);
  });

  it('generates correlation IDs and translates Unable to exchange external code OAuth redirect errors', () => {
    const cid = generateCorrelationId();
    expect(cid.length).toBeGreaterThan(10);
    const headers = createTraceHeaders({ Accept: 'application/json' });
    expect(headers['X-Correlation-Id']).toBeTruthy();

    const parsed = parseOAuthRedirectError(
      '?error=server_error&error_code=unexpected_failure&error_description=Unable+to+exchange+external+code%3A+4%2F0A',
      '',
    );
    expect(parsed).not.toBeNull();
    expect(parsed?.friendlyMessagePt).toContain('Supabase Dashboard');
    expect(parsed?.friendlyMessagePt).toContain('Google Client Secret');
  });
});
