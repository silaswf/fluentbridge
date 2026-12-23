/**
 * @file src/utils/__tests__/auditFixEmbeddedSqlAdminRole.test.ts
 * @description Regressão de integração da auditoria v26.1.3: (A) SQL embutido em cloudSync.ts não pode reabrir o snapshot/grants fechados por supabase_schema.sql §6/§20 nem orientar concessão ampla em erro 42501; (B) isAdminAuth do Worker exige AMBOS e-mail em ADMIN_EMAILS e app_metadata.role de admin (antes era OU), com user_metadata ignorado.
 * @exports none
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SUPABASE_SQL_SCHEMA } from '../cloudSync';
// @ts-expect-error Worker JS module without .d.ts
import { isAdminAuth } from '../../../cloudflare-worker/lib/auth.js';

const cloudSyncSource = fs.readFileSync(
  path.resolve(process.cwd(), 'src/utils/cloudSync.ts'),
  'utf8',
);

describe('auditoria integração A — SQL embutido não reabre permissões', () => {
  it('SUPABASE_SQL_SCHEMA não contém grant amplo, default privileges amplos nem policy de snapshot para qualquer autenticado', () => {
    expect(SUPABASE_SQL_SCHEMA).not.toMatch(/grant\s+all\b/i);
    expect(SUPABASE_SQL_SCHEMA).not.toMatch(/alter\s+default\s+privileges[^;]*\bgrant\b/i);
    expect(SUPABASE_SQL_SCHEMA).not.toMatch(/create\s+policy/i);
    expect(SUPABASE_SQL_SCHEMA).not.toMatch(/fb_school_state_authenticated_scoped/i);
    expect(SUPABASE_SQL_SCHEMA).not.toMatch(/using\s*\(\s*auth\.uid\(\)\s+is\s+not\s+null\s*\)/i);
  });

  it('SUPABASE_SQL_SCHEMA é só aviso comentado apontando para o schema versionado e isolamento §21', () => {
    const executableLines = SUPABASE_SQL_SCHEMA.split('\n').filter(
      (line) => line.trim() !== '' && !line.trim().startsWith('--'),
    );
    expect(executableLines).toEqual([]);
    expect(SUPABASE_SQL_SCHEMA).toContain('supabase_schema.sql');
    expect(SUPABASE_SQL_SCHEMA).toContain('fb_user_state');
    expect(SUPABASE_SQL_SCHEMA).toContain('fb_school_shared_state');
    expect(SUPABASE_SQL_SCHEMA).toContain('Secao 21');
  });

  it('formatSupabaseError orienta schema versionado (§21), nunca concessão ampla', () => {
    const start = cloudSyncSource.indexOf('function formatSupabaseError');
    expect(start).toBeGreaterThan(-1);
    const tail = cloudSyncSource.slice(start);
    const endMatch = tail.match(/\r?\n\}\r?\n/);
    expect(endMatch?.index).toBeGreaterThan(0);
    const body = tail.slice(0, endMatch!.index);
    expect(body).not.toMatch(/grant\s+all/i);
    expect(body).not.toMatch(/GRANT\s+USAGE/i);
    expect(body).toContain('supabase_schema.sql');
    expect(body).toContain('Seção 21');
  });
});

describe('auditoria integração B — isAdminAuth exige allowlist E role', () => {
  const env = { ADMIN_EMAILS: 'admin@example.com, other@example.com' };
  const base = { authenticated: true, userId: 'u1', email: 'admin@example.com' };

  it('e-mail na allowlist sem role de admin não autoriza (antes: OU autorizava)', () => {
    expect(isAdminAuth({ ...base, role: 'student', isAdmin: false }, env)).toBe(false);
    expect(isAdminAuth({ ...base, role: null, isAdmin: false }, env)).toBe(false);
  });

  it('role de admin fora da allowlist (ou sem allowlist) não autoriza (antes: OU autorizava)', () => {
    expect(
      isAdminAuth({ ...base, email: 'fora@example.com', role: 'admin', isAdmin: true }, env),
    ).toBe(false);
    expect(isAdminAuth({ ...base, role: 'admin', isAdmin: true }, {})).toBe(false);
    expect(isAdminAuth({ ...base, role: 'admin', isAdmin: true }, { ADMIN_EMAILS: '' })).toBe(false);
  });

  it('ambos (allowlist + app_metadata.role admin/master_admin/superadmin) autoriza', () => {
    for (const role of ['admin', 'master_admin', 'superadmin', ' Admin ']) {
      expect(isAdminAuth({ ...base, role, isAdmin: true }, env)).toBe(true);
    }
    expect(
      isAdminAuth({ ...base, email: ' Admin@Example.com ', role: 'admin', isAdmin: true }, env),
    ).toBe(true);
  });

  it('user_metadata nunca conta como role; não autenticado nunca autoriza', () => {
    expect(
      isAdminAuth(
        { ...base, role: 'student', isAdmin: false, user_metadata: { role: 'admin' } },
        env,
      ),
    ).toBe(false);
    expect(
      isAdminAuth({ ...base, authenticated: false, role: 'admin', isAdmin: true }, env),
    ).toBe(false);
  });
});
