/**
 * @file src/utils/__tests__/auditGlobalP0P1Fixes.test.ts
 * @description Testes de regressão para as correções P0 e P1 da Auditoria Global Independente (2026-12-29): certificados, mídia R2, Google Meet, STT, CORS Electron, Push SSRF, avaliação de fala CJK/AR/HE/JA/EN, optionBalancer, cards customizados/FSRS, mistakeBank, voice session, audioRetention e SQL §23.
 * @exports none
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker ESM JS module without .d.ts
import { handleCertificatesRequest } from '../../../cloudflare-worker/routes/certificates.js';
// @ts-expect-error Worker ESM JS module without .d.ts
import { handleMediaRequest } from '../../../cloudflare-worker/routes/media.js';
// @ts-expect-error Worker ESM JS module without .d.ts
import { handleGoogleMeetRequest } from '../../../cloudflare-worker/routes/googleMeet.js';
// @ts-expect-error Worker ESM JS module without .d.ts
import { handleSttRequest } from '../../../cloudflare-worker/routes/stt.js';
// @ts-expect-error Worker ESM JS module without .d.ts
import { resolveAllowedOrigin } from '../../../cloudflare-worker/lib/http.js';
import { evaluateSpeaking } from '../curriculum/masteryEngine';
import { buildOfflineDrill } from '../tutor/tutorOfflineDrill';
import { balanceOptionLengths } from '../optionBalancer';
import { mergeLoadedLanguageVocab } from '../storage';
import { mergePlatformStates } from '../cloudSync/stateMerge';
import { createRealtimeVoiceSession } from '../realtimeVoiceSession';
import { purgeExpiredSpeakingAudios } from '../audioRetention';
import * as cloudAudioStorage from '../cloudAudioStorage';
import { countWritingUnits, evaluateFreeWritingSubmission } from '../curriculum/writingValidation';
import type { PlatformState, VocabCard } from '../../types/learning';

function makeCertHash(seed: string): string {
  return seed.padEnd(64, 'a').slice(0, 64);
}

describe('Auditoria Global 2026-12-29 — Correções P0 e P1', () => {
  it('AUD-P0-01: POST /api/certificates/register exige auth (401) e bloqueia sobrescrita (409)', async () => {
    const code = 'FB-TEST-CERT-001';
    const hash = makeCertHash('1234abcd');
    const makeReq = () =>
      new Request('https://api.example/api/certificates/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          verificationCode: code,
          sha256Hash: hash,
          studentName: 'Aluno Teste',
          level: 'B2',
        }),
      });

    const unauthRes = await handleCertificatesRequest(makeReq(), {}, {
      verifySupabaseJwt: async () => ({ authenticated: false }),
    });
    expect(unauthRes.status).toBe(401);

    const authOk = { verifySupabaseJwt: async () => ({ authenticated: true, userId: 'u1' }) };
    const first = await handleCertificatesRequest(makeReq(), {}, authOk);
    expect(first.status).toBe(200);

    const dup = await handleCertificatesRequest(makeReq(), {}, authOk);
    expect(dup.status).toBe(409);
  });

  it('AUD-P1-08: media.js bloqueia aluno em videos/* e images/concepts/* (403 fail-closed)', async () => {
    const req = new Request('https://api.example/api/media/upload?key=images/concepts/test.png', {
      method: 'POST',
      headers: { 'Content-Type': 'image/png' },
      body: new Uint8Array([137, 80, 78, 71]),
    });
    const env = { MEDIA_BUCKET: { put: vi.fn() } };
    const res = await handleMediaRequest(req, env, '/api/media/upload', {
      verifySupabaseJwt: async () => ({ authenticated: true, userId: 'stu-1', role: 'student' }),
    });
    expect(res.status).toBe(403);
    expect(env.MEDIA_BUCKET.put).not.toHaveBeenCalled();
  });

  it('AUD-P1-08: googleMeet DELETE sem body não dá 500 e webhook sem token é fail-closed (503)', async () => {
    const delReq = new Request('https://api.example/api/google-meet/delete-event?eventId=evt-1', {
      method: 'DELETE',
    });
    const delRes = await handleGoogleMeetRequest(
      delReq,
      {},
      '/api/google-meet/delete-event',
      { verifySupabaseJwt: async () => ({ authenticated: true, userId: 'u1', email: 't@e.com', role: 'teacher' }) },
    );
    expect(delRes.status).not.toBe(500);

    const whReq = new Request('https://api.example/api/google-meet/webhook', {
      method: 'POST',
      headers: {
        'X-Goog-Channel-ID': 'ch-1',
        'X-Goog-Resource-ID': 'rs-1',
        'X-Goog-Resource-State': 'exists',
      },
    });
    const whRes = await handleGoogleMeetRequest(whReq, {}, '/api/google-meet/webhook', {});
    expect(whRes.status).toBe(503);
  });

  it('AUD-P1-14: /api/stt retorna 503 em falha dupla e não dispara fallback Array.from em silêncio', async () => {
    const silentAi = {
      run: vi.fn(async () => ({ text: '' })),
    };
    const silentRes = await handleSttRequest(
      new Request('https://api.example/api/stt?lang=en-US', {
        method: 'POST',
        body: new Uint8Array(400),
      }),
      { AI: silentAi },
    );
    expect(silentRes.status).toBe(200);
    expect(silentAi.run).toHaveBeenCalledTimes(1);

    const downAi = {
      run: vi.fn(async () => {
        throw new Error('upstream down');
      }),
    };
    const downRes = await handleSttRequest(
      new Request('https://api.example/api/stt?lang=en-US', {
        method: 'POST',
        body: new Uint8Array(400),
      }),
      { AI: downAi },
    );
    expect(downRes.status).toBe(503);
  });

  it('AUD-P1-10: CORS permite Origin: null (Electron file://) e bloqueia origem desconhecida', () => {
    const electronReq = new Request('https://api.example/api/tts', {
      headers: { Origin: 'null' },
    });
    expect(resolveAllowedOrigin(electronReq, {}).allowed).toBe(true);

    const evilReq = new Request('https://api.example/api/tts', {
      headers: { Origin: 'https://evil-attacker.example' },
    });
    expect(resolveAllowedOrigin(evilReq, {}).allowed).toBe(false);
  });

  it('AUD-P0-06: evaluateSpeaking bloqueia "the" no C1 e aprova AR/HE/JA/ZH corretamente', () => {
    expect(
      evaluateSpeaking(
        'the',
        'Notwithstanding the initial budgetary constraints, the committee endorsed the proposal.',
        'C1',
        true,
      ).correct,
    ).toBe(false);
    expect(evaluateSpeaking('مرحبا اسمي لوكاس', 'مَرْحَباً، اسْمِي لُوكَاس.', 'A1', true).correct).toBe(true);
    expect(evaluateSpeaking('שלום', 'שָׁלוֹם', 'A1', true).correct).toBe(true);
    expect(evaluateSpeaking('ありがとう', 'ありがとう', 'A1', true).correct).toBe(true);
    expect(evaluateSpeaking('我今天去公园散', '我今天去公园散步', 'A1', true).score).toBeGreaterThan(0.7);
  });

  it('AUD-P0-05 & AUD-P1-20: writingValidation conta caracteres CJK e rejeita alfabeto latino em JA/AR', () => {
    expect(countWritingUnits('今日は天気がとてもいいです。', 'ja')).toBeGreaterThanOrEqual(10);
    const badLatin = evaluateFreeWritingSubmission({
      text: 'This is a completely English paragraph inside a Japanese lesson.',
      step: { minWords: 10, checklist: [] },
      level: 'A1',
      languageCode: 'ja',
    });
    expect(badLatin.valid).toBe(false);
  });

  it('AUD-P1-17: tutorOfflineDrill encontra targetWord em frases CJK sem espaços', () => {
    const drill = buildOfflineDrill({
      languageCode: 'ja',
      level: 'A2',
      targetWords: ['図書館'],
      sentences: ['毎日図書館で本を読みます。', '明日図書館へ行きます。', '図書館は静かです。'],
      seed: 42,
    });
    expect(drill.tasks.some((t) => t.targetWord === '図書館')).toBe(true);
  });

  it('AUD-P0-08: optionBalancer não injeta cláusulas em inglês em opções não-inglesas A1-B1', () => {
    const balanced = balanceOptionLengths(
      ['€ 11,20 (elf euro twintig).', 'Vijf euro', 'Twee euro', 'Drie euro'],
      0,
      'nl-test-seed',
      'A1',
      'nl',
    );
    const joined = balanced.options.join(' ');
    expect(joined).not.toMatch(/without any change|together with the rest/i);
  });

  it('AUD-P1-02 & AUD-P1-03: mergeLoadedLanguageVocab preserva voc-vid-* e campos FSRS', () => {
    const custom: VocabCard = {
      id: 'voc-vid-en-123',
      topicId: 'video-immersion',
      languageCode: 'en',
      word: 'serendipity',
      ipa: '/ˌsɛrənˈdɪpɪti/',
      translation: 'serendipidade',
      exampleEn: 'Pure serendipity.',
      examplePt: 'Pura serendipidade.',
      category: 'daily',
      strength: 'weak',
      reviewCount: 0,
      nextReviewAt: '2026-12-29',
    };
    const master: VocabCard = {
      ...custom,
      id: 'en-a1-1',
      word: 'hello',
      fsrsStability: undefined,
      fsrsDifficulty: undefined,
    };
    const existingSaved: VocabCard = {
      ...master,
      reviewCount: 5,
      strength: 'medium',
      fsrsStability: 12.4,
      fsrsDifficulty: 4.8,
      fsrsLapses: 1,
    };
    const merged = mergeLoadedLanguageVocab([custom, existingSaved], [master], 'en');
    expect(merged.some((c) => c.id === 'voc-vid-en-123')).toBe(true);
    const hydrated = merged.find((c) => c.id === 'en-a1-1');
    expect(hydrated?.fsrsStability).toBe(12.4);
    expect(hydrated?.fsrsDifficulty).toBe(4.8);
    expect(hydrated?.fsrsLapses).toBe(1);
  });

  it('AUD-P1-17: stateMerge preserva recaída mais nova (resolved: false) no mistakeBank', () => {
    const baseState = {
      schoolName: 'Test',
      teacherName: 'Teacher',
      currentUserId: 'u1',
      users: [
        {
          id: 'u1',
          email: 'u1@test.com',
          password: '',
          name: 'U1',
          role: 'student',
          avatarColor: '#000',
          xp: 100,
          streakDays: 1,
          todayMinutes: 10,
          dailyGoalMinutes: 15,
          activeLanguage: 'en',
          completedTopicIds: [],
          vocab: [],
          mistakeBank: [
            {
              id: 'err-new-relapse',
              languageCode: 'en',
              topicId: 'en-a1-1',
              topicTitle: 'Intro',
              prompt: 'p',
              studentAnswer: 'he go',
              expectedAnswer: 'he goes',
              explanation: '3rd person',
              createdAt: '2026-12-29T12:00:00.000Z',
              reviewCount: 1,
              resolved: false,
            },
          ],
        },
      ],
      classes: [],
      customTopics: [],
      assignments: [],
      submissions: [],
      liveSessions: [],
      cloudConfig: { supabaseUrl: '', supabaseAnonKey: '', geminiApiKey: '' },
    } as unknown as PlatformState;
    const remoteState = {
      ...baseState,
      users: [
        {
          ...baseState.users[0],
          mistakeBank: [
            {
              ...baseState.users[0].mistakeBank![0],
              id: 'err-old-resolved',
              createdAt: '2026-12-20T12:00:00.000Z',
              reviewCount: 2,
              resolved: true,
            },
          ],
        },
      ],
    } as unknown as PlatformState;

    const merged = mergePlatformStates(baseState, remoteState, 'remote');
    expect(merged.users[0].mistakeBank).toHaveLength(1);
    expect(merged.users[0].mistakeBank?.[0].resolved).toBe(false);
  });

  it('AUD-P1-15: createRealtimeVoiceSession cai em fallback diante de HTML 200 OK', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('<!doctype html><html></html>', {
        status: 200,
        headers: { 'Content-Type': 'text/html' },
      }),
    );
    try {
      const session = createRealtimeVoiceSession('https://api.example');
      const snap = await session.connect();
      expect(snap.status).toBe('fallback');
      expect(snap.transport).toBe('fallback');
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('AUD-P1-09: audioRetention preserva audioPath se exclusão em nuvem falhar', async () => {
    const deleteSpy = vi
      .spyOn(cloudAudioStorage, 'deleteSpeakingAudiosFromCloud')
      .mockResolvedValueOnce({ ok: false, deleted: 0, error: 'storage_down' });
    try {
      const oldDate = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
      const res = await purgeExpiredSpeakingAudios(
        [
          {
            id: 'sub-exp-1',
            studentId: 'u1',
            studentName: 'U1',
            topicId: 'en-a1-1',
            topicTitle: 'Intro',
            type: 'speaking',
            promptPt: 'p',
            responseText: 'hello',
            audioPath: 'u1/speaking/old.webm',
            status: 'reviewed',
            createdAt: oldDate,
            createdAtIso: oldDate,
          },
        ],
        { supabaseUrl: 'https://mock.supabase.co', supabaseAnonKey: 'anon', geminiApiKey: '' },
      );
      expect(deleteSpy).toHaveBeenCalledWith(['u1/speaking/old.webm'], expect.any(Object));
      expect(res.nextSubmissions[0].audioPath).toBe('u1/speaking/old.webm');
      expect(res.nextSubmissions[0].audioArchived).toBeFalsy();
    } finally {
      deleteSpy.mockRestore();
    }
  });

  it('AUD-P0-02 & AUD-P0-03 & AUD-P1-06: supabase_schema.sql Seção 23 está presente e coerente', () => {
    const sql = fs.readFileSync(path.resolve(process.cwd(), 'supabase_schema.sql'), 'utf8');
    expect(sql).toContain('23. Hardening Pós-Auditoria Global (2026-12-29)');
    expect(sql).toContain('revoke select on table public.schools from authenticated;');
    expect(sql).toContain('drop policy if exists "live_sessions_read" on public.live_sessions;');
    expect(sql).toContain('drop policy if exists "certificate_verifications_auth_write" on public.certificate_verifications;');
    expect(sql).toContain("and coalesce(us.student_state->'profile'->'weeklyXpByLanguage'->>target_language, '') ~ '^[0-9]{1,7}$'");

    const schoolGrantMatch = sql.match(/grant select\s*\(([\s\S]*?)\)\s*on table public\.schools to authenticated;/i);
    expect(schoolGrantMatch).not.toBeNull();
    const grantedCols = schoolGrantMatch![1];
    for (const nonexistent of ['max_students', 'custom_domain', 'plan_tier', 'updated_at']) {
      expect(grantedCols).not.toContain(nonexistent);
    }
    for (const validCol of [
      'coordinator_signature_name',
      'coordinator_title',
      'curriculum_gate_mode',
      'national_league_opt_in',
    ]) {
      expect(grantedCols).toContain(validCol);
    }

    const deleteFns = [...sql.matchAll(/create or replace function public\.delete_my_account_data\(\)\s*returns\s+(\w+)/gi)];
    expect(deleteFns.length).toBeGreaterThan(0);
    for (const m of deleteFns) {
      expect(m[1].toLowerCase()).toBe('void');
    }
  });
});
