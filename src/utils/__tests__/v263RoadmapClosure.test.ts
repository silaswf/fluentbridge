/**
 * @file src/utils/__tests__/v263RoadmapClosure.test.ts
 * @description Suíte de regressão da v26.3.0 / Worker v23.3.0: RPC opt-in anonimizada das Ligas (§22), 17/17 packs lexicais B1–C1, paridade i18n teacher/admin, Web Push reminders srs_review, split examEnrichment e helper googleMeetOAuth.
 * @exports none
 */
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getAllUiTranslationKeys, tUi } from '../i18n';
import * as supabaseAuth from '../supabaseAuth';
import {
  fetchAnonymizedLeagueRankings,
  updateMyLeagueOptIn,
} from '../cloudSync';
import { scheduleWebPushReminder } from '../pushNotifications';
import { EN_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_en';
import { ES_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_es';
import { FR_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_fr';
import { PT_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_pt';
import { DE_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_de';
import { IT_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_it';
import { JA_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_ja';
import { ZH_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_zh';
import { AR_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_ar';
import { RU_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_ru';
import { NL_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_nl';
import { AF_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_af';
import { SV_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_sv';
import { TR_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_tr';
import { HE_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_he';
import { NB_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_nb';
import { DA_LEXICAL_EXPANSION } from '../../data/curriculum/lexicalExpansion_da';
import { enrichMockExams } from '../../data/exams/examEnrichment';
// @ts-expect-error ESM script without .d.ts declaration
import { stripSqlComments } from '../../../scripts/check-rls-policies.mjs';
// @ts-expect-error Worker JS module without .d.ts
import { handlePushRequest } from '../../../cloudflare-worker/routes/push.js';
// @ts-expect-error Worker JS module without .d.ts
import { GOOGLE_TOKEN_URL, refreshGoogleRefreshToken } from '../../../cloudflare-worker/lib/googleMeetOAuth.js';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('v26.3.0 — Fechamento técnico do roadmap', () => {
  it('SQL Seção 22 define league_opt_in, league_display_name e RPC anonimizada estrita', () => {
    const clean = stripSqlComments(
      fs.readFileSync(path.resolve(process.cwd(), 'supabase_schema.sql'), 'utf8'),
    );
    expect(clean).toMatch(/add\s+column\s+if\s+not\s+exists\s+league_opt_in\s+boolean/i);
    expect(clean).toMatch(/add\s+column\s+if\s+not\s+exists\s+league_display_name\s+text/i);
    expect(clean).toMatch(/function\s+public\.get_anonymized_league_rankings/i);
    expect(clean).toMatch(/revoke\s+all\s+on\s+function\s+public\.get_anonymized_league_rankings\(text\)\s+from\s+public,\s*anon/i);
    expect(clean).toMatch(/grant\s+execute\s+on\s+function\s+public\.get_anonymized_league_rankings\(text\)\s+to\s+authenticated/i);

    // Garante que a RPC aparece somente uma vez (sem duplicata)
    const occurrences = clean.match(/create\s+or\s+replace\s+function\s+public\.get_anonymized_league_rankings/gi) ?? [];
    expect(occurrences.length).toBe(1);
  });

  it('fetchAnonymizedLeagueRankings trata rpc_not_migrated (42883) e 42501 fail-closed', async () => {
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue({
      auth: { getSession: async () => ({ data: { session: { user: { id: 'u1' } } } }) },
      rpc: async () => ({ data: null, error: { code: '42883', message: 'function does not exist' } }),
    } as never);
    const missing = await fetchAnonymizedLeagueRankings('en', 'https://mock.supabase.co', 'anon');
    expect(missing.ok).toBe(false);
    expect(missing.code).toBe('rpc_not_migrated');

    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue({
      auth: { getSession: async () => ({ data: { session: { user: { id: 'u1' } } } }) },
      rpc: async () => ({ data: null, error: { code: '42501', message: 'permission denied' } }),
    } as never);
    const denied = await fetchAnonymizedLeagueRankings('en', 'https://mock.supabase.co', 'anon');
    expect(denied.ok).toBe(false);
    expect(denied.code).toBe('forbidden');

    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue({
      auth: { getSession: async () => ({ data: { session: { user: { id: 'u1' } } } }) },
      rpc: async () => ({
        data: [
          { rank_pos: 1, display_alias: 'Ana M.', avatar_color: '#116DFF', xp: 520, streak_days: 7, is_self: true },
        ],
        error: null,
      }),
    } as never);
    const okRes = await fetchAnonymizedLeagueRankings('en', 'https://mock.supabase.co', 'anon');
    expect(okRes.ok).toBe(true);
    expect(okRes.entries).toHaveLength(1);
    expect(okRes.entries[0].displayAlias).toBe('Ana M.');
  });

  it('updateMyLeagueOptIn atualiza preferência sem confiar em userId do cliente', async () => {
    let capturedPayload: Record<string, unknown> = {};
    vi.spyOn(supabaseAuth, 'getSupabaseClient').mockReturnValue({
      auth: { getSession: async () => ({ data: { session: { user: { id: 'u1' } } } }) },
      from: () => ({
        update: (payload: Record<string, unknown>) => {
          capturedPayload = payload;
          return { eq: async () => ({ error: null }) };
        },
      }),
    } as never);
    const res = await updateMyLeagueOptIn(true, '  Poliglota BR  ', 'https://mock.supabase.co', 'anon');
    expect(res.ok).toBe(true);
    expect(capturedPayload).toEqual({ league_opt_in: true, league_display_name: 'Poliglota BR' });
  });

  it('todos os 17/17 packs lexicais B1–C1 carregam com entradas únicas, IPA e tradução', () => {
    const packs = {
      en: EN_LEXICAL_EXPANSION,
      es: ES_LEXICAL_EXPANSION,
      fr: FR_LEXICAL_EXPANSION,
      pt: PT_LEXICAL_EXPANSION,
      de: DE_LEXICAL_EXPANSION,
      it: IT_LEXICAL_EXPANSION,
      ja: JA_LEXICAL_EXPANSION,
      zh: ZH_LEXICAL_EXPANSION,
      ar: AR_LEXICAL_EXPANSION,
      ru: RU_LEXICAL_EXPANSION,
      nl: NL_LEXICAL_EXPANSION,
      af: AF_LEXICAL_EXPANSION,
      sv: SV_LEXICAL_EXPANSION,
      tr: TR_LEXICAL_EXPANSION,
      he: HE_LEXICAL_EXPANSION,
      nb: NB_LEXICAL_EXPANSION,
      da: DA_LEXICAL_EXPANSION,
    };
    expect(Object.keys(packs)).toHaveLength(17);
    expect(EN_LEXICAL_EXPANSION.length).toBeGreaterThanOrEqual(45);
    expect(JA_LEXICAL_EXPANSION.length).toBeGreaterThanOrEqual(30);
    expect(AR_LEXICAL_EXPANSION.length).toBeGreaterThanOrEqual(30);

    for (const [lang, entries] of Object.entries(packs)) {
      expect(entries.length, `${lang} pack length`).toBeGreaterThanOrEqual(15);
      const seen = new Set<string>();
      for (const e of entries) {
        const key = e.word.trim().toLowerCase();
        expect(seen.has(key), `duplicate word in ${lang}: ${e.word}`).toBe(false);
        seen.add(key);
        expect(e.ipa.startsWith('/') && e.ipa.endsWith('/'), `IPA format in ${lang}: ${e.ipa}`).toBe(true);
        expect(e.translation.trim().length, `translation in ${lang}`).toBeGreaterThan(1);
        expect(e.exampleTarget.trim().length, `exampleTarget in ${lang}`).toBeGreaterThan(5);
      }
    }
  });

  it('i18n mantém 100% de paridade pt/en/es incluindo novas chaves teacher.* e admin.*', () => {
    const keys = getAllUiTranslationKeys();
    expect(keys).toContain('teacher.studioTitle');
    expect(keys).toContain('admin.panelTitle');
    expect(keys).toContain('admin.tabSecurity');
    for (const key of keys) {
      for (const loc of ['pt', 'en', 'es'] as const) {
        const val = tUi(loc, key);
        expect(val.trim().length, `empty i18n key ${key} in ${loc}`).toBeGreaterThan(0);
        expect(val, `missing fallback key ${key} in ${loc}`).not.toBe(key);
      }
    }
  });

  it('Web Push valida reminderKind srs_review e scheduleWebPushReminder faz skip seguro sem navegador', async () => {
    const skipRes = await scheduleWebPushReminder({ nextReminderAt: Date.now() + 60_000, reminderKind: 'srs_review' });
    expect(skipRes.ok).toBe(false);
    expect(skipRes.skipped).toBe(true);

    const badKindRes = await handlePushRequest(
      new Request('https://worker.test/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ok' },
        body: JSON.stringify({
          subscription: { endpoint: 'https://fcm.googleapis.com/fcm/send/abc' },
          reminderKind: 'invalid_kind',
        }),
      }),
      {},
      { verifySupabaseJwt: async () => ({ authenticated: true, userId: 'u1', email: 'a@b.test', role: 'student' }) },
    );
    expect(badKindRes.status).toBe(400);

    const okKindRes = await handlePushRequest(
      new Request('https://worker.test/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ok' },
        body: JSON.stringify({
          subscription: { endpoint: 'https://fcm.googleapis.com/fcm/send/abc-srs' },
          reminderKind: 'srs_review',
          nextReminderAt: Date.now() + 3600_000,
          reminderTitle: 'Revisão diária',
        }),
      }),
      {},
      { verifySupabaseJwt: async () => ({ authenticated: true, userId: 'u1', email: 'a@b.test', role: 'student' }) },
    );
    expect(okKindRes.status).toBe(200);
  });

  it('split de examEnrichment e googleMeetOAuth preservam contratos públicos', async () => {
    expect(typeof enrichMockExams).toBe('function');
    expect(GOOGLE_TOKEN_URL).toContain('oauth2.googleapis.com/token');
    const refreshRes = await refreshGoogleRefreshToken('', {});
    expect(refreshRes.ok).toBe(false);
  });
});
