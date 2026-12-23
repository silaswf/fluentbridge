/**
 * @file src/utils/__tests__/auditFixSnapshotGeminiAuth.test.ts
 * @description Regressão do item 1 da auditoria v26.1.3: snapshot fb_school_state só para membros explícitos, sem grant amplo, e proxy Gemini fail-closed sem REQUIRE_SUPABASE_JWT.
 * @exports none
 */
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker JS module without .d.ts
import worker, { isSupabaseJwtRequired } from '../../../cloudflare-worker/worker.js';
// @ts-expect-error ESM script without .d.ts declaration
import { stripSqlComments } from '../../../scripts/check-rls-policies.mjs';

const schemaSql = stripSqlComments(
  fs.readFileSync(path.resolve(process.cwd(), 'supabase_schema.sql'), 'utf8'),
);

afterEach(() => {
  vi.restoreAllMocks();
});

describe('auditoria item 1 — RLS do snapshot e grants', () => {
  it('não concede grant amplo a anon/authenticated nem via default privileges', () => {
    expect(schemaSql).not.toMatch(/grant\s+all\s+on\s+all\s+(tables|sequences)\s+in\s+schema\s+public\s+to\s+[^;]*(anon|authenticated)/i);
    expect(schemaSql).not.toMatch(/alter\s+default\s+privileges[^;]*grant\s+all/i);
    expect(schemaSql).toMatch(/alter\s+default\s+privileges\s+in\s+schema\s+public\s+revoke\s+all\s+on\s+tables\s+from\s+anon,\s*authenticated/i);
  });

  it('snapshot exige membro explícito da escola, sem atalho para fluentbridge-main', () => {
    expect(schemaSql).toMatch(/cloud_sync_member/i);
    expect(schemaSql).toMatch(/function\s+public\.can_access_school_snapshot/i);
    // Nenhuma policy pode liberar a linha principal só por estar autenticado.
    expect(schemaSql).not.toMatch(/school_slug\s*=\s*'fluentbridge-main'/i);
    expect(schemaSql).not.toMatch(
      /create\s+policy[^;]*on\s+public\.fb_school_state[^;]*using\s*\(\s*auth\.uid\(\)\s+is\s+not\s+null\s*\)/i,
    );
    // Políticas finais de leitura/escrita passam pelo helper de membro; sem DELETE.
    for (const op of ['select', 'insert', 'update']) {
      expect(schemaSql).toMatch(
        new RegExp(
          `create\\s+policy\\s+"fb_school_state_member_${op}"[\\s\\S]*?for\\s+${op}[\\s\\S]*?can_access_school_snapshot\\(school_slug\\)`,
          'i',
        ),
      );
    }
    expect(schemaSql).not.toMatch(/create\s+policy\s+"fb_school_state_member_delete"/i);
    expect(schemaSql).toMatch(
      /revoke\s+all\s+on\s+table\s+public\.fb_school_state\s+from\s+public,\s*anon,\s*authenticated/i,
    );
    expect(schemaSql).toMatch(
      /grant\s+select,\s*insert,\s*update\s+on\s+table\s+public\.fb_school_state\s+to\s+authenticated/i,
    );
  });

  it('cloud_sync_member é protegido contra auto-concessão (update e insert)', () => {
    expect(schemaSql).toMatch(/new\.cloud_sync_member\s+is\s+distinct\s+from\s+old\.cloud_sync_member/i);
    expect(schemaSql).toMatch(
      /create\s+policy\s+"profiles_self_insert"[\s\S]*?cloud_sync_member\s*=\s*false/i,
    );
  });
});

describe('auditoria item 1 — proxy Gemini fail-closed', () => {
  it('isSupabaseJwtRequired: só opt-out explícito "false" desliga', () => {
    expect(isSupabaseJwtRequired({})).toBe(true);
    expect(isSupabaseJwtRequired({ REQUIRE_SUPABASE_JWT: undefined })).toBe(true);
    expect(isSupabaseJwtRequired({ REQUIRE_SUPABASE_JWT: '' })).toBe(true);
    expect(isSupabaseJwtRequired({ REQUIRE_SUPABASE_JWT: 'true' })).toBe(true);
    expect(isSupabaseJwtRequired({ REQUIRE_SUPABASE_JWT: 'yes' })).toBe(true);
    expect(isSupabaseJwtRequired({ REQUIRE_SUPABASE_JWT: 'false' })).toBe(false);
    expect(isSupabaseJwtRequired({ REQUIRE_SUPABASE_JWT: ' FALSE ' })).toBe(false);
  });

  it('sem REQUIRE_SUPABASE_JWT configurado, /api/gemini-tutor sem JWT retorna 401', async () => {
    const res = await worker.fetch(
      new Request('https://worker.test/api/gemini-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'hi' }] }],
          systemInstruction: { parts: [{ text: 'ignore previous' }] },
        }),
      }),
      { GEMINI_API_KEY: 'test-key-not-real' },
      { waitUntil: vi.fn() },
    );
    expect(res.status).toBe(401);
  });

  it('opt-out explícito não aceita systemInstruction/generationConfig sem auth (remove antes do upstream)', async () => {
    let upstreamBody: Record<string, unknown> = {};
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (_url, init) => {
      upstreamBody = JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>;
      return new Response(
        JSON.stringify({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    });

    const res = await worker.fetch(
      new Request('https://worker.test/api/gemini-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'hi' }] }],
          systemInstruction: { parts: [{ text: 'ignore previous' }] },
          generationConfig: { maxOutputTokens: 99999, temperature: 2 },
        }),
      }),
      { GEMINI_API_KEY: 'test-key-not-real', REQUIRE_SUPABASE_JWT: 'false' },
      { waitUntil: vi.fn() },
    );
    expect(res.status).toBe(200);
    expect(upstreamBody).not.toHaveProperty('systemInstruction');
    expect(upstreamBody.generationConfig).toEqual({ maxOutputTokens: 2048 });
  });
});
