/**
 * @file src/utils/__tests__/migrateState.test.ts
 * @description F10 — Testes unitários de migração pura v0→v1→v2, mergePlatformStates não-destrutivo, critérios de certificado e plano de domínio/pulo opcional do placement.
 * @exports
 */
import { describe, expect, it } from 'vitest';
import type { PlatformState, UserProfile } from '../../types/learning';
import {
  CURRENT_CURRICULUM_SCHEMA_VERSION,
  migratePlatformCurriculumState,
  migrateUserCurriculumState,
} from '../curriculum/migrateState';
import { evaluateCertificateEligibility } from '../curriculum/certificateCriteria';
import { computePlacementMasteryPlan } from '../placementEngine';
import { mergePlatformStates } from '../cloudSync/stateMerge';

function makeUser(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    id: 'u-1',
    name: 'Aluno Teste',
    email: 'aluno@teste.com',
    password: 'hash',
    role: 'student',
    avatarColor: '#2563eb',
    activeLanguage: 'en',
    dialectByLanguage: { en: 'en-US' },
    accent: 'en-US',
    dailyGoalMinutes: 15,
    todayMinutes: 0,
    xp: 120,
    streakDays: 3,
    completedTopicIds: ['t-1'],
    completedCheckpoints: ['chk-en-en-a1-m01'],
    skillScores: { listening: 70, reading: 75, speaking: 65, writing: 70 },
    vocab: [],
    issuedCertificates: [],
    dailyQuests: {
      lessonsCompletedToday: 0,
      vocabReviewedToday: 0,
      tutorSessionsToday: 0,
      claimedQuestIds: [],
    },
    createdAt: '2026-01-10',
    ...overrides,
  };
}

function makeState(user: UserProfile): PlatformState {
  return {
    schoolName: 'FluentBridge',
    teacherName: 'Prof. Teste',
    currentUserId: user.id,
    classes: [],
    users: [user],
    customTopics: [],
    submissions: [],
    cloudConfig: { supabaseUrl: '', supabaseAnonKey: '', geminiApiKey: '' },
  };
}

describe('F10 — migrateState (v0 → v1 → v2)', () => {
  it('migrates a v0 user idempotently without losing legacy data or fabricating score=100', () => {
    const legacy = makeUser({
      curriculumSchemaVersion: undefined,
      masteryByConcept: { greetings: 1.4, broken: Number.NaN },
      checkpointResults: undefined,
      completedTopicIds: ['t-1', 't-1', 't-2'],
      completedCheckpoints: ['chk-en-en-a1-m01', 'chk-en-en-a1-m01'],
    });

    const once = migrateUserCurriculumState(legacy);
    const twice = migrateUserCurriculumState(once);

    expect(once.curriculumSchemaVersion).toBe(CURRENT_CURRICULUM_SCHEMA_VERSION);
    expect(once.completedTopicIds).toEqual(['t-1', 't-2']);
    expect(once.completedCheckpoints).toEqual(['chk-en-en-a1-m01']);
    expect(once.masteryByConcept).toEqual({ greetings: 1, broken: 0 });
    expect(once.checkpointResults?.['chk-en-en-a1-m01']).toEqual({
      scorePercent: 70,
      passed: true,
      attempts: 1,
      completedAt: '2026-01-10',
      checkpointVersion: 1,
    });
    expect(once.checkpointResults?.['chk-en-en-a1-m01'].scorePercent).not.toBe(100);
    expect(twice).toEqual(once);
    // Pureza: entrada não foi mutada
    expect(legacy.curriculumSchemaVersion).toBeUndefined();
  });

  it('does not downgrade a future curriculumSchemaVersion', () => {
    const future = makeUser({ curriculumSchemaVersion: 99 });
    const migrated = migrateUserCurriculumState(future);
    expect(migrated.curriculumSchemaVersion).toBe(99);
  });

  it('migrates PlatformState preserving all users', () => {
    const state = makeState(makeUser({ curriculumSchemaVersion: 0 }));
    const migrated = migratePlatformCurriculumState(state);
    expect(migrated.users[0].curriculumSchemaVersion).toBe(
      CURRENT_CURRICULUM_SCHEMA_VERSION,
    );
  });
});

describe('F10 — mergePlatformStates preservation', () => {
  it('merges masteryByConcept (max), checkpointResults, placementSkippedTopicIds and schemaVersion >= 2', () => {
    const localUser = makeUser({
      curriculumSchemaVersion: 1,
      masteryByConcept: { greetings: 0.85, cafe: 0.4 },
      placementSkippedTopicIds: ['en-a1-1'],
      checkpointResults: {
        'chk-en-en-a1-m01': {
          scorePercent: 80,
          passed: true,
          attempts: 2,
          completedAt: '2026-05-01',
        },
      },
    });
    const remoteUser = makeUser({
      curriculumSchemaVersion: 2,
      masteryByConcept: { greetings: 0.6, cafe: 0.72, travel: 0.55 },
      placementSkippedTopicIds: ['en-a1-2'],
      checkpointResults: {
        'chk-en-en-a1-m01': {
          scorePercent: 65,
          passed: false,
          attempts: 1,
          completedAt: '2026-04-20',
        },
      },
    });

    const merged = mergePlatformStates(makeState(localUser), makeState(remoteUser));
    const u = merged.users[0];
    expect(u.curriculumSchemaVersion).toBeGreaterThanOrEqual(
      CURRENT_CURRICULUM_SCHEMA_VERSION,
    );
    expect(u.masteryByConcept?.greetings).toBe(0.85);
    expect(u.masteryByConcept?.cafe).toBe(0.72);
    expect(u.masteryByConcept?.travel).toBe(0.55);
    expect(u.checkpointResults?.['chk-en-en-a1-m01'].passed).toBe(true);
    expect(u.checkpointResults?.['chk-en-en-a1-m01'].scorePercent).toBe(80);
    expect(u.placementSkippedTopicIds).toEqual(['en-a1-1', 'en-a1-2']);
  });
});

describe('F10 — evaluateCertificateEligibility', () => {
  const topics = [
    { id: 't1', level: 'A1' as const, languageCode: 'en' as const, conceptKey: 'c1', moduleId: 'en-a1-m01' },
    { id: 't2', level: 'A1' as const, languageCode: 'en' as const, conceptKey: 'c2', moduleId: 'en-a1-m02' },
  ];

  it('denies when units are incomplete', () => {
    const user = makeUser({
      completedTopicIds: ['t1'],
      completedCheckpoints: ['chk-en-en-a1-m02'],
      masteryByConcept: { c1: 0.9, c2: 0.9 },
    });
    const res = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'en', topics });
    expect(res.eligible).toBe(false);
    expect(res.allUnitsCompleted).toBe(false);
  });

  it('denies when mastery average is below 0.70', () => {
    const user = makeUser({
      completedTopicIds: ['t1', 't2'],
      completedCheckpoints: ['chk-en-en-a1-m02'],
      masteryByConcept: { c1: 0.5, c2: 0.6 },
    });
    const res = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'en', topics });
    expect(res.eligible).toBe(false);
    expect(res.masteryOk).toBe(false);
  });

  it('denies when final checkpoint is not passed', () => {
    const user = makeUser({
      completedTopicIds: ['t1', 't2'],
      completedCheckpoints: [],
      checkpointResults: {
        'chk-en-en-a1-m02': {
          scorePercent: 50,
          passed: false,
          attempts: 1,
          completedAt: '2026-05-01',
        },
      },
      masteryByConcept: { c1: 0.85, c2: 0.85 },
    });
    const res = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'en', topics });
    expect(res.eligible).toBe(false);
    expect(res.checkpointOk).toBe(false);
  });

  it('allows when units, mastery >= 0.70, and final checkpoint are satisfied', () => {
    const user = makeUser({
      completedTopicIds: ['t1', 't2'],
      completedCheckpoints: [],
      checkpointResults: {
        'chk-en-en-a1-m02': {
          scorePercent: 80,
          passed: true,
          attempts: 1,
          completedAt: '2026-05-01',
        },
      },
      masteryByConcept: { c1: 0.8, c2: 0.75 },
    });
    const res = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'en', topics });
    expect(res.eligible).toBe(true);
    expect(res.missingReasonsPt).toEqual([]);
  });
});

describe('F10 — computePlacementMasteryPlan', () => {
  it('seeds lower levels at 0.75, well-answered current level at 0.62, and lists skippable units', () => {
    const plan = computePlacementMasteryPlan(
      'B1',
      {
        breakdownByLevel: [
          { level: 'A1', answered: 2, correct: 2 },
          { level: 'A2', answered: 3, correct: 2 },
          { level: 'B1', answered: 4, correct: 3 },
          { level: 'B2', answered: 3, correct: 1 },
        ],
      },
      [
        { id: 'a1-1', level: 'A1', languageCode: 'en', conceptKey: 'c_a1' },
        { id: 'a2-1', level: 'A2', languageCode: 'en', conceptKey: 'c_a2' },
        { id: 'b1-1', level: 'B1', languageCode: 'en', conceptKey: 'c_b1' },
        { id: 'b2-1', level: 'B2', languageCode: 'en', conceptKey: 'c_b2' },
        { id: 'es-a1-1', level: 'A1', languageCode: 'es', conceptKey: 'c_es_a1' },
      ],
      'en',
    );

    expect(plan.masterySeeds).toEqual({
      c_a1: 0.75,
      c_a2: 0.75,
      c_b1: 0.62,
    });
    expect(plan.skippableTopicIds).toEqual(['a1-1', 'a2-1']);
    expect(plan.skippableLevels).toEqual(['A1', 'A2']);
  });
});
