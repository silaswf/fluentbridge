/**
 * @file scripts/staging-smoke-suite.mjs
 * @description Suíte automatizada de smoke tests e matriz negativa SEG-08 contra o ambiente Stage (Web Pages + Worker staging). Suporta `--dry-run`, `--web-url=`, `--worker-url=` e JWT opcional via `FLUENTBRIDGE_TEST_JWT`. Grava `reports/staging-smoke-report.json`.
 * @exports main
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function getArgValue(args, name, fallback) {
  const found = args.find((a) => a.startsWith(`--${name}=`));
  return found ? found.slice(name.length + 3).trim().replace(/\/+$/, '') : fallback;
}

async function safeFetch(url, options = {}, timeoutMs = 15_000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const t0 = Date.now();
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const text = await res.text().catch(() => '');
    return {
      ok: true,
      status: res.status,
      latencyMs: Date.now() - t0,
      headers: Object.fromEntries(res.headers.entries()),
      body: text,
      bodySample: text.slice(0, 400),
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      latencyMs: Date.now() - t0,
      headers: {},
      error: err instanceof Error ? err.message : String(err),
      bodySample: '',
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const webUrl = getArgValue(
    args,
    'web-url',
    process.env.FLUENTBRIDGE_STAGE_WEB_URL || 'https://stage.fluentbridge.pages.dev',
  );
  const workerUrl = getArgValue(
    args,
    'worker-url',
    process.env.FLUENTBRIDGE_STAGE_WORKER_URL || 'https://fluentbridge-api-staging.silaswf.workers.dev',
  );
  const jwt = (process.env.FLUENTBRIDGE_TEST_JWT || '').trim();

  const plan = [
    { id: 'WEB-01', target: `${webUrl}/`, method: 'GET', expect: 'HTTP 200 & HTML root' },
    { id: 'WEB-02', target: `${webUrl}/version.json`, method: 'GET', expect: 'HTTP 200 & JSON version' },
    { id: 'WRK-01', target: `${workerUrl}/api/health`, method: 'GET', expect: 'HTTP 200 & Worker health JSON' },
    { id: 'SEG-08-MEDIA', target: `${workerUrl}/api/media/private/test.mp3`, method: 'GET', expect: '401/403/404 unauthenticated' },
    { id: 'SEG-08-BILLING', target: `${workerUrl}/api/billing/webhook`, method: 'POST', expect: '401/403/503 fail-closed without signature' },
    { id: 'SEG-08-TUTOR', target: `${workerUrl}/api/gemini-tutor`, method: 'POST', expect: '401/403 unauthenticated' },
  ];

  if (dryRun) {
    console.log(JSON.stringify({ mode: 'dry-run', webUrl, workerUrl, checks: plan }, null, 2));
    return;
  }

  const results = [];

  // WEB-01
  const webRoot = await safeFetch(`${webUrl}/`);
  results.push({
    id: 'WEB-01',
    pass:
      webRoot.ok &&
      webRoot.status === 200 &&
      (/<div id="root"/i.test(webRoot.bodySample || '') ||
        /<!doctype html>/i.test(webRoot.bodySample || '')),
    status: webRoot.status,
    latencyMs: webRoot.latencyMs,
    note: webRoot.error || `content-type=${webRoot.headers['content-type'] || 'n/a'}`,
  });

  // WEB-02
  const webVer = await safeFetch(`${webUrl}/version.json`);
  let parsedVersion = null;
  try {
    parsedVersion = JSON.parse(webVer.body || '');
  } catch {
    parsedVersion = null;
  }
  results.push({
    id: 'WEB-02',
    pass: webVer.ok && webVer.status === 200 && Boolean(parsedVersion?.version),
    status: webVer.status,
    latencyMs: webVer.latencyMs,
    version: parsedVersion?.version || null,
    note: webVer.error || (parsedVersion?.version ? `version=${parsedVersion.version}` : 'invalid json'),
  });

  // WRK-01
  const health = await safeFetch(`${workerUrl}/api/health`, {
    headers: { Origin: webUrl },
  });
  let healthJson = null;
  try {
    healthJson = JSON.parse(health.body || '');
  } catch {
    healthJson = null;
  }
  const exposeHeaders = String(health.headers['access-control-expose-headers'] || '').toLowerCase();
  results.push({
    id: 'WRK-01',
    pass: health.ok && health.status === 200 && Boolean(healthJson?.ok || healthJson?.version),
    status: health.status,
    latencyMs: health.latencyMs,
    workerVersion: healthJson?.version || null,
    corsOrigin: health.headers['access-control-allow-origin'] || null,
    exposeHeadersPresent: exposeHeaders.length > 0,
    note: health.error || `worker=${healthJson?.version || 'n/a'}`,
  });

  // SEG-08-MEDIA (unauthenticated must NOT return 200)
  const mediaUnauth = await safeFetch(`${workerUrl}/api/media/private/test.mp3`, {
    headers: { Origin: webUrl },
  });
  results.push({
    id: 'SEG-08-MEDIA',
    pass: mediaUnauth.ok && [400, 401, 403, 404].includes(mediaUnauth.status),
    status: mediaUnauth.status,
    latencyMs: mediaUnauth.latencyMs,
    note: mediaUnauth.error || 'unauthenticated access rejected',
  });

  // SEG-08-BILLING (unsigned webhook must fail closed)
  const billingUnsigned = await safeFetch(`${workerUrl}/api/billing/webhook`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: webUrl },
    body: JSON.stringify({ event: 'payment.approved', plan: 'pro', fake: true }),
  });
  results.push({
    id: 'SEG-08-BILLING',
    pass: billingUnsigned.ok && [400, 401, 403, 503].includes(billingUnsigned.status),
    status: billingUnsigned.status,
    latencyMs: billingUnsigned.latencyMs,
    note: billingUnsigned.error || 'unsigned webhook rejected (fail-closed)',
  });

  // SEG-08-TUTOR (unauthenticated must fail closed)
  const tutorUnauth = await safeFetch(`${workerUrl}/api/gemini-tutor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: webUrl },
    body: JSON.stringify({ message: 'hi', model: 'gemini-non-allowlisted' }),
  });
  results.push({
    id: 'SEG-08-TUTOR',
    pass: tutorUnauth.ok && [401, 403].includes(tutorUnauth.status),
    status: tutorUnauth.status,
    latencyMs: tutorUnauth.latencyMs,
    note: tutorUnauth.error || 'unauthenticated tutor request rejected',
  });

  // Optional authenticated TTS probe (if JWT provided)
  if (jwt) {
    const ttsAuth = await safeFetch(
      `${workerUrl}/api/tts?lang=en-US&text=${encodeURIComponent('Hello from staging smoke test.')}`,
      { headers: { Authorization: `Bearer ${jwt}`, Origin: webUrl } },
    );
    results.push({
      id: 'AUTH-TTS-01',
      pass: ttsAuth.ok && ttsAuth.status === 200,
      status: ttsAuth.status,
      latencyMs: ttsAuth.latencyMs,
      provider: ttsAuth.headers['x-tts-provider'] || null,
      nativeRate: ttsAuth.headers['x-tts-native-rate'] || null,
      note: ttsAuth.error || 'authenticated TTS smoke check',
    });
  }

  const passed = results.filter((r) => r.pass).length;
  const report = {
    generatedAt: new Date().toISOString(),
    webUrl,
    workerUrl,
    authenticatedProbeExecuted: Boolean(jwt),
    total: results.length,
    passed,
    failed: results.length - passed,
    results,
  };

  const outDir = path.join(process.cwd(), 'reports');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'staging-smoke-report.json'), JSON.stringify(report, null, 2), 'utf8');
  console.log(JSON.stringify(report, null, 2));
  if (passed < results.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  void main();
}
