/**
 * @file src/utils/__tests__/supabaseAuthSession.test.ts
 * @description Regression tests for Supabase session token retrieval, refresh, expiry, and safe failure.
 * @exports
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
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
  getCloudAuthStatus,
  getSupabaseAccessToken,
  resetSupabaseAuthRuntimeStateForTests,
  setActiveSupabaseConfig,
  subscribeSupabaseAuthChanges,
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
