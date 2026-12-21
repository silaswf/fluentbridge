// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/onda1TeacherAndData.test.ts
 * @description Testes da Onda 1 (Blocos 1D e 1E): DATA-NEW-04 (bloqueio autoritativo no merge), DATA-NEW-05 (fb-audio policy DELETE + uid path), DATA-NEW-07 (outbox concorrente/userId/compact), DATA-NEW-08 (sem downgrade curriculumSchemaVersion).
 */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { PlatformState, UserProfile } from '../../types/learning';
import { uploadSpeakingAudioToCloud } from '../cloudAudioStorage';
import { mergePlatformStates } from '../cloudSync';
import { migrateUserCurriculumState } from '../curriculum/migrateState';
import {
  clearOfflineOutbox,
  compactOfflineOutbox,
  enqueueOfflineMutation,
  flushOfflineOutbox,
  listOutboxItems,
} from '../offlineOutbox';
import * as supabaseAuth from '../supabaseAuth';

const ROOT_DIR = path.resolve(process.cwd());

describe('Onda 1 — Teacher RBAC & Data Resilience', () => {
  beforeEach(async () => {
    vi.restoreAllMocks();
    window.localStorage.clear();
    await clearOfflineOutbox();
  });

  it('DATA-NEW-04: mergePlatformStates impede autodesbloqueio quando remote.blocked === true sem adminUpdatedAt mais novo', () => {
    const baseUser: UserProfile = {
      ...DEFAULT_PLATFORM_STATE.users[0],
      id: 'stu-blk',
      email: 'stu@test.com',
      role: 'student',
      isMasterAdmin: false,
      blocked: false,
      adminUpdatedAt: '2026-12-01T00:00:00.000Z',
    };
    const localState: PlatformState = {
      ...DEFAULT_PLATFORM_STATE,
      users: [baseUser],
    };
    const remoteState: Partial<PlatformState> = {
      users: [
        {
          ...baseUser,
          blocked: true,
          blockedReason: 'Suspensão admin',
          adminUpdatedAt: '2026-12-20T10:00:00.000Z',
        },
      ],
    };
    const merged = mergePlatformStates(localState, remoteState, 'local');
    const out = merged.users.find((u) => u.email === 'stu@test.com');
    expect(out?.blocked).toBe(true);
    expect(out?.blockedReason).toBe('Suspensão admin');
  });

  it('DATA-NEW-05: uploadSpeakingAudioToCloud prefixa auth.uid() e schema tem policy DELETE em fb-audio', async () => {
    const uploadSpy = vi.fn().mockResolvedValue({ error: null });
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue({
      auth: { getUser: async () => ({ data: { user: { id: 'uid-abc-123' } } }) },
      storage: { from: () => ({ upload: uploadSpy }) },
    } as never);

    const blob = new Blob([new Uint8Array([1, 2, 3])], { type: 'audio/webm' });
    const res = await uploadSpeakingAudioToCloud(blob, 'sub-99', {
      supabaseUrl: 'https://supa.test',
      supabaseAnonKey: 'anon-test',
      geminiApiKey: '',
    });
    expect(res.audioPath).toBe('uid-abc-123/speaking/sub-99.webm');
    expect(uploadSpy).toHaveBeenCalledTimes(1);

    const sql = fs.readFileSync(path.join(ROOT_DIR, 'supabase_schema.sql'), 'utf8');
    expect(sql).toMatch(/fb_audio_delete_own_or_admin/i);
  });

  it('DATA-NEW-07: flushOfflineOutbox preserva itens em voo, isola por userId e compactOfflineOutbox persiste', async () => {
    await enqueueOfflineMutation('srs_review', { cardId: 'c1' }, 'user-a');
    await enqueueOfflineMutation('srs_review', { cardId: 'c1' }, 'user-a');
    await enqueueOfflineMutation('srs_review', { cardId: 'c2' }, 'user-b');

    const compacted = compactOfflineOutbox();
    expect(compacted.length).toBe(2);
    expect((await listOutboxItems()).length).toBe(2);

    // Enfileira item durante o flush de user-a; user-b também não deve ser drenado
    let injected = false;
    const flushed = await flushOfflineOutbox(
      async () => {
        if (!injected) {
          injected = true;
          await enqueueOfflineMutation('lesson_complete', { topicId: 't-new' }, 'user-a');
        }
        return true;
      },
      { userId: 'user-a' },
    );

    expect(flushed.flushed).toBe(1);
    const remaining = await listOutboxItems();
    expect(remaining.some((i) => i.userId === 'user-b')).toBe(true);
    expect(remaining.some((i) => i.payload?.topicId === 't-new')).toBe(true);
  });

  it('DATA-NEW-08: migrateUserCurriculumState nunca faz downgrade de schema futuro desconhecido', () => {
    const futureUser: UserProfile = {
      ...DEFAULT_PLATFORM_STATE.users[0],
      curriculumSchemaVersion: 99,
      completedTopicIds: ['future-topic'],
    };
    const migrated = migrateUserCurriculumState(futureUser);
    expect(migrated.curriculumSchemaVersion).toBe(99);
    expect(migrated.completedTopicIds).toEqual(['future-topic']);
  });
});
