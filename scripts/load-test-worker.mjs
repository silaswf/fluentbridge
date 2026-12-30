/**
 * @file scripts/load-test-worker.mjs
 * @description Script CLI de teste de carga para o Cloudflare Worker (/api/health, /api/tts, /api/news) reportando latências p50/p95/p99, cache hits e respostas HTTP 429.
 * @exports main
 */

const baseUrl = (
  process.argv[2] ||
  process.env.WORKER_URL ||
  'https://fluentbridge-api.silaswf.workers.dev'
).replace(/\/+$/, '');

const REQUESTS_PER_ENDPOINT = Number(process.env.LOAD_REQUESTS || 15);
const CONCURRENCY = Number(process.env.LOAD_CONCURRENCY || 5);

function percentile(sortedValues, p) {
  if (sortedValues.length === 0) return 0;
  const idx = Math.min(
    sortedValues.length - 1,
    Math.max(0, Math.ceil((p / 100) * sortedValues.length) - 1),
  );
  return sortedValues[idx];
}

async function runEndpointLoad(name, path) {
  const latencies = [];
  let okCount = 0;
  let rateLimitedCount = 0;
  let cacheHitCount = 0;
  let errorCount = 0;
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < REQUESTS_PER_ENDPOINT) {
      nextIndex += 1;
      const started = performance.now();
      try {
        const token = (process.env.WORKER_AUTH_TOKEN || '').trim();
        const res = await fetch(`${baseUrl}${path}`, {
          headers: {
            'X-Correlation-Id': `loadtest-${Date.now()}-${nextIndex}`,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          signal: AbortSignal.timeout(15_000),
        });
        const elapsedMs = Math.round(performance.now() - started);
        latencies.push(elapsedMs);

        if (res.status === 429) {
          rateLimitedCount += 1;
        } else if (res.ok) {
          okCount += 1;
        } else {
          errorCount += 1;
        }

        const ttsCache = (res.headers.get('X-TTS-Cache') || '').toUpperCase();
        const cfCache = (res.headers.get('CF-Cache-Status') || '').toUpperCase();
        const xCache = (res.headers.get('X-Cache') || '').toUpperCase();
        if (ttsCache === 'HIT' || cfCache === 'HIT' || xCache === 'HIT') {
          cacheHitCount += 1;
        }

        await res.arrayBuffer().catch(() => {});
      } catch {
        const elapsedMs = Math.round(performance.now() - started);
        latencies.push(elapsedMs);
        errorCount += 1;
      }
    }
  }

  const workers = Array.from({ length: CONCURRENCY }, () => worker());
  await Promise.all(workers);

  const sorted = [...latencies].sort((a, b) => a - b);
  return {
    endpoint: name,
    total: REQUESTS_PER_ENDPOINT,
    ok: okCount,
    rateLimited429: rateLimitedCount,
    errors: errorCount,
    cacheHits: cacheHitCount,
    p50Ms: percentile(sorted, 50),
    p95Ms: percentile(sorted, 95),
    p99Ms: percentile(sorted, 99),
  };
}

export async function main() {
  console.log(`FluentBridge Worker Load Test -> ${baseUrl}`);
  console.log(`Requests/endpoint: ${REQUESTS_PER_ENDPOINT}, Concurrency: ${CONCURRENCY}\n`);

  const targets = [
    { name: '/api/health', path: '/api/health' },
    { name: '/api/tts', path: '/api/tts?lang=en-US&text=Load+test+health' },
    { name: '/api/news', path: '/api/news?lang=en' },
  ];

  const results = [];
  for (const target of targets) {
    const summary = await runEndpointLoad(target.name, target.path);
    results.push(summary);
  }

  console.table(results);
}

main().catch((err) => {
  console.error('Load test failed:', err);
  process.exitCode = 1;
});
