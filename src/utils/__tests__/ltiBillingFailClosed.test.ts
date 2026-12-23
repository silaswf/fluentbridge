/**
 * @file src/utils/__tests__/ltiBillingFailClosed.test.ts
 * @description Regressões da auditoria v26.1.3 (itens 6 e 8): LTI é stub fail-closed (sem segredo compartilhado válido nenhum launch é aceito nem nota gravada; token de launch vinculado e expirável) e webhook Mercado Pago valida a assinatura no formato real do MP (manifest id/request-id/ts), com idempotência atômica e processed honesto (false enquanto nada processa de fato).
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker route JS module without .d.ts
import { handleLtiRequest } from '../../../cloudflare-worker/routes/lti.js';
// @ts-expect-error Worker route JS module without .d.ts
import { handleBillingRequest } from '../../../cloudflare-worker/routes/billing.js';
import { parseLtiLaunchFromUrl, sendLtiGradePassback } from '../ltiEngine';

const LTI_SECRET = 'lti-shared-secret-de-teste-0123456789';
const MP_SECRET = 'mp-webhook-secret-de-teste';
const verifySupabaseJwt = async () => ({ authenticated: false });

/** Mock R2 com a semântica real do put condicional: retorna null (não lança) quando onlyIf falha. */
function createMockBucket() {
  const store = new Map<string, string>();
  return {
    store,
    async head(key: string) {
      return store.has(key) ? { key } : null;
    },
    async get(key: string) {
      if (!store.has(key)) return null;
      return {
        key,
        async json() {
          return JSON.parse(store.get(key) as string);
        },
        async text() {
          return store.get(key) as string;
        },
      };
    },
    async put(
      key: string,
      body: string,
      opts?: { onlyIf?: { etagDoesNotMatch?: string } },
    ) {
      if (opts?.onlyIf?.etagDoesNotMatch === '*' && store.has(key)) {
        return null; // R2 real: precondition falhou => null, sem exceção
      }
      store.set(key, String(body));
      return { key, etag: 'etag-1' };
    },
  };
}

async function hmacHex(message: string, secret: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Assina como o Mercado Pago: manifest id:<data.id>;request-id:<x-request-id>;ts:<ts>; */
async function mpSignatureHeader(
  dataId: string,
  requestId: string | null,
  ts: number,
  secret = MP_SECRET,
) {
  const manifest =
    `id:${dataId.toLowerCase()};` +
    (requestId ? `request-id:${requestId};` : '') +
    `ts:${ts};`;
  const v1 = await hmacHex(manifest, secret);
  return `ts=${ts},v1=${v1}`;
}

function mpRequest(opts: {
  dataId: string;
  eventId?: number | string;
  requestId?: string | null;
  ts?: number;
  secret?: string;
  signatureHeader?: string;
  queryDataId?: string | null;
  action?: string;
}) {
  const ts = opts.ts ?? Math.floor(Date.now() / 1000);
  const body = JSON.stringify({
    id: opts.eventId ?? 123456789,
    live_mode: true,
    type: 'payment',
    action: opts.action ?? 'payment.updated',
    data: { id: opts.dataId },
  });
  const query =
    opts.queryDataId === null
      ? ''
      : `?data.id=${encodeURIComponent(opts.queryDataId ?? opts.dataId)}`;
  return (async () => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-signature':
        opts.signatureHeader ??
        (await mpSignatureHeader(opts.dataId, opts.requestId ?? 'req-abc-1', ts, opts.secret)),
    };
    if (opts.requestId !== null) headers['x-request-id'] = opts.requestId ?? 'req-abc-1';
    return new Request(`https://worker.example/api/billing/webhook${query}`, {
      method: 'POST',
      headers,
      body,
    });
  })();
}

async function postBilling(request: Request, env: Record<string, unknown>) {
  return handleBillingRequest(request, env, '/api/billing/webhook', { verifySupabaseJwt });
}

const launchBody = {
  iss: 'https://lms.escola.example',
  client_id: 'client-1',
  deployment_id: 'dep-1',
  email: 'aluna@escola.example',
  school_id: 'school-1',
  context_id: 'EN-B1',
  name: 'Aluna',
  role: 'student',
};

function ltiRequest(path: string, body: unknown, headers: Record<string, string> = {}) {
  return new Request(`https://worker.example${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('Item 6 — LTI stub fail-closed (não é LTI 1.3)', () => {
  it('sem LTI_SHARED_SECRET configurado: launch, passback e jwks recusam e nada é gravado', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket };

    const launch = await handleLtiRequest(ltiRequest('/api/lti/launch', launchBody), env);
    expect(launch.status).toBe(503);

    const passback = await handleLtiRequest(
      ltiRequest('/api/lti/grade-passback', {
        launchId: 'lti_forjado',
        schoolId: 'school-1',
        studentEmail: 'aluna@escola.example',
        scoreGiven: 100,
        scoreMaximum: 100,
      }),
      env,
    );
    expect(passback.status).toBe(503);

    const jwks = await handleLtiRequest(
      new Request('https://worker.example/api/lti/jwks'),
      env,
    );
    expect(jwks.status).toBe(503);
    expect(bucket.store.size).toBe(0);
  });

  it('com segredo configurado: launch sem/com credencial errada é 401 e não grava; com a certa emite token vinculado', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket, LTI_SHARED_SECRET: LTI_SECRET };

    const noAuth = await handleLtiRequest(ltiRequest('/api/lti/launch', launchBody), env);
    expect(noAuth.status).toBe(401);

    const wrong = await handleLtiRequest(
      ltiRequest('/api/lti/launch', launchBody, { 'x-lti-shared-secret': 'errado' }),
      env,
    );
    expect(wrong.status).toBe(401);
    expect(bucket.store.size).toBe(0);

    const ok = await handleLtiRequest(
      ltiRequest('/api/lti/launch', launchBody, { 'x-lti-shared-secret': LTI_SECRET }),
      env,
    );
    expect(ok.status).toBe(200);
    const okJson = await ok.json();
    expect(okJson.launchId).toBeTruthy();
    expect(okJson.redirectUrl).toContain('lti_token=');
    expect(bucket.store.size).toBe(1);
  });

  it('passback: sem credencial/token não grava nota; token vinculado grava; token de outro aluno/escola ou adulterado não', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket, LTI_SHARED_SECRET: LTI_SECRET };
    const launch = await handleLtiRequest(
      ltiRequest('/api/lti/launch', launchBody, { 'x-lti-shared-secret': LTI_SECRET }),
      env,
    );
    const { launchId, redirectUrl } = await launch.json();
    const token = new URL(redirectUrl).searchParams.get('lti_token') as string;
    expect(token).toBeTruthy();

    const grade = {
      launchId,
      schoolId: 'school-1',
      studentEmail: 'aluna@escola.example',
      scoreGiven: 80,
      scoreMaximum: 100,
    };

    const forged = await handleLtiRequest(ltiRequest('/api/lti/grade-passback', grade), env);
    expect(forged.status).toBe(401);

    const wrongSecret = await handleLtiRequest(
      ltiRequest('/api/lti/grade-passback', grade, { 'x-lti-shared-secret': 'errado' }),
      env,
    );
    expect(wrongSecret.status).toBe(401);

    const otherStudent = await handleLtiRequest(
      ltiRequest(
        '/api/lti/grade-passback',
        { ...grade, studentEmail: 'outro@escola.example' },
        { Authorization: `Bearer ${token}` },
      ),
      env,
    );
    expect(otherStudent.status).toBe(401);

    const tampered = await handleLtiRequest(
      ltiRequest('/api/lti/grade-passback', grade, {
        Authorization: `Bearer ${token.slice(0, -2)}xx`,
      }),
      env,
    );
    expect(tampered.status).toBe(401);
    // Só o launch está gravado; nenhuma nota forjada entrou.
    expect([...bucket.store.keys()]).toEqual(['lti/launches.json']);

    const ok = await handleLtiRequest(
      ltiRequest('/api/lti/grade-passback', grade, { Authorization: `Bearer ${token}` }),
      env,
    );
    expect(ok.status).toBe(200);
    const grades = JSON.parse(bucket.store.get('lti/grades.json') as string);
    expect(grades).toHaveLength(1);
    expect(grades[0].normalizedScore).toBe(80);

    // Server-to-server com o segredo compartilhado também grava.
    const okSecret = await handleLtiRequest(
      ltiRequest('/api/lti/grade-passback', { ...grade, scoreGiven: 90 }, {
        'x-lti-shared-secret': LTI_SECRET,
      }),
      env,
    );
    expect(okSecret.status).toBe(200);
    expect(JSON.parse(bucket.store.get('lti/grades.json') as string)).toHaveLength(2);
  });

  it('token de launch expirado é recusado e score fora do intervalo é 400', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket, LTI_SHARED_SECRET: LTI_SECRET };
    const launch = await handleLtiRequest(
      ltiRequest('/api/lti/launch', launchBody, { 'x-lti-shared-secret': LTI_SECRET }),
      env,
    );
    const { launchId, redirectUrl } = await launch.json();
    const token = new URL(redirectUrl).searchParams.get('lti_token') as string;
    const grade = {
      launchId,
      schoolId: 'school-1',
      studentEmail: 'aluna@escola.example',
      scoreGiven: 80,
      scoreMaximum: 100,
    };

    const outOfRange = await handleLtiRequest(
      ltiRequest('/api/lti/grade-passback', { ...grade, scoreGiven: 150 }, {
        Authorization: `Bearer ${token}`,
      }),
      env,
    );
    expect(outOfRange.status).toBe(400);

    vi.useFakeTimers();
    vi.setSystemTime(Date.now() + 9 * 60 * 60 * 1000);
    const expired = await handleLtiRequest(
      ltiRequest('/api/lti/grade-passback', grade, { Authorization: `Bearer ${token}` }),
      env,
    );
    expect(expired.status).toBe(401);
    expect(bucket.store.has('lti/grades.json')).toBe(false);
  });

  it('frontend: parse expõe o token sem tratá-lo como prova; passback sem worker/rede/credencial falha honestamente', async () => {
    const parsed = parseLtiLaunchFromUrl(
      '?lti_launch=1&lti_school=school-1&lti_course=EN-B1&lti_user=aluna@escola.example&lti_launch_id=lti_1&lti_token=tok123',
    );
    expect(parsed?.launchToken).toBe('tok123');

    const payload = {
      launchId: 'lti_1',
      schoolId: 'school-1',
      studentEmail: 'aluna@escola.example',
      scoreGiven: 80,
      scoreMaximum: 100,
      launchToken: 'tok123',
    };

    const noWorker = await sendLtiGradePassback(payload, '');
    expect(noWorker.ok).toBe(false);

    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('offline');
      }),
    );
    const offline = await sendLtiGradePassback(payload, 'https://worker.example');
    expect(offline.ok).toBe(false);

    const fetchMock = vi.fn(async (_url: string, init: { headers: Record<string, string> }) => {
      expect(init.headers.Authorization).toBe('Bearer tok123');
      return {
        ok: false,
        status: 401,
        json: async () => ({ ok: false, error: 'unauthorized' }),
      };
    });
    vi.stubGlobal('fetch', fetchMock);
    const rejected = await sendLtiGradePassback(payload, 'https://worker.example');
    expect(rejected.ok).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe('Item 8 — Webhook Mercado Pago (formato real, idempotência, processed honesto)', () => {
  it('aceita assinatura MP legítima (manifest id/request-id/ts), registra sem fingir processamento', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket, MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET };

    const res = await postBilling(await mpRequest({ dataId: '99887766' }), env);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.received).toBe(true);
    expect(json.duplicate).toBe(false);
    expect(json.processed).toBe(false);
    expect(json.status).toBe('recorded_not_processed');

    expect(bucket.store.size).toBe(1);
    const [recordRaw] = [...bucket.store.values()];
    const record = JSON.parse(recordRaw);
    expect(record.provider).toBe('mercadopago');
    expect(record.status).toBe('received_unprocessed');
    expect(record.payload.data.id).toBe('99887766');
  });

  it('rejeita assinatura no formato antigo (ts.rawBody), segredo errado, data.id trocado e ts expirado', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket, MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET };
    const nowSec = Math.floor(Date.now() / 1000);
    const body = JSON.stringify({
      id: 555,
      type: 'payment',
      action: 'payment.updated',
      data: { id: '111' },
    });
    const oldFormatV1 = await hmacHex(`${nowSec}.${body}`, MP_SECRET);
    const oldFormat = new Request(
      'https://worker.example/api/billing/webhook?data.id=111',
      {
        method: 'POST',
        headers: {
          'x-signature': `ts=${nowSec},v1=${oldFormatV1}`,
          'x-request-id': 'req-abc-1',
        },
        body,
      },
    );
    expect((await postBilling(oldFormat, env)).status).toBe(401);

    const wrongSecret = await mpRequest({ dataId: '222', secret: 'outro-segredo' });
    expect((await postBilling(wrongSecret, env)).status).toBe(401);

    // Assinado para data.id=333, mas a query diz 444.
    const swapped = await mpRequest({ dataId: '333', queryDataId: '444' });
    expect((await postBilling(swapped, env)).status).toBe(401);

    const expired = await mpRequest({ dataId: '555', ts: nowSec - 3600 });
    expect((await postBilling(expired, env)).status).toBe(401);

    expect(bucket.store.size).toBe(0);
  });

  it('sem segredo MP configurado é fail-closed 503 (mesmo com segredo Stripe presente)', async () => {
    const bucket = createMockBucket();
    const req = await mpRequest({ dataId: '777' });
    const res = await postBilling(req, {
      MEDIA_BUCKET: bucket,
      STRIPE_WEBHOOK_SECRET: 'whsec_teste',
    });
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.processed).toBe(false);
    expect(bucket.store.size).toBe(0);
  });

  it('idempotência: mesmo evento duas vezes grava uma só; put condicional que retorna null é duplicado, não sucesso', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket, MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET };

    const first = await postBilling(await mpRequest({ dataId: '1001', eventId: 424242 }), env);
    expect(first.status).toBe(200);
    expect((await first.json()).duplicate).toBe(false);

    const second = await postBilling(await mpRequest({ dataId: '1001', eventId: 424242 }), env);
    expect(second.status).toBe(200);
    const secondJson = await second.json();
    expect(secondJson.duplicate).toBe(true);
    expect(secondJson.processed).toBe(false);
    expect(bucket.store.size).toBe(1);

    // Corrida: head não enxerga o registro existente e o put condicional retorna null
    // (semântica real do R2). Antes isso virava duplicate:false + processed:true.
    const racyBucket = createMockBucket();
    const racyEnv = { MEDIA_BUCKET: racyBucket, MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET };
    await postBilling(await mpRequest({ dataId: '2002', eventId: 777777 }), racyEnv);
    const blindBucket = { ...racyBucket, head: async () => null };
    const raced = await postBilling(await mpRequest({ dataId: '2002', eventId: 777777 }), {
      ...racyEnv,
      MEDIA_BUCKET: blindBucket,
    });
    expect(raced.status).toBe(200);
    const racedJson = await raced.json();
    expect(racedJson.duplicate).toBe(true);
    expect(racedJson.processed).toBe(false);
    expect(racyBucket.store.size).toBe(1);
  });

  it('sem bucket durável responde 503 reprocessável; com BILLING_ENABLED=true não dá ack de evento não processado', async () => {
    const noBucket = await postBilling(await mpRequest({ dataId: '3003' }), {
      MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET,
    });
    expect(noBucket.status).toBe(503);
    expect((await noBucket.json()).processed).toBe(false);

    const bucket = createMockBucket();
    const env = {
      MEDIA_BUCKET: bucket,
      MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET,
      BILLING_ENABLED: 'true',
    };
    const res = await postBilling(await mpRequest({ dataId: '4004', eventId: 888888 }), env);
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.processed).toBe(false);
    expect(json.retryable).toBe(true);
    // Evento fica registrado para reprocessamento, mas o retry continua sendo pedido.
    expect(bucket.store.size).toBe(1);
    const retry = await postBilling(await mpRequest({ dataId: '4004', eventId: 888888 }), env);
    expect(retry.status).toBe(503);
    expect(bucket.store.size).toBe(1);
  });

  it('data.id alfanumérico em maiúsculas assina em minúsculas (regra do MP) e ts em ms é aceito', async () => {
    const bucket = createMockBucket();
    const env = { MEDIA_BUCKET: bucket, MERCADOPAGO_WEBHOOK_SECRET: MP_SECRET };
    const res = await postBilling(
      await mpRequest({ dataId: 'ABC123XYZ', eventId: 999999, ts: Date.now() }),
      env,
    );
    expect(res.status).toBe(200);
    expect((await res.json()).duplicate).toBe(false);
  });
});
