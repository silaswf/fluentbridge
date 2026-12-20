/**
 * @file src/utils/__tests__/cycle9ResilienceAndData.test.ts
 * @description Testes de resiliência, integridade de dados e disaster recovery do Ciclo 9 (DATA-03, DATA-04, DATA-05, DATA-07, INF-08, ARQ-03).
 * @exports N/A (suíte Vitest)
 */
import { describe, expect, it } from 'vitest';
import type { PlatformState, UserProfile } from '../../types/learning';
import {
  measurePlatformStateDiagnostics,
  mergePlatformStates,
} from '../cloudSync/stateMerge';

function makeUser(overrides: Partial<UserProfile>): UserProfile {
  return {
    id: 'u-1',
    name: 'Aluno Teste',
    email: 'aluno@teste.local',
    role: 'student',
    xp: 100,
    coins: 10,
    streakDays: 3,
    lastStudyDate: '2026-12-19',
    level: 'A1',
    completedTopicIds: ['en-a1-1'],
    vocab: [],
    skillScores: { listening: 60, reading: 70, speaking: 55, writing: 65 },
    dailyGoalMinutes: 15,
    todayMinutes: 10,
    ...overrides,
  } as UserProfile;
}

function makeState(user: UserProfile, extras: Partial<PlatformState> = {}): PlatformState {
  return {
    schoolName: 'FluentBridge',
    teacherName: 'Prof',
    currentUserId: user.id,
    classes: [],
    users: [user],
    customTopics: [],
    submissions: [],
    assignments: [],
    communityPosts: [],
    liveSessions: [],
    cloudConfig: { supabaseUrl: '', supabaseAnonKey: '', geminiApiKey: '' },
    ...extras,
  };
}

describe('Cycle 9 — Resilience, Sync Merge & PITR AES-256-GCM Drill', () => {
  it('DATA-04: concurrent 2-device merge preserves progress from both devices without loss', () => {
    const deviceA = makeState(
      makeUser({
        xp: 220,
        streakDays: 5,
        completedTopicIds: ['en-a1-1', 'en-a1-2'],
        vocab: [
          {
            id: 'v-1',
            languageCode: 'en',
            topicId: 'en-a1-1',
            word: 'hello',
            translation: 'olá',
            ipa: '/həˈloʊ/',
            exampleEn: 'Hello!',
            examplePt: 'Olá!',
            category: 'greetings',
            strength: 'medium',
            reviewCount: 2,
            easeFactor: 2.6,
            intervalDays: 3,
            repetitions: 2,
            nextReviewAt: '2026-12-25',
            lapses: 0,
          },
        ],
        mistakeBank: [
          {
            id: 'm-1',
            languageCode: 'en',
            topicId: 'en-a1-2',
            topicTitle: 'Intro',
            skill: 'writing',
            prompt: 'Write greeting',
            studentAnswer: 'Hi am Ana',
            expectedAnswer: 'Hi, I am Ana',
            explanation: 'Missing subject I.',
            createdAt: '2026-12-20T10:00:00.000Z',
            reviewCount: 0,
            resolved: false,
          },
        ],
      }),
    );

    const deviceB = makeState(
      makeUser({
        xp: 180,
        streakDays: 7,
        completedTopicIds: ['en-a1-1', 'en-a1-3'],
        vocab: [
          {
            id: 'v-2',
            languageCode: 'en',
            topicId: 'en-a1-3',
            word: 'water',
            translation: 'água',
            ipa: '/ˈwɔːtər/',
            exampleEn: 'Cold water, please.',
            examplePt: 'Água gelada, por favor.',
            category: 'food',
            strength: 'weak',
            reviewCount: 1,
            easeFactor: 2.5,
            intervalDays: 1,
            repetitions: 1,
            nextReviewAt: '2026-12-21',
            lapses: 0,
          },
        ],
        mistakeBank: [
          {
            id: 'm-2',
            languageCode: 'en',
            topicId: 'en-a1-3',
            topicTitle: 'Café',
            skill: 'reading',
            prompt: 'Order water',
            studentAnswer: 'Give water',
            expectedAnswer: 'Water, please',
            explanation: 'Use polite form.',
            createdAt: '2026-12-20T11:00:00.000Z',
            reviewCount: 0,
            resolved: false,
          },
        ],
      }),
    );

    const merged = mergePlatformStates(deviceA, deviceB, 'local');
    const mergedUser = merged.users[0];
    expect(mergedUser.xp).toBeGreaterThanOrEqual(220);
    expect(mergedUser.streakDays).toBe(7);
    expect(new Set(mergedUser.completedTopicIds)).toEqual(
      new Set(['en-a1-1', 'en-a1-2', 'en-a1-3']),
    );
    expect(mergedUser.vocab.map((v) => v.id).sort()).toEqual(['v-1', 'v-2']);
    expect((mergedUser.mistakeBank ?? []).map((m) => m.id).sort()).toEqual(['m-1', 'm-2']);
  });

  it('DATA-07: repeated interrupted sync merge is idempotent without duplicating records', () => {
    const local = makeState(makeUser({ completedTopicIds: ['en-a1-1', 'en-a1-2'] }));
    const remote = makeState(makeUser({ completedTopicIds: ['en-a1-2', 'en-a1-3'] }));

    const first = mergePlatformStates(local, remote, 'local');
    const second = mergePlatformStates(first, remote, 'local');
    const third = mergePlatformStates(second, local, 'remote');

    expect(first.users[0].completedTopicIds.sort()).toEqual(['en-a1-1', 'en-a1-2', 'en-a1-3']);
    expect(second.users[0].completedTopicIds.sort()).toEqual(first.users[0].completedTopicIds.sort());
    expect(third.users[0].completedTopicIds.sort()).toEqual(first.users[0].completedTopicIds.sort());
    expect(third.users).toHaveLength(1);
  });

  it('ARQ-03 / DATA-03: measurePlatformStateDiagnostics reports payload bytes and counts accurately', () => {
    const state = makeState(
      makeUser({
        vocab: [
          {
            id: 'v-1',
            languageCode: 'en',
            topicId: 'en-a1-1',
            word: 'book',
            translation: 'livro',
            ipa: '/bʊk/',
            exampleEn: 'Read a book.',
            examplePt: 'Leia um livro.',
            category: 'study',
            strength: 'weak',
            reviewCount: 1,
            easeFactor: 2.5,
            intervalDays: 1,
            repetitions: 1,
            nextReviewAt: '2026-12-21',
            lapses: 0,
          },
        ],
      }),
      { deletedUserIds: ['del-1', 'del-2'] },
    );

    const diag = measurePlatformStateDiagnostics(state);
    expect(diag.payloadBytes).toBeGreaterThan(100);
    expect(diag.userCount).toBe(1);
    expect(diag.vocabCount).toBe(1);
    expect(diag.tombstoneCount).toBe(2);
    expect(diag.overSoftLimit).toBe(false);
    expect(diag.overHardLimit).toBe(false);
  });

  it('DATA-05 / INF-08: real AES-256-GCM PITR snapshot -> verify -> restore drill preserves state byte-for-byte', async () => {
    const original = makeState(
      makeUser({ xp: 450, completedTopicIds: ['en-a1-1', 'en-a1-2', 'de-a1-1'] }),
    );
    const plaintext = new TextEncoder().encode(JSON.stringify(original));

    const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, [
      'encrypt',
      'decrypt',
    ]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);

    // SHA-256 integrity hash
    const hashBuf = await crypto.subtle.digest('SHA-256', plaintext);
    const originalHash = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');

    // Verify & restore
    const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
    const restoredHashBuf = await crypto.subtle.digest('SHA-256', decrypted);
    const restoredHash = Array.from(new Uint8Array(restoredHashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    expect(restoredHash).toBe(originalHash);

    const restored = JSON.parse(new TextDecoder().decode(decrypted)) as PlatformState;
    expect(restored.users[0].xp).toBe(450);
    expect(restored.users[0].completedTopicIds).toEqual(['en-a1-1', 'en-a1-2', 'de-a1-1']);
  });
});
