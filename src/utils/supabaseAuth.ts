/**
 * @file src/utils/supabaseAuth.ts
 * @description Cliente singleton Supabase e fluxos de autenticação (e-mail/senha, Google OAuth web/nativo Capacitor, recuperação de senha, sessão e exclusão de conta).
 * @exports NATIVE_OAUTH_REDIRECT_URL, SupabaseAuthUserInfo, OAuthRedirectError, CloudAuthStatus, setActiveSupabaseConfig, getCloudAuthStatus, subscribeCloudAuthStatus, setCloudAuthStatus, reportWorkerAuthRejected, hasKnownCloudSession, resetSupabaseAuthRuntimeStateForTests, getSupabaseClient, getSupabaseAccessToken, parseOAuthRedirectError, clearOAuthErrorFromUrl, resolvePasswordResetRedirectUrl, clearPasswordRecoveryUrlParams, translateSupabaseAuthErrorPt, ensureRecoverySessionFromUrl, requestPasswordReset, updateSupabaseUserPassword, signInWithSupabaseEmail, signUpWithSupabaseEmail, signInWithSupabaseGoogle, handleNativeOAuthCallbackUrl, registerNativeOAuthListener, fetchCurrentSupabaseUser, subscribeSupabaseAuthChanges, signOutSupabase, deleteMyCloudAccount
 */
import { App as CapApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  getEffectiveSupabaseConfig,
  PUBLIC_WEB_APP_URL,
} from '../config/appConfig';
import type { CloudConfig, UserRole } from '../types/learning';

export const NATIVE_OAUTH_REDIRECT_URL = 'com.fluentbridge.app://auth-callback';

export interface SupabaseAuthUserInfo {
  id: string;
  email: string;
  name: string;
  role?: UserRole;
  provider?: 'google' | 'email';
  providers?: string[];
}

export interface OAuthRedirectError {
  code: string;
  description: string;
  friendlyMessagePt: string;
}

export type CloudAuthStatus =
  | 'unknown'
  | 'authenticated'
  | 'unauthenticated'
  | 'expired';

let cachedClientKey = '';
let cachedClient: SupabaseClient | null = null;
let activeSupabaseConfig: CloudConfig | undefined;
let cloudAuthStatus: CloudAuthStatus = 'unknown';
const cloudAuthStatusListeners = new Set<(status: CloudAuthStatus) => void>();
let inFlightRefreshPromise: Promise<string | null> | null = null;
/**
 * Sessão estabelecida comprovadamente por um link/evento de recuperação de senha.
 * Sem este marcador, uma sessão ativa pré-existente NÃO autoriza a troca de senha
 * no fluxo de recuperação (o link poderia ser de outra conta).
 */
let passwordRecoverySession: {
  userId: string | null;
  email: string | null;
  credentialFingerprint: string | null;
  establishedAt: number;
} | null = null;
let lastRefreshedToken: string | null = null;
let lastRefreshedAt = 0;

const REFRESH_COALESCE_WINDOW_MS = 2_000;

export function setActiveSupabaseConfig(cloudConfig?: CloudConfig): void {
  activeSupabaseConfig = cloudConfig;
}

export function getCloudAuthStatus(): CloudAuthStatus {
  return cloudAuthStatus;
}

export function setCloudAuthStatus(status: CloudAuthStatus): void {
  if (cloudAuthStatus === status) return;
  cloudAuthStatus = status;
  for (const listener of cloudAuthStatusListeners) {
    try {
      listener(status);
    } catch {
      // Ignore listener errors so auth state propagation never breaks
    }
  }
}

export function subscribeCloudAuthStatus(
  listener: (status: CloudAuthStatus) => void,
): () => void {
  cloudAuthStatusListeners.add(listener);
  return () => {
    cloudAuthStatusListeners.delete(listener);
  };
}

export function reportWorkerAuthRejected(): void {
  setCloudAuthStatus(cloudAuthStatus === 'unauthenticated' ? 'unauthenticated' : 'expired');
}

export function hasKnownCloudSession(): boolean {
  return cloudAuthStatus === 'authenticated';
}

export function resetSupabaseAuthRuntimeStateForTests(): void {
  activeSupabaseConfig = undefined;
  cloudAuthStatus = 'unknown';
  cloudAuthStatusListeners.clear();
  inFlightRefreshPromise = null;
  lastRefreshedToken = null;
  lastRefreshedAt = 0;
  passwordRecoverySession = null;
}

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

async function performSingleFlightRefresh(
  client: SupabaseClient,
  failedToken?: string | null,
): Promise<string | null> {
  const now = Date.now();
  if (
    lastRefreshedToken &&
    now - lastRefreshedAt < REFRESH_COALESCE_WINDOW_MS &&
    (!failedToken || lastRefreshedToken !== failedToken)
  ) {
    setCloudAuthStatus('authenticated');
    return lastRefreshedToken;
  }

  if (inFlightRefreshPromise) {
    const shared = await inFlightRefreshPromise;
    if (shared && failedToken && shared === failedToken) {
      return null;
    }
    return shared;
  }

  inFlightRefreshPromise = (async () => {
    try {
      if (typeof client.auth.refreshSession !== 'function') {
        return null;
      }
      const refreshed = await client.auth.refreshSession().catch(() => null);
      const nextToken = refreshed?.data?.session?.access_token ?? null;
      if (nextToken && !refreshed?.error) {
        if (failedToken && nextToken === failedToken) {
          setCloudAuthStatus('expired');
          return null;
        }
        lastRefreshedToken = nextToken;
        lastRefreshedAt = Date.now();
        setCloudAuthStatus('authenticated');
        return nextToken;
      }
      setCloudAuthStatus('expired');
      // Never send an already expired or unrenewable access token to protected routes.
      return null;
    } catch {
      setCloudAuthStatus('expired');
      return null;
    } finally {
      inFlightRefreshPromise = null;
    }
  })();

  return inFlightRefreshPromise;
}

export async function getSupabaseAccessToken(
  forceRefresh = false,
  failedToken?: string | null,
): Promise<string | null> {
  try {
    const cfg = getEffectiveSupabaseConfig(activeSupabaseConfig);
    if (!cfg.url || !cfg.anonKey) {
      setCloudAuthStatus('unauthenticated');
      return null;
    }
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const { data } = await client.auth.getSession();
    const session = data.session;
    if (!session) {
      setCloudAuthStatus('unauthenticated');
      return null;
    }
    const sessionExpiresAt =
      typeof session.expires_at === 'number' ? session.expires_at * 1000 : null;
    const needsRefresh =
      forceRefresh ||
      (sessionExpiresAt !== null && sessionExpiresAt < Date.now() + 60_000);
    if (needsRefresh) {
      if (typeof client.auth.refreshSession !== 'function') {
        setCloudAuthStatus('expired');
        return null;
      }
      return await performSingleFlightRefresh(
        client,
        failedToken ?? (forceRefresh ? session.access_token ?? null : null),
      );
    }
    const token = session.access_token ?? null;
    if (token) {
      setCloudAuthStatus('authenticated');
    } else {
      setCloudAuthStatus('unauthenticated');
    }
    return token;
  } catch {
    return null;
  }
}

function mapSupabaseUserToInfo(user: {
  id: string;
  email?: string;
  user_metadata?: Record<string, unknown>;
  app_metadata?: Record<string, unknown>;
}): SupabaseAuthUserInfo | null {
  if (!user.email) return null;
  const meta = user.user_metadata ?? {};
  const appMeta = user.app_metadata ?? {};
  const providers = Array.isArray(appMeta.providers)
    ? appMeta.providers.filter((p): p is string => typeof p === 'string')
    : typeof appMeta.provider === 'string'
      ? [appMeta.provider]
      : undefined;
  const provider: 'google' | 'email' | undefined =
    appMeta.provider === 'google'
      ? 'google'
      : appMeta.provider === 'email'
        ? 'email'
        : providers?.includes('google')
          ? 'google'
          : providers?.includes('email')
            ? 'email'
            : undefined;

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
    provider,
    providers,
  };
}

export function resolvePasswordResetRedirectUrl(): string {
  const fallbackBase = PUBLIC_WEB_APP_URL.replace(/\/+$/, '');
  if (Capacitor.isNativePlatform()) {
    return `${fallbackBase}/?recovery=1`;
  }
  if (typeof window !== 'undefined') {
    const protocol = window.location.protocol;
    const origin = window.location.origin;
    if (
      (protocol === 'http:' || protocol === 'https:') &&
      origin &&
      origin !== 'null'
    ) {
      return `${origin.replace(/\/+$/, '')}/?recovery=1`;
    }
  }
  return `${fallbackBase}/?recovery=1`;
}

export function clearPasswordRecoveryUrlParams(): void {
  if (typeof window === 'undefined') return;
  const searchKeysToRemove = ['recovery', 'code', 'token_hash', 'type'];
  const hashKeysToRemove = [
    'access_token',
    'refresh_token',
    'expires_in',
    'expires_at',
    'token_type',
    'type',
  ];
  const searchParams = new URLSearchParams(window.location.search);
  let changed = false;
  for (const key of searchKeysToRemove) {
    if (searchParams.has(key)) {
      searchParams.delete(key);
      changed = true;
    }
  }

  let nextHash = window.location.hash;
  if (nextHash && nextHash.includes('=')) {
    const rawHash = nextHash.startsWith('#') ? nextHash.slice(1) : nextHash;
    const hashParams = new URLSearchParams(rawHash);
    let hashChanged = false;
    for (const key of hashKeysToRemove) {
      if (hashParams.has(key)) {
        hashParams.delete(key);
        hashChanged = true;
      }
    }
    if (hashChanged) {
      changed = true;
      const serialized = hashParams.toString();
      nextHash = serialized ? `#${serialized}` : '';
    }
  }

  if (!changed) return;
  const nextSearch = searchParams.toString();
  const nextUrl =
    window.location.pathname +
    (nextSearch ? `?${nextSearch}` : '') +
    nextHash;
  window.history.replaceState({}, '', nextUrl);
}

export function translateSupabaseAuthErrorPt(
  rawMessage: string,
  context: 'reset_request' | 'password_update' | 'redirect' = 'reset_request',
): string {
  const msg = (rawMessage ?? '').trim();
  const lower = msg.toLowerCase();
  if (
    lower.includes('rate limit') ||
    lower.includes('for security purposes') ||
    lower.includes('over_email_send_rate_limit')
  ) {
    return 'Limite temporário de envio de e-mails atingido. Aguarde alguns minutos e tente novamente.';
  }
  if (
    lower.includes('otp_expired') ||
    lower.includes('invalid or has expired') ||
    lower.includes('token has expired') ||
    (context === 'redirect' && lower.includes('expired'))
  ) {
    return 'O link de redefinição expirou ou já foi utilizado. Solicite um novo link em "Esqueci minha senha".';
  }
  if (
    lower.includes('auth session missing') ||
    lower.includes('session missing')
  ) {
    return 'Sessão de recuperação ausente ou expirada. Abra o link mais recente enviado ao seu e-mail ou solicite um novo em "Esqueci minha senha".';
  }
  if (lower.includes('new password should be different')) {
    return 'A nova senha deve ser diferente da senha atual.';
  }
  if (lower.includes('at least 6 characters')) {
    return 'A senha deve ter pelo menos 6 caracteres.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Confirme seu e-mail primeiro ou solicite um novo link de recuperação.';
  }
  if (
    lower.includes('unable to validate email') ||
    lower.includes('invalid email')
  ) {
    return 'Informe um endereço de e-mail válido.';
  }
  if (msg) return msg;
  if (context === 'password_update') {
    return 'Não foi possível atualizar a senha na nuvem.';
  }
  if (context === 'redirect') {
    return 'O link de redefinição é inválido ou expirou. Solicite um novo link em "Esqueci minha senha".';
  }
  return 'Erro ao solicitar recuperação de senha.';
}

export function parseOAuthRedirectError(
  search: string = typeof window !== 'undefined' ? window.location.search : '',
  hash: string = typeof window !== 'undefined' ? window.location.hash : '',
): OAuthRedirectError | null {
  const searchParams = new URLSearchParams(
    search.startsWith('?') ? search.slice(1) : search,
  );
  const hashParams = new URLSearchParams(
    hash.startsWith('#') ? hash.slice(1) : hash,
  );

  const error = searchParams.get('error') ?? hashParams.get('error');
  const errorCode =
    searchParams.get('error_code') ?? hashParams.get('error_code');
  const errorDescription =
    searchParams.get('error_description') ?? hashParams.get('error_description');

  if (!error && !errorCode && !errorDescription) {
    return null;
  }

  const code = errorCode || error || 'oauth_error';
  const description = errorDescription || error || '';
  const lowerDesc = description.toLowerCase();
  const lowerCode = code.toLowerCase();

  let friendlyMessagePt: string;
  if (
    lowerCode.includes('otp_expired') ||
    lowerDesc.includes('email link is invalid') ||
    lowerDesc.includes('invalid or has expired') ||
    searchParams.get('recovery') === '1' ||
    hashParams.get('type') === 'recovery' ||
    searchParams.get('type') === 'recovery'
  ) {
    friendlyMessagePt = translateSupabaseAuthErrorPt(
      description || code,
      'redirect',
    );
  } else if (
    lowerDesc.includes('unable to exchange external code') ||
    lowerDesc.includes('invalid_client') ||
    lowerCode.includes('invalid_client')
  ) {
    friendlyMessagePt =
      'Falha na autenticação Google (invalid_client / Unable to exchange external code). Atualize o Google Client Secret no Supabase Dashboard -> Authentication -> Providers -> Google e verifique se a Redirect URI autorizada é exatamente https://wyonvrrcdoikrspbpeis.supabase.co/auth/v1/callback.';
  } else if (lowerCode === 'access_denied' || lowerDesc.includes('access_denied')) {
    friendlyMessagePt = 'Login com Google cancelado ou acesso negado.';
  } else {
    friendlyMessagePt = `Não foi possível concluir o login com Google: ${description || code}`;
  }

  return {
    code,
    description,
    friendlyMessagePt,
  };
}

export function clearOAuthErrorFromUrl(): void {
  if (typeof window === 'undefined') return;
  const keysToRemove = ['error', 'error_code', 'error_description', 'sb'];
  const searchParams = new URLSearchParams(window.location.search);
  let changed = false;
  for (const key of keysToRemove) {
    if (searchParams.has(key)) {
      searchParams.delete(key);
      changed = true;
    }
  }

  let nextHash = window.location.hash;
  if (nextHash && nextHash.includes('=')) {
    const rawHash = nextHash.startsWith('#') ? nextHash.slice(1) : nextHash;
    const hashParams = new URLSearchParams(rawHash);
    let hashChanged = false;
    for (const key of keysToRemove) {
      if (hashParams.has(key)) {
        hashParams.delete(key);
        hashChanged = true;
      }
    }
    if (hashChanged) {
      changed = true;
      const serialized = hashParams.toString();
      nextHash = serialized ? `#${serialized}` : '';
    }
  }

  if (!changed) return;
  const nextSearch = searchParams.toString();
  const nextUrl =
    window.location.pathname +
    (nextSearch ? `?${nextSearch}` : '') +
    nextHash;
  window.history.replaceState({}, '', nextUrl);
}


type RecoverySessionLike = {
  access_token?: string;
  user?: { id?: string; email?: string } | null;
} | null | undefined;

const PASSWORD_RECOVERY_MARKER_TTL_MS = 60 * 60 * 1000;

interface RecoveryUrlParams {
  hasRecoveryIntent: boolean;
  tokenHash: string | null;
  authCode: string | null;
  accessToken: string | null;
  refreshToken: string | null;
}

function parseRecoveryUrlParams(): RecoveryUrlParams {
  const empty: RecoveryUrlParams = {
    hasRecoveryIntent: false,
    tokenHash: null,
    authCode: null,
    accessToken: null,
    refreshToken: null,
  };
  if (typeof window === 'undefined') return empty;
  const searchParams = new URLSearchParams(window.location.search);
  const rawHash = window.location.hash.startsWith('#')
    ? window.location.hash.slice(1)
    : window.location.hash;
  const hashParams = new URLSearchParams(rawHash);
  const isRecoveryType =
    searchParams.get('type') === 'recovery' || hashParams.get('type') === 'recovery';
  const hasRecoveryIntent = searchParams.get('recovery') === '1' || isRecoveryType;
  if (!hasRecoveryIntent) return empty;
  return {
    hasRecoveryIntent,
    tokenHash: isRecoveryType ? searchParams.get('token_hash') : null,
    authCode: searchParams.get('code'),
    accessToken: hashParams.get('access_token'),
    refreshToken: hashParams.get('refresh_token'),
  };
}

/** Fingerprint não reversível da credencial do link, só para reconhecer o mesmo link já validado. */
function recoveryCredentialFingerprint(credential: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < credential.length; i += 1) {
    const ch = credential.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16)}:${(h2 >>> 0).toString(16)}:${credential.length}`;
}

function markPasswordRecoverySession(
  session: RecoverySessionLike,
  credentialFingerprint: string | null,
): void {
  passwordRecoverySession = {
    userId: session?.user?.id ?? null,
    email: session?.user?.email?.trim().toLowerCase() ?? null,
    credentialFingerprint,
    establishedAt: Date.now(),
  };
}

function recoveryMarkerMatchesSession(session: RecoverySessionLike): boolean {
  if (!passwordRecoverySession || !session?.access_token) return false;
  if (Date.now() - passwordRecoverySession.establishedAt > PASSWORD_RECOVERY_MARKER_TTL_MS) {
    return false;
  }
  const userId = session.user?.id ?? null;
  const email = session.user?.email?.trim().toLowerCase() ?? null;
  if (passwordRecoverySession.userId && userId) {
    return passwordRecoverySession.userId === userId;
  }
  if (passwordRecoverySession.email && email) {
    return passwordRecoverySession.email === email;
  }
  // Sessão sem identidade legível: só aceita se o marcador também não a tiver
  // (não acontece com sessões reais do Supabase, que sempre trazem o usuário).
  return !passwordRecoverySession.userId && !passwordRecoverySession.email && !userId && !email;
}

function recoverySessionMissingError(): string {
  return translateSupabaseAuthErrorPt('Auth session missing', 'password_update');
}

/**
 * Valida o link de recuperação e estabelece a sessão DELE — nunca reaproveita uma
 * sessão ativa pré-existente. Se a URL traz credencial de recuperação
 * (`token_hash`, `code` PKCE ou tokens no hash com `type=recovery`), ela é sempre
 * processada, mesmo já havendo sessão de outra conta; credencial inválida/expirada
 * retorna `ready:false` em vez de cair para a sessão ativa. Sem credencial na URL
 * (link já consumido pelo `detectSessionInUrl`), só aceita se o evento
 * `PASSWORD_RECOVERY`/validação anterior tiver marcado esta sessão como recuperação.
 */
export async function ensureRecoverySessionFromUrl(
  cloudConfig?: CloudConfig,
): Promise<{ ready: boolean; error?: string }> {
  const redirectError = parseOAuthRedirectError();
  if (redirectError) {
    return { ready: false, error: redirectError.friendlyMessagePt };
  }
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return { ready: false, error: 'Supabase não configurado.' };
  }
  const params = parseRecoveryUrlParams();
  if (!params.hasRecoveryIntent) {
    return { ready: false, error: recoverySessionMissingError() };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const credential =
      params.tokenHash ||
      params.authCode ||
      (params.accessToken && params.refreshToken ? params.accessToken : null);
    const fingerprint = credential ? recoveryCredentialFingerprint(credential) : null;

    const { data: initialData } = await client.auth.getSession();
    const initialSession = initialData?.session as RecoverySessionLike;
    // Mesmo link já validado nesta página (ex.: modal abriu e agora vai salvar):
    // a credencial é de uso único, não processar de novo.
    if (
      fingerprint &&
      passwordRecoverySession?.credentialFingerprint === fingerprint &&
      recoveryMarkerMatchesSession(initialSession)
    ) {
      setCloudAuthStatus('authenticated');
      return { ready: true };
    }

    if (!credential) {
      if (recoveryMarkerMatchesSession(initialSession)) {
        setCloudAuthStatus('authenticated');
        return { ready: true };
      }
      return { ready: false, error: recoverySessionMissingError() };
    }

    let credentialError: string | null = null;
    if (params.tokenHash && typeof client.auth.verifyOtp === 'function') {
      const { error } = await client.auth.verifyOtp({
        token_hash: params.tokenHash,
        type: 'recovery',
      });
      if (error) credentialError = error.message;
    } else if (params.authCode && typeof client.auth.exchangeCodeForSession === 'function') {
      try {
        const { error } = await client.auth.exchangeCodeForSession(params.authCode);
        if (error) credentialError = error.message;
      } catch (err) {
        credentialError = err instanceof Error ? err.message : 'exchange failed';
      }
    } else if (
      params.accessToken &&
      params.refreshToken &&
      typeof client.auth.setSession === 'function'
    ) {
      const { error } = await client.auth.setSession({
        access_token: params.accessToken,
        refresh_token: params.refreshToken,
      });
      if (error) credentialError = error.message;
    } else {
      return { ready: false, error: recoverySessionMissingError() };
    }

    if (credentialError) {
      // `code`/tokens de hash podem já ter sido consumidos pelo detectSessionInUrl,
      // que dispara PASSWORD_RECOVERY: nesse caso o marcador prova a origem.
      // `token_hash` não é consumido automaticamente — erro é definitivo.
      if (
        !params.tokenHash &&
        passwordRecoverySession &&
        (passwordRecoverySession.credentialFingerprint === fingerprint ||
          passwordRecoverySession.credentialFingerprint === null) &&
        recoveryMarkerMatchesSession(initialSession)
      ) {
        setCloudAuthStatus('authenticated');
        return { ready: true };
      }
      return {
        ready: false,
        error: translateSupabaseAuthErrorPt(credentialError, 'redirect'),
      };
    }

    const { data: afterData } = await client.auth.getSession();
    const afterSession = afterData?.session as RecoverySessionLike;
    if (afterSession?.access_token) {
      markPasswordRecoverySession(afterSession, fingerprint);
      setCloudAuthStatus('authenticated');
      return { ready: true };
    }
    return { ready: false, error: recoverySessionMissingError() };
  } catch (err) {
    return {
      ready: false,
      error:
        err instanceof Error
          ? translateSupabaseAuthErrorPt(err.message, 'redirect')
          : translateSupabaseAuthErrorPt('', 'redirect'),
    };
  }
}

export async function requestPasswordReset(
  email: string,
  cloudConfig?: CloudConfig,
): Promise<{ ok: boolean; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: 'Informe um endereço de e-mail válido.' };
  }
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, error: 'Supabase não configurado.' };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    const redirectTo = resolvePasswordResetRedirectUrl();
    const { error } = await client.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo,
    });
    if (error) {
      return {
        ok: false,
        error: translateSupabaseAuthErrorPt(error.message, 'reset_request'),
      };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? translateSupabaseAuthErrorPt(err.message, 'reset_request')
          : 'Erro ao solicitar recuperação de senha.',
    };
  }
}

export async function updateSupabaseUserPassword(
  newPassword: string,
  cloudConfig?: CloudConfig,
): Promise<{ ok: boolean; error?: string }> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, error: 'Supabase não configurado.' };
  }
  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    // Contexto de recuperação (link na URL ou marcador de link já validado, ex.
    // deep link nativo): a troca só é permitida na sessão estabelecida pelo link,
    // nunca numa sessão ativa pré-existente de outra conta. Fora desse contexto,
    // é a troca de senha do usuário logado no perfil, com a sessão dele mesmo.
    if (
      passwordRecoverySession &&
      Date.now() - passwordRecoverySession.establishedAt > PASSWORD_RECOVERY_MARKER_TTL_MS &&
      !parseRecoveryUrlParams().hasRecoveryIntent
    ) {
      passwordRecoverySession = null;
    }
    const inRecoveryContext =
      parseRecoveryUrlParams().hasRecoveryIntent || passwordRecoverySession !== null;
    if (inRecoveryContext) {
      const recovered = await ensureRecoverySessionFromUrl(cloudConfig);
      if (!recovered.ready) {
        // Deep link nativo: sem parâmetros na URL web, vale o marcador do link.
        const { data: sessionData } = await client.auth.getSession();
        if (!recoveryMarkerMatchesSession(sessionData?.session as RecoverySessionLike)) {
          return { ok: false, error: recovered.error || recoverySessionMissingError() };
        }
      } else {
        const { data: sessionData } = await client.auth.getSession();
        if (!recoveryMarkerMatchesSession(sessionData?.session as RecoverySessionLike)) {
          return { ok: false, error: recoverySessionMissingError() };
        }
      }
    } else {
      const { data: sessionData } = await client.auth.getSession();
      if (!sessionData?.session?.access_token) {
        return { ok: false, error: recoverySessionMissingError() };
      }
    }
    const { error } = await client.auth.updateUser({ password: newPassword });
    if (error) {
      return {
        ok: false,
        error: translateSupabaseAuthErrorPt(error.message, 'password_update'),
      };
    }
    passwordRecoverySession = null;
    clearPasswordRecoveryUrlParams();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? translateSupabaseAuthErrorPt(err.message, 'password_update')
          : 'Erro ao atualizar a senha na nuvem.',
    };
  }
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
    if (data.session?.access_token) {
      lastRefreshedToken = data.session.access_token;
      lastRefreshedAt = Date.now();
      setCloudAuthStatus('authenticated');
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
    if (data.session?.access_token) {
      lastRefreshedToken = data.session.access_token;
      lastRefreshedAt = Date.now();
      setCloudAuthStatus('authenticated');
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

  // Retorno do OAuth do Google Calendar (callback do Worker -> deep link): apenas revalida a conexão.
  if (/[?&]gcal=/.test(callbackUrl)) {
    let status = 'connected';
    let oauthError = '';
    try {
      const parsed = new URL(callbackUrl);
      status = (parsed.searchParams.get('gcal') || 'connected').toLowerCase();
      oauthError = parsed.searchParams.get('error') || '';
    } catch {
      // URL malformada: mantém o comportamento padrão (revalidar)
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('fb-gcal-auth-return', {
          detail: {
            ok: status !== 'error',
            error: oauthError || (status === 'error' ? 'authorization_failed' : ''),
          },
        }),
      );
    }
    return null;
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

    const isRecoveryCallback =
      queryParams.get('recovery') === '1' ||
      queryParams.get('type') === 'recovery' ||
      hashParams.get('type') === 'recovery';
    let credentialError = false;
    if (accessToken && refreshToken) {
      const { error } = await client.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });
      credentialError = Boolean(error);
    } else if (authCode) {
      const { error } = await client.auth.exchangeCodeForSession(authCode);
      credentialError = Boolean(error);
    } else if (isRecoveryCallback) {
      credentialError = true;
    }

    if (isRecoveryCallback) {
      // Link de recuperação inválido/expirado não abre a troca de senha sobre uma
      // sessão ativa pré-existente: só marca/despacha se o link estabeleceu a sessão.
      if (credentialError) return null;
      const { data: sessionData } = await client.auth.getSession();
      const session = sessionData?.session as RecoverySessionLike;
      if (!session?.access_token) return null;
      markPasswordRecoverySession(
        session,
        recoveryCredentialFingerprint(accessToken || authCode || ''),
      );
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('fb-password-recovery'));
      }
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
  onPasswordRecovery?: () => void,
  onSignedOut?: () => void,
): () => void {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    setCloudAuthStatus('unauthenticated');
    return () => {};
  }

  setActiveSupabaseConfig(cloudConfig);
  const client = getSupabaseClient(cfg.url, cfg.anonKey);
  let disposed = false;

  if (typeof window !== 'undefined') {
    const hasUrlError = Boolean(parseOAuthRedirectError());
    const searchParams = new URLSearchParams(window.location.search);
    const isRecoveryUrl =
      searchParams.get('recovery') === '1' ||
      window.location.hash.includes('type=recovery') ||
      (searchParams.get('type') === 'recovery' &&
        Boolean(searchParams.get('token_hash')));
    if (isRecoveryUrl && !hasUrlError) {
      void ensureRecoverySessionFromUrl(cloudConfig);
      onPasswordRecovery?.();
    }
  }

  const {
    data: { subscription },
  } = client.auth.onAuthStateChange((event, session) => {
    if (disposed) return;
    if (event === 'PASSWORD_RECOVERY') {
      const params = parseRecoveryUrlParams();
      const credential =
        params.tokenHash ||
        params.authCode ||
        (params.accessToken && params.refreshToken ? params.accessToken : null);
      markPasswordRecoverySession(
        session as RecoverySessionLike,
        credential ? recoveryCredentialFingerprint(credential) : null,
      );
      onPasswordRecovery?.();
    }
    if (event === 'SIGNED_IN' && passwordRecoverySession) {
      // Login normal de outra conta encerra um marcador de recuperação anterior.
      if (!recoveryMarkerMatchesSession(session as RecoverySessionLike)) {
        passwordRecoverySession = null;
      }
    }
    if (event === 'SIGNED_OUT') {
      passwordRecoverySession = null;
      lastRefreshedToken = null;
      lastRefreshedAt = 0;
      setCloudAuthStatus('unauthenticated');
      onSignedOut?.();
      return;
    }
    if (!session?.user) {
      if (event === 'INITIAL_SESSION') {
        setCloudAuthStatus('unauthenticated');
        onSignedOut?.();
      }
      return;
    }
    if (
      event === 'INITIAL_SESSION' ||
      event === 'SIGNED_IN' ||
      event === 'TOKEN_REFRESHED' ||
      event === 'USER_UPDATED' ||
      event === 'PASSWORD_RECOVERY'
    ) {
      if (session.access_token) {
        lastRefreshedToken = session.access_token;
        lastRefreshedAt = Date.now();
      }
      setCloudAuthStatus('authenticated');
      const info = mapSupabaseUserToInfo(session.user);
      if (info) {
        onAuthenticated(info, event === 'SIGNED_IN');
      }
    }
  });

  void client.auth
    .getSession()
    .then(({ data }) => {
      if (disposed) return;
      if (!data.session?.user) {
        if (cloudAuthStatus === 'unknown') {
          setCloudAuthStatus('unauthenticated');
        }
        return;
      }
      setCloudAuthStatus('authenticated');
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
  passwordRecoverySession = null;
  lastRefreshedToken = null;
  lastRefreshedAt = 0;
  setCloudAuthStatus('unauthenticated');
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
