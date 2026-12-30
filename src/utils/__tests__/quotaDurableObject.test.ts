/**
 * @file src/utils/__tests__/quotaDurableObject.test.ts
 * @description Testes unitários para o Durable Object SQLite `QuotaCoordinator` (AUD-P4-02) e integração/fallback em `cloudflare-worker/lib/quotas.js`.
 * @exports (suíte Vitest)
 */
import { describe, expect, it } from 'vitest';
// @ts-expect-error Worker JS module sem arquivo .d.ts
import { QuotaCoordinator } from '../../../cloudflare-worker/lib/quotaDurableObject.js';
import {
  checkDistributedRateLimit,
  checkPersistentDailyQuota,
  consumeAzureTtsDailyChars,
  hasAzureTtsDailyQuota,
// @ts-expect-error Worker JS module sem arquivo .d.ts
} from '../../../cloudflare-worker/lib/quotas.js';

function createFakeSqlStorage() {
  const quotas = new Map<string, { day: string; route_key: string; actor_id: string; count: number; updated_at: string }>();
  const summaries = new Map<string, { day: string; route_key: string; total: number; actors: number; updated_at: string }>();
  const rateLimits = new Map<string, { bucket_key: string; window_start: number; count: number }>();

  const toCursor = (rows: Record<string, unknown>[]) => ({
    toArray: () => rows,
    [Symbol.iterator]: () => rows[Symbol.iterator](),
  });

  return {
    exec(query: string, ...params: unknown[]) {
      const q = query.replace(/\s+/g, ' ').trim();
      if (q.startsWith('CREATE TABLE')) return toCursor([]);
      if (q.startsWith('SELECT count FROM daily_quotas')) {
        const key = `${params[0]}|${params[1]}|${params[2]}`;
        const row = quotas.get(key);
        return toCursor(row ? [{ count: row.count }] : []);
      }
      if (q.startsWith('INSERT INTO daily_quotas')) {
        const [day, route_key, actor_id, count, updated_at] = params as [string, string, string, number, string];
        quotas.set(`${day}|${route_key}|${actor_id}`, { day, route_key, actor_id, count, updated_at });
        return toCursor([]);
      }
      if (q.startsWith('SELECT total, actors FROM daily_summaries')) {
        const key = `${params[0]}|${params[1]}`;
        const row = summaries.get(key);
        return toCursor(row ? [{ total: row.total, actors: row.actors }] : []);
      }
      if (q.startsWith('INSERT INTO daily_summaries')) {
        const [day, route_key, total, actors, updated_at] = params as [string, string, number, number, string];
        summaries.set(`${day}|${route_key}`, { day, route_key, total, actors, updated_at });
        return toCursor([]);
      }
      if (q.startsWith('DELETE FROM daily_quotas')) {
        const cutoff = String(params[0]);
        for (const [k, v] of quotas.entries()) if (v.day < cutoff) quotas.delete(k);
        return toCursor([]);
      }
      if (q.startsWith('DELETE FROM daily_summaries')) {
        const cutoff = String(params[0]);
        for (const [k, v] of summaries.entries()) if (v.day < cutoff) summaries.delete(k);
        return toCursor([]);
      }
      if (q.startsWith('SELECT window_start, count FROM rate_limits')) {
        const row = rateLimits.get(String(params[0]));
        return toCursor(row ? [{ window_start: row.window_start, count: row.count }] : []);
      }
      if (q.startsWith('INSERT INTO rate_limits')) {
        const [bucket_key, window_start, count] = params as [string, number, number];
        rateLimits.set(bucket_key, { bucket_key, window_start, count });
        return toCursor([]);
      }
      if (q.startsWith('DELETE FROM rate_limits')) {
        const cutoff = Number(params[0]);
        for (const [k, v] of rateLimits.entries()) if (v.window_start < cutoff) rateLimits.delete(k);
        return toCursor([]);
      }
      throw new Error(`Unsupported SQL in fake: ${q}`);
    },
  };
}

function createFakeDurableNamespace() {
  const instances = new Map<string, QuotaCoordinator>();
  return {
    idFromName(name: string) {
      return name;
    },
    get(id: string) {
      if (!instances.has(id)) {
        const sql = createFakeSqlStorage();
        instances.set(
          id,
          new QuotaCoordinator(
            {
              storage: { sql },
              blockConcurrencyWhile: (fn: () => Promise<void>) => fn(),
            },
            {},
          ),
        );
      }
      return instances.get(id)!;
    },
  };
}

describe('QuotaCoordinator Durable Object (AUD-P4-02)', () => {
  it('enforces atomic daily quotas, tracks summary, and blocks above limit', async () => {
    const ns = createFakeDurableNamespace();
    const doInst = ns.get('quota:2026-12-30:tts');

    const r1 = await doInst.fetch(
      new Request('https://quota-coordinator.internal/quota/consume', {
        method: 'POST',
        body: JSON.stringify({ day: '2026-12-30', routeKey: 'tts', actorId: 'u_1', dailyLimit: 2, delta: 1 }),
      }),
    );
    expect(await r1.json()).toEqual({ ok: true, allowed: true, count: 1, remaining: 1 });

    const r2 = await doInst.fetch(
      new Request('https://quota-coordinator.internal/quota/consume', {
        method: 'POST',
        body: JSON.stringify({ day: '2026-12-30', routeKey: 'tts', actorId: 'u_1', dailyLimit: 2, delta: 1 }),
      }),
    );
    expect(await r2.json()).toEqual({ ok: true, allowed: true, count: 2, remaining: 0 });

    const r3 = await doInst.fetch(
      new Request('https://quota-coordinator.internal/quota/consume', {
        method: 'POST',
        body: JSON.stringify({ day: '2026-12-30', routeKey: 'tts', actorId: 'u_1', dailyLimit: 2, delta: 1 }),
      }),
    );
    expect(await r3.json()).toEqual({ ok: true, allowed: false, count: 2, remaining: 0 });

    const summaryRes = await doInst.fetch(
      new Request('https://quota-coordinator.internal/quota/summary?day=2026-12-30&routeKey=tts'),
    );
    expect(await summaryRes.json()).toEqual({
      ok: true,
      day: '2026-12-30',
      routeKey: 'tts',
      total: 2,
      actors: 1,
    });
  });

  it('routes quotas.js calls to QUOTA_COORDINATOR when bound and handles rate limit', async () => {
    const env = { QUOTA_COORDINATOR: createFakeDurableNamespace() };
    const req = new Request('https://api.example/api/tts', {
      headers: { 'CF-Connecting-IP': '1.2.3.4' },
    });

    expect(await checkPersistentDailyQuota(env, req, 'tts', 2, 'alice')).toEqual({
      allowed: true,
      remaining: 1,
    });
    expect(await checkPersistentDailyQuota(env, req, 'tts', 2, 'alice')).toEqual({
      allowed: true,
      remaining: 0,
    });
    expect(await checkPersistentDailyQuota(env, req, 'tts', 2, 'alice')).toEqual({
      allowed: false,
      remaining: 0,
    });

    expect(await hasAzureTtsDailyQuota(env, 600, 1000)).toEqual({ allowed: true, remaining: 400 });
    expect(await consumeAzureTtsDailyChars(env, 600, 1000)).toEqual({ allowed: true, remaining: 400 });
    expect(await hasAzureTtsDailyQuota(env, 500, 1000)).toEqual({ allowed: false, remaining: 400 });

    expect((await checkDistributedRateLimit(env, req, 'tts', 2, 'alice'))?.allowed).toBe(true);
    expect((await checkDistributedRateLimit(env, req, 'tts', 2, 'alice'))?.allowed).toBe(true);
    expect((await checkDistributedRateLimit(env, req, 'tts', 2, 'alice'))?.allowed).toBe(false);
  });

  it('falls back cleanly when QUOTA_COORDINATOR is unbound', async () => {
    const req = new Request('https://api.example/api/tts');
    expect(await checkDistributedRateLimit({}, req, 'tts', 10, 'bob')).toBeNull();
    expect(await checkPersistentDailyQuota({}, req, 'tts', 50, 'bob')).toEqual({
      allowed: true,
      remaining: 50,
    });
  });
});
