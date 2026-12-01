/**
 * @file src/utils/supabaseAuth.ts
 * @description Cliente singleton Supabase e fluxos de autenticação (e-mail/senha, Google OAuth web/nativo Capacitor, sessão e exclusão de conta).
 * @exports NATIVE_OAUTH_REDIRECT_URL, SupabaseAuthUserInfo, getSupabaseClient, getSupabaseAccessToken, signInWithSupabaseEmail, signUpWithSupabaseEmail, signInWithSupabaseGoogle, handleNativeOAuthCallbackUrl, registerNativeOAuthListener, fetchCurrentSupabaseUser, subscribeSupabaseAuthChanges, signOutSupabase, deleteMyCloudAccount
 */
import { App as CapApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getEffectiveSupabaseConfig } from '../config/appConfig';
import type { CloudConfig, UserRole } from '../types/learning';

export const NATIVE_OAUTH_REDIRECT_URL = 'com.fluentbridge.app://auth-callback';

export interface SupabaseAuthUserInfo {
  id: string;
  email: string;
  name: string;
  role?: UserRole;
}

let cachedClientKey = '';
let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(url: string, anonKey: string): SupabaseClient {
  const cleanUrl = url.trim();
  const cleanKey = anonKey.trim();
  const cacheKey = `${cleanUrl}::${cleanKey}`;
  if (cachedClient && cachedClientKey === cacheKey) {
    return cachedClient;
  }
  cachedClient = createClient(cleanUrl, cleanKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
  cachedClientKey = cacheKey;
  return cachedClient;
}

export async function getSupabaseAccessToken(): Promise<string | null> {
  try {
    const cfg = getEffectiveSupabaseConfig();
    if (!cfg.url || !cfg.anonKey) return null;
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data } = await client.auth.getSession();
    return data.session?.access_token ?? null;
  } catch {
    return null;
  }
}

function mapSupabaseUserToInfo(user: {
  id: string;
  email?: string;
  user_metadata?: Record<string, unknown>;
}): SupabaseAuthUserInfo | null {
  if (!user.email) return null;
  const meta = user.user_metadata ?? {};
  return {
    id: user.id,
    email: user.email,
    name:
      typeof meta.full_name === 'string' && meta.full_name.trim()
        ? meta.full_name
        : typeof meta.name === 'string' && meta.name.trim()
          ? meta.name
          : user.email.split('@')[0],
    role: meta.role === 'teacher' ? 'teacher' : 'student',
  };
}

export async function signInWithSupabaseEmail(
  email: string,
  password: string,
  cloudConfig?: CloudConfig,
): Promise<{ ok: boolean; user?: SupabaseAuthUserInfo; error?: string }> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, error: 'Supabase não configurado.' };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error || !data.user?.email) {
      return {
        ok: false,
        error: error?.message ?? 'Falha ao autenticar no Supabase.',
      };
    }
    const info = mapSupabaseUserToInfo(data.user);
    return info ? { ok: true, user: info } : { ok: false, error: 'Usuário sem e-mail.' };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao conectar ao Supabase Auth.',
    };
  }
}

export async function signUpWithSupabaseEmail(
  payload: { name: string; email: string; password: string; role: UserRole },
  cloudConfig?: CloudConfig,
): Promise<{
  ok: boolean;
  needsEmailConfirmation?: boolean;
  user?: SupabaseAuthUserInfo;
  error?: string;
}> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, error: 'Supabase não configurado.' };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data, error } = await client.auth.signUp({
      email: payload.email.trim(),
      password: payload.password,
      options: {
        data: {
          full_name: payload.name.trim(),
          role: payload.role,
        },
      },
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return {
      ok: true,
      needsEmailConfirmation: !data.session,
      user: data.user?.email
        ? {
            id: data.user.id,
            email: data.user.email,
            name: payload.name.trim(),
            role: payload.role,
          }
        : undefined,
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao cadastrar no Supabase Auth.',
    };
  }
}

export async function signInWithSupabaseGoogle(
  cloudConfig?: CloudConfig,
): Promise<{ ok: boolean; error?: string }> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, error: 'Supabase não configurado.' };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);

    if (Capacitor.isNativePlatform()) {
      const { data, error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: NATIVE_OAUTH_REDIRECT_URL,
          skipBrowserRedirect: true,
        },
      });
      if (error || !data?.url) {
        return {
          ok: false,
          error: error?.message ?? 'Não foi possível gerar URL de login Google.',
        };
      }
      await Browser.open({ url: data.url, windowName: '_self' });
      return { ok: true };
    }

    const redirectTo =
      typeof window !== 'undefined' && window.location.protocol.startsWith('http')
        ? window.location.origin
        : undefined;
    const { error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: redirectTo ? { redirectTo } : undefined,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Falha ao abrir login Google.',
    };
  }
}

export async function handleNativeOAuthCallbackUrl(
  callbackUrl: string,
  cloudConfig?: CloudConfig,
): Promise<SupabaseAuthUserInfo | null> {
  if (!callbackUrl || !callbackUrl.startsWith(NATIVE_OAUTH_REDIRECT_URL)) {
    return null;
  }

  try {
    await Browser.close();
  } catch {
    // Chrome Custom Tabs may already be closed
  }

  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) return null;

  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const parsed = new URL(callbackUrl);
    const hashParams = new URLSearchParams(
      parsed.hash.startsWith('#') ? parsed.hash.slice(1) : parsed.hash,
    );
    const queryParams = parsed.searchParams;

    const accessToken =
      hashParams.get('access_token') ?? queryParams.get('access_token');
    const refreshToken =
      hashParams.get('refresh_token') ?? queryParams.get('refresh_token');
    const authCode = queryParams.get('code') ?? hashParams.get('code');

    if (accessToken && refreshToken) {
      await client.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });
    } else if (authCode) {
      await client.auth.exchangeCodeForSession(authCode);
    }

    return await fetchCurrentSupabaseUser(cloudConfig);
  } catch {
    return null;
  }
}

export function registerNativeOAuthListener(
  cloudConfig: CloudConfig | undefined,
  onUser: (user: SupabaseAuthUserInfo) => void,
): () => void {
  if (!Capacitor.isNativePlatform()) {
    return () => {};
  }

  let disposed = false;
  let listenerHandle: { remove: () => Promise<void> } | null = null;

  const processUrl = async (incomingUrl?: string | null) => {
    if (!incomingUrl || disposed) return;
    const authUser = await handleNativeOAuthCallbackUrl(incomingUrl, cloudConfig);
    if (!disposed && authUser) {
      onUser(authUser);
    }
  };

  void CapApp.getLaunchUrl()
    .then((res) => processUrl(res?.url))
    .catch(() => {});

  void CapApp.addListener('appUrlOpen', ({ url }) => {
    void processUrl(url);
  }).then((handle) => {
    if (disposed) {
      void handle.remove();
    } else {
      listenerHandle = handle;
    }
  });

  return () => {
    disposed = true;
    if (listenerHandle) {
      void listenerHandle.remove();
    }
  };
}

export async function fetchCurrentSupabaseUser(
  cloudConfig?: CloudConfig,
): Promise<SupabaseAuthUserInfo | null> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) return null;
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    if (sessionData.session?.user) {
      return mapSupabaseUserToInfo(sessionData.session.user);
    }
    const { data, error } = await client.auth.getUser();
    if (error || !data.user) return null;
    return mapSupabaseUserToInfo(data.user);
  } catch {
    return null;
  }
}

export function subscribeSupabaseAuthChanges(
  cloudConfig: CloudConfig | undefined,
  onAuthenticated: (user: SupabaseAuthUserInfo, isSignInEvent: boolean) => void,
): () => void {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) return () => {};

  const client = getSupabaseClient(cfg.url, cfg.anonKey);
  let disposed = false;

  const {
    data: { subscription },
  } = client.auth.onAuthStateChange((event, session) => {
    if (disposed || !session?.user) return;
    if (
      event === 'INITIAL_SESSION' ||
      event === 'SIGNED_IN' ||
      event === 'TOKEN_REFRESHED' ||
      event === 'USER_UPDATED'
    ) {
      const info = mapSupabaseUserToInfo(session.user);
      if (info) {
        onAuthenticated(info, event === 'SIGNED_IN');
      }
    }
  });

  void client.auth
    .getSession()
    .then(({ data }) => {
      if (disposed || !data.session?.user) return;
      const info = mapSupabaseUserToInfo(data.session.user);
      if (info) {
        onAuthenticated(info, false);
      }
    })
    .catch(() => {});

  return () => {
    disposed = true;
    subscription.unsubscribe();
  };
}

export async function signOutSupabase(cloudConfig?: CloudConfig): Promise<void> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) return;
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    await client.auth.signOut();
  } catch {
    // Ignore sign-out errors offline
  }
}

export async function deleteMyCloudAccount(
  cloudConfig?: CloudConfig,
  clientOverride?: SupabaseClient,
): Promise<{ ok: boolean; cloudDeleted: boolean; error?: string }> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!clientOverride && (!cfg.url || !cfg.anonKey)) {
    return { ok: true, cloudDeleted: false };
  }

  try {
    const client = clientOverride ?? getSupabaseClient(cfg.url, cfg.anonKey);
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData?.session?.user) {
      return { ok: true, cloudDeleted: false };
    }

    const { error } = await client.rpc('delete_my_account_data');
    if (error) {
      return {
        ok: false,
        cloudDeleted: false,
        error: error.message || 'Falha ao excluir dados na nuvem.',
      };
    }

    await client.auth.signOut().catch(() => undefined);
    return { ok: true, cloudDeleted: true };
  } catch (err) {
    return {
      ok: false,
      cloudDeleted: false,
      error: err instanceof Error ? err.message : 'Erro ao excluir conta na nuvem.',
    };
  }
}
