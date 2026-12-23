/**
 * @file src/utils/__tests__/studentDataIsolation.test.ts
 * @description Fase 3 — Testes obrigatórios de isolamento real por aluno (SQL §21 / v26.2.0): aluno A vs B, auto-cadastro sem aprovação manual, bloqueio de adulteração de teacher_meta/escola/snapshot legado, fluxos cruzados teacher↔aluno (submissão + feedback + áudio Signed URL + tarefa 1:1), anon negado, fixture de migração de 5 contas (1 teacher + 4 alunas) e invariantes SQL da Seção 21. Nenhum teste acessa produção.
 * @exports none
 */
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error ESM script without .d.ts declaration
import { stripSqlComments } from '../../../scripts/check-rls-policies.mjs';
import type {
  PlatformState,
  StudentSubmission,
  TeacherAssignment,
  UserProfile,
} from '../../types/learning';
import {
  assembleStaffPlatformState,
  assembleStudentPlatformState,
  extractSchoolSharedPayload,
  migrateLegacySnapshotToIsolatedPayloads,
  pruneLocalStateForIsolatedStudent,
  pullIsolatedStateFromCloud,
  pushIsolatedStateToCloud,
  type FbSchoolSharedStateRow,
  type FbUserStateRow,
  type IsolatedProfileRow,
} from '../cloudSync/isolatedSync';
import { pullStateFromCloud, pushStateToCloud } from '../cloudSync';
import * as supabaseAuth from '../supabaseAuth';

const SCHOOL_ID = 'school-fluentbridge-main';
const LEGACY_SLUG = 'fluentbridge-main';

interface InMemoryDb {
  profiles: Map<string, IsolatedProfileRow>;
  fbUserState: Map<string, FbUserStateRow>;
  fbSchoolSharedState: Map<string, FbSchoolSharedStateRow>;
  fbSchoolState: Map<string, { school_slug: string; state: Partial<PlatformState>; updated_at: string }>;
  communityPosts: Array<Record<string, unknown>>;
  communityReplies: Array<Record<string, unknown>>;
}

function makeUser(overrides: Partial<UserProfile> & { id: string; email: string; name: string }): UserProfile {
  return {
    schoolId: SCHOOL_ID,
    password: 'hashed-local-password',
    role: 'student',
    avatarColor: '#1D4ED8',
    activeLanguage: 'en',
    dialectByLanguage: { en: 'en-US' },
    accent: 'en-US',
    dailyGoalMinutes: 15,
    todayMinutes: 10,
    xp: 0,
    streakDays: 1,
    completedTopicIds: [],
    skillScores: { listening: 50, reading: 50, speaking: 50, writing: 50 },
    vocab: [],
    issuedCertificates: [],
    dailyQuests: {
      lessonsCompletedToday: 0,
      vocabReviewedToday: 0,
      tutorSessionsToday: 0,
      claimedQuestIds: [],
    },
    createdAt: '2026-12-01T00:00:00.000Z',
    ...overrides,
  };
}

/**
 * Simulador em memória que aplica fielmente a RLS e o trigger
 * `guard_fb_user_state_columns()` da Seção 21 de `supabase_schema.sql`.
 */
function createRlsMockClient(db: InMemoryDb, authUser: { id: string; email: string } | null) {
  const isAnon = !authUser;
  const ownProfile = authUser ? db.profiles.get(authUser.id) ?? null : null;
  const isMaster = authUser?.email.toLowerCase() === 'silaswf@gmail.com';
  const strictSchoolId =
    ownProfile && !ownProfile.blocked ? (ownProfile.school_id ?? null) : null;
  const isActiveSchoolUser = (sid: string) =>
    !isAnon && (isMaster || (strictSchoolId !== null && strictSchoolId === sid));
  const isSchoolStaff = (sid: string) =>
    !isAnon &&
    (isMaster ||
      Boolean(
        ownProfile &&
          !ownProfile.blocked &&
          ownProfile.school_id === sid &&
          (ownProfile.role === 'teacher' || ownProfile.is_school_admin),
      ));
  const canAccessLegacySnapshot = (slug: string) => {
    const sid =
      slug === LEGACY_SLUG
        ? SCHOOL_ID
        : slug.startsWith('school:')
          ? slug.slice(7)
          : null;
    return sid !== null && isSchoolStaff(sid);
  };

  function denied(msg: string) {
    return { data: null, error: { code: '42501', message: msg } };
  }

  function makeQuery(table: string) {
    const filters: Array<[string, unknown]> = [];
    let op: 'select' | 'insert' | 'update' | 'delete' = 'select';
    let payload: Record<string, unknown> | null = null;
    let returning = false;

    const matchRow = (row: Record<string, unknown>) =>
      filters.every(([k, v]) => row[k] === v);

    const exec = async () => {
      if (isAnon) {
        return denied(`anon denied on ${table}`);
      }

      if (table === 'profiles') {
        const rows = Array.from(db.profiles.values()).filter((p) => {
          if (!isMaster && p.id !== authUser!.id && !isSchoolStaff(p.school_id ?? '')) {
            return false;
          }
          return matchRow(p as unknown as Record<string, unknown>);
        });
        return { data: rows, error: null };
      }

      if (table === 'fb_user_state') {
        if (op === 'select') {
          const rows = Array.from(db.fbUserState.values())
            .filter(
              (r) =>
                (r.user_id === authUser!.id && isActiveSchoolUser(r.school_id)) ||
                isMaster ||
                isSchoolStaff(r.school_id),
            )
            .filter((r) => matchRow(r as unknown as Record<string, unknown>))
            .map((r) => structuredClone(r));
          return { data: rows, error: null };
        }
        if (op === 'insert') {
          const row = structuredClone(payload!) as unknown as FbUserStateRow;
          if (db.fbUserState.has(row.user_id)) {
            return { data: null, error: { code: '23505', message: 'duplicate key' } };
          }
          if (!isMaster && !isSchoolStaff(row.school_id)) {
            if (
              row.user_id !== authUser!.id ||
              row.school_id !== strictSchoolId ||
              Object.keys(row.teacher_meta ?? {}).length > 0 ||
              row.teacher_updated_at != null
            ) {
              return denied('Forbidden: student cannot set teacher_meta or foreign ownership');
            }
          }
          db.fbUserState.set(row.user_id, row);
          return { data: [row], error: null };
        }
        if (op === 'update') {
          const targets = Array.from(db.fbUserState.values()).filter((r) =>
            matchRow(r as unknown as Record<string, unknown>),
          );
          const updated: FbUserStateRow[] = [];
          for (const oldRow of targets) {
            const allowed =
              (oldRow.user_id === authUser!.id && isActiveSchoolUser(oldRow.school_id)) ||
              isMaster ||
              isSchoolStaff(oldRow.school_id);
            if (!allowed) continue;

            const nextRow = structuredClone({ ...oldRow, ...payload }) as FbUserStateRow;
            if (!isMaster && !isSchoolStaff(oldRow.school_id)) {
              if (
                nextRow.user_id !== oldRow.user_id ||
                nextRow.school_id !== oldRow.school_id ||
                JSON.stringify(nextRow.teacher_meta ?? {}) !== JSON.stringify(oldRow.teacher_meta ?? {}) ||
                (nextRow.teacher_updated_at ?? null) !== (oldRow.teacher_updated_at ?? null)
              ) {
                return denied('Forbidden: student cannot modify teacher_meta or ownership');
              }
            }
            db.fbUserState.set(oldRow.user_id, nextRow);
            updated.push(structuredClone(nextRow));
          }
          return { data: returning ? updated : updated, error: null };
        }
        return denied('delete not permitted on fb_user_state');
      }

      if (table === 'fb_school_shared_state') {
        if (op === 'select') {
          const rows = Array.from(db.fbSchoolSharedState.values())
            .filter((r) => isMaster || isActiveSchoolUser(r.school_id))
            .filter((r) => matchRow(r as unknown as Record<string, unknown>))
            .map((r) => structuredClone(r));
          return { data: rows, error: null };
        }
        if (op === 'insert') {
          const row = structuredClone(payload!) as unknown as FbSchoolSharedStateRow;
          if (!isMaster && !isSchoolStaff(row.school_id)) {
            return denied('Forbidden: student cannot write fb_school_shared_state');
          }
          if (db.fbSchoolSharedState.has(row.school_id)) {
            return { data: null, error: { code: '23505', message: 'duplicate key' } };
          }
          db.fbSchoolSharedState.set(row.school_id, row);
          return { data: [row], error: null };
        }
        if (op === 'update') {
          const targets = Array.from(db.fbSchoolSharedState.values()).filter((r) =>
            matchRow(r as unknown as Record<string, unknown>),
          );
          const updated: FbSchoolSharedStateRow[] = [];
          for (const oldRow of targets) {
            if (!isMaster && !isSchoolStaff(oldRow.school_id)) {
              return denied('Forbidden: student cannot update fb_school_shared_state');
            }
            const nextRow = structuredClone({ ...oldRow, ...payload }) as FbSchoolSharedStateRow;
            db.fbSchoolSharedState.set(oldRow.school_id, nextRow);
            updated.push(structuredClone(nextRow));
          }
          return { data: updated, error: null };
        }
        return denied('delete not permitted on fb_school_shared_state');
      }

      if (table === 'fb_school_state') {
        if (op === 'select') {
          const rows = Array.from(db.fbSchoolState.values())
            .filter((r) => canAccessLegacySnapshot(r.school_slug))
            .filter((r) => matchRow(r as unknown as Record<string, unknown>))
            .map((r) => structuredClone(r));
          return { data: rows, error: null };
        }
        if (op === 'update' || op === 'insert') {
          const slug = String(payload?.school_slug ?? filters.find(([k]) => k === 'school_slug')?.[1] ?? '');
          if (!canAccessLegacySnapshot(slug)) {
            return denied('Forbidden: legacy fb_school_state is staff-only');
          }
          if (op === 'update') {
            const targets = Array.from(db.fbSchoolState.values()).filter((r) =>
              matchRow(r as unknown as Record<string, unknown>),
            );
            const updated = targets.map((oldRow) => {
              const next = structuredClone({ ...oldRow, ...payload });
              db.fbSchoolState.set(oldRow.school_slug, next);
              return next;
            });
            return { data: updated, error: null };
          }
          db.fbSchoolState.set(slug, structuredClone(payload!) as { school_slug: string; state: Partial<PlatformState>; updated_at: string });
          return { data: [payload], error: null };
        }
        return denied('delete not permitted on fb_school_state');
      }

      if (table === 'community_posts') {
        return {
          data: db.communityPosts.filter((r) => isActiveSchoolUser(String(r.school_id ?? ''))),
          error: null,
        };
      }
      if (table === 'community_replies') {
        return { data: db.communityReplies, error: null };
      }

      return { data: [], error: null };
    };

    const builder = {
      select: (_cols?: string) => {
        if (op !== 'select') returning = true;
        return builder;
      },
      insert: (data: Record<string, unknown>) => {
        op = 'insert';
        payload = data;
        return builder;
      },
      update: (data: Record<string, unknown>) => {
        op = 'update';
        payload = data;
        return builder;
      },
      delete: () => {
        op = 'delete';
        return builder;
      },
      eq: (col: string, val: unknown) => {
        filters.push([col, val]);
        return builder;
      },
      order: () => builder,
      limit: () => builder,
      maybeSingle: async () => {
        const res = await exec();
        if (res.error) return { data: null, error: res.error };
        const arr = res.data as unknown[];
        return { data: arr[0] ?? null, error: null };
      },
      then: (
        onFulfilled: (v: { data: unknown; error: { code: string; message: string } | null }) => unknown,
        onRejected?: (e: unknown) => unknown,
      ) => exec().then(onFulfilled, onRejected),
    };
    return builder;
  }

  return {
    auth: {
      getSession: async () => ({
        data: {
          session: authUser ? { user: { id: authUser.id, email: authUser.email } } : null,
        },
      }),
    },
    from: (table: string) => makeQuery(table),
  };
}

function makeFixture5Accounts(): {
  legacyState: PlatformState;
  profilesByEmail: Record<string, IsolatedProfileRow>;
  db: InMemoryDb;
} {
  const teacher = makeUser({
    id: 'uuid-teacher',
    email: 'silaswf@gmail.com',
    name: 'Prof. Silas',
    role: 'teacher',
    isMasterAdmin: true,
    isSchoolAdmin: true,
    teacherInviteCode: 'SILAS-INVITE-01',
    xp: 900,
    completedTopicIds: ['en-a1-1'],
  });

  const makeStudent = (num: number, xp: number, classId: string) =>
    makeUser({
      id: `uuid-student-${num}`,
      email: `aluna${num}@example.test`,
      name: `Aluna ${num}`,
      classId,
      assignedTeacherId: teacher.id,
      enrollmentType: 'class',
      xp,
      streakDays: num + 1,
      completedTopicIds: [`en-a1-${num}`, `en-a2-${num}`],
      masteryByConcept: { [`concept_${num}`]: 0.75 },
      checkpointResults: {
        [`chk-en-mod-${num}`]: {
          scorePercent: 88,
          passed: true,
          attempts: 1,
          completedAt: '2026-12-10',
        },
      },
      vocab: [
        {
          id: `v-${num}-1`,
          topicId: `en-a1-${num}`,
          word: `word${num}`,
          translation: `palavra${num}`,
          ipa: '/wɜːrd/',
          exampleEn: `Example ${num}.`,
          examplePt: `Exemplo ${num}.`,
          category: 'Core',
          strength: 'mastered',
          reviewCount: 4,
          intervalDays: 10,
          easeFactor: 2.5,
        },
      ],
      mistakeBank: [
        {
          id: `m-${num}-1`,
          languageCode: 'en',
          topicId: `en-a1-${num}`,
          topicTitle: `Unidade ${num}`,
          skill: 'grammar',
          prompt: 'Fill blank',
          studentAnswer: 'go',
          expectedAnswer: 'goes',
          explanation: '3rd person -s',
          createdAt: '2026-12-11',
          reviewCount: 1,
        },
      ],
      weeklyStudyPlan: {
        weekKey: '2026-W51',
        generatedAt: '2026-12-15T00:00:00.000Z',
        source: 'local',
        focusSummaryPt: `Foco ${num}`,
        days: [],
      },
    });

  const s1 = makeStudent(1, 320, 'class-a1');
  const s2 = makeStudent(2, 480, 'class-a1');
  const s3 = makeStudent(3, 150, 'class-a2');
  const s4 = makeStudent(4, 610, 'class-a2');

  const submissions: StudentSubmission[] = [
    {
      id: 'sub-1-reviewed',
      schoolId: SCHOOL_ID,
      languageCode: 'en',
      type: 'speaking',
      studentId: s1.id,
      studentName: s1.name,
      classId: 'class-a1',
      teacherId: teacher.id,
      topicId: 'en-a1-1',
      topicTitle: 'Greetings',
      promptPt: 'Fale',
      responseText: 'Hello teacher',
      audioPath: `${s1.id}/speaking/sub-1-reviewed.webm`,
      status: 'reviewed',
      teacherFeedback: 'Ótima entonação!',
      teacherBadge: 'Pronúncia Clara',
      teacherAudioNoteUrl: 'https://storage.test/signed/teacher-note-1.webm?token=sig',
      teacherAudioDurationSec: 8,
      createdAt: '2026-12-12',
    },
    {
      id: 'sub-2-pending',
      schoolId: SCHOOL_ID,
      languageCode: 'en',
      type: 'writing',
      studentId: s2.id,
      studentName: s2.name,
      topicId: 'en-a1-2',
      topicTitle: 'Family',
      promptPt: 'Escreva',
      responseText: 'I have two sisters.',
      status: 'pending',
      createdAt: '2026-12-13',
    },
  ];

  const assignments: TeacherAssignment[] = [
    {
      id: 'asg-class-a1',
      schoolId: SCHOOL_ID,
      title: 'Revisão Turma A1',
      description: 'Fazer unidade 2',
      classId: 'class-a1',
      languageCode: 'en',
      dueDate: '2026-12-28',
      createdAt: '2026-12-15',
      createdBy: teacher.name,
    },
    {
      id: 'asg-private-s1',
      schoolId: SCHOOL_ID,
      title: 'Tarefa VIP Aluna 1',
      description: 'Praticar pronúncia TH',
      studentId: s1.id,
      languageCode: 'en',
      dueDate: '2026-12-29',
      createdAt: '2026-12-16',
      createdBy: teacher.name,
    },
  ];

  const legacyState: PlatformState = {
    schoolName: 'FluentBridge Academy',
    schools: [
      {
        id: SCHOOL_ID,
        slug: 'fluentbridge',
        name: 'FluentBridge Academy',
        inviteCode: 'FB-SCHOOL-2026',
        primaryColor: '#116DFF',
        geminiApiKey: 'fake-gemini-key-must-be-stripped',
        status: 'active',
        createdAt: '2026-01-01',
      },
    ],
    teacherName: 'Prof. Silas',
    teacherAccessCode: 'TEACHER-SECRET-ACCESS',
    currentUserId: null,
    classes: [
      {
        id: 'class-a1',
        schoolId: SCHOOL_ID,
        teacherId: teacher.id,
        name: 'Turma A1',
        code: 'A1-2026',
        level: 'A1',
        schedule: 'Seg/Qua 19h',
        description: 'Iniciantes',
        createdAt: '2026-01-10',
      },
    ],
    users: [teacher, s1, s2, s3, s4],
    customTopics: [],
    submissions,
    assignments,
    liveSessions: [
      {
        id: 'live-1',
        schoolId: SCHOOL_ID,
        languageCode: 'en',
        teacherId: teacher.id,
        teacherName: teacher.name,
        classId: 'class-a1',
        title: 'Conversação A1',
        scheduledAt: '2026-12-24T19:00:00.000Z',
        durationMin: 50,
        roomSlug: 'fb-a1',
        status: 'scheduled',
        notes: 'Trazer dúvidas',
        attendance: { [s1.id]: 'present', [s2.id]: 'absent' },
        participationScore: { [s1.id]: 95 },
        createdAt: '2026-12-10',
      },
    ],
    schoolNotices: [
      {
        id: 'notice-1',
        schoolId: SCHOOL_ID,
        authorName: 'Prof. Silas',
        title: 'Recesso de Natal',
        body: 'Retornamos dia 02/01.',
        createdAt: '2026-12-15',
      },
    ],
    customAssessments: [
      {
        id: 'assess-1',
        schoolId: SCHOOL_ID,
        teacherId: teacher.id,
        languageCode: 'en',
        title: 'Prova A1',
        questions: [],
        createdAt: '2026-12-10',
      },
    ],
    assessmentAttempts: [
      {
        id: 'att-s1-1',
        assessmentId: 'assess-1',
        schoolId: SCHOOL_ID,
        studentId: s1.id,
        studentName: s1.name,
        scorePercent: 90,
        correctCount: 9,
        totalQuestions: 10,
        answers: [0, 1, 2],
        completedAt: '2026-12-18',
      },
    ],
    auditLogs: [
      {
        id: 'log-1',
        actorEmail: teacher.email,
        action: 'block_user',
        targetLabel: 'test',
        schoolId: SCHOOL_ID,
        createdAt: '2026-12-18T12:00:00.000Z',
      },
    ],
    billingConfig: {
      billingEnabled: false,
      provider: 'none',
      freeNoticePt: 'Gratuito',
    },
    cloudConfig: {
      supabaseUrl: 'https://mock.supabase.co',
      supabaseAnonKey: 'mock-anon-key',
      geminiApiKey: 'AIzaSyLOCAL_ONLY',
    },
  };

  const profilesByEmail: Record<string, IsolatedProfileRow> = {};
  const profiles = new Map<string, IsolatedProfileRow>();
  for (const u of legacyState.users) {
    const row: IsolatedProfileRow = {
      id: u.id,
      email: u.email,
      full_name: u.name,
      role: u.role,
      school_id: SCHOOL_ID,
      is_school_admin: Boolean(u.isSchoolAdmin),
      blocked: false,
      cloud_sync_member: true,
    };
    profilesByEmail[u.email.toLowerCase()] = row;
    profiles.set(u.id, row);
  }

  const db: InMemoryDb = {
    profiles,
    fbUserState: new Map(),
    fbSchoolSharedState: new Map(),
    fbSchoolState: new Map([
      [LEGACY_SLUG, { school_slug: LEGACY_SLUG, state: structuredClone(legacyState), updated_at: '2026-12-23T00:00:00.000Z' }],
    ]),
    communityPosts: [],
    communityReplies: [],
  };

  return { legacyState, profilesByEmail, db };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Isolamento de dados por aluno (SQL §21 / v26.2.0)', () => {
  it('1. Aluno A não lê nem escreve dado pessoal do Aluno B (inclusive tentando user_id de B diretamente)', async () => {
    const { legacyState, profilesByEmail, db } = makeFixture5Accounts();
    const migrated = migrateLegacySnapshotToIsolatedPayloads(legacyState, profilesByEmail);
    for (const row of migrated.userRows) db.fbUserState.set(row.user_id, row);
    db.fbSchoolSharedState.set(migrated.sharedRow.school_id, migrated.sharedRow);

    const clientA = createRlsMockClient(db, { id: 'uuid-student-1', email: 'aluna1@example.test' });
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(clientA as never);

    // Tentativa direta por API de ler ou adulterar linha da aluna 2
    const directReadB = await clientA.from('fb_user_state').select('*').eq('user_id', 'uuid-student-2').maybeSingle();
    expect(directReadB.data).toBeNull();

    const directUpdateB = await clientA
      .from('fb_user_state')
      .update({ student_state: { hacked: true } })
      .eq('user_id', 'uuid-student-2');
    expect(directUpdateB.data).toEqual([]);
    expect((db.fbUserState.get('uuid-student-2')?.student_state as { profile: UserProfile }).profile.xp).toBe(480);

    // Pull isolado da Aluna 1 só traz ela + diretório de professor (sem Aluna 2/3/4, sem admin)
    const pullRes = await pullIsolatedStateFromCloud('https://mock.supabase.co', 'mock-anon');
    expect(pullRes.ok).toBe(true);
    expect(pullRes.mode).toBe('student');
    const returnedEmails = (pullRes.state?.users ?? []).map((u) => u.email).filter(Boolean);
    expect(returnedEmails).toEqual(['aluna1@example.test']);
    expect(pullRes.state?.submissions?.map((s) => s.id)).toEqual(['sub-1-reviewed']);
    expect(pullRes.state?.assessmentAttempts?.map((a) => a.id)).toEqual(['att-s1-1']);
    expect(pullRes.state?.assignments?.map((a) => a.id)).toEqual(['asg-class-a1', 'asg-private-s1']);
    expect(pullRes.state?.teacherAccessCode).toBeUndefined();
    expect(pullRes.state?.auditLogs).toBeUndefined();
  });

  it('2. Aluno recém-cadastrado (cloud_sync_member = false, SEM aprovação manual) sincroniza imediatamente', async () => {
    const { legacyState, profilesByEmail, db } = makeFixture5Accounts();
    const migrated = migrateLegacySnapshotToIsolatedPayloads(legacyState, profilesByEmail);
    db.fbSchoolSharedState.set(migrated.sharedRow.school_id, migrated.sharedRow);

    const newUid = 'uuid-new-signup';
    const newEmail = 'nova.aluna@example.test';
    db.profiles.set(newUid, {
      id: newUid,
      email: newEmail,
      full_name: 'Nova Aluna',
      role: 'student',
      school_id: SCHOOL_ID,
      is_school_admin: false,
      blocked: false,
      cloud_sync_member: false, // SEM aprovação manual!
    });

    const clientNew = createRlsMockClient(db, { id: newUid, email: newEmail });
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(clientNew as never);

    // Não acessa snapshot legado da escola
    const legacyTry = await clientNew.from('fb_school_state').select('*').eq('school_slug', LEGACY_SLUG).maybeSingle();
    expect(legacyTry.data).toBeNull();

    // Sincroniza o próprio pacote via fachada pushStateToCloud / pullStateFromCloud
    const localNewUser = makeUser({ id: newUid, email: newEmail, name: 'Nova Aluna', xp: 45 });
    const pushRes = await pushStateToCloud({
      ...legacyState,
      users: [localNewUser],
      submissions: [],
      assessmentAttempts: [],
      cloudConfig: { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'mock-anon', geminiApiKey: '' },
    });
    expect(pushRes.ok).toBe(true);
    expect(db.fbUserState.has(newUid)).toBe(true);
    expect((db.fbUserState.get(newUid)?.student_state.profile as UserProfile).xp).toBe(45);

    const pullRes = await pullStateFromCloud('https://mock.supabase.co', 'mock-anon');
    expect(pullRes.ok).toBe(true);
    expect(pullRes.state?.classes?.map((c) => c.id)).toEqual(['class-a1']);
    expect(pullRes.state?.schoolNotices?.map((n) => n.id)).toEqual(['notice-1']);
    expect(pullRes.state?.users?.find((u) => u.email === newEmail)?.xp).toBe(45);
  });

  it('3. Aluno é bloqueado ao tentar alterar teacher_meta, escrever fb_school_shared_state ou ler/escrever fb_school_state', async () => {
    const { legacyState, profilesByEmail, db } = makeFixture5Accounts();
    const migrated = migrateLegacySnapshotToIsolatedPayloads(legacyState, profilesByEmail);
    for (const row of migrated.userRows) db.fbUserState.set(row.user_id, row);
    db.fbSchoolSharedState.set(migrated.sharedRow.school_id, migrated.sharedRow);

    const clientA = createRlsMockClient(db, { id: 'uuid-student-1', email: 'aluna1@example.test' });
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(clientA as never);

    const forgeTeacherMeta = await clientA
      .from('fb_user_state')
      .update({ teacher_meta: { gradedSubmissions: { fake: { status: 'reviewed', teacherBadge: '100%' } } } })
      .eq('user_id', 'uuid-student-1');
    expect(forgeTeacherMeta.error?.code).toBe('42501');

    const writeShared = await clientA
      .from('fb_school_shared_state')
      .update({ state: { schoolName: 'Hacked' } })
      .eq('school_id', SCHOOL_ID);
    expect(writeShared.error?.code).toBe('42501');

    const writeLegacy = await clientA
      .from('fb_school_state')
      .update({ state: { schoolName: 'Hacked' } })
      .eq('school_slug', LEGACY_SLUG);
    expect(writeLegacy.error?.code).toBe('42501');

    // Adulteração local de role/isMasterAdmin no push não promove no servidor
    const forgedUser = makeUser({
      id: 'uuid-student-1',
      email: 'aluna1@example.test',
      name: 'Aluna 1',
      role: 'teacher',
      isMasterAdmin: true,
      xp: 350,
    });
    const pushRes = await pushIsolatedStateToCloud({
      ...legacyState,
      users: [forgedUser],
      cloudConfig: { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'mock-anon', geminiApiKey: '' },
    });
    expect(pushRes.ok).toBe(true);
    expect(pushRes.mode).toBe('student');
    const savedProfile = db.fbUserState.get('uuid-student-1')?.student_state.profile as UserProfile;
    expect(savedProfile.role).toBe('student');
    expect(savedProfile.isMasterAdmin).toBeUndefined();
    expect(savedProfile.xp).toBe(350);
  });

  it('4. Fluxo cruzado professor↔aluno preserva XP simultâneo, feedback em áudio Signed URL e tarefa 1:1', async () => {
    const { legacyState, profilesByEmail, db } = makeFixture5Accounts();
    const migrated = migrateLegacySnapshotToIsolatedPayloads(legacyState, profilesByEmail);
    for (const row of migrated.userRows) db.fbUserState.set(row.user_id, row);
    db.fbSchoolSharedState.set(migrated.sharedRow.school_id, migrated.sharedRow);

    // Professor corrige submissão pendente da Aluna 2 com feedback + áudio Signed URL
    const teacherClient = createRlsMockClient(db, { id: 'uuid-teacher', email: 'silaswf@gmail.com' });
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(teacherClient as never);

    const teacherPull = await pullIsolatedStateFromCloud('https://mock.supabase.co', 'mock-anon');
    expect(teacherPull.ok).toBe(true);
    expect(teacherPull.mode).toBe('staff');
    expect(teacherPull.state?.users?.length).toBe(5);
    expect(teacherPull.state?.submissions?.length).toBe(2);

    const gradedState: PlatformState = {
      ...legacyState,
      submissions: legacyState.submissions.map((s) =>
        s.id === 'sub-2-pending'
          ? {
              ...s,
              status: 'reviewed',
              teacherFeedback: 'Excelente construção!',
              teacherAudioNoteUrl: 'https://storage.test/signed/note-2.webm?token=ok',
              teacherAudioDurationSec: 12,
            }
          : s,
      ),
      cloudConfig: { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'mock-anon', geminiApiKey: '' },
    };

    const teacherPush = await pushIsolatedStateToCloud(gradedState);
    expect(teacherPush.ok).toBe(true);
    expect(teacherPush.mode).toBe('staff');

    // Aluna 2 puxa seu estado e vê a correção + áudio sem perder seu XP (480)
    const student2Client = createRlsMockClient(db, { id: 'uuid-student-2', email: 'aluna2@example.test' });
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(student2Client as never);
    const s2Pull = await pullIsolatedStateFromCloud('https://mock.supabase.co', 'mock-anon');
    expect(s2Pull.ok).toBe(true);
    const sub2 = s2Pull.state?.submissions?.find((s) => s.id === 'sub-2-pending');
    expect(sub2?.status).toBe('reviewed');
    expect(sub2?.teacherFeedback).toBe('Excelente construção!');
    expect(sub2?.teacherAudioNoteUrl).toBe('https://storage.test/signed/note-2.webm?token=ok');
    expect(s2Pull.state?.users?.find((u) => u.email === 'aluna2@example.test')?.xp).toBe(480);
  });

  it('5. anon é negado em todas as tabelas de estado e comunidade', async () => {
    const { db } = makeFixture5Accounts();
    const anonClient = createRlsMockClient(db, null);
    for (const tbl of [
      'fb_user_state',
      'fb_school_shared_state',
      'fb_school_state',
      'community_posts',
      'community_replies',
    ]) {
      const res = await anonClient.from(tbl).select('*').maybeSingle();
      expect(res.error?.code).toBe('42501');
    }
  });

  it('6. Migração da fixture de 5 contas (1 teacher + 4 alunas) não perde nenhum campo nem vaza segredo', () => {
    const { legacyState, profilesByEmail } = makeFixture5Accounts();
    const snapshotBefore = JSON.stringify(legacyState);
    const res = migrateLegacySnapshotToIsolatedPayloads(legacyState, profilesByEmail);

    expect(res.orphanEmails).toEqual([]);
    expect(res.userRows.length).toBe(5);

    // Soma de XP e submissões preservadas
    const legacyXp = legacyState.users.reduce((acc, u) => acc + u.xp, 0);
    const migratedXp = res.userRows.reduce((acc, r) => acc + (r.student_state.profile?.xp ?? 0), 0);
    expect(migratedXp).toBe(legacyXp);

    const migratedSubs = res.userRows.reduce((acc, r) => acc + (r.student_state.submissions?.length ?? 0), 0);
    expect(migratedSubs).toBe(legacyState.submissions.length);

    // Nenhum segredo vaza em fb_school_shared_state nem em fb_user_state
    const sharedJson = JSON.stringify(res.sharedRow.state);
    expect(sharedJson).not.toContain('TEACHER-SECRET-ACCESS');
    expect(sharedJson).not.toContain('AIzaSyFAKEKEY_MUST_BE_STRIPPED');
    expect(sharedJson).not.toContain('aluna1@example.test');
    expect(sharedJson).not.toContain('attendance');
    expect(extractSchoolSharedPayload(legacyState).assignments.map((a) => a.id)).toEqual(['asg-class-a1']);

    // Reconstrução staff devolve 5 usuários, 2 submissões, 1 tentativa e todos os campos admin
    const staffState = assembleStaffPlatformState(
      res.userRows,
      Object.values(profilesByEmail),
      res.sharedRow,
      res.adminOnly,
    );
    expect(staffState.users?.length).toBe(5);
    expect(staffState.submissions?.length).toBe(2);
    expect(staffState.assessmentAttempts?.length).toBe(1);
    expect(staffState.teacherAccessCode).toBe('TEACHER-SECRET-ACCESS');
    expect(staffState.auditLogs?.length).toBe(1);

    // Reconstrução student isola estritamente a Aluna 1
    const s1Row = res.userRows.find((r) => r.user_email === 'aluna1@example.test')!;
    const s1State = assembleStudentPlatformState(profilesByEmail['aluna1@example.test'], s1Row, res.sharedRow);
    expect(s1State.users?.find((u) => u.email === 'aluna1@example.test')?.vocab.length).toBe(1);
    expect(s1State.users?.find((u) => u.email === 'aluna1@example.test')?.mistakeBank?.length).toBe(1);
    expect(s1State.users?.some((u) => u.email === 'aluna2@example.test')).toBe(false);

    // Fixture legado intacto (nunca mutado/apagado)
    expect(JSON.stringify(legacyState)).toBe(snapshotBefore);
  });

  it('7. supabase_schema.sql Seção 21 fecha comunidade, exige isolamento e remove cloud_sync_member de can_access_school_snapshot', () => {
    const clean = stripSqlComments(
      fs.readFileSync(path.resolve(process.cwd(), 'supabase_schema.sql'), 'utf8'),
    );
    expect(clean).toMatch(/create\s+table\s+if\s+not\s+exists\s+public\.fb_user_state/i);
    expect(clean).toMatch(/create\s+table\s+if\s+not\s+exists\s+public\.fb_school_shared_state/i);
    expect(clean).toMatch(/create\s+trigger\s+trg_guard_fb_user_state_columns/i);
    expect(clean).toMatch(/function\s+public\.migrate_legacy_school_snapshot_to_isolated/i);
    expect(clean).toMatch(/function\s+public\.verify_isolated_state_migration/i);
    expect(clean).toMatch(/drop\s+policy\s+if\s+exists\s+"community_posts_select"/i);
    expect(clean).toMatch(/drop\s+policy\s+if\s+exists\s+"community_replies_select"/i);

    // Última definição de can_access_school_snapshot não pode mais conter cloud_sync_member
    const matches = [
      ...clean.matchAll(
        /create\s+or\s+replace\s+function\s+public\.can_access_school_snapshot\s*\([\s\S]*?\$\$([\s\S]*?)\$\$/gi,
      ),
    ];
    expect(matches.length).toBeGreaterThanOrEqual(2);
    const finalCanAccessBody = matches[matches.length - 1][1];
    expect(finalCanAccessBody).not.toMatch(/cloud_sync_member/i);
    expect(finalCanAccessBody).toMatch(/role\s*=\s*'teacher'/i);
  });

  it('8. Fallback zero-downtime só em schema_not_migrated (42P01/PGRST205); 42501 continua fail-closed', async () => {
    const { legacyState } = makeFixture5Accounts();
    const makeTableErrorClient = (code: string, message: string) => {
      const legacyRow = {
        school_slug: LEGACY_SLUG,
        state: legacyState,
        updated_at: '2026-12-23T10:00:00.000Z',
      };
      const makeBuilder = (table: string) => {
        const b = {
          select: () => b,
          update: () => b,
          insert: () => b,
          eq: () => b,
          limit: () => b,
          order: () => b,
          maybeSingle: async () => {
            if (table === 'profiles') {
              return {
                data: {
                  id: 'uuid-student-1',
                  email: 'aluna1@example.test',
                  role: 'student',
                  school_id: SCHOOL_ID,
                  is_school_admin: false,
                  blocked: false,
                  cloud_sync_member: true,
                },
                error: null,
              };
            }
            if (table === 'fb_school_shared_state' || table === 'fb_user_state') {
              return { data: null, error: { code, message } };
            }
            if (table === 'fb_school_state') {
              return { data: legacyRow, error: null };
            }
            return { data: null, error: null };
          },
          then: (
            onFulfilled: (v: { data: unknown; error: { code: string; message: string } | null }) => unknown,
          ) => {
            if (table === 'fb_school_shared_state' || table === 'fb_user_state') {
              return Promise.resolve({ data: null, error: { code, message } }).then(onFulfilled);
            }
            if (table === 'fb_school_state') {
              return Promise.resolve({ data: [legacyRow], error: null }).then(onFulfilled);
            }
            return Promise.resolve({ data: [], error: null }).then(onFulfilled);
          },
        };
        return b;
      };
      return {
        auth: {
          getSession: async () => ({
            data: { session: { user: { id: 'uuid-student-1', email: 'aluna1@example.test' } } },
          }),
        },
        from: (table: string) => makeBuilder(table),
      };
    };

    // Caso 1: tabela §21 ainda não existe (42P01) -> fallback seguro para fb_school_state (§20)
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(
      makeTableErrorClient('42P01', 'relation "public.fb_school_shared_state" does not exist') as never,
    );
    const pullFallback = await pullStateFromCloud('https://mock.supabase.co', 'mock-anon');
    expect(pullFallback.ok).toBe(true);
    expect(pullFallback.state?.schoolName).toBe('FluentBridge Academy');

    const pushFallback = await pushStateToCloud({
      ...legacyState,
      cloudConfig: { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'mock-anon', geminiApiKey: '' },
    });
    expect(pushFallback.ok).toBe(true);

    // Caso 2: erro PGRST205 (PostgREST sem tabela no schema cache) -> fallback também permitido
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(
      makeTableErrorClient('PGRST205', "Could not find the table 'public.fb_school_shared_state'") as never,
    );
    const pullPgrst = await pullStateFromCloud('https://mock.supabase.co', 'mock-anon');
    expect(pullPgrst.ok).toBe(true);

    // Caso 3: erro 42501 (permissão negada) -> NUNCA faz fallback (fail-closed)
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(
      makeTableErrorClient('42501', 'permission denied for table fb_school_shared_state') as never,
    );
    const pullDenied = await pullStateFromCloud('https://mock.supabase.co', 'mock-anon');
    expect(pullDenied.ok).toBe(false);
    expect(pullDenied.message).toContain('42501');

    const pushDenied = await pushStateToCloud({
      ...legacyState,
      cloudConfig: { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'mock-anon', geminiApiKey: '' },
    });
    expect(pushDenied.ok).toBe(false);
    expect(pushDenied.message).toContain('42501');
  });

  it('9. pruneLocalStateForIsolatedStudent limpa dados alheios/admin do cache local sem perder progresso próprio', () => {
    const { legacyState } = makeFixture5Accounts();
    const pruned = pruneLocalStateForIsolatedStudent(
      legacyState,
      'aluna1@example.test',
      'uuid-student-1',
    );

    const remainingEmails = pruned.users.map((u) => u.email).filter(Boolean);
    expect(remainingEmails).toEqual(['aluna1@example.test']);
    expect(pruned.users.find((u) => u.email === 'aluna1@example.test')?.xp).toBe(320);
    expect(pruned.users.find((u) => u.email === 'aluna1@example.test')?.vocab.length).toBe(1);
    expect(pruned.submissions.map((s) => s.id)).toEqual(['sub-1-reviewed']);
    expect(pruned.assessmentAttempts?.map((a) => a.id)).toEqual(['att-s1-1']);
    expect(pruned.assignments?.map((a) => a.id)).toEqual(['asg-class-a1', 'asg-private-s1']);
    expect(pruned.auditLogs).toEqual([]);
    expect(pruned.deletedUserIds).toEqual([]);
    expect(pruned.teacherAccessCode).toBeUndefined();
    expect(pruned.billingConfig).toBeUndefined();
    expect(pruned.schools?.[0]?.geminiApiKey).toBe('');
    // Stub do professor preservado sem e-mail nem flags administrativas
    const teacherStub = pruned.users.find((u) => u.role === 'teacher');
    expect(teacherStub?.email).toBe('');
    expect(teacherStub?.isMasterAdmin).toBeUndefined();
  });
});
