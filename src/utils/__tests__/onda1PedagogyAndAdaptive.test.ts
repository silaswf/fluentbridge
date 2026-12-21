/**
 * @file src/utils/__tests__/onda1PedagogyAndAdaptive.test.ts
 * @description Testes comportamentais da Onda 1 (Blocos 1A e 1B): CUR-NEW-01, CUR-NEW-04, CUR-NEW-05, CUR-NEW-08/ADP-NEW-07, ADP-NEW-02 e ADP-NEW-03.
 */
import { describe, expect, it } from 'vitest';
import type { Topic, UserProfile, VocabCard } from '../../types/learning';
import { evaluateCertificateEligibility } from '../curriculum/certificateCriteria';
import { evaluateModuleGate } from '../curriculum/checkpointEngine';
import { mergeExtensiveReading } from '../curriculum/extensiveReadingMerge';
import { applyLessonMastery, scoreLesson, type LessonTelemetry } from '../curriculum/masteryEngine';

const makeTelemetry = (overrides: Partial<LessonTelemetry> = {}): LessonTelemetry => ({
  total: 10,
  correct: 10,
  incorrect: 0,
  hintsUsed: 0,
  byStepType: {},
  failedStepIds: [],
  ...overrides,
});
import { evaluateFreeWritingSubmission } from '../curriculum/writingValidation';
import { getUnlockedVocabCards } from '../vocabUnlock';

describe('Onda 1 — Pedagogy & Adaptive Learning', () => {
  it('CUR-NEW-01: mergeExtensiveReading embaralha alternativas eliminando viés em correctIndex === 0', () => {
    const topics: Topic[] = Array.from({ length: 18 }, (_, i) => ({
      id: `en-b1-${i}`,
      languageCode: 'en',
      titlePt: `Unidade ${i}`,
      titleEn: `Unit ${i}`,
      level: 'B1',
      category: 'reading',
      subtitlePt: 'sub',
      estimatedMinutes: 8,
      steps: [],
    })) as unknown as Topic[];

    const registry: Record<string, Parameters<typeof mergeExtensiveReading>[2][string]> = {};
    for (const t of topics) {
      registry[t.id] = {
        wordCount: 150,
        paragraphs: ['Paragraph one.', 'Paragraph two.'],
        questions: [0, 1, 2, 3].map((qIdx) => ({
          kind: 'literal' as const,
          prompt: `Q${qIdx}`,
          options: [`RIGHT-${t.id}-${qIdx}`, `WRONG-A-${qIdx}`, `WRONG-B-${qIdx}`],
          correctIndex: 0,
          explanation: 'Exp',
        })),
      };
    }

    const merged = mergeExtensiveReading('en', topics, registry);
    const counts = [0, 0, 0];
    for (const t of merged) {
      const step = t.steps.find((s) => s.type === 'extensive_reading');
      if (!step || step.type !== 'extensive_reading') continue;
      step.questions.forEach((q, qIdx) => {
        counts[q.correctIndex] += 1;
        expect(q.options[q.correctIndex]).toBe(`RIGHT-${t.id}-${qIdx}`);
      });
    }
    expect(counts[0]).toBeLessThan(72 * 0.6);
    expect(counts[1]).toBeGreaterThan(5);
    expect(counts[2]).toBeGreaterThan(5);
  });

  it('CUR-NEW-04: evaluateFreeWritingSubmission rejeita "one two three" em C1 e repetição trivial, aceitando texto válido', () => {
    const step = { minWords: 6, checklist: [{ label: 'Espaço degenerado', keywords: [' '] }, { label: 'Conectivo', keywords: ['however', 'therefore'] }] };

    const shortRes = evaluateFreeWritingSubmission({ text: 'one two three', step, level: 'C1', languageCode: 'en' });
    expect(shortRes.valid).toBe(false);
    expect(shortRes.minWords).toBe(40);

    const repeatRes = evaluateFreeWritingSubmission({
      text: Array(15).fill('test').join(' '),
      step,
      level: 'A2',
      languageCode: 'en',
    });
    expect(repeatRes.valid).toBe(false);

    const okRes = evaluateFreeWritingSubmission({
      text: 'I usually work from home on Mondays because commuting takes two hours; however, on Fridays I enjoy meeting my colleagues at the office to discuss new projects and share feedback calmly.',
      step,
      level: 'B2',
      languageCode: 'en',
    });
    expect(okRes.valid).toBe(true);
    expect(okRes.matchedCriteria).toContain('Conectivo');
  });

  it('CUR-NEW-05: scoreLesson ativa rushed quando tempo real < 40% do estimado', () => {
    const base = makeTelemetry({ total: 10, correct: 10, estimatedMinutes: 10 });
    const rushedScore = scoreLesson({ ...base, minutesSpent: 1.5 }, 'A1');
    const normalScore = scoreLesson({ ...base, minutesSpent: 8 }, 'A1');
    expect(rushedScore.flags.rushed).toBe(true);
    expect(normalScore.flags.rushed).toBe(false);
  });

  it('CUR-NEW-08 / ADP-NEW-07: 30/30 lições (>=85%) + checkpoint aprovado atingem >= 0.70 e elegibilidade ao certificado', () => {
    const topics: Topic[] = Array.from({ length: 30 }, (_, i) => ({
      id: `en-a1-${i}`,
      languageCode: 'en',
      titlePt: `U${i}`,
      titleEn: `U${i}`,
      level: 'A1',
      moduleId: i < 25 ? 'mod-1' : 'mod-2',
      conceptKey: `concept-${i}`,
      category: 'basics',
      subtitlePt: 's',
      estimatedMinutes: 8,
      steps: [],
    })) as unknown as Topic[];

    let state = {
      skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 },
      masteryByConcept: {} as Record<string, number>,
      lessonAttemptLog: [] as NonNullable<UserProfile['lessonAttemptLog']>,
    };
    for (const t of topics) {
      const applied = applyLessonMastery(state, {
        stats: makeTelemetry({ total: 10, correct: 10, estimatedMinutes: 8, minutesSpent: 7 }),
        level: 'A1',
        conceptKeys: [t.conceptKey!],
        practicedSkills: ['reading'],
        lessonId: `${t.id}::1`,
        topicId: t.id,
        languageCode: 'en',
      });
      state = {
        skillScores: applied.state.skillScores,
        masteryByConcept: applied.state.masteryByConcept ?? {},
        lessonAttemptLog: applied.state.lessonAttemptLog ?? [],
      };
    }

    const user: UserProfile = {
      id: 'stu-cert',
      name: 'Aluno',
      email: 'a@b.com',
      password: '',
      role: 'student',
      avatarColor: '#000',
      activeLanguage: 'en',
      accent: 'en-US',
      dialectByLanguage: { en: 'en-US' },
      dailyGoalMinutes: 15,
      todayMinutes: 20,
      xp: 1000,
      streakDays: 5,
      completedTopicIds: topics.map((t) => t.id),
      completedCheckpoints: ['chk-en-mod-2'],
      checkpointResults: {
        'chk-en-mod-2': { scorePercent: 90, passed: true, attempts: 1, completedAt: '2026-12-20T00:00:00.000Z' },
      },
      skillScores: state.skillScores,
      masteryByConcept: state.masteryByConcept,
      vocab: [],
      issuedCertificates: [],
      dailyQuests: { lessonsCompletedToday: 1, vocabReviewedToday: 0, tutorSessionsToday: 0, claimedQuestIds: [] },
      createdAt: '2026-01-01',
    };

    const eligibility = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'en', topics });
    expect(eligibility.masteryAverage).toBeGreaterThanOrEqual(0.7);
    expect(eligibility.eligible).toBe(true);
  });

  it('ADP-NEW-02: evaluateModuleGate strict bloqueia Módulo 2 com 0% no Módulo 1 e nunca bloqueia concluído', () => {
    const blocked = evaluateModuleGate({
      topicModuleId: 'mod-2',
      topicId: 't-mod2-1',
      orderedModuleIds: ['mod-1', 'mod-2'],
      completedTopicIds: [],
      moduleTopicsByModuleId: { 'mod-1': ['t-mod1-1'], 'mod-2': ['t-mod2-1'] },
      isCheckpointPassed: () => false,
      gateMode: 'strict',
    });
    expect(blocked.blocked).toBe(true);

    const alreadyDone = evaluateModuleGate({
      topicModuleId: 'mod-2',
      topicId: 't-mod2-1',
      orderedModuleIds: ['mod-1', 'mod-2'],
      completedTopicIds: ['t-mod2-1'],
      moduleTopicsByModuleId: { 'mod-1': ['t-mod1-1'], 'mod-2': ['t-mod2-1'] },
      isCheckpointPassed: () => false,
      gateMode: 'strict',
    });
    expect(alreadyDone.blocked).toBe(false);
  });

  it('ADP-NEW-03: getUnlockedVocabCards exclui placementSkippedTopicIds da fila SRS', () => {
    const cards: VocabCard[] = [
      { id: 'v1', topicId: 'skip-1', word: 'hello', translation: 'olá', ipa: '', category: 'basics', exampleEn: '', examplePt: '', level: 'A1', strength: 'weak', reviewCount: 0, nextReviewAt: '' },
      { id: 'v2', topicId: 'done-1', word: 'world', translation: 'mundo', ipa: '', category: 'basics', exampleEn: '', examplePt: '', level: 'A1', strength: 'weak', reviewCount: 0, nextReviewAt: '' },
    ];
    const unlocked = getUnlockedVocabCards(cards, {
      completedTopicIds: ['skip-1', 'done-1'],
      learnedVocabIds: [],
      placementSkippedTopicIds: ['skip-1'],
    });
    expect(unlocked.map((c) => c.id)).toEqual(['v2']);
  });
});
