/**
 * @file cloudflare-worker/lib/quotaDurableObject.js
 * @description Durable Object SQLite (`QuotaCoordinator`) para cotas diárias atômicas, sumários agregados e rate limit distribuído (AUD-P4-02), sem import de `cloudflare:workers` para compatibilidade com testes Node/Vitest.
 * @exports QuotaCoordinator
 */

const DAY_RETENTION_DAYS = 14;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function getCutoffDay(baseDay, daysBack = DAY_RETENTION_DAYS) {
  const parsed = Date.parse(`${String(baseDay || '').slice(0, 10)}T00:00:00Z`);
  const baseMs = Number.isFinite(parsed) ? parsed : Date.now();
  return new Date(baseMs - daysBack * 86_400_000).toISOString().slice(0, 10);
}

export class QuotaCoordinator {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.sql = state?.storage?.sql ?? null;
    if (typeof state?.blockConcurrencyWhile === 'function') {
      state.blockConcurrencyWhile(async () => {
        this.ensureSchema();
      });
    } else {
      this.ensureSchema();
    }
  }

  ensureSchema() {
    if (!this.sql) return;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS daily_quotas (
        day TEXT NOT NULL,
        route_key TEXT NOT NULL,
        actor_id TEXT NOT NULL,
        count INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (day, route_key, actor_id)
      )
    `);
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS daily_summaries (
        day TEXT NOT NULL,
        route_key TEXT NOT NULL,
        total INTEGER NOT NULL DEFAULT 0,
        actors INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (day, route_key)
      )
    `);
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS rate_limits (
        bucket_key TEXT PRIMARY KEY,
        window_start INTEGER NOT NULL,
        count INTEGER NOT NULL DEFAULT 0
      )
    `);
  }

  readQuotaRow(day, routeKey, actorId) {
    const cursor = this.sql.exec(
      'SELECT count FROM daily_quotas WHERE day = ? AND route_key = ? AND actor_id = ?',
      day,
      routeKey,
      actorId,
    );
    const rows = cursor?.toArray ? cursor.toArray() : [...(cursor ?? [])];
    return rows.length > 0 ? Number(rows[0]?.count || 0) : 0;
  }

  readSummaryRow(day, routeKey) {
    const cursor = this.sql.exec(
      'SELECT total, actors FROM daily_summaries WHERE day = ? AND route_key = ?',
      day,
      routeKey,
    );
    const rows = cursor?.toArray ? cursor.toArray() : [...(cursor ?? [])];
    if (rows.length === 0) return { total: 0, actors: 0 };
    return {
      total: Number(rows[0]?.total || 0),
      actors: Number(rows[0]?.actors || 0),
    };
  }

  pruneOldDays(currentDay) {
    const cutoff = getCutoffDay(currentDay, DAY_RETENTION_DAYS);
    this.sql.exec('DELETE FROM daily_quotas WHERE day < ?', cutoff);
    this.sql.exec('DELETE FROM daily_summaries WHERE day < ?', cutoff);
  }

  async fetch(request) {
    if (!this.sql) {
      return json({ ok: false, error: 'Durable Object SQLite storage unavailable' }, 503);
    }
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      if (path === '/quota/check' && request.method === 'POST') {
        const body = await request.json();
        const day = String(body?.day || new Date().toISOString().slice(0, 10)).slice(0, 10);
        const routeKey = String(body?.routeKey || '').trim();
        const actorId = String(body?.actorId || 'global').trim();
        const dailyLimit = Math.max(0, Number(body?.dailyLimit) || 0);
        const delta = Math.max(0, Math.round(Number(body?.delta ?? 1) || 0));
        const count = this.readQuotaRow(day, routeKey, actorId);
        const allowed = count + delta <= dailyLimit;
        return json({
          ok: true,
          allowed,
          count,
          remaining: allowed ? Math.max(0, dailyLimit - (count + delta)) : Math.max(0, dailyLimit - count),
        });
      }

      if (path === '/quota/consume' && request.method === 'POST') {
        const body = await request.json();
        const day = String(body?.day || new Date().toISOString().slice(0, 10)).slice(0, 10);
        const routeKey = String(body?.routeKey || '').trim();
        const actorId = String(body?.actorId || 'global').trim();
        const dailyLimit = Math.max(0, Number(body?.dailyLimit) || 0);
        const delta = Math.max(0, Math.round(Number(body?.delta ?? 1) || 0));
        if (!routeKey) {
          return json({ ok: false, error: 'Missing routeKey' }, 400);
        }

        const count = this.readQuotaRow(day, routeKey, actorId);
        if (count + delta > dailyLimit) {
          return json({
            ok: true,
            allowed: false,
            count,
            remaining: Math.max(0, dailyLimit - count),
          });
        }

        const nextCount = count + delta;
        const nowIso = new Date().toISOString();
        this.sql.exec(
          `INSERT INTO daily_quotas (day, route_key, actor_id, count, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(day, route_key, actor_id)
           DO UPDATE SET count = excluded.count, updated_at = excluded.updated_at`,
          day,
          routeKey,
          actorId,
          nextCount,
          nowIso,
        );

        const prevSummary = this.readSummaryRow(day, routeKey);
        const nextTotal = prevSummary.total + delta;
        const nextActors = prevSummary.actors + (count === 0 ? 1 : 0);
        this.sql.exec(
          `INSERT INTO daily_summaries (day, route_key, total, actors, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(day, route_key)
           DO UPDATE SET total = excluded.total, actors = excluded.actors, updated_at = excluded.updated_at`,
          day,
          routeKey,
          nextTotal,
          nextActors,
          nowIso,
        );

        this.pruneOldDays(day);
        return json({
          ok: true,
          allowed: true,
          count: nextCount,
          remaining: Math.max(0, dailyLimit - nextCount),
        });
      }

      if (path === '/quota/summary' && request.method === 'GET') {
        const day = String(url.searchParams.get('day') || new Date().toISOString().slice(0, 10)).slice(0, 10);
        const routeKey = String(url.searchParams.get('routeKey') || '').trim();
        if (!routeKey) {
          return json({ ok: false, error: 'Missing routeKey' }, 400);
        }
        const summary = this.readSummaryRow(day, routeKey);
        return json({ ok: true, day, routeKey, total: summary.total, actors: summary.actors });
      }

      if (path === '/ratelimit/consume' && request.method === 'POST') {
        const body = await request.json();
        const bucketKey = String(body?.bucketKey || '').trim();
        const maxPerMinute = Math.max(1, Number(body?.maxPerMinute) || 1);
        const windowMs = Math.max(1000, Number(body?.windowMs) || 60_000);
        const now = Number.isFinite(Number(body?.now)) ? Number(body.now) : Date.now();
        if (!bucketKey) {
          return json({ ok: false, error: 'Missing bucketKey' }, 400);
        }

        const cursor = this.sql.exec(
          'SELECT window_start, count FROM rate_limits WHERE bucket_key = ?',
          bucketKey,
        );
        const rows = cursor?.toArray ? cursor.toArray() : [...(cursor ?? [])];
        let windowStart = now;
        let count = 0;

        if (rows.length > 0) {
          const prevStart = Number(rows[0]?.window_start || 0);
          const prevCount = Number(rows[0]?.count || 0);
          if (now - prevStart < windowMs) {
            windowStart = prevStart;
            count = prevCount;
          }
        }

        const retryAfterSec = Math.max(1, Math.ceil((windowStart + windowMs - now) / 1000));
        if (count >= maxPerMinute) {
          return json({
            ok: true,
            allowed: false,
            count,
            remaining: 0,
            retryAfterSec,
          });
        }

        const nextCount = count + 1;
        this.sql.exec(
          `INSERT INTO rate_limits (bucket_key, window_start, count)
           VALUES (?, ?, ?)
           ON CONFLICT(bucket_key)
           DO UPDATE SET window_start = excluded.window_start, count = excluded.count`,
          bucketKey,
          windowStart,
          nextCount,
        );

        // Opportunistic cleanup of expired windows
        this.sql.exec('DELETE FROM rate_limits WHERE window_start < ?', now - windowMs * 5);

        return json({
          ok: true,
          allowed: true,
          count: nextCount,
          remaining: Math.max(0, maxPerMinute - nextCount),
          retryAfterSec,
        });
      }

      return json({ ok: false, error: 'Not found' }, 404);
    } catch (err) {
      return json(
        {
          ok: false,
          error: err instanceof Error ? err.message : 'QuotaCoordinator error',
        },
        500,
      );
    }
  }
}
