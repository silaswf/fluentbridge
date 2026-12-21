/**
 * @file src/utils/__tests__/storage.test.ts
 * @description Suíte de testes unitários Vitest validando storage, hashing PBKDF2-HMAC-SHA256 (fbp2:) e remoção do formato legado fraco (SEG-NEW-04).
 */
import { describe, expect, it } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/lessons';
import {
  hashPassword,
  hashPasswordAsync,
  normalizePlatformState,
  verifyPassword,
  verifyPasswordAsync,
} from '../storage';

describe('storage password hashing & normalization', () => {
  it('hashes passwords securely with PBKDF2 (fbp2:) and unique random salts', async () => {
    const h1 = await hashPasswordAsync('minhaSenha123');
    const h2 = await hashPasswordAsync('minhaSenha123');
    expect(h1).toMatch(/^fbp2:[0-9a-f]{32}:[0-9a-f]{64}$/);
    expect(h2).toMatch(/^fbp2:[0-9a-f]{32}:[0-9a-f]{64}$/);
    expect(h1).not.toBe(h2);
    expect(await verifyPasswordAsync('minhaSenha123', h1)).toBe(true);
    expect(await verifyPasswordAsync('errada', h1)).toBe(false);
    expect(await verifyPasswordAsync('', h1)).toBe(false);
  });

  it('rejects plaintext passwords and legacy weak prefix in verifyPassword', () => {
    const hashed = hashPassword('secreta2026');
    expect(hashed).toMatch(/^fbk2:[0-9a-f]{32}$/);
    expect(verifyPassword('secreta2026', hashed)).toBe(true);
    expect(verifyPassword('errada', hashed)).toBe(false);
    expect(verifyPassword('legacy', 'legacy')).toBe(false);
    expect(verifyPassword('', hashed)).toBe(false);
  });

  it('always preserves Master Admin silaswf@gmail.com with no hardcoded password on normalize', () => {
    const normalized = normalizePlatformState(
      { users: [] },
      DEFAULT_PLATFORM_STATE,
      [],
    );
    const master = normalized.users.find(
      (u) => u.email.toLowerCase() === 'silaswf@gmail.com',
    );
    expect(master).toBeDefined();
    expect(master?.role).toBe('teacher');
    expect(master?.isMasterAdmin).toBe(true);
    expect(master?.teacherInviteCode).toBe('PROF-SILAS');
    expect(master?.password).toBe('');
  });

  it('preserves VIP linking and unlink notice fields when normalizing users', () => {
    const normalized = normalizePlatformState(
      {
        users: [
          {
            ...DEFAULT_PLATFORM_STATE.users[0],
            id: 'stu-vip-norm',
            name: 'Aluno VIP',
            email: 'vip.norm@teste.com',
            role: 'student',
            isMasterAdmin: false,
            assignedTeacherId: 'user-teacher-silas',
            enrollmentType: 'vip',
            unlinkedNoticePending: true,
            unlinkedByTeacherName: 'Prof. Silas',
          },
        ],
      },
      DEFAULT_PLATFORM_STATE,
      [],
    );
    const vip = normalized.users.find((u) => u.id === 'stu-vip-norm');
    expect(vip?.assignedTeacherId).toBe('user-teacher-silas');
    expect(vip?.enrollmentType).toBe('vip');
    expect(vip?.unlinkedNoticePending).toBe(true);
    expect(vip?.unlinkedByTeacherName).toBe('Prof. Silas');
  });
});
