/**
 * @file src/utils/__tests__/cloudflareHardening.test.ts
 * @description Testes de endurecimento Cloudflare Worker P1/P2: autenticação JWT obrigatória (401), RBAC administrativo (403 vs 200), bloqueio de userEmail forjado, diagnóstico consistente entre /api/health e /api/admin/quotas, e rotação versionada de chaves AES-GCM-256 (PITR_ENCRYPTION_KEY_PREVIOUS) para pitr/ e calendar/oauth/.
 * @exports (testes)
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker ESM module has no .d.ts
import worker from '../../../cloudflare-worker/worker.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { WORKER_VERSION } from '../../../cloudflare-worker/lib/version.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { handleAdminQuotasRequest } from '../../../cloudflare-worker/routes/adminQuotas.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { handleGoogleMeetRequest } from '../../../cloudflare-worker/routes/googleMeet.js';
// @ts-expect-error Worker ESM module has no .d.ts
import { handlePitrBackupRequest } from '../../../cloudflare-worker/routes/pitrBackup.js';

function createMockR2Bucket() {
  const store = new Map<
    string,
    { body: string; httpMetadata?: Record<string, string>; customMetadata?: Record<string, string> }
  >();
  return {
    store,
    async get(key: string) {
      const entry = store.get(key);
      if (!entry) return null;
      return {
        key,
        body: entry.body,
        size: entry.body.length,
        uploaded: new Date().toISOString(),
        httpMetadata: entry.httpMetadata ?? {},
        customMetadata: entry.customMetadata ?? {},
        async json() {
          return JSON.parse(entry.body);
        },
        async text() {
          return entry.body;
        },
        async arrayBuffer() {
          return new TextEncoder().encode(entry.body).buffer;
        },
      };
    },
    async put(
      key: string,
      value: string | ArrayBuffer | Uint8Array,
      opts?: { httpMetadata?: Record<string, string>; customMetadata?: Record<string, string> },
    ) {
      const body =
        typeof value === 'string'
          ? value
          : new TextDecoder().decode(value instanceof Uint8Array ? value : new Uint8Array(value));
      store.set(key, {
        body,
        httpMetadata: opts?.httpMetadata,
        customMetadata: opts?.customMetadata,
      });
    },
    async delete(key: string) {
      store.delete(key);
    },
    async list(opts?: { prefix?: string }) {
      const prefix = opts?.prefix ?? '';
      const objects = Array.from(store.entries())
        .filter(([k]) => k.startsWith(prefix))
        .map(([key, entry]) => ({
          key,
          size: entry.body.length,
          uploaded: new Date().toISOString(),
          customMetadata: entry.customMetadata ?? {},
        }));
      return { objects, truncated: false };
    },
  };
}

function mockSupabaseAuthFetch(tokenMap: Record<string, { id: string; email: string; appRole?: string; userRole?: string }>) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes('/auth/v1/user')) {
      const authHeader = new Headers(init?.headers).get('Authorization') || '';
      const token = authHeader.replace(/^Bearer\s+/i, '').trim();
      const entry = tokenMap[token];
      if (!entry) {
        return new Response(JSON.stringify({ message: 'invalid JWT' }), { status: 401 });
      }
      return new Response(
        JSON.stringify({
          id: entry.id,
          email: entry.email,
          app_metadata: entry.appRole ? { role: entry.appRole } : {},
          user_metadata: entry.userRole ? { role: entry.userRole } : {},
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      );
    }
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  });
}

describe('Cloudflare Hardening P1/P2 (JWT, RBAC, Diagnóstico & Rotação PITR/OAuth)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('P1-01: sem JWT retorna 401 e JWT inválido/expirado retorna 401 em todas as rotas protegidas', async () => {
    const bucket = createMockR2Bucket();
    const env = {
      REQUIRE_SUPABASE_JWT: 'true',
      MEDIA_BUCKET: bucket,
      GEMINI_API_KEY: 'gem-test',
      GOOGLE_CLIENT_ID: 'cid',
      GOOGLE_CLIENT_SECRET: 'csec',
      PITR_ENCRYPTION_KEY: 'pitr-key-current-32-bytes-minimum!!',
    };
    const ctx = { waitUntil: vi.fn() };
    mockSupabaseAuthFetch({});

    const protectedRequests = [
      new Request('https://worker.test/api/admin/quotas'),
      new Request('https://worker.test/api/admin/pitr/list'),
      new Request('https://worker.test/api/admin/pitr/snapshot', { method: 'POST', body: '{}' }),
      new Request('https://worker.test/api/admin/pitr/verify', { method: 'POST', body: '{}' }),
      new Request('https://worker.test/api/admin/pitr/reencrypt', { method: 'POST', body: '{}' }),
      new Request('https://worker.test/api/admin/oauth/reencrypt', { method: 'POST', body: '{}' }),
      new Request('https://worker.test/api/media/upload?key=videos/test.mp4', {
        method: 'POST',
        body: new Uint8Array([1, 2, 3]),
      }),
      new Request('https://worker.test/api/media/list'),
      new Request('https://worker.test/api/google-meet/status?userEmail=silaswf@gmail.com'),
      new Request('https://worker.test/api/telemetry'),
      new Request('https://worker.test/api/rum'),
      new Request('https://worker.test/api/news/refresh', { method: 'POST' }),
      new Request('https://worker.test/api/gemini-tutor', { method: 'POST', body: '{}' }),
      new Request('https://worker.test/api/translate', { method: 'POST', body: '{}' }),
      new Request('https://worker.test/api/youtube-study', { method: 'POST', body: '{}' }),
    ];

    for (const req of protectedRequests) {
      const noJwtRes = await worker.fetch(req.clone(), env, ctx);
      expect(noJwtRes.status, `Sem JWT deveria retornar 401 em ${req.url}`).toBe(401);

      const badHeaders = new Headers(req.headers);
      badHeaders.set('Authorization', 'Bearer expired.or.invalid.supabase.jwt.token');
      const badJwtReq = new Request(req.url, {
        method: req.method,
        headers: badHeaders,
        body: req.method === 'GET' ? undefined : '{}',
      });
      const badJwtRes = await worker.fetch(badJwtReq, env, ctx);
      expect(badJwtRes.status, `JWT inválido deveria retornar 401 em ${req.url}`).toBe(401);
    }

    // Endpoints públicos funcionais permanecem acessíveis sem JWT
    const healthRes = await worker.fetch(new Request('https://worker.test/api/health'), env, ctx);
    expect(healthRes.status).toBe(200);
    const healthJson = await healthRes.json();
    expect(healthJson.version).toBe(WORKER_VERSION);
    expect(healthJson.jwtMode).toBe('strict');

    // AUD-P1-05: cache miss não autenticado em /api/news não queima cota de IA (503 explícito).
    const newsMissRes = await worker.fetch(new Request('https://worker.test/api/news?lang=en'), env, ctx);
    expect(newsMissRes.status).toBe(503);

    await bucket.put(
      'news/en/latest.json',
      JSON.stringify({
        lang: 'en',
        date: new Date().toISOString().slice(0, 10),
        sourceMode: 'ai_adapted',
        articles: [
          { id: 'a1', category: 'atualidades', title: 'Sample 1', summary: 'Cached' },
          { id: 'a2', category: 'politica', title: 'Sample 2', summary: 'Cached' },
          { id: 'a3', category: 'esportes', title: 'Sample 3', summary: 'Cached' },
          { id: 'a4', category: 'curiosidades', title: 'Sample 4', summary: 'Cached' },
          { id: 'a5', category: 'cultura', title: 'Sample 5', summary: 'Cached' },
        ],
      }),
    );
    const newsCachedRes = await worker.fetch(new Request('https://worker.test/api/news?lang=en'), env, ctx);
    expect(newsCachedRes.status).toBe(200);

    const mediaListRes = await worker.fetch(new Request('https://worker.test/api/media/list'), env, ctx);
    expect(mediaListRes.status).toBe(401);
  });

  it('P1-01 RBAC & P1-02: usuário comum (mesmo forjando user_metadata.role) recebe 403 em rotas admin; admin recebe 200 com diagnóstico coerente', async () => {
    const bucket = createMockR2Bucket();
    const env = {
      REQUIRE_SUPABASE_JWT: 'true',
      // Auditoria: admin exige allowlist E app_metadata.role (antes OR); o token admin abaixo tem ambos.
      ADMIN_EMAILS: 'silaswf@gmail.com',
      MEDIA_BUCKET: bucket,
      GEMINI_API_KEY: 'gem-test',
      GOOGLE_CLIENT_ID: 'cid',
      GOOGLE_CLIENT_SECRET: 'csec',
      PITR_ENCRYPTION_KEY: 'pitr-key-current-32-bytes-minimum!!',
    };
    const ctx = { waitUntil: vi.fn() };
    const studentToken = 'student-jwt-token-valid-length-0001';
    const adminToken = 'admin-jwt-token-valid-length-0002';

    mockSupabaseAuthFetch({
      [studentToken]: {
        id: 'uid-student-1',
        email: 'aluno.comum@escola.com',
        // Tentativa de escalação via user_metadata deve ser ignorada
        userRole: 'admin',
      },
      [adminToken]: {
        id: 'uid-admin-1',
        email: 'silaswf@gmail.com',
        appRole: 'admin',
      },
    });

    for (const [path, method] of [
      ['/api/admin/quotas', 'GET'],
      ['/api/admin/pitr/list', 'GET'],
      ['/api/admin/pitr/snapshot', 'POST'],
      ['/api/admin/pitr/verify', 'POST'],
      ['/api/admin/pitr/reencrypt', 'POST'],
      ['/api/admin/oauth/reencrypt', 'POST'],
      ['/api/telemetry', 'GET'],
      ['/api/rum', 'GET'],
      ['/api/news/refresh', 'POST'],
    ] as const) {
      const studentRes = await worker.fetch(
        new Request(`https://worker.test${path}`, {
          method,
          headers: { Authorization: `Bearer ${studentToken}` },
          body: method === 'POST' ? '{}' : undefined,
        }),
        env,
        ctx,
      );
      expect(studentRes.status, `Aluno comum deve receber 403 em ${path}`).toBe(403);
    }

    // AUD-P0-07: prefixos globais (como videos/) exigem role staff/admin (aluno comum recebe 403)
    const studentUploadRes = await worker.fetch(
      new Request('https://worker.test/api/media/upload?key=videos/student-clip.mp4', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${studentToken}`,
          'Content-Type': 'video/mp4',
        },
        body: new Uint8Array([10, 20, 30]),
      }),
      env,
      ctx,
    );
    expect(studentUploadRes.status).toBe(403);

    const adminUploadRes = await worker.fetch(
      new Request('https://worker.test/api/media/upload?key=videos/admin-clip.mp4', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${adminToken}`,
          'Content-Type': 'video/mp4',
        },
        body: new Uint8Array([10, 20, 30]),
      }),
      env,
      ctx,
    );
    expect(adminUploadRes.status).toBe(200);

    // Admin autenticado acessa /api/admin/quotas e bate com /api/health (sem supabaseJwtSecret enganoso)
    const quotasRes = await worker.fetch(
      new Request('https://worker.test/api/admin/quotas', {
        headers: { Authorization: `Bearer ${adminToken}` },
      }),
      env,
      ctx,
    );
    expect(quotasRes.status).toBe(200);
    const quotasJson = await quotasRes.json();
    expect(quotasJson.secretsAudit.workerVersion).toBe(WORKER_VERSION);
    expect(quotasJson.secretsAudit.strictJwtMode).toBe(true);
    expect(quotasJson.secretsAudit.supabaseAuthDelegated).toBe(true);
    expect(quotasJson.secretsAudit.pitrEncryptionKey).toBe(true);
    expect(quotasJson.secretsAudit.supabaseJwtSecret).toBeUndefined();
  });

  it('P2-02: suporta PITR_ENCRYPTION_KEY_PREVIOUS em pitr/ e calendar/oauth/, recriptografa e detecta adulteração de integridade', async () => {
    const bucket = createMockR2Bucket();
    const oldKey = 'old-pitr-key-v1-32-bytes-minimum!!';
    const newKey = 'new-pitr-key-v2-32-bytes-minimum!!';
    const adminDeps = {
      verifySupabaseJwt: vi.fn().mockResolvedValue({
        authenticated: true,
        userId: 'uid-admin',
        email: 'silaswf@gmail.com',
        role: 'admin',
        isAdmin: true,
      }),
    };

    // 1) Cria snapshot PITR e token OAuth com a chave ANTIGA
    const envOld = {
      // Auditoria: admin exige allowlist E role (antes OR) — adminDeps tem ambos.
      ADMIN_EMAILS: 'silaswf@gmail.com',
      MEDIA_BUCKET: bucket,
      PITR_ENCRYPTION_KEY: oldKey,
      PITR_ENCRYPTION_KEY_VERSION: 'v1',
      GOOGLE_CLIENT_ID: 'cid',
      GOOGLE_CLIENT_SECRET: 'csec',
    };

    const snapOldRes = await handlePitrBackupRequest(
      new Request('https://worker.test/api/admin/pitr/snapshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payload: { note: 'old-backup' } }),
      }),
      envOld,
      adminDeps,
    );
    const snapOld = await snapOldRes.json();
    expect(snapOld.ok).toBe(true);

    const authUrlJson = await (
      await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/auth-url'),
        envOld,
        '/api/google-meet/auth-url',
        adminDeps,
      )
    ).json();
    const stateOld = new URL(authUrlJson.authUrl).searchParams.get('state')!;
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({ access_token: 'ya29.old', refresh_token: '1//old-rt', expires_in: 3600 }),
        { status: 200 },
      ),
    );
    await handleGoogleMeetRequest(
      new Request(`https://worker.test/api/google-meet/callback?code=c1&state=${encodeURIComponent(stateOld)}`),
      envOld,
      '/api/google-meet/callback',
      adminDeps,
    );

    // 2) Rotaciona para chave NOVA mantendo PITR_ENCRYPTION_KEY_PREVIOUS = oldKey
    const envRotating = {
      ADMIN_EMAILS: 'silaswf@gmail.com',
      MEDIA_BUCKET: bucket,
      PITR_ENCRYPTION_KEY: newKey,
      PITR_ENCRYPTION_KEY_PREVIOUS: oldKey,
      PITR_ENCRYPTION_KEY_VERSION: 'v2',
      GOOGLE_CLIENT_ID: 'cid',
      GOOGLE_CLIENT_SECRET: 'csec',
    };

    // Leitura do PITR antigo deve funcionar marcando usedPreviousKey=true e needsReencrypt=true
    const verifyOldWithRing = await (
      await handlePitrBackupRequest(
        new Request('https://worker.test/api/admin/pitr/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key: snapOld.key }),
        }),
        envRotating,
        adminDeps,
      )
    ).json();
    expect(verifyOldWithRing.valid).toBe(true);
    expect(verifyOldWithRing.usedPreviousKey).toBe(true);
    expect(verifyOldWithRing.needsReencrypt).toBe(true);

    // Dry-run não altera o objeto antigo
    const dryRunPitr = await (
      await handlePitrBackupRequest(
        new Request('https://worker.test/api/admin/pitr/reencrypt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dryRun: true }),
        }),
        envRotating,
        adminDeps,
      )
    ).json();
    expect(dryRunPitr.reencrypted).toBe(1);

    // Recriptografia real de PITR e OAuth para a chave nova
    const realReencryptPitr = await (
      await handlePitrBackupRequest(
        new Request('https://worker.test/api/admin/pitr/reencrypt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dryRun: false }),
        }),
        envRotating,
        adminDeps,
      )
    ).json();
    expect(realReencryptPitr.ok).toBe(true);
    expect(realReencryptPitr.reencrypted).toBe(1);

    const realReencryptOauth = await (
      await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/reencrypt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dryRun: false }),
        }),
        envRotating,
        '/api/google-meet/reencrypt',
        adminDeps,
      )
    ).json();
    expect(realReencryptOauth.ok).toBe(true);
    expect(realReencryptOauth.reencrypted).toBeGreaterThanOrEqual(1);

    // 3) Remove a chave antiga: objetos recriptografados DEVEM ser lidos apenas com newKey
    const envNewOnly = {
      ADMIN_EMAILS: 'silaswf@gmail.com',
      MEDIA_BUCKET: bucket,
      PITR_ENCRYPTION_KEY: newKey,
      PITR_ENCRYPTION_KEY_VERSION: 'v2',
      GOOGLE_CLIENT_ID: 'cid',
      GOOGLE_CLIENT_SECRET: 'csec',
    };
    const verifyAfterCutover = await (
      await handlePitrBackupRequest(
        new Request('https://worker.test/api/admin/pitr/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key: snapOld.key }),
        }),
        envNewOnly,
        adminDeps,
      )
    ).json();
    expect(verifyAfterCutover.valid).toBe(true);
    expect(verifyAfterCutover.usedPreviousKey).toBe(false);
    expect(verifyAfterCutover.needsReencrypt).toBe(false);

    const statusAfterCutover = await (
      await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/status'),
        envNewOnly,
        '/api/google-meet/status',
        adminDeps,
      )
    ).json();
    expect(statusAfterCutover.connected).toBe(true);

    // 4) Falha de integridade: chave errada ou ciphertext adulterado retorna valid=false (HTTP 422)
    const verifyWrongKey = await handlePitrBackupRequest(
      new Request('https://worker.test/api/admin/pitr/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: snapOld.key }),
      }),
      { ADMIN_EMAILS: 'silaswf@gmail.com', MEDIA_BUCKET: bucket, PITR_ENCRYPTION_KEY: 'completely-wrong-key-32-bytes!!' },
      adminDeps,
    );
    expect(verifyWrongKey.status).toBe(422);
    expect((await verifyWrongKey.json()).valid).toBe(false);

    // Também testa handleAdminQuotasRequest diretamente sem JWT -> 401
    const qUnauth = await handleAdminQuotasRequest(
      new Request('https://worker.test/api/admin/quotas'),
      envNewOnly,
      { verifySupabaseJwt: vi.fn().mockResolvedValue({ authenticated: false }) },
    );
    expect(qUnauth.status).toBe(401);
  });
});
