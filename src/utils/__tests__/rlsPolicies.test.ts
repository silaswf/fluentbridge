/**
 * @file src/utils/__tests__/rlsPolicies.test.ts
 * @description Testes automatizados das invariantes de RLS, idempotência, multi-tenancy e LGPD em supabase_schema.sql.
 * @exports none
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
// @ts-expect-error ESM script without .d.ts declaration
import * as rlsChecker from '../../../scripts/check-rls-policies.mjs';

interface RlsValidationResult {
  ok: boolean;
  tablesCount: number;
  rlsEnabledCount: number;
  policiesCount: number;
  multiTenantChecked: number;
  violations: string[];
}

const {
  ACCOUNT_DELETION_OWNERS,
  MULTI_TENANT_TABLES,
  stripSqlComments,
  validateRlsSchema,
} = rlsChecker as {
  ACCOUNT_DELETION_OWNERS: Record<string, string>;
  MULTI_TENANT_TABLES: string[];
  stripSqlComments: (sql: string) => string;
  validateRlsSchema: (sql: string) => RlsValidationResult;
};

const SCHEMA_PATH = path.resolve(process.cwd(), 'supabase_schema.sql');
const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');

describe('Supabase RLS & LGPD Schema Invariants (supabase_schema.sql)', () => {
  it('passes all RLS, idempotency, multi-tenancy, and LGPD checks on supabase_schema.sql', () => {
    const result = validateRlsSchema(schemaSql);
    expect(result.violations).toEqual([]);
    expect(result.ok).toBe(true);
    expect(result.tablesCount).toBeGreaterThanOrEqual(20);
    expect(result.rlsEnabledCount).toBe(result.tablesCount);
    expect(result.multiTenantChecked).toBe(MULTI_TENANT_TABLES.length);
  });

  it('enforces ENABLE ROW LEVEL SECURITY on every CREATE TABLE IF NOT EXISTS', () => {
    const clean = stripSqlComments(schemaSql);
    const createdTables = [...clean.matchAll(/create\s+table\s+if\s+not\s+exists\s+public\.([a-z_][a-z0-9_]*)\s*\(/gi)].map(
      (m) => m[1].toLowerCase()
    );
    expect(createdTables.length).toBeGreaterThan(0);

    for (const table of createdTables) {
      const rlsPattern = new RegExp(`alter\\s+table\\s+public\\.${table}\\s+enable\\s+row\\s+level\\s+security\\s*;`, 'i');
      expect(clean).toMatch(rlsPattern);
    }
  });

  it('requires every multi-tenant table to exist and have tenant/auth isolation policies', () => {
    const clean = stripSqlComments(schemaSql);
    for (const table of MULTI_TENANT_TABLES) {
      expect(clean).toMatch(new RegExp(`create\\s+table\\s+if\\s+not\\s+exists\\s+public\\.${table}\\b`, 'i'));
    }
    const result = validateRlsSchema(schemaSql);
    expect(result.ok).toBe(true);
  });

  it('verifies delete_my_account_data() uses exact owner columns (student_id vs user_id vs id)', () => {
    const clean = stripSqlComments(schemaSql);
    const fnMatches = [
      ...clean.matchAll(
        /create\s+or\s+replace\s+function\s+public\.delete_my_account_data\(\)[\s\S]*?\$\$([\s\S]*?)\$\$/gi,
      ),
    ];
    expect(fnMatches.length).toBeGreaterThan(0);
    const fnBody = fnMatches[fnMatches.length - 1][1];

    expect(fnBody).toMatch(/auth\.uid\(\)/i);
    for (const [table, ownerCol] of Object.entries(ACCOUNT_DELETION_OWNERS)) {
      expect(fnBody).toMatch(new RegExp(`delete\\s+from\\s+public\\.${table}\\s+where\\s+${ownerCol}\\s*=\\s*uid\\b`, 'i'));
    }
  });

  it('detects missing ENABLE ROW LEVEL SECURITY, non-idempotent policies, and wrong delete_my_account_data columns', () => {
    const brokenSql = schemaSql
      .replace(/alter table public\.user_quotas enable row level security;/i, '')
      .replace(/drop policy if exists "user_quotas_owner_read" on public\.user_quotas;/i, '')
      .replace(/delete from public\.submissions where student_id = uid;/gi, 'delete from public.submissions where user_id = uid;');

    const result = validateRlsSchema(brokenSql);
    expect(result.ok).toBe(false);
    expect(result.violations.some((v) => v.includes('user_quotas') && v.includes('ENABLE ROW LEVEL SECURITY'))).toBe(true);
    expect(result.violations.some((v) => v.includes('user_quotas_owner_read') && v.includes('DROP POLICY IF EXISTS'))).toBe(true);
    expect(result.violations.some((v) => v.includes('submissions') && v.includes('student_id'))).toBe(true);
  });

  it('detects blanket grants and snapshot policies without explicit membership', () => {
    const withBlanketGrant = `${schemaSql}\ngrant all on all tables in schema public to anon, authenticated;\n`;
    const grantResult = validateRlsSchema(withBlanketGrant);
    expect(grantResult.ok).toBe(false);
    expect(grantResult.violations.some((v) => v.includes('GRANT ALL'))).toBe(true);

    const withPermissiveSnapshot = `${schemaSql}
drop policy if exists "fb_school_state_member_select" on public.fb_school_state;
create policy "fb_school_state_member_select" on public.fb_school_state
  for select to authenticated using (auth.uid() is not null);
`;
    const snapshotResult = validateRlsSchema(withPermissiveSnapshot);
    expect(snapshotResult.ok).toBe(false);
    expect(
      snapshotResult.violations.some((v) => v.includes('can_access_school_snapshot')),
    ).toBe(true);

    const withBadUserState = `${schemaSql}
drop policy if exists "fb_user_state_select" on public.fb_user_state;
create policy "fb_user_state_select" on public.fb_user_state
  for select to authenticated using (auth.uid() is not null);
drop policy if exists "fb_school_shared_state_update" on public.fb_school_shared_state;
create policy "fb_school_shared_state_update" on public.fb_school_shared_state
  for update to authenticated using (auth.uid() is not null) with check (auth.uid() is not null);
`;
    const isolatedResult = validateRlsSchema(withBadUserState);
    expect(isolatedResult.ok).toBe(false);
    expect(
      isolatedResult.violations.some((v) => v.includes('fb_user_state') && v.includes('user_id = auth.uid()')),
    ).toBe(true);
    expect(
      isolatedResult.violations.some((v) => v.includes('fb_school_shared_state') && v.includes('is_school_staff')),
    ).toBe(true);
  });
});
