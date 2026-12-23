/**
 * @file src/utils/__tests__/mergePrivilegeRelationalSync.test.ts
 * @description Regressões da auditoria v26.1.3 itens 2 e 4: merge não aceita
 * auto-escalação via adminUpdatedAt forjado; upserts relacionais usam só
 * colunas reais de supabase_schema.sql, erros são propagados e o pull
 * relacional devolve snapshot em camelCase aplicável via mergePlatformStates.
 */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { PlatformState, UserProfile } from '../../types/learning';
import { mergePlatformStates } from '../cloudSync/stateMerge';

const fake = vi.hoisted(() => ({
  upserts: [] as Array<{ table: string; rows: Record<string, unknown>[] }>,
  upsertErrors: {} as Record<string, { message: string } | null>,
  selectRows: {} as Record<string, Record<string, unknown>[]>,
  selectErrors: {} as Record<string, { message: string } | null>,
  authUser: { id: '11111111-1111-4111-8111-111111111111', email: 'prof@test.com' },
}));

vi.mock('../cloudSync', () => ({
  getSupabaseClient: () => ({
    auth: {
      getSession: async () => ({ data: { session: { user: fake.authUser } } }),
    },
    from: (table: string) => ({
      upsert: async (rows: Record<string, unknown> | Record<string, unknown>[]) => {
        fake.upserts.push({ table, rows: Array.isArray(rows) ? rows : [rows] });
        return { error: fake.upsertErrors[table] ?? null };
      },
      select: () => ({
        limit: async () => ({
          data: fake.selectRows[table] ?? [],
          error: fake.selectErrors[table] ?? null,
        }),
      }),
    }),
  }),
}));

import {
  pullRelationalPrimaryState,
  syncRelationalFullState,
  syncRelationalSchoolCollections,
} from '../relationalSync';

function makeUser(overrides: Partial<UserProfile>): UserProfile {
  return {
    ...DEFAULT_PLATFORM_STATE.users[0],
    id: 'stu-1',
    name: 'Aluno',
    email: 'aluno@test.com',
    role: 'student',
    isMasterAdmin: false,
    isSchoolAdmin: false,
    blocked: false,
    schoolId: 'school-a',
    xp: 10,
    ...overrides,
  };
}

function schemaColumns(table: string): Set<string> {
  const sql = fs.readFileSync(path.join(process.cwd(), 'supabase_schema.sql'), 'utf8');
  const match = sql.match(
    new RegExp(`create table if not exists public\\.${table} \\(([\\s\\S]*?)\\n\\);`),
  );
  if (!match) throw new Error(`tabela ${table} não encontrada no schema`);
  const cols = new Set<string>();
  for (const line of match[1].split('\n')) {
    const col = line.trim().match(/^([a-z_]+)\s+/);
    if (col && !['primary', 'foreign', 'unique', 'check', 'constraint'].includes(col[1])) {
      cols.add(col[1]);
    }
  }
  for (const m of sql.matchAll(
    new RegExp(`alter table public\\.${table}[^;]*?add column if not exists ([a-z_]+)`, 'g'),
  )) {
    cols.add(m[1]);
  }
  return cols;
}

describe('item 2 — guarda de merge não confia em adminUpdatedAt do cliente', () => {
  it('ignora auto-promoção local com timestamp futuro (role/admin/master/escola/desbloqueio)', () => {
    const remoteUser = makeUser({
      blocked: true,
      blockedReason: 'Suspensão',
      adminUpdatedAt: '2026-12-01T00:00:00.000Z',
    });
    const forgedLocal = makeUser({
      role: 'teacher',
      isSchoolAdmin: true,
      isMasterAdmin: true,
      blocked: false,
      blockedReason: undefined,
      schoolId: 'school-outra',
      adminUpdatedAt: '2999-01-01T00:00:00.000Z',
      xp: 999,
      completedTopicIds: ['a1-1'],
    });
    for (const preferSide of ['local', 'remote'] as const) {
      const merged = mergePlatformStates(
        { ...DEFAULT_PLATFORM_STATE, users: [forgedLocal] },
        { users: [remoteUser] },
        preferSide,
      );
      const out = merged.users.find((u) => u.email === 'aluno@test.com');
      expect(out?.role).toBe('student');
      expect(out?.isSchoolAdmin).toBe(false);
      expect(out?.isMasterAdmin).toBe(false);
      expect(out?.blocked).toBe(true);
      expect(out?.blockedReason).toBe('Suspensão');
      expect(out?.schoolId).toBe('school-a');
      expect(out?.adminUpdatedAt).toBe('2026-12-01T00:00:00.000Z');
      // Merge legítimo dos dados do próprio usuário continua funcionando.
      expect(out?.xp).toBe(999);
      expect(out?.completedTopicIds).toContain('a1-1');
    }
  });

  it('aceita mudanças restritivas locais (bloquear/rebaixar) e promoção vinda do remoto', () => {
    const blockedLocally = mergePlatformStates(
      {
        ...DEFAULT_PLATFORM_STATE,
        users: [makeUser({ role: 'student', blocked: true, blockedReason: 'Inadimplência' })],
      },
      { users: [makeUser({ role: 'teacher', isSchoolAdmin: true })] },
      'local',
    );
    const demoted = blockedLocally.users.find((u) => u.email === 'aluno@test.com');
    expect(demoted?.role).toBe('student');
    expect(demoted?.blocked).toBe(true);
    expect(demoted?.blockedReason).toBe('Inadimplência');

    // Pull: promoção/desbloqueio já persistidos no remoto valem exatamente,
    // mesmo com o local desatualizado/restritivo.
    const promotedRemotely = mergePlatformStates(
      {
        ...DEFAULT_PLATFORM_STATE,
        users: [makeUser({ blocked: true, blockedReason: 'Antigo' })],
      },
      { users: [makeUser({ role: 'teacher', isSchoolAdmin: true, schoolId: 'school-b' })] },
      'remote',
    );
    const promoted = promotedRemotely.users.find((u) => u.email === 'aluno@test.com');
    expect(promoted?.role).toBe('teacher');
    expect(promoted?.isSchoolAdmin).toBe(true);
    expect(promoted?.blocked).toBe(false);
    expect(promoted?.schoolId).toBe('school-b');
  });

  it('isMasterAdmin forjado localmente não fura tombstone de usuário deletado', () => {
    const merged = mergePlatformStates(
      {
        ...DEFAULT_PLATFORM_STATE,
        users: [makeUser({ isMasterAdmin: true, role: 'teacher' })],
        deletedUserIds: ['stu-1'],
      },
      { users: [] },
      'local',
    );
    expect(merged.users.some((u) => u.id === 'stu-1')).toBe(false);
  });
});

describe('item 4 — switch relacional alinhado ao schema, sem engolir erros', () => {
  const teacher = makeUser({
    id: 'prof-1',
    name: 'Prof',
    email: 'prof@test.com',
    role: 'teacher',
  });
  const state: PlatformState = {
    ...DEFAULT_PLATFORM_STATE,
    users: [teacher],
    schoolNotices: [
      {
        id: 'notice-1',
        schoolId: 'school-fluentbridge-main',
        authorName: 'Prof',
        title: 'Aviso',
        body: 'Corpo do aviso',
        pinned: true,
        createdAt: '2026-12-20T10:00:00.000Z',
        expiresAt: '2027-01-20T10:00:00.000Z',
      },
    ],
    customAssessments: [
      {
        id: 'assess-1',
        schoolId: 'school-fluentbridge-main',
        teacherId: 'prof-1',
        languageCode: 'en',
        title: 'Prova 1',
        description: 'Desc',
        classId: 'class-1',
        dueDate: '2026-12-30T10:00:00.000Z',
        questions: [],
        createdAt: '2026-12-20T10:00:00.000Z',
      },
    ],
    assessmentAttempts: [
      {
        id: 'attempt-1',
        assessmentId: 'assess-1',
        schoolId: 'school-fluentbridge-main',
        studentId: 'prof-1',
        studentName: 'Prof',
        scorePercent: 80,
        correctCount: 8,
        totalQuestions: 10,
        answers: [0, 1],
        completedAt: '2026-12-21T10:00:00.000Z',
      },
      {
        id: 'attempt-alheia',
        assessmentId: 'assess-1',
        schoolId: 'school-fluentbridge-main',
        studentId: 'outro-aluno',
        studentName: 'Outro',
        scorePercent: 50,
        correctCount: 5,
        totalQuestions: 10,
        answers: [0],
        completedAt: '2026-12-21T11:00:00.000Z',
      },
    ],
  };

  beforeEach(() => {
    fake.upserts = [];
    fake.upsertErrors = {};
    fake.selectRows = {};
    fake.selectErrors = {};
  });

  it('upserts das coleções escolares usam somente colunas reais do schema', async () => {
    const res = await syncRelationalSchoolCollections(state, 'https://supa.test', 'anon');
    expect(res.ok).toBe(true);
    expect(res.errors).toEqual([]);
    expect(fake.upserts.map((u) => u.table).sort()).toEqual([
      'assessment_attempts',
      'custom_assessments',
      'school_notices',
    ]);
    for (const { table, rows } of fake.upserts) {
      const cols = schemaColumns(table);
      for (const row of rows) {
        for (const key of Object.keys(row)) {
          expect(cols.has(key), `${table}.${key} não existe no schema`).toBe(true);
        }
      }
    }
    const notice = fake.upserts.find((u) => u.table === 'school_notices')?.rows[0];
    expect(notice).toMatchObject({ body: 'Corpo do aviso', pinned: true, author_name: 'Prof' });
    const attemptRows =
      fake.upserts.find((u) => u.table === 'assessment_attempts')?.rows ?? [];
    // RLS de insert exige student_id = auth.uid(): tentativa de outro aluno não vai no batch.
    expect(attemptRows).toHaveLength(1);
    expect(attemptRows[0]).toMatchObject({
      student_id: fake.authUser.id,
      student_name: 'Prof',
      score_percent: 80,
      correct_count: 8,
      total_questions: 10,
      answers: [0, 1],
    });
  });

  it('erro de upsert é propagado (ok=false + errors), não ignorado', async () => {
    fake.upsertErrors = { school_notices: { message: 'permission denied' } };
    const res = await syncRelationalSchoolCollections(state, 'https://supa.test', 'anon');
    expect(res.ok).toBe(false);
    expect(res.errors.join(' ')).toContain('school_notices');
    expect(res.errors.join(' ')).toContain('permission denied');
    expect(res.syncedTables).not.toContain('school_notices');
  });

  it('profiles upsert não envia colunas privilegiadas do cliente e propaga erro', async () => {
    fake.upsertErrors = { student_progress: { message: 'boom' } };
    const res = await syncRelationalFullState(state, 'https://supa.test', 'anon');
    const profile = fake.upserts.find((u) => u.table === 'profiles')?.rows[0] ?? {};
    expect(profile).not.toHaveProperty('role');
    expect(profile).not.toHaveProperty('blocked');
    expect(profile).not.toHaveProperty('blocked_reason');
    expect(res.ok).toBe(false);
    expect(res.errors.join(' ')).toContain('student_progress');
  });

  it('pull mapeia linhas snake_case para o snapshot e o merge aplica as coleções', async () => {
    fake.selectRows = {
      school_notices: [
        {
          id: 'notice-9',
          school_id: 'school-fluentbridge-main',
          author_name: 'Coord',
          title: 'Remoto',
          body: 'Veio da nuvem',
          pinned: false,
          expires_at: null,
          created_at: '2026-12-22T10:00:00.000Z',
        },
      ],
      custom_assessments: [
        {
          id: 'assess-9',
          school_id: 'school-fluentbridge-main',
          teacher_id: fake.authUser.id,
          language_code: 'es',
          title: 'Prova remota',
          description: null,
          class_id: null,
          due_date: null,
          questions: [{ id: 'q1' }],
          created_at: '2026-12-22T10:00:00.000Z',
        },
      ],
      assessment_attempts: [
        {
          id: 'attempt-9',
          assessment_id: 'assess-9',
          school_id: 'school-fluentbridge-main',
          student_id: fake.authUser.id,
          student_name: 'Prof',
          score_percent: 90,
          correct_count: 9,
          total_questions: 10,
          answers: [1],
          completed_at: '2026-12-22T11:00:00.000Z',
        },
      ],
    };
    const pull = await pullRelationalPrimaryState('https://supa.test', 'anon');
    expect(pull.ok).toBe(true);
    expect(pull.errors).toEqual([]);
    expect(pull.snapshot.schoolNotices?.[0]).toMatchObject({
      id: 'notice-9',
      schoolId: 'school-fluentbridge-main',
      authorName: 'Coord',
      body: 'Veio da nuvem',
    });
    expect(pull.snapshot.customAssessments?.[0]).toMatchObject({
      id: 'assess-9',
      languageCode: 'es',
      questions: [{ id: 'q1' }],
    });
    expect(pull.snapshot.assessmentAttempts?.[0]).toMatchObject({
      id: 'attempt-9',
      assessmentId: 'assess-9',
      scorePercent: 90,
      completedAt: '2026-12-22T11:00:00.000Z',
    });

    const merged = mergePlatformStates(state, pull.snapshot, 'remote');
    expect(merged.schoolNotices?.some((n) => n.id === 'notice-9')).toBe(true);
    expect(merged.customAssessments?.some((a) => a.id === 'assess-9')).toBe(true);
    expect(merged.assessmentAttempts?.some((a) => a.id === 'attempt-9')).toBe(true);
  });

  it('erro no pull é propagado sem descartar as tabelas que carregaram', async () => {
    fake.selectRows = { school_notices: [] };
    fake.selectErrors = { custom_assessments: { message: 'relation missing' } };
    const pull = await pullRelationalPrimaryState('https://supa.test', 'anon');
    expect(pull.ok).toBe(false);
    expect(pull.errors.join(' ')).toContain('custom_assessments');
    expect(pull.loadedTables).toContain('school_notices');
  });
});
