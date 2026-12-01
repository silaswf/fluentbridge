/**
 * @file src/utils/__tests__/p2Cycle3PerfAndCommunity.test.ts
 * @description Testes unitários para Etapa 2.3: predictivePrefetch (#57), compactação e resolução de conflitos offlineOutbox (#58), e Comunidade 3.0 (#59, #60).
 * @exports (test suite)
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { PlatformState, Topic, UserProfile } from '../../types/learning';
import {
  buildWeeklyNewsReadingClub,
  computeInterclassChallenges,
} from '../communityClubEngine';
import { getCurrentWeekKey } from '../communityEngine';
import {
  compactOfflineOutbox,
  detectOfflineSyncConflicts,
  resolveOfflineConflict,
  type OfflineOutboxItem,
} from '../offlineOutbox';
import {
  getNextPredictivePrefetchPlan,
  schedulePredictivePrefetch,
} from '../predictivePrefetch';

function makeTopic(id: string, titlePt: string, phrases: string[]): Topic {
  return {
    id,
    titlePt,
    titleEn: titlePt,
    subtitle: 'Subtítulo',
    level: 'A1',
    estimatedMinutes: 10,
    icon: '📘',
    color: '#116DFF',
    topicTipsSummary: [],
    steps: phrases.map((phrase, idx) => ({
      id: `${id}-step-${idx}`,
      type: 'listening',
      audioText: phrase,
      speakerLabel: 'Speaker',
      contextPt: 'Contexto',
      question: 'O que foi dito?',
      options: [phrase, 'Outro'],
      correctIndex: 0,
      explanation: 'Explicação',
      hintTip: 'Dica',
    })),
  };
}

function makeUser(overrides: Partial<UserProfile> = {}): UserProfile {
  const base = DEFAULT_PLATFORM_STATE.users[0];
  return {
    ...base,
    id: 'stu-1',
    name: 'Aluno Teste',
    email: 'aluno@test.com',
    role: 'student',
    activeLanguage: 'en',
    xp: 200,
    streakDays: 4,
    completedTopicIds: ['t-1'],
    vocab: [],
    ...overrides,
  };
}

describe('predictivePrefetch (#57)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('planeja pré-carregamento dos próximos passos do tópico atual e faz fallback para próxima unidade', () => {
    const topics = [
      makeTopic('t-1', 'Saudações', ['Hello!', 'Good morning!', 'How are you?']),
      makeTopic('t-2', 'Aeroporto', ['Where is gate B4?', 'Here is my passport.']),
    ];

    const planInTopic = getNextPredictivePrefetchPlan(topics, [], 't-1', 0);
    expect(planInTopic.label).toContain('Saudações');
    expect(planInTopic.texts).toEqual(['Good morning!', 'How are you?']);

    const planNextTopic = getNextPredictivePrefetchPlan(topics, ['t-1'], 't-1', 2);
    expect(planNextTopic.label).toContain('Aeroporto');
    expect(planNextTopic.texts).toEqual([
      'Where is gate B4?',
      'Here is my passport.',
    ]);
  });

  it('agenda prefetch com setTimeout e permite cancelamento antes da execução', async () => {
    vi.useFakeTimers();
    const onWarm = vi.fn();

    const cancel = schedulePredictivePrefetch(
      ['Hello world', 'See you soon'],
      'en',
      onWarm,
    );
    cancel();
    await vi.runAllTimersAsync();
    expect(onWarm).not.toHaveBeenCalled();

    schedulePredictivePrefetch(['Hello world', 'See you soon'], 'en', onWarm);
    await vi.runAllTimersAsync();
    expect(onWarm).toHaveBeenCalledTimes(2);
    expect(onWarm).toHaveBeenNthCalledWith(1, 'Hello world', 'en');
    expect(onWarm).toHaveBeenNthCalledWith(2, 'See you soon', 'en');
  });

  it('respeita navigator.connection.saveData e não agenda prefetch', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('navigator', { connection: { saveData: true } });
    const onWarm = vi.fn();

    schedulePredictivePrefetch(['Save data test'], 'en', onWarm);
    await vi.runAllTimersAsync();

    expect(onWarm).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});

describe('offlineOutbox compaction & conflict resolution (#58)', () => {
  it('compacta srs_review duplicados por cardId e lesson_complete por topicId mantendo o mais recente', () => {
    const items: OfflineOutboxItem[] = [
      {
        id: 'ob-1',
        kind: 'srs_review',
        payload: { cardId: 'card-1', quality: 3 },
        createdAt: '2026-12-01T10:00:00.000Z',
      },
      {
        id: 'ob-2',
        kind: 'lesson_complete',
        payload: { topicId: 'topic-1', xp: 20 },
        createdAt: '2026-12-01T10:01:00.000Z',
      },
      {
        id: 'ob-3',
        kind: 'srs_review',
        payload: { cardId: 'card-1', quality: 5 },
        createdAt: '2026-12-01T10:05:00.000Z',
      },
      {
        id: 'ob-4',
        kind: 'lesson_complete',
        payload: { topicId: 'topic-1', xp: 30 },
        createdAt: '2026-12-01T10:06:00.000Z',
      },
      {
        id: 'ob-5',
        kind: 'checkpoint',
        payload: { level: 'A1' },
        createdAt: '2026-12-01T10:07:00.000Z',
      },
    ];

    const compacted = compactOfflineOutbox(items);
    expect(compacted.map((i) => i.id)).toEqual(['ob-3', 'ob-4', 'ob-5']);
  });

  it('detecta conflitos entre perfil local e nuvem e resolve com estratégias local, cloud e merge', () => {
    const localUser = makeUser({
      xp: 350,
      streakDays: 5,
      completedTopicIds: ['t-1', 't-2'],
      xpByLanguage: { en: 350 },
      lastStudyDate: '2026-12-01',
    });
    const cloudUser = makeUser({
      xp: 300,
      streakDays: 7,
      completedTopicIds: ['t-1', 't-3'],
      xpByLanguage: { en: 300, es: 50 },
      lastStudyDate: '2026-11-30',
    });

    const conflicts = detectOfflineSyncConflicts(localUser, cloudUser);
    expect(conflicts.map((c) => c.field)).toEqual(
      expect.arrayContaining(['xp', 'streakDays', 'completedTopicIds', 'lastStudyDate']),
    );

    expect(resolveOfflineConflict(localUser, cloudUser, 'local').xp).toBe(350);
    expect(resolveOfflineConflict(localUser, cloudUser, 'cloud').streakDays).toBe(7);

    const merged = resolveOfflineConflict(localUser, cloudUser, 'merge');
    expect(merged.xp).toBe(350);
    expect(merged.streakDays).toBe(7);
    expect(merged.completedTopicIds).toEqual(['t-1', 't-2', 't-3']);
    expect(merged.xpByLanguage).toEqual({ en: 350, es: 50 });
    expect(merged.lastStudyDate).toBe('2026-12-01');
  });
});

describe('communityClubEngine (#59, #60)', () => {
  it('gera clube semanal de leitura de notícias com fallback e com artigos fornecidos', () => {
    const club = buildWeeklyNewsReadingClub('en', 'school-alpha');
    expect(club.schoolId).toBe('school-alpha');
    expect(club.languageCode).toBe('en');
    expect(club.weekKey).toBe(getCurrentWeekKey());
    expect(club.headline.length).toBeGreaterThan(3);
    expect(club.summary.length).toBeGreaterThan(10);
    expect(club.prompts.length).toBeGreaterThanOrEqual(2);
  });

  it('calcula ranking interclasses estritamente isolado por schoolId', () => {
    const weekKey = getCurrentWeekKey();
    const state: PlatformState = {
      ...DEFAULT_PLATFORM_STATE,
      classes: [
        {
          id: 'cls-a1',
          schoolId: 'school-a',
          name: 'Turma Alpha A1',
          code: 'AA1',
          level: 'A1',
          schedule: 'Seg 19h',
          description: '',
          createdAt: '2026-11-01',
        },
        {
          id: 'cls-a2',
          schoolId: 'school-a',
          name: 'Turma Alpha B1',
          code: 'AB1',
          level: 'B1',
          schedule: 'Qua 19h',
          description: '',
          createdAt: '2026-11-01',
        },
        {
          id: 'cls-b1',
          schoolId: 'school-b',
          name: 'Turma Beta A1',
          code: 'BA1',
          level: 'A1',
          schedule: 'Sex 19h',
          description: '',
          createdAt: '2026-11-01',
        },
      ],
      users: [
        makeUser({
          id: 'u-1',
          schoolId: 'school-a',
          classId: 'cls-a1',
          weeklyXpWeekKey: weekKey,
          weeklyXpByLanguage: { en: 120 },
        }),
        makeUser({
          id: 'u-2',
          schoolId: 'school-a',
          classId: 'cls-a1',
          weeklyXpWeekKey: weekKey,
          weeklyXpByLanguage: { en: 80 },
        }),
        makeUser({
          id: 'u-3',
          schoolId: 'school-a',
          classId: 'cls-a2',
          weeklyXpWeekKey: weekKey,
          weeklyXpByLanguage: { en: 250 },
        }),
        makeUser({
          id: 'u-4',
          schoolId: 'school-b',
          classId: 'cls-b1',
          weeklyXpWeekKey: weekKey,
          weeklyXpByLanguage: { en: 999 },
        }),
      ],
    };

    const standingsA = computeInterclassChallenges(state, 'en', 'school-a');
    expect(standingsA).toHaveLength(2);
    expect(standingsA.map((s) => s.classId)).toEqual(['cls-a2', 'cls-a1']);
    expect(standingsA[0]).toMatchObject({
      classId: 'cls-a2',
      studentCount: 1,
      totalWeeklyXp: 250,
      avgXpPerStudent: 250,
      rank: 1,
      badge: '🥇',
    });
    expect(standingsA[1]).toMatchObject({
      classId: 'cls-a1',
      studentCount: 2,
      totalWeeklyXp: 200,
      avgXpPerStudent: 100,
      rank: 2,
      badge: '🥈',
    });
  });
});
