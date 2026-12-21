/**
 * @file src/utils/__tests__/workerFrontendContracts.test.ts
 * @description Testes de contrato Worker ↔ Frontend (Ciclo 12 / Área D & K): cron unificado de 15 min, matriz HTTP de erros (`401`, `503`, `404`), echo de `X-Correlation-Id` e CORS allowlist com `Vary: Origin`.
 * @exports N/A (suíte Vitest)
 */
import { describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker ESM JS module without .d.ts
import worker, { selectScheduledJobNames } from '../../../cloudflare-worker/worker.js';

describe('Ciclo 12 — Worker Cron Unificado & Contratos HTTP', () => {
  it('selectScheduledJobNames dispatches reminders every 15m and daily jobs only at 06:00 UTC or legacy cron', () => {
    expect(selectScheduledJobNames('*/15 * * * *', new Date('2026-12-21T06:05:00Z'))).toEqual([
      'refreshDailyNewsInR2',
      'runScheduledPitrBackup',
      'dispatchDueLiveReminders',
    ]);
    expect(selectScheduledJobNames('*/15 * * * *', new Date('2026-12-21T06:15:00Z'))).toEqual([
      'dispatchDueLiveReminders',
    ]);
    expect(selectScheduledJobNames('*/15 * * * *', new Date('2026-12-21T14:30:00Z'))).toEqual([
      'dispatchDueLiveReminders',
    ]);
    expect(selectScheduledJobNames('0 6 * * *', new Date('2026-12-21T18:00:00Z'))).toEqual([
      'refreshDailyNewsInR2',
      'runScheduledPitrBackup',
      'dispatchDueLiveReminders',
    ]);
  });

  it('enforces fail-closed 401/503/404 contracts, correlation ID echo, and CORS allowlist', async () => {
    const env = { REQUIRE_SUPABASE_JWT: 'true', ADMIN_EMAILS: 'silaswf@gmail.com' };
    const ctx = { waitUntil: vi.fn() };
    const origin = 'https://fluentbridge.pages.dev';

    const mediaRes = await worker.fetch(
      new Request('https://api.example/api/media/private/secret.mp3', {
        headers: { Origin: origin, 'X-Correlation-Id': 'corr-media-1' },
      }),
      env,
      ctx,
    );
    expect([401, 403, 503]).toContain(mediaRes.status);
    expect(mediaRes.headers.get('X-Correlation-Id')).toBe('corr-media-1');
    expect(mediaRes.headers.get('Access-Control-Allow-Origin')).toBe(origin);
    expect(String(mediaRes.headers.get('Vary') || '')).toContain('Origin');

    const billingRes = await worker.fetch(
      new Request('https://api.example/api/billing/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: origin },
        body: JSON.stringify({ fake: true }),
      }),
      env,
      ctx,
    );
    expect([401, 403, 503]).toContain(billingRes.status);

    const tutorRes = await worker.fetch(
      new Request('https://api.example/api/gemini-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: origin },
        body: JSON.stringify({ message: 'hi' }),
      }),
      env,
      ctx,
    );
    expect([401, 403]).toContain(tutorRes.status);

    const notFoundRes = await worker.fetch(
      new Request('https://api.example/api/does-not-exist', {
        headers: { Origin: origin },
      }),
      env,
      ctx,
    );
    expect(notFoundRes.status).toBe(404);
  });
});
