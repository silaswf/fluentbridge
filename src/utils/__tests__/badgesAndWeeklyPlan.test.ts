/**
 * @file src/utils/__tests__/badgesAndWeeklyPlan.test.ts
 * @description Testes unitários para badgesEngine (12 badges progressivos e cartão PNG fallback) e weeklyPlanEngine (plano adaptativo 7 dias e fallback IA).
 * @exports badgesAndWeeklyPlanTestSuite
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { UserProfile } from '../../types/learning';
import { computeUserBadges, renderBadgeShareCardPng } from '../badgesEngine';
import {
  buildAdaptiveWeeklyPlan,
  generateAiWeeklyPlan,
} from '../weeklyPlanEngine';

function createMockUser(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    id: 'u-test-1',
    name: 'Maria Silva',
    email: 'maria@example.com',
    password: 'hash',
    role: 'student',
    avatarColor: '#4f46e5',
    activeLanguage: 'en',
    dialectByLanguage: { en: 'en-US' },
    accent: 'en-US',
    dailyGoalMinutes: 20,
    todayMinutes: 10,
    xp: 1250,
    xpByLanguage: { en: 800, es: 300, fr: 150 },
    streakDays: 8,
    completedTopicIds: ['t-1', 't-2', 't-3'],
    skillScores: {
      listening: 42,
      reading: 78,
      speaking: 55,
      writing: 70,
    },
    vocab: [
      {
        id: 'v-1',
        topicId: 't-1',
        languageCode: 'en',
        word: 'schedule',
        translation: 'agenda',
        ipa: '/ˈskedʒ.uːl/',
        exampleEn: 'Check the schedule.',
        examplePt: 'Confira a agenda.',
        category: 'Business',
        strength: 'weak',
        reviewCount: 0,
      },
      {
        id: 'v-2',
        topicId: 't-1',
        languageCode: 'en',
        word: 'meeting',
        translation: 'reunião',
        ipa: '/ˈmiː.tɪŋ/',
        exampleEn: 'The meeting starts now.',
        examplePt: 'A reunião começa agora.',
        category: 'Business',
        strength: 'mastered',
        reviewCount: 5,
        nextReviewAt: '2099-01-01T00:00:00.000Z',
      },
    ],
    mistakeBank: [
      {
        id: 'm-1',
        languageCode: 'en',
        topicId: 't-1',
        topicTitle: 'At the Office',
        skill: 'grammar',
        prompt: 'She ___ to work.',
        studentAnswer: 'go',
        expectedAnswer: 'goes',
        explanation: '3ª pessoa do singular',
        createdAt: '2026-11-20T10:00:00.000Z',
        reviewCount: 0,
      },
      {
        id: 'm-2',
        languageCode: 'en',
        topicId: 't-2',
        topicTitle: 'Daily Routine',
        skill: 'grammar',
        prompt: 'He ___ coffee.',
        studentAnswer: 'drink',
        expectedAnswer: 'drinks',
        explanation: '3ª pessoa do singular',
        createdAt: '2026-11-21T10:00:00.000Z',
        reviewCount: 0,
      },
    ],
    examAttempts: [
      {
        id: 'ex-1',
        examId: 'ielts-1',
        examTypeId: 'ielts',
        languageCode: 'en',
        officialScoreLabel: 'Band 7.5',
        rawPercent: 84,
        passed: true,
        sectionScores: { reading: 85, listening: 83 },
        completedAt: '2026-11-22T14:00:00.000Z',
      },
    ],
    newsArticlesReadIds: ['n-1', 'n-2', 'n-3', 'n-4', 'n-5'],
    pronunciationHistory: [
      {
        id: 'p-1',
        languageCode: 'en',
        topicId: 't-1',
        score: 88,
        weakWords: [],
        createdAt: '2026-11-22T15:00:00.000Z',
      },
    ],
    issuedCertificates: [],
    dailyQuests: {
      lessonsCompletedToday: 1,
      vocabReviewedToday: 5,
      tutorSessionsToday: 0,
      claimedQuestIds: [],
    },
    createdAt: '2026-11-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('badgesEngine', () => {
  it('computes 12 progressive badges from real user stats', () => {
    const user = createMockUser();
    const badges = computeUserBadges(user);

    expect(badges).toHaveLength(12);

    const byId = new Map(badges.map((b) => [b.id, b]));
    expect(byId.get('first_lesson')?.unlocked).toBe(true);
    expect(byId.get('streak_7')?.unlocked).toBe(true);
    expect(byId.get('streak_30')?.unlocked).toBe(false);
    expect(byId.get('streak_30')?.progress).toBe(8);
    expect(byId.get('polyglot_3')?.unlocked).toBe(true);
    expect(byId.get('exam_80')?.unlocked).toBe(true);
    expect(byId.get('news_reader')?.unlocked).toBe(true);
    expect(byId.get('xp_1000')?.unlocked).toBe(true);
    expect(byId.get('xp_5000')?.unlocked).toBe(false);
    expect(byId.get('xp_5000')?.progress).toBe(1250);
  });

  it('ENG-NEW-03: Day-0 user with 0 XP and pre-populated dialectByLanguage unlocks 0 badges', () => {
    const day0 = createMockUser({
      xp: 0,
      streakDays: 0,
      completedTopicIds: [],
      xpByLanguage: {},
      vocab: [],
      learnedVocabIds: [],
      examAttempts: [],
      newsArticlesReadIds: [],
      pronunciationHistory: [],
      mistakeBank: [],
      dialectByLanguage: { en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE' },
    });
    const badges = computeUserBadges(day0);
    expect(badges.filter((b) => b.unlocked)).toHaveLength(0);
  });

  it('returns a valid PNG dataURL safely even when canvas is unavailable', () => {
    const dataUrl = renderBadgeShareCardPng({
      userName: 'Maria Silva',
      schoolName: 'FluentBridge School',
      badgeTitle: 'Ofensiva 7 Dias',
      badgeSubtitle: 'Mantenha 7 dias seguidos de estudo.',
      xp: 1250,
      streakDays: 8,
      primaryColor: '#4f46e5',
    });

    expect(dataUrl.startsWith('data:image/png;base64,')).toBe(true);
  });
});

describe('weeklyPlanEngine', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('builds a 7-day adaptive weekly plan crossing weakest skill, mistakes, SRS due cards, and daily goal', () => {
    const user = createMockUser();
    const plan = buildAdaptiveWeeklyPlan({
      user,
      languageCode: 'en',
      weekKey: '2026-W48',
    });

    expect(plan.weekKey).toBe('2026-W48');
    expect(plan.source).toBe('local');
    expect(plan.days).toHaveLength(7);
    expect(plan.days.map((d) => d.dayLabelPt)).toEqual([
      'Seg',
      'Ter',
      'Qua',
      'Qui',
      'Sex',
      'Sáb',
      'Dom',
    ]);

    // Weakest skill is listening (42)
    expect(plan.days[0].focusTitlePt).toContain('Listening');
    expect(plan.days[0].estimatedMinutes).toBe(20);

    // Due SRS cards (1 weak card)
    expect(plan.days[1].targetView).toBe('review');
    expect(plan.days[1].focusTitlePt).toContain('1 card(s) SRS');

    // Top mistake category (grammar x2)
    expect(plan.days[2].focusTitlePt).toContain('Gramática');
    expect(plan.focusSummaryPt).toContain('Listening');
  });

  it('enriches focusSummaryPt with AI when /api/gemini-tutor succeeds and falls back when offline', async () => {
    const user = createMockUser();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('Offline')),
    );
    const offlinePlan = await generateAiWeeklyPlan({
      user,
      languageCode: 'en',
      weekKey: '2026-W48',
    });
    expect(offlinePlan.source).toBe('local');
    expect(offlinePlan.days).toHaveLength(7);

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      focusSummaryPt:
                        'Semana focada em destravar seu Listening e zerar seus erros de gramática com 20 minutos por dia!',
                    }),
                  },
                ],
              },
            },
          ],
        }),
      }),
    );

    const aiPlan = await generateAiWeeklyPlan({
      user,
      languageCode: 'en',
      weekKey: '2026-W48',
    });
    expect(aiPlan.source).toBe('ai');
    expect(aiPlan.focusSummaryPt).toContain('destravar seu Listening');
    expect(aiPlan.days).toHaveLength(7);
  });
});
