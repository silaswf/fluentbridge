/**
 * @file src/utils/__tests__/migrateState.test.ts
 * @description F10 — Testes unitários e de regressão de migração pura v0→v1→v2→v3, idempotência, aliases legados, tratamento conservador de checkpoints legados (legacyInferred), mergePlatformStates não-destrutivo, critérios estritos de certificado e plano de domínio/pulo opcional do placement.
 * @exports none
 */
import { describe, expect, it } from 'vitest';
import type { PlatformState, UserProfile } from '../../types/learning';
import {
  CURRENT_CURRICULUM_SCHEMA_VERSION,
  LEGACY_TOPIC_ID_ALIASES,
  migratePlatformCurriculumState,
  migrateUserCurriculumState,
  resolveCanonicalTopicId,
} from '../curriculum/migrateState';
import { evaluateCertificateEligibility } from '../curriculum/certificateCriteria';
import { mergeCheckpointResults } from '../curriculum/checkpointEngine';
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

describe('F10 — migrateState (v0 → v1 → v2 → v3)', () => {
  it('migrates a v0 user idempotently with conservative legacyInferred marker (no synthetic score=70/passed=true)', () => {
    const legacy = makeUser({
      curriculumSchemaVersion: undefined,
      masteryByConcept: { greetings: 1.4, broken: Number.NaN },
      checkpointResults: undefined,
      completedTopicIds: ['t-1', 't-1', 't-2', 'en-v4-a1-2'],
      completedCheckpoints: ['chk-en-en-a1-m01', 'chk-en-en-a1-m01'],
    });

    const once = migrateUserCurriculumState(legacy);
    const twice = migrateUserCurriculumState(once);

    expect(once.curriculumSchemaVersion).toBe(CURRENT_CURRICULUM_SCHEMA_VERSION);
    expect(once.completedTopicIds).toEqual(['t-1', 't-2', 'en-v9-a1-4']);
    expect(once.completedCheckpoints).toEqual(['chk-en-en-a1-m01']);
    expect(once.masteryByConcept).toEqual({ greetings: 1, broken: 0 });
    expect(once.checkpointResults?.['chk-en-en-a1-m01']).toEqual({
      scorePercent: 0,
      passed: false,
      legacyInferred: true,
      attempts: 1,
      completedAt: '2026-01-10',
      checkpointVersion: 1,
    });
    expect(twice).toEqual(once);
    // Pureza: entrada não foi mutada
    expect(legacy.curriculumSchemaVersion).toBeUndefined();
  });

  it('merges topicStepProgress aliases by parsed ISO timestamp and tie-breaks by completedSteps then stepIdx', () => {
    const user = makeUser({
      curriculumSchemaVersion: 2,
      topicStepProgress: {
        'en-v9-a1-7': {
          stepIdx: 2,
          completedSteps: [0, 1],
          totalSteps: 10,
          updatedAt: '2026-06-05T12:00:00.000Z',
        },
        'family-home-a1': {
          stepIdx: 1,
          completedSteps: [0],
          totalSteps: 10,
          updatedAt: '2026-06-01T12:00:00.000Z',
        },
        'en-v4-a1-2': {
          stepIdx: 4,
          completedSteps: [0, 1, 2, 3],
          totalSteps: 10,
          updatedAt: '2026-05-10T10:00:00.000Z',
        },
        'en-v9-a1-4': {
          stepIdx: 2,
          completedSteps: [0, 1],
          totalSteps: 10,
          updatedAt: '2026-05-10T10:00:00.000Z',
        },
      },
    });

    const migrated = migrateUserCurriculumState(user);
    expect(migrated.topicStepProgress?.['family-home-a1']?.stepIdx).toBe(2);
    expect(migrated.topicStepProgress?.['en-v9-a1-4']?.stepIdx).toBe(4);
    expect(migrated.topicStepProgress?.['en-v9-a1-7']).toBeUndefined();
    expect(migrated.topicStepProgress?.['en-v4-a1-2']).toBeUndefined();
  });

  it('does not downgrade a future curriculumSchemaVersion', () => {
    const future = makeUser({ curriculumSchemaVersion: 99 });
    const migrated = migrateUserCurriculumState(future);
    expect(migrated.curriculumSchemaVersion).toBe(99);
  });

  it('real checkpoint result always supersedes legacyInferred during mergeCheckpointResults', () => {
    const inferred = {
      'chk-en-m1': {
        scorePercent: 0,
        passed: false,
        legacyInferred: true,
        attempts: 1,
        completedAt: '2026-01-10',
        checkpointVersion: 1,
      },
    };
    const realPass = {
      'chk-en-m1': {
        scorePercent: 85,
        passed: true,
        attempts: 2,
        completedAt: '2026-06-10',
        checkpointVersion: 1,
      },
    };
    const mergedA = mergeCheckpointResults(inferred, realPass);
    const mergedB = mergeCheckpointResults(realPass, inferred);
    expect(mergedA['chk-en-m1'].legacyInferred).toBeUndefined();
    expect(mergedA['chk-en-m1'].passed).toBe(true);
    expect(mergedA['chk-en-m1'].scorePercent).toBe(85);
    expect(mergedB['chk-en-m1']).toEqual(mergedA['chk-en-m1']);
  });

  it('migrates PlatformState preserving all users and existing issuedCertificates', () => {
    const oldCert = {
      id: 'cert-legacy-1',
      languageCode: 'en' as const,
      level: 'A1' as const,
      studentId: 'u-test',
      studentName: 'Aluno Teste',
      issuedAt: '2025-12-01',
      verificationCode: 'FB-OLD-001',
      issuedBy: 'FluentBridge Academy',
      avgScore: 84,
      totalHours: 20,
      skillScores: {
        listening: 82,
        reading: 86,
        speaking: 80,
        writing: 88,
      },
    };
    const state = makeState(
      makeUser({
        curriculumSchemaVersion: 0,
        issuedCertificates: [oldCert],
      }),
    );
    const migrated = migratePlatformCurriculumState(state);
    expect(migrated.users[0].curriculumSchemaVersion).toBe(
      CURRENT_CURRICULUM_SCHEMA_VERSION,
    );
    expect(migrated.users[0].issuedCertificates).toEqual([oldCert]);
  });
});

describe('F10 — mergePlatformStates preservation & canonicalization', () => {
  it('merges masteryByConcept (max), checkpointResults, canonicalizes legacy v2 aliases and preserves schemaVersion >= 3', () => {
    const localUser = makeUser({
      curriculumSchemaVersion: 1,
      completedTopicIds: ['en-v4-a1-3'],
      masteryByConcept: { greetings: 0.85, cafe: 0.4 },
      placementSkippedTopicIds: ['en-v4-a1-6'],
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
      completedTopicIds: ['en-v9-a1-5', 'en-v4-a1-2'],
      masteryByConcept: { greetings: 0.6, cafe: 0.72, travel: 0.55 },
      placementSkippedTopicIds: ['en-v9-a1-3'],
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
    for (const legacyId of Object.keys(LEGACY_TOPIC_ID_ALIASES)) {
      expect(u.completedTopicIds).not.toContain(legacyId);
    }
    expect(u.completedTopicIds).toContain('en-v9-a1-5');
    expect(u.completedTopicIds).toContain('en-v9-a1-4');
    expect(u.masteryByConcept?.greetings).toBe(0.85);
    expect(u.masteryByConcept?.cafe).toBe(0.72);
    expect(u.masteryByConcept?.travel).toBe(0.55);
    expect(u.checkpointResults?.['chk-en-en-a1-m01'].passed).toBe(true);
    expect(u.checkpointResults?.['chk-en-en-a1-m01'].scorePercent).toBe(80);
    expect(u.placementSkippedTopicIds).toEqual(['en-v9-a1-3']);
  });
});

describe('C8.3 CUR-07 — aliases de consolidação v4×v9 nos 16 idiomas não-EN', () => {
  const C83_PAIRS: Array<[string, string]> = [
    ['fr-a1-8', 'fr-v9-a1-2'],
    ['fr-v4-a1-6', 'fr-v9-a1-3'],
    ['it-v4-a1-6', 'it-v9-a1-3'],
    ['nl-v5-a2-5', 'nl-v9-a2-6'],
    ['zh-a1-8', 'zh-v9-a1-2'],
    ['zh-a1-9', 'zh-v9-a1-6'],
    ['pt-a1-9', 'pt-exp-a1-5'],
    ['af-b2-4', 'af-v9-b2-3'],
    ['ru-v4-a1-6', 'ru-v9-a1-3'],
  ];

  it('mapeia cada unidade legada duplicada para a canônica v9/expansão correspondente', () => {
    for (const [legacyId, canonicalId] of C83_PAIRS) {
      expect(LEGACY_TOPIC_ID_ALIASES[legacyId]).toBe(canonicalId);
      expect(resolveCanonicalTopicId(legacyId)).toBe(canonicalId);
      // alvos canônicos não são, eles mesmos, chaves legadas (sem cadeias)
      expect(LEGACY_TOPIC_ID_ALIASES[canonicalId]).toBeUndefined();
    }
  });

  it('migra progresso de aluno dos 9 pares legados sem perda (completedTopicIds canônicos)', () => {
    const user = makeUser({
      completedTopicIds: C83_PAIRS.map(([legacyId]) => legacyId),
    });
    const migrated = migrateUserCurriculumState(user);
    for (const [legacyId, canonicalId] of C83_PAIRS) {
      expect(migrated.completedTopicIds).not.toContain(legacyId);
      expect(migrated.completedTopicIds).toContain(canonicalId);
    }
    expect(migrated.completedTopicIds).toHaveLength(C83_PAIRS.length);
  });
});

describe('F10 — evaluateCertificateEligibility (strict anti-bypass)', () => {
  const topics = [
    { id: 't1', level: 'A1' as const, languageCode: 'en' as const, conceptKey: 'c1', moduleId: 'en-a1-m01' },
    { id: 't2', level: 'A1' as const, languageCode: 'en' as const, conceptKey: 'c2', moduleId: 'en-a1-m02' },
    { id: 'es-1', level: 'A1' as const, languageCode: 'es' as const, conceptKey: 'es_c1', moduleId: 'es-a1-m01' },
  ];

  it('denies when units are incomplete', () => {
    const user = makeUser({
      completedTopicIds: ['t1'],
      checkpointResults: {
        'chk-en-en-a1-m02': { scorePercent: 85, passed: true, attempts: 1, completedAt: '2026-05-01' },
      },
      masteryByConcept: { c1: 0.9, c2: 0.9 },
    });
    const res = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'en', topics });
    expect(res.eligible).toBe(false);
    expect(res.allUnitsCompleted).toBe(false);
  });

  it('denies mastery 0.699 and allows exact boundary 0.70', () => {
    const baseChk = {
      'chk-en-en-a1-m02': { scorePercent: 70, passed: true, attempts: 1, completedAt: '2026-05-01' },
    };
    const below = evaluateCertificateEligibility({
      user: makeUser({
        completedTopicIds: ['t1', 't2'],
        checkpointResults: baseChk,
        masteryByConcept: { c1: 0.698, c2: 0.7 },
      }),
      level: 'A1',
      languageCode: 'en',
      topics,
    });
    expect(below.eligible).toBe(false);
    expect(below.masteryOk).toBe(false);

    const exact = evaluateCertificateEligibility({
      user: makeUser({
        completedTopicIds: ['t1', 't2'],
        checkpointResults: baseChk,
        masteryByConcept: { c1: 0.7, c2: 0.7 },
      }),
      level: 'A1',
      languageCode: 'en',
      topics,
    });
    expect(exact.eligible).toBe(true);
    expect(exact.masteryAverage).toBe(0.7);
  });

  it('denies legacyInferred checkpoint and raw completedCheckpoints bypass', () => {
    const inferredUser = makeUser({
      completedTopicIds: ['t1', 't2'],
      completedCheckpoints: ['chk-en-en-a1-m02'],
      checkpointResults: {
        'chk-en-en-a1-m02': {
          scorePercent: 0,
          passed: false,
          legacyInferred: true,
          attempts: 1,
          completedAt: '2026-01-10',
        },
      },
      masteryByConcept: { c1: 0.9, c2: 0.9 },
    });
    const res = evaluateCertificateEligibility({ user: inferredUser, level: 'A1', languageCode: 'en', topics });
    expect(res.eligible).toBe(false);
    expect(res.checkpointOk).toBe(false);
  });

  it('denies tampered local checkpoint with passed=true but scorePercent below level threshold', () => {
    const b2Topics = [
      { id: 'b2-1', level: 'B2' as const, languageCode: 'en' as const, conceptKey: 'cb2', moduleId: 'en-b2-m01' },
    ];
    const tampered = makeUser({
      completedTopicIds: ['b2-1'],
      checkpointResults: {
        'chk-en-en-b2-m01': {
          scorePercent: 20,
          passed: true,
          attempts: 1,
          completedAt: '2026-06-01',
        },
      },
      masteryByConcept: { cb2: 0.9 },
    });
    const res = evaluateCertificateEligibility({ user: tampered, level: 'B2', languageCode: 'en', topics: b2Topics });
    expect(res.eligible).toBe(false);
    expect(res.checkpointOk).toBe(false);
  });

  it('allows when units, mastery >= 0.70, and real verified final checkpoint are satisfied (isolated by language)', () => {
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
    const enRes = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'en', topics });
    const esRes = evaluateCertificateEligibility({ user, level: 'A1', languageCode: 'es', topics });
    expect(enRes.eligible).toBe(true);
    expect(enRes.missingReasonsPt).toEqual([]);
    expect(esRes.eligible).toBe(false);
  });
});

describe('F10 — computePlacementMasteryPlan', () => {
  it('seeds lower levels at 0.75, well-answered current level at 0.62, and lists skippable units isolated by language', () => {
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
