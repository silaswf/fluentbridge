// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/onda0DataAndSchema.test.ts
 * @description Testes da Onda 0 (P0): preservação das 5 coleções (DATA-NEW-01), fail-closed + CAS otimista em pushStateToCloud (DATA-NEW-02), hardening SQL RLS/RPC (SEG-NEW-02/03/05), remoção de credenciais (SEG-NEW-04/INF-NEW-01) e gates CI (QA-NEW-01).
 */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_TEACHER_ACCESS_CODE } from '../../config/appConfig';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { PlatformState } from '../../types/learning';
import { mergePlatformStates, pushStateToCloud, sanitizeStateForCloudSnapshot } from '../cloudSync';
import * as supabaseAuth from '../supabaseAuth';
import {
  loadPlatformState,
  normalizePlatformState,
  savePlatformState,
} from '../storage';

const ROOT_DIR = path.resolve(process.cwd());

describe('Onda 0 — Data Integrity, Schema Hardening, Creds & CI', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.clear();
    }
  });

  it('DATA-NEW-01: round-trip normalize -> merge -> save -> load preserva as 5 coleções', () => {
    const base: PlatformState = {
      ...DEFAULT_PLATFORM_STATE,
      schoolNotices: [
        {
          id: 'notice-1',
          schoolId: 'school-a',
          authorName: 'Prof. Silas',
          title: 'Revisão Semanal',
          body: 'Aula extra sexta-feira.',
          pinned: true,
          createdAt: '2026-12-20T10:00:00.000Z',
        },
      ],
      customAssessments: [
        {
          id: 'assess-1',
          schoolId: 'school-a',
          teacherId: 'user-master-silas',
          title: 'Prova Unidade 1',
          languageCode: 'en',
          classId: 'class-a1',
          questions: [],
          createdAt: '2026-12-20T10:00:00.000Z',
        },
      ],
      assessmentAttempts: [
        {
          id: 'att-1',
          assessmentId: 'assess-1',
          studentId: 'stu-1',
          studentName: 'Ana',
          answers: [],
          correctCount: 0,
          totalQuestions: 0,
          scorePercent: 85,
          completedAt: '2026-12-20T11:00:00.000Z',
        },
      ],
      auditLogs: [
        {
          id: 'log-1',
          actorEmail: 'silaswf@gmail.com',
          action: 'ROLE_UPDATED',
          targetLabel: 'stu-1',
          createdAt: '2026-12-20T12:00:00.000Z',
        },
      ],
      billingConfig: {
        billingEnabled: false,
        provider: 'none',
        updatedAt: '2026-12-20T12:00:00.000Z',
      },
    };

    const normalized = normalizePlatformState(base, DEFAULT_PLATFORM_STATE, []);
    expect(normalized.schoolNotices).toHaveLength(1);
    expect(normalized.customAssessments).toHaveLength(1);
    expect(normalized.assessmentAttempts).toHaveLength(1);
    expect(normalized.auditLogs).toHaveLength(1);
    expect(normalized.billingConfig?.billingEnabled).toBe(false);

    const merged = mergePlatformStates(
      normalized,
      {
        schoolNotices: [
          {
            id: 'notice-2',
            schoolId: 'school-a',
            authorName: 'Coord',
            title: 'Aviso Remoto',
            body: 'Horário novo',
            createdAt: '2026-12-20T13:00:00.000Z',
          },
        ],
        auditLogs: [
          {
            id: 'log-2',
            actorEmail: 'a@b.com',
            action: 'SCHOOL_CREATED',
            targetLabel: 'school-b',
            createdAt: '2026-12-20T13:00:00.000Z',
          },
        ],
      },
      'local',
    );
    expect(merged.schoolNotices?.map((n) => n.id)).toEqual(['notice-1', 'notice-2']);
    expect(merged.customAssessments).toHaveLength(1);
    expect(merged.assessmentAttempts).toHaveLength(1);
    expect(merged.auditLogs?.map((l) => l.id)).toEqual(['log-2', 'log-1']);
    expect(merged.billingConfig?.billingEnabled).toBe(false);

    savePlatformState(merged);
    const reloaded = loadPlatformState(DEFAULT_PLATFORM_STATE, []);
    expect(reloaded.schoolNotices).toHaveLength(2);
    expect(reloaded.customAssessments).toHaveLength(1);
    expect(reloaded.assessmentAttempts).toHaveLength(1);
    expect(reloaded.auditLogs).toHaveLength(2);
    expect(reloaded.billingConfig?.billingEnabled).toBe(false);
  });

  it('DATA-NEW-02: pushStateToCloud falha fechado no pre-fetch e usa CAS otimista contra sobrescrita', async () => {
    const stateWithCreds: PlatformState = {
      ...DEFAULT_PLATFORM_STATE,
      cloudConfig: {
        supabaseUrl: 'https://supa.test',
        supabaseAnonKey: 'anon-test',
        geminiApiKey: '',
      },
    };

    // Caso 1: erro no pre-fetch aborta sem write
    const insertSpy = vi.fn();
    const updateSpy = vi.fn();
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue({
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: null, error: { message: 'timeout' } }),
          }),
        }),
        insert: insertSpy,
        update: updateSpy,
      }),
    } as never);

    const prefetchFailRes = await pushStateToCloud(stateWithCreds);
    expect(prefetchFailRes.ok).toBe(false);
    expect(prefetchFailRes.code).toBe('prefetch_failed');
    expect(insertSpy).not.toHaveBeenCalled();
    expect(updateSpy).not.toHaveBeenCalled();

    // Caso 2: conflito persistente de concorrência (update retorna 0 linhas) -> code 'conflict'
    const conflictClient = {
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({
              data: { state: DEFAULT_PLATFORM_STATE, updated_at: '2026-12-20T10:00:00.000Z' },
              error: null,
            }),
          }),
        }),
        update: () => ({
          eq: () => ({
            eq: () => ({
              select: async () => ({ data: [], error: null }),
            }),
          }),
        }),
      }),
    };
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(conflictClient as never);

    const conflictRes = await pushStateToCloud(stateWithCreds);
    expect(conflictRes.ok).toBe(false);
    expect(conflictRes.code).toBe('conflict');

    // Caso 3: conflito na 1ª tentativa, sucesso na 2ª com re-merge
    let callIdx = 0;
    const retryClient = {
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({
              data: { state: DEFAULT_PLATFORM_STATE, updated_at: `2026-12-20T10:00:0${callIdx}.000Z` },
              error: null,
            }),
          }),
        }),
        update: () => ({
          eq: () => ({
            eq: () => ({
              select: async () => {
                callIdx += 1;
                return callIdx === 1
                  ? { data: [], error: null }
                  : { data: [{ updated_at: '2026-12-20T10:05:00.000Z' }], error: null };
              },
            }),
          }),
        }),
      }),
    };
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue(retryClient as never);

    const retryRes = await pushStateToCloud(stateWithCreds);
    expect(retryRes.ok).toBe(true);
    expect(callIdx).toBe(2);
  });

  it('SEG-NEW-04: remove credenciais hardcoded e sanitiza passwords no snapshot cloud', () => {
    expect(DEFAULT_TEACHER_ACCESS_CODE).toBe('');
    const master = DEFAULT_PLATFORM_STATE.users.find((u) => u.isMasterAdmin);
    expect(master?.password).toBe('');

    const sanitized = sanitizeStateForCloudSnapshot({
      ...DEFAULT_PLATFORM_STATE,
      users: DEFAULT_PLATFORM_STATE.users.map((u) => ({ ...u, password: 'fbk2:secret' })),
    });
    expect(sanitized.users.every((u) => u.password === '')).toBe(true);
  });

  it('SEG-NEW-02/03/05: supabase_schema.sql aplica hardening P0 na Seção 19', () => {
    const sql = fs.readFileSync(path.join(ROOT_DIR, 'supabase_schema.sql'), 'utf8');
    expect(sql).not.toMatch(/create policy "Allow anon read write school state"/i);
    expect(sql).toMatch(/revoke all on (?:table )?public\.fb_school_state from anon/i);
    expect(sql).toMatch(/guard_profile_privileged_columns/i);
    expect(sql).toMatch(/trg_guard_profile_privileged_columns/i);
    expect(sql).toMatch(/revoke all on function public\.cleanup_expired_speaking_audios\(integer\) from public, anon, authenticated/i);
    expect(sql).toMatch(/minimum allowed is 30 days/i);
  });

  it('INF-NEW-01 & QA-NEW-01: gerar-apk.bat sem senhas hardcoded e CI exige todos os gates antes de release', () => {
    const bat = fs.readFileSync(path.join(ROOT_DIR, 'gerar-apk.bat'), 'utf8');
    expect(bat).not.toMatch(/ANDROID_KEYSTORE_PASSWORD=[^\s%]/i);
    expect(bat).not.toMatch(/ANDROID_KEY_PASSWORD=[^\s%]/i);

    const wf = fs.readFileSync(path.join(ROOT_DIR, '.github', 'workflows', 'build-android-apk.yml'), 'utf8');
    expect(wf).toContain('pull_request:');
    expect(wf).toContain('unit-tests:');
    expect(wf).toContain('needs: [secret-scan, unit-tests, curriculum-audit, e2e-playwright]');
    expect(wf).toContain('needs: [secret-scan, unit-tests, curriculum-audit, e2e-playwright, build-apk]');
  });
});
