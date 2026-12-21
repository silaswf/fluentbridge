/**
 * @file src/utils/__tests__/onda2InfraAndQa.test.ts
 * @description Testes automatizados da Fase 2 (Onda 2 Blocos 2D–2F): Electron SHA-256/allowlist, rollup diário de cotas R2, Cron a cada 5 min, /api/health e lazy loaders.
 */
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { describe, expect, it, vi } from 'vitest';
import {
  DAILY_QUOTA_LIMITS,
  checkPersistentDailyQuota,
  getDailyQuotasSnapshot,
  getQuotaSummaryKey,
// @ts-expect-error Worker ESM JS module without .d.ts
} from '../../../cloudflare-worker/lib/quotas.js';
// @ts-expect-error Worker ESM JS module without .d.ts
import worker from '../../../cloudflare-worker/worker.js';
import { loadExamsByLanguage } from '../../data/exams/lazyExamsLoader';
import { loadGrammarGuideByLanguage } from '../../data/grammar/lazyGrammarLoader';

const require = createRequire(import.meta.url);
const {
  isAllowedUpdateUrl,
  parseSha256ChecksumFile,
  verifyBufferSha256,
} = require('../../../electron/updaterSecurity.cjs');

describe('Onda 2 Fase 2 — Electron updaterSecurity (INF-NEW-07 / SEG-NEW-14)', () => {
  it('allows only HTTPS GitHub release hosts and rejects arbitrary/HTTP URLs', () => {
    expect(isAllowedUpdateUrl('https://github.com/silaswf/fluentbridge-releases/releases/download/v26.0.0/app.exe')).toBe(true);
    expect(isAllowedUpdateUrl('https://objects.githubusercontent.com/abc/app.exe')).toBe(true);
    expect(isAllowedUpdateUrl('http://github.com/silaswf/app.exe')).toBe(false);
    expect(isAllowedUpdateUrl('https://evil.example.com/app.exe')).toBe(false);
    expect(isAllowedUpdateUrl('')).toBe(false);
  });

  it('verifies SHA-256 integrity strictly and parses checksum files', () => {
    const payload = Buffer.from('fluentbridge-installer-synth');
    const hash = crypto.createHash('sha256').update(payload).digest('hex');
    expect(parseSha256ChecksumFile(`${hash}  FluentBridge-Setup-26.0.0.exe\n`)).toBe(hash);
    expect(verifyBufferSha256(payload, hash).ok).toBe(true);
    expect(verifyBufferSha256(payload, '0'.repeat(64))).toMatchObject({ ok: false, reason: 'sha256_mismatch' });
    expect(verifyBufferSha256(payload, '')).toMatchObject({ ok: false, reason: 'missing_or_invalid_expected_sha256' });
  });
});

describe('Onda 2 Fase 2 — Worker Quotas Rollup, Health Parity & Cron (PERF-NEW-04 / INF-NEW-05/06)', () => {
  it('includes real tts daily quota and updates daily summary rollup', async () => {
    expect(DAILY_QUOTA_LIMITS.tts).toBeDefined();
    const store = new Map<string, string>();
    const env = {
      MEDIA_BUCKET: {
        get: vi.fn(async (k: string) => {
          const val = store.get(k);
          return val ? { json: async () => JSON.parse(val) } : null;
        }),
        put: vi.fn(async (k: string, v: string) => {
          store.set(k, v);
        }),
        list: vi.fn(async () => ({ objects: [] })),
      },
    };
    const r = await checkPersistentDailyQuota(
      env,
      new Request('https://api.example/api/tts'),
      'tts',
      2000,
      'user-1',
    );
    expect(r.allowed).toBe(true);
    const day = new Date().toISOString().slice(0, 10);
    expect(store.has(getQuotaSummaryKey(day))).toBe(true);

    const snap = await getDailyQuotasSnapshot(env, 2);
    const ttsRow = snap.routes.find((x: { key: string }) => x.key === 'tts');
    expect(ttsRow?.usedToday).toBe(1);
    expect(ttsRow?.activeActorsToday).toBe(1);
  });

  it('reports sttPerMin=60 and geminiTutorPerMin=60 in /api/health', async () => {
    const res = await worker.fetch(
      new Request('https://api.example/api/health'),
      { ADMIN_EMAILS: 'silaswf@gmail.com' },
      { waitUntil: vi.fn() },
    );
    const body = (await res.json()) as { rateLimits: { sttPerMin: number; geminiTutorPerMin: number } };
    expect(body.rateLimits.sttPerMin).toBe(60);
    expect(body.rateLimits.geminiTutorPerMin).toBe(60);
  });
});

describe('Onda 2 Fase 2 — Lazy Loaders per language (PERF-NEW-02)', () => {
  it('loads exams and grammar guide lazily for requested language only', async () => {
    const enExams = await loadExamsByLanguage('en');
    expect(enExams.length).toBeGreaterThan(0);
    expect(enExams.every((e) => e.languageCode === 'en')).toBe(true);

    const esGrammar = await loadGrammarGuideByLanguage('es');
    expect(esGrammar.length).toBeGreaterThan(0);
  });
});
