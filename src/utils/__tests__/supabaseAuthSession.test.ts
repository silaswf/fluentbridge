/**
 * @file src/utils/__tests__/supabaseAuthSession.test.ts
 * @description Regression tests for Supabase session token retrieval, refresh, expiry, and safe failure.
 * @exports
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';

const mockGetSession = vi.fn();
const mockRefreshSession = vi.fn();

const mockClient = {
  auth: {
    getSession: mockGetSession,
    refreshSession: mockRefreshSession,
  },
} as unknown as SupabaseClient;

vi.mock('@supabase/supabase-js', () => ({
  createClient: vi.fn(() => mockClient),
}));

import {
  ensureRecoverySessionFromUrl,
  getCloudAuthStatus,
  getSupabaseAccessToken,
  parseOAuthRedirectError,
  requestPasswordReset,
  resetSupabaseAuthRuntimeStateForTests,
  resolvePasswordResetRedirectUrl,
  setActiveSupabaseConfig,
  subscribeSupabaseAuthChanges,
  updateSupabaseUserPassword,
} from '../supabaseAuth';

describe('getSupabaseAccessToken session renewal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetSupabaseAuthRuntimeStateForTests();
  });

  it('returns an unexpired access token without refreshing', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'current-token',
          expires_at: Math.floor(Date.now() / 1000) + 3600,
        },
      },
    });

    await expect(getSupabaseAccessToken()).resolves.toBe('current-token');
    expect(mockRefreshSession).not.toHaveBeenCalled();
  });

  it('returns null when no session exists', async () => {
    mockGetSession.mockResolvedValue({ data: { session: null } });

    await expect(getSupabaseAccessToken()).resolves.toBeNull();
    expect(mockRefreshSession).not.toHaveBeenCalled();
  });

  it('refreshes an expired session and returns the renewed token', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'expired-token',
          expires_at: Math.floor(Date.now() / 1000) - 60,
        },
      },
    });
    mockRefreshSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'renewed-token',
          expires_at: Math.floor(Date.now() / 1000) + 3600,
        },
      },
    });

    await expect(getSupabaseAccessToken()).resolves.toBe('renewed-token');
    expect(mockRefreshSession).toHaveBeenCalledTimes(1);
  });

  it('refreshes a session that expires within the safety window', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'soon-expired-token',
          expires_at: Math.floor(Date.now() / 1000) + 30,
        },
      },
    });
    mockRefreshSession.mockResolvedValue({
      data: { session: { access_token: 'renewed-token' } },
    });

    await expect(getSupabaseAccessToken()).resolves.toBe('renewed-token');
  });

  it('never returns an expired token when renewal rejects', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'expired-token',
          expires_at: Math.floor(Date.now() / 1000) - 60,
        },
      },
    });
    mockRefreshSession.mockRejectedValue(new Error('refresh failed'));

    await expect(getSupabaseAccessToken()).resolves.toBeNull();
  });

  it('never returns an expired token when renewal returns no session', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'expired-token',
          expires_at: Math.floor(Date.now() / 1000) - 60,
        },
      },
    });
    mockRefreshSession.mockResolvedValue({ data: { session: null } });

    await expect(getSupabaseAccessToken()).resolves.toBeNull();
  });

  it('never returns an expired token when renewal resolves with an error', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'expired-token',
          expires_at: Math.floor(Date.now() / 1000) - 60,
        },
      },
    });
    mockRefreshSession.mockResolvedValue({
      data: { session: null },
      error: new Error('refresh failed'),
    });

    await expect(getSupabaseAccessToken()).resolves.toBeNull();
  });

  it('never returns a renewed token when renewal also returns an error', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'expired-token',
          expires_at: Math.floor(Date.now() / 1000) - 60,
        },
      },
    });
    mockRefreshSession.mockResolvedValue({
      data: { session: { access_token: 'unusable-token' } },
      error: new Error('refresh failed'),
    });

    await expect(getSupabaseAccessToken()).resolves.toBeNull();
  });

  it('forces renewal for a server-rejected token even when local expiry has not elapsed', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'server-rejected-token',
          expires_at: Math.floor(Date.now() / 1000) + 3600,
        },
      },
    });
    mockRefreshSession.mockResolvedValue({
      data: { session: { access_token: 'force-renewed-token' } },
    });

    await expect(getSupabaseAccessToken(true)).resolves.toBe('force-renewed-token');
    expect(mockRefreshSession).toHaveBeenCalledTimes(1);
  });

  it('returns no token when session retrieval fails', async () => {
    mockGetSession.mockRejectedValue(new Error('session read failed'));

    await expect(getSupabaseAccessToken()).resolves.toBeNull();
  });

  it('coalesces concurrent refresh requests into a single refreshSession call (single-flight)', async () => {
    let resolveRefresh!: (val: unknown) => void;
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'expired-token',
          expires_at: Math.floor(Date.now() / 1000) - 30,
        },
      },
    });
    mockRefreshSession.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveRefresh = resolve;
        }),
    );

    const calls = Promise.all([
      getSupabaseAccessToken(true, 'expired-token'),
      getSupabaseAccessToken(true, 'expired-token'),
      getSupabaseAccessToken(true, 'expired-token'),
      getSupabaseAccessToken(true, 'expired-token'),
      getSupabaseAccessToken(true, 'expired-token'),
    ]);

    await Promise.resolve();
    resolveRefresh({
      data: {
        session: {
          access_token: 'single-flight-renewed',
          expires_at: Math.floor(Date.now() / 1000) + 3600,
        },
      },
    });

    const results = await calls;
    expect(results).toEqual([
      'single-flight-renewed',
      'single-flight-renewed',
      'single-flight-renewed',
      'single-flight-renewed',
      'single-flight-renewed',
    ]);
    expect(mockRefreshSession).toHaveBeenCalledTimes(1);
    expect(getCloudAuthStatus()).toBe('authenticated');
  });

  it('rejects a force-refresh that returns the exact same rejected token', async () => {
    mockGetSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'rejected-token',
          expires_at: Math.floor(Date.now() / 1000) + 3600,
        },
      },
    });
    mockRefreshSession.mockResolvedValue({
      data: {
        session: {
          access_token: 'rejected-token',
          expires_at: Math.floor(Date.now() / 1000) + 3600,
        },
      },
    });

    await expect(getSupabaseAccessToken(true, 'rejected-token')).resolves.toBeNull();
    expect(getCloudAuthStatus()).toBe('expired');
  });

  it('tracks CloudAuthStatus transitions across SIGNED_IN and SIGNED_OUT events', () => {
    let authCallback: ((event: string, session: unknown) => void) | undefined;
    const unsubscribe = vi.fn();
    const mockOnAuthStateChange = vi.fn((cb: (event: string, session: unknown) => void) => {
      authCallback = cb;
      return { data: { subscription: { unsubscribe } } };
    });
    (mockClient.auth as unknown as { onAuthStateChange: typeof mockOnAuthStateChange }).onAuthStateChange =
      mockOnAuthStateChange;
    mockGetSession.mockResolvedValue({ data: { session: null } });
    setActiveSupabaseConfig({
      supabaseUrl: 'https://wyonvrrcdoikrspbpeis.supabase.co',
      supabaseAnonKey: 'sb_publishable_IIRfAMcQTelBwQurVxGPgg_UZqUI3OJ',
      geminiApiKey: '',
    });

    const onAuthenticated = vi.fn();
    const onSignedOut = vi.fn();
    const stop = subscribeSupabaseAuthChanges(
      undefined,
      onAuthenticated,
      undefined,
      onSignedOut,
    );

    authCallback?.('SIGNED_IN', {
      access_token: 'tok-signed-in',
      user: { id: 'u1', email: 'u1@example.com' },
    });
    expect(getCloudAuthStatus()).toBe('authenticated');
    expect(onAuthenticated).toHaveBeenCalledTimes(1);

    authCallback?.('SIGNED_OUT', null);
    expect(getCloudAuthStatus()).toBe('unauthenticated');
    expect(onSignedOut).toHaveBeenCalledTimes(1);

    stop();
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });
});

describe('Password recovery helpers', () => {
  const originalWindow = (globalThis as { window?: unknown }).window;

  beforeEach(() => {
    vi.clearAllMocks();
    resetSupabaseAuthRuntimeStateForTests();
  });

  afterEach(() => {
    if (originalWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = originalWindow;
    }
  });

  it('resolvePasswordResetRedirectUrl usa origin http/https e faz fallback seguro em file://', () => {
    (globalThis as { window?: unknown }).window = {
      location: { protocol: 'https:', origin: 'https://fluentbridge.pages.dev' },
    };
    expect(resolvePasswordResetRedirectUrl()).toBe('https://fluentbridge.pages.dev/?recovery=1');

    (globalThis as { window?: unknown }).window = {
      location: { protocol: 'file:', origin: 'null' },
    };
    expect(resolvePasswordResetRedirectUrl()).toBe('https://fluentbridge.pages.dev/?recovery=1');
  });

  it('parseOAuthRedirectError trata otp_expired como link de recuperação e não login Google', () => {
    const parsed = parseOAuthRedirectError(
      '?recovery=1',
      '#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired',
    );
    expect(parsed).not.toBeNull();
    expect(parsed?.friendlyMessagePt).toMatch(/expirou|novo link/i);
    expect(parsed?.friendlyMessagePt).not.toMatch(/login com google/i);
  });

  it('requestPasswordReset valida e-mail e traduz erro de rate limit', async () => {
    const invalid = await requestPasswordReset('invalido');
    expect(invalid.ok).toBe(false);
    expect(invalid.error).toMatch(/e-mail válido/i);

    const mockReset = vi.fn().mockResolvedValue({
      error: { message: 'email rate limit exceeded' },
    });
    (mockClient.auth as unknown as { resetPasswordForEmail: typeof mockReset }).resetPasswordForEmail =
      mockReset;
    (globalThis as { window?: unknown }).window = {
      location: { protocol: 'https:', origin: 'https://fluentbridge.pages.dev' },
    };

    const rateLimited = await requestPasswordReset('aluno@example.com');
    expect(rateLimited.ok).toBe(false);
    expect(rateLimited.error).toMatch(/limite temporário/i);
    expect(mockReset).toHaveBeenCalledWith('aluno@example.com', {
      redirectTo: 'https://fluentbridge.pages.dev/?recovery=1',
    });
  });

  it('ensureRecoverySessionFromUrl aceita token_hash, code e access_token+refresh_token', async () => {
    const verifyOtp = vi.fn().mockResolvedValue({ error: null });
    const exchangeCodeForSession = vi.fn().mockResolvedValue({ error: null });
    const setSession = vi.fn().mockResolvedValue({ error: null });
    Object.assign(mockClient.auth, { verifyOtp, exchangeCodeForSession, setSession });

    mockGetSession
      .mockResolvedValueOnce({ data: { session: null } })
      .mockResolvedValueOnce({ data: { session: { access_token: 'tok-otp' } } });
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '?token_hash=abc123&type=recovery',
        hash: '',
      },
      history: { replaceState: vi.fn() },
    };
    await expect(ensureRecoverySessionFromUrl()).resolves.toEqual({ ready: true });
    expect(verifyOtp).toHaveBeenCalledWith({ token_hash: 'abc123', type: 'recovery' });

    mockGetSession
      .mockResolvedValueOnce({ data: { session: null } })
      .mockResolvedValueOnce({ data: { session: { access_token: 'tok-pkce' } } });
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '?recovery=1&code=pkce-code-1',
        hash: '',
      },
      history: { replaceState: vi.fn() },
    };
    await expect(ensureRecoverySessionFromUrl()).resolves.toEqual({ ready: true });
    expect(exchangeCodeForSession).toHaveBeenCalledWith('pkce-code-1');

    mockGetSession
      .mockResolvedValueOnce({ data: { session: null } })
      .mockResolvedValueOnce({ data: { session: { access_token: 'tok-hash' } } });
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '?recovery=1',
        hash: '#access_token=at1&refresh_token=rt1&type=recovery',
      },
      history: { replaceState: vi.fn() },
    };
    await expect(ensureRecoverySessionFromUrl()).resolves.toEqual({ ready: true });
    expect(setSession).toHaveBeenCalledWith({ access_token: 'at1', refresh_token: 'rt1' });
  });

  it('updateSupabaseUserPassword exige sessão ativa e limpa parâmetros da URL ao salvar', async () => {
    const updateUser = vi.fn().mockResolvedValue({ error: null });
    const replaceState = vi.fn();
    Object.assign(mockClient.auth, { updateUser });

    mockGetSession.mockResolvedValue({ data: { session: null } });
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '?recovery=1',
        hash: '',
      },
      history: { replaceState },
    };
    const missing = await updateSupabaseUserPassword('NovaSenha123');
    expect(missing.ok).toBe(false);
    expect(missing.error).toMatch(/sessão de recuperação/i);

    // Troca de senha do usuário logado (perfil), sem contexto de recuperação na URL.
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '',
        hash: '',
      },
      history: { replaceState },
    };
    mockGetSession.mockResolvedValue({ data: { session: { access_token: 'tok-live' } } });
    const okRes = await updateSupabaseUserPassword('NovaSenha123');
    expect(okRes.ok).toBe(true);
    expect(updateUser).toHaveBeenCalledWith({ password: 'NovaSenha123' });
    expect(replaceState).not.toHaveBeenCalled();
  });

  it('recuperação não troca a senha da sessão ativa quando o link é inválido ou ausente', async () => {
    const updateUser = vi.fn().mockResolvedValue({ error: null });
    const verifyOtp = vi
      .fn()
      .mockResolvedValue({ error: { message: 'Email link is invalid or has expired' } });
    Object.assign(mockClient.auth, { updateUser, verifyOtp });
    const activeSession = {
      access_token: 'tok-active',
      user: { id: 'user-active', email: 'ativo@example.com' },
    };
    mockGetSession.mockResolvedValue({ data: { session: activeSession } });

    // Link de recuperação de outra conta, expirado: não pode cair para a sessão ativa.
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '?token_hash=expired-hash&type=recovery',
        hash: '',
      },
      history: { replaceState: vi.fn() },
    };
    const invalid = await ensureRecoverySessionFromUrl();
    expect(invalid.ready).toBe(false);
    expect(verifyOtp).toHaveBeenCalledWith({
      token_hash: 'expired-hash',
      type: 'recovery',
    });
    const blocked = await updateSupabaseUserPassword('NovaSenha123');
    expect(blocked.ok).toBe(false);
    expect(updateUser).not.toHaveBeenCalled();

    // recovery=1 sem credencial e sem evento PASSWORD_RECOVERY: sessão ativa não basta.
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '?recovery=1',
        hash: '',
      },
      history: { replaceState: vi.fn() },
    };
    await expect(ensureRecoverySessionFromUrl()).resolves.toMatchObject({ ready: false });
    const blockedNoCredential = await updateSupabaseUserPassword('NovaSenha123');
    expect(blockedNoCredential.ok).toBe(false);
    expect(updateUser).not.toHaveBeenCalled();
  });

  it('link de recuperação válido estabelece a sessão da conta do link mesmo com outra sessão ativa', async () => {
    const updateUser = vi.fn().mockResolvedValue({ error: null });
    const verifyOtp = vi.fn().mockResolvedValue({ error: null });
    const replaceState = vi.fn();
    Object.assign(mockClient.auth, { updateUser, verifyOtp });
    const activeSession = {
      access_token: 'tok-active',
      user: { id: 'user-active', email: 'ativo@example.com' },
    };
    const recoverySession = {
      access_token: 'tok-recovery',
      user: { id: 'user-recovery', email: 'recupera@example.com' },
    };
    // ensure: sessão ativa -> verifyOtp -> sessão do link.
    // update: mesmo link já validado (sem reprocessar credencial de uso único).
    mockGetSession
      .mockResolvedValueOnce({ data: { session: activeSession } })
      .mockResolvedValueOnce({ data: { session: recoverySession } })
      .mockResolvedValue({ data: { session: recoverySession } });
    (globalThis as { window?: unknown }).window = {
      location: {
        protocol: 'https:',
        origin: 'https://fluentbridge.pages.dev',
        pathname: '/',
        search: '?token_hash=valid-hash&type=recovery',
        hash: '',
      },
      history: { replaceState },
    };

    await expect(ensureRecoverySessionFromUrl()).resolves.toEqual({ ready: true });
    expect(verifyOtp).toHaveBeenCalledTimes(1);
    const okRes = await updateSupabaseUserPassword('NovaSenha123');
    expect(okRes.ok).toBe(true);
    expect(verifyOtp).toHaveBeenCalledTimes(1);
    expect(updateUser).toHaveBeenCalledWith({ password: 'NovaSenha123' });
    expect(replaceState).toHaveBeenCalledWith({}, '', '/');
  });
});
