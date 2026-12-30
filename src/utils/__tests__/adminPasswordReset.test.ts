/**
 * @file src/utils/__tests__/adminPasswordReset.test.ts
 * @description Testes unitários para a rota administrativa POST /api/admin/users/reset-password do Worker e o cliente frontend requestAdminUserPasswordReset (autorização fail-closed, proteção de Admin Mestre, envio de e-mail, allowlist anti-phishing, modo direto com e sem SUPABASE_SERVICE_ROLE_KEY e zero vazamento de senha/segredo).
 * @exports none
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker route JS module without .d.ts
import { handleAdminPasswordResetRequest, isAllowedRecoveryRedirect } from '../../../cloudflare-worker/routes/adminAuth.js';

vi.mock('../workerApiClient', () => ({
  fetchWorkerWithAuth: vi.fn(),
}));

import { fetchWorkerWithAuth } from '../workerApiClient';
import { requestAdminUserPasswordReset } from '../adminAuthClient';

function jsonRes(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('Worker /api/admin/users/reset-password', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  const adminAuth = {
    authenticated: true,
    userId: 'admin-1',
    email: 'silaswf@gmail.com',
    role: 'admin',
    isAdmin: true,
    reason: null,
  };

  it('rejeita GET (405), não autenticado (401), não-admin (403) e reset de Admin Mestre (403)', async () => {
    const getReq = new Request('https://worker.test/api/admin/users/reset-password', {
      method: 'GET',
    });
    expect((await handleAdminPasswordResetRequest(getReq, {})).status).toBe(405);

    const unauthReq = new Request('https://worker.test/api/admin/users/reset-password', {
      method: 'POST',
      body: JSON.stringify({ mode: 'email', email: 'aluno@example.com' }),
    });
    const unauthRes = await handleAdminPasswordResetRequest(unauthReq, {}, {
      verifySupabaseJwt: vi.fn(async () => ({ authenticated: false, reason: 'missing_bearer' })),
    });
    expect(unauthRes.status).toBe(401);

    const studentReq = new Request('https://worker.test/api/admin/users/reset-password', {
      method: 'POST',
      body: JSON.stringify({ mode: 'email', email: 'aluno@example.com' }),
    });
    const studentRes = await handleAdminPasswordResetRequest(studentReq, {}, {
      verifySupabaseJwt: vi.fn(async () => ({
        authenticated: true,
        userId: 'student-1',
        email: 'aluno@example.com',
        role: 'student',
        isAdmin: false,
      })),
    });
    expect(studentRes.status).toBe(403);

    const targetAdminReq = new Request('https://worker.test/api/admin/users/reset-password', {
      method: 'POST',
      body: JSON.stringify({ mode: 'email', email: 'silaswf@gmail.com' }),
    });
    const targetAdminRes = await handleAdminPasswordResetRequest(
      targetAdminReq,
      { ADMIN_EMAILS: 'silaswf@gmail.com' },
      { auth: adminAuth },
    );
    expect(targetAdminRes.status).toBe(403);
    expect((await targetAdminRes.json()).reason).toBe('cannot_reset_admin_account');
  });

  it('valida payload, e-mail, modo e tamanho mínimo de senha (400)', async () => {
    const baseEnv = { ADMIN_EMAILS: 'silaswf@gmail.com' };
    const badMode = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({ mode: 'magic', email: 'aluno@example.com' }),
      }),
      baseEnv,
      { auth: adminAuth },
    );
    expect(badMode.status).toBe(400);

    const badEmail = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({ mode: 'email', email: 'nao-e-email' }),
      }),
      baseEnv,
      { auth: adminAuth },
    );
    expect(badEmail.status).toBe(400);

    const shortPw = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({ mode: 'direct', email: 'aluno@example.com', newPassword: '123' }),
      }),
      baseEnv,
      { auth: adminAuth },
    );
    expect(shortPw.status).toBe(400);
  });

  it('valida allowlist de redirectTo (anti-phishing)', () => {
    expect(isAllowedRecoveryRedirect('https://fluentbridge.pages.dev/?recovery=1')).toBe(true);
    expect(isAllowedRecoveryRedirect('https://stage.fluentbridge.pages.dev/?recovery=1')).toBe(true);
    expect(isAllowedRecoveryRedirect('https://abc123.fluentbridge.pages.dev/?recovery=1')).toBe(true);
    expect(isAllowedRecoveryRedirect('http://localhost:5173/?recovery=1')).toBe(true);
    expect(isAllowedRecoveryRedirect('https://evil.example/?recovery=1')).toBe(false);
    expect(isAllowedRecoveryRedirect('javascript:alert(1)')).toBe(false);
  });

  it('mode=email chama /auth/v1/recover com redirect_to seguro e repassa 429 honestamente', async () => {
    const fetchMock = vi.fn(async (_url: string | URL | Request) => jsonRes({}, 200));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const res = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          mode: 'email',
          email: 'Aluno@Example.com',
          redirectTo: 'https://evil.example/phish',
        }),
      }),
      { ADMIN_EMAILS: 'silaswf@gmail.com', SUPABASE_URL: 'https://supa.test', SUPABASE_ANON_KEY: 'anon-key' },
      { auth: adminAuth },
    );
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data).toEqual({ ok: true, mode: 'email', cloudSent: true });
    const calledUrl = String(fetchMock.mock.calls[0]?.[0] ?? '');
    expect(calledUrl).toContain('https://supa.test/auth/v1/recover?redirect_to=');
    expect(decodeURIComponent(calledUrl)).toContain('https://fluentbridge.pages.dev/?recovery=1');
    expect(calledUrl).not.toContain('evil.example');

    fetchMock.mockResolvedValueOnce(jsonRes({ msg: 'rate limit' }, 429));
    const rateRes = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({ mode: 'email', email: 'aluno@example.com' }),
      }),
      { ADMIN_EMAILS: 'silaswf@gmail.com', SUPABASE_URL: 'https://supa.test', SUPABASE_ANON_KEY: 'anon-key' },
      { auth: adminAuth },
    );
    expect(rateRes.status).toBe(429);
    expect((await rateRes.json()).reason).toBe('email_rate_limited');
  });

  it('mode=direct retorna 503 quando SUPABASE_SERVICE_ROLE_KEY não está configurada', async () => {
    const res = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          mode: 'direct',
          email: 'aluno@example.com',
          newPassword: 'NovaSenhaSegura123',
        }),
      }),
      { ADMIN_EMAILS: 'silaswf@gmail.com', SUPABASE_URL: 'https://supa.test' },
      { auth: adminAuth },
    );
    expect(res.status).toBe(503);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.cloudUpdated).toBe(false);
    expect(data.reason).toBe('service_role_not_configured');
  });

  it('mode=direct atualiza usuário existente no Supabase Auth sem vazar senha ou service_role', async () => {
    const secretServiceKey = 'super-secret-service-role-key-999';
    const newPassword = 'NovaSenhaSegura123!';
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      if (url.includes('/auth/v1/admin/users?page=1')) {
        return jsonRes({
          users: [{ id: 'uid-aluno-42', email: 'aluno@example.com' }],
        });
      }
      if (url.includes('/auth/v1/admin/users/uid-aluno-42') && init?.method === 'PUT') {
        return jsonRes({ id: 'uid-aluno-42', email: 'aluno@example.com' });
      }
      return jsonRes({}, 404);
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const res = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          mode: 'direct',
          email: 'aluno@example.com',
          newPassword,
        }),
      }),
      {
        ADMIN_EMAILS: 'silaswf@gmail.com',
        SUPABASE_URL: 'https://supa.test',
        SUPABASE_SERVICE_ROLE_KEY: secretServiceKey,
      },
      { auth: adminAuth },
    );
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).not.toContain(newPassword);
    expect(text).not.toContain(secretServiceKey);
    expect(JSON.parse(text)).toEqual({
      ok: true,
      mode: 'direct',
      cloudUpdated: true,
      createdInAuth: false,
    });
  });

  it('mode=direct cria usuário no Supabase Auth quando ainda não existe na nuvem', async () => {
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      if (url.includes('/auth/v1/admin/users?page=1')) {
        return jsonRes({ users: [] });
      }
      if (url.endsWith('/auth/v1/admin/users') && init?.method === 'POST') {
        return jsonRes({ id: 'uid-novo-1', email: 'novo@example.com' }, 201);
      }
      return jsonRes({}, 404);
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const res = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          mode: 'direct',
          email: 'novo@example.com',
          newPassword: 'SenhaInicial123',
          name: 'Aluno Novo',
          role: 'student',
        }),
      }),
      {
        ADMIN_EMAILS: 'silaswf@gmail.com',
        SUPABASE_URL: 'https://supa.test',
        SUPABASE_SERVICE_ROLE_KEY: 'srv-key-test',
      },
      { auth: adminAuth },
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      ok: true,
      mode: 'direct',
      cloudUpdated: true,
      createdInAuth: true,
    });
  });

  it('fail-closed: allowlist sem role admin (app_metadata) não autoriza; role sem allowlist também não', async () => {
    const fetchMock = vi.fn(async () => jsonRes({}, 200));
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    const req = () =>
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({ mode: 'email', email: 'aluno@example.com' }),
      });

    // E-mail na allowlist, mas sem role de admin provisionada no Supabase.
    const allowlistOnly = await handleAdminPasswordResetRequest(
      req(),
      { ADMIN_EMAILS: 'silaswf@gmail.com', SUPABASE_URL: 'https://supa.test' },
      {
        auth: {
          authenticated: true,
          userId: 'admin-1',
          email: 'silaswf@gmail.com',
          role: null,
          isAdmin: false,
        },
      },
    );
    expect(allowlistOnly.status).toBe(403);
    expect((await allowlistOnly.json()).reason).toBe('admin_role_required');

    // user_metadata.role='admin' (gravável pelo cliente) nunca concede a role.
    const forgedMetadata = await handleAdminPasswordResetRequest(
      req(),
      { ADMIN_EMAILS: 'silaswf@gmail.com', SUPABASE_URL: 'https://supa.test' },
      {
        auth: {
          authenticated: true,
          userId: 'admin-1',
          email: 'silaswf@gmail.com',
          role: 'student',
          isAdmin: false,
          user_metadata: { role: 'admin' },
        },
      },
    );
    expect(forgedMetadata.status).toBe(403);
    expect((await forgedMetadata.json()).reason).toBe('admin_role_required');

    // Role admin fora da allowlist também não basta nesta rota.
    const roleOnly = await handleAdminPasswordResetRequest(
      req(),
      { ADMIN_EMAILS: 'silaswf@gmail.com', SUPABASE_URL: 'https://supa.test' },
      {
        auth: {
          authenticated: true,
          userId: 'admin-2',
          email: 'outro-admin@example.com',
          role: 'admin',
          isAdmin: true,
        },
      },
    );
    expect(roleOnly.status).toBe(403);
    expect((await roleOnly.json()).reason).toBe('admin_required');

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('protege alvo com role admin em app_metadata mesmo fora da allowlist (direct e email)', async () => {
    const calls: Array<{ url: string; method: string }> = [];
    const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({ url: String(url), method: init?.method || 'GET' });
      if (String(url).includes('/auth/v1/admin/users?page=1')) {
        return jsonRes({
          users: [
            {
              id: 'uid-admin-2',
              email: 'outro-admin@example.com',
              app_metadata: { role: 'admin' },
            },
          ],
        });
      }
      return jsonRes({}, 200);
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    const env = {
      ADMIN_EMAILS: 'silaswf@gmail.com',
      SUPABASE_URL: 'https://supa.test',
      SUPABASE_SERVICE_ROLE_KEY: 'srv-key-test',
    };

    const directRes = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          mode: 'direct',
          email: 'outro-admin@example.com',
          newPassword: 'NovaSenhaSegura123',
        }),
      }),
      env,
      { auth: adminAuth },
    );
    expect(directRes.status).toBe(403);
    expect((await directRes.json()).reason).toBe('cannot_reset_admin_account');
    expect(calls.some((c) => c.method === 'PUT')).toBe(false);

    const emailRes = await handleAdminPasswordResetRequest(
      new Request('https://worker.test/api/admin/users/reset-password', {
        method: 'POST',
        body: JSON.stringify({ mode: 'email', email: 'outro-admin@example.com' }),
      }),
      env,
      { auth: adminAuth },
    );
    expect(emailRes.status).toBe(403);
    expect((await emailRes.json()).reason).toBe('cannot_reset_admin_account');
    expect(calls.some((c) => c.url.includes('/auth/v1/recover'))).toBe(false);
  });
});

describe('requestAdminUserPasswordReset client', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('trata sucesso, 503, 401 e falha de rede honestamente', async () => {
    const mockedFetch = vi.mocked(fetchWorkerWithAuth);

    mockedFetch.mockResolvedValueOnce(
      jsonRes({ ok: true, mode: 'email', cloudSent: true }, 200),
    );
    const okRes = await requestAdminUserPasswordReset({
      mode: 'email',
      email: 'aluno@example.com',
    });
    expect(okRes.ok).toBe(true);
    expect(okRes.cloudSent).toBe(true);

    mockedFetch.mockResolvedValueOnce(
      jsonRes(
        {
          ok: false,
          reason: 'service_role_not_configured',
          error: 'Chave SUPABASE_SERVICE_ROLE_KEY não configurada.',
        },
        503,
      ),
    );
    const missingKeyRes = await requestAdminUserPasswordReset({
      mode: 'direct',
      email: 'aluno@example.com',
      newPassword: 'NovaSenha123',
    });
    expect(missingKeyRes.ok).toBe(false);
    expect(missingKeyRes.status).toBe(503);
    expect(missingKeyRes.reason).toBe('service_role_not_configured');

    mockedFetch.mockResolvedValueOnce(null);
    const unauthRes = await requestAdminUserPasswordReset({
      mode: 'email',
      email: 'aluno@example.com',
    });
    expect(unauthRes.ok).toBe(false);
    expect(unauthRes.status).toBe(401);

    mockedFetch.mockRejectedValueOnce(new Error('network down'));
    const netRes = await requestAdminUserPasswordReset({
      mode: 'email',
      email: 'aluno@example.com',
    });
    expect(netRes.ok).toBe(false);
    expect(netRes.reason).toBe('network_error');
  });
});
