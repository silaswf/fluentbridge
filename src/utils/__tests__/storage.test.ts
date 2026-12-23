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
  preferStrongerPasswordHash,
  verifyPassword,
  verifyPasswordAsync,
} from '../storage';

// Hash fbk2: (formato legado sem salt) da senha 'secreta2026', como persistido antes da correção.
const LEGACY_FBK2_VECTOR = 'fbk2:22bd2e7bcf9dfe54e16ecc50090f7e34';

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

  it('hashPassword síncrono gera fbp2: (nunca fbk2:) e verifyPassword autentica fbp2: localmente', async () => {
    const hashed = hashPassword('secreta2026');
    expect(hashed).toMatch(/^fbp2:[0-9a-f]{32}:[0-9a-f]{64}$/);
    // Login local síncrono com hash PBKDF2 (antes retornava sempre false).
    expect(verifyPassword('secreta2026', hashed)).toBe(true);
    // Compatibilidade cruzada: hash síncrono verifica no caminho async e vice-versa.
    expect(await verifyPasswordAsync('secreta2026', hashed)).toBe(true);
    const asyncHash = await hashPasswordAsync('secreta2026');
    expect(verifyPassword('secreta2026', asyncHash)).toBe(true);
    expect(verifyPassword('errada', asyncHash)).toBe(false);
    // Formatos adulterados/truncados não autenticam.
    expect(verifyPassword('secreta2026', 'fbp2:zz:00')).toBe(false);
    expect(verifyPassword('secreta2026', hashed.slice(0, -2))).toBe(false);
    expect(verifyPassword('legacy', 'legacy')).toBe(false);
    expect(verifyPassword('', hashed)).toBe(false);
    // PBKDF2 de 100 mil iterações em JS puro: timeout folgado p/ contenção de CPU.
  }, 20_000);

  it('verifyPassword ainda aceita fbk2: legado já armazenado (somente verificação)', () => {
    // Vetor gerado pelo algoritmo legado fbk2: para a senha abaixo.
    expect(verifyPassword('secreta2026', LEGACY_FBK2_VECTOR)).toBe(true);
    expect(verifyPassword('errada', LEGACY_FBK2_VECTOR)).toBe(false);
  });

  it('preferStrongerPasswordHash nunca rebaixa fbp2: para fbk2:/vazio', async () => {
    const strong = await hashPasswordAsync('minhaSenha123');
    expect(preferStrongerPasswordHash(strong, LEGACY_FBK2_VECTOR)).toBe(strong);
    expect(preferStrongerPasswordHash(strong, '')).toBe(strong);
    // Migração para cima é permitida; mesmo nível troca pelo candidato (salt novo).
    const upgraded = preferStrongerPasswordHash(LEGACY_FBK2_VECTOR, strong);
    expect(upgraded).toBe(strong);
    const renewed = hashPassword('minhaSenha123');
    expect(preferStrongerPasswordHash(strong, renewed)).toBe(renewed);
    expect(preferStrongerPasswordHash('', LEGACY_FBK2_VECTOR)).toBe(LEGACY_FBK2_VECTOR);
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
