/**
 * @file src/utils/workerApiClient.ts
 * @description Cliente HTTP autenticado centralizado para o Cloudflare Worker: anexa Authorization Bearer JWT, executa refresh single-flight único em 401, previne flood de 401 via cooldown e preserva falhas transitórias do provedor de autenticação sem deslogar o usuário.
 * @exports WorkerAuthFetchOptions, fetchWorkerWithAuth, resetWorkerAuthCooldown, isWorkerAuthCooldownActive
 */
import * as supabaseAuth from './supabaseAuth';

export interface WorkerAuthFetchOptions {
  /** Se false, não tenta renovar sessão e reenviar após HTTP 401. Padrão: true. */
  retryOn401?: boolean;
  /** Se true, aborta sem disparar fetch quando não há token de sessão (ex.: prefetch preditivo). */
  skipIfUnauthenticated?: boolean;
  /** Se true, respeita o cooldown pós-401 quando não há token válido, evitando flood de erros no console. */
  respectAuthCooldown?: boolean;
  /** Provedor de token opcional para manter compatibilidade com fachadas/testes. */
  getToken?: (forceRefresh?: boolean, failedToken?: string | null) => Promise<string | null>;
}

let authCooldownActive = false;

supabaseAuth.subscribeCloudAuthStatus((status) => {
  if (status === 'authenticated') {
    authCooldownActive = false;
  }
});

export function resetWorkerAuthCooldown(): void {
  authCooldownActive = false;
}

export function isWorkerAuthCooldownActive(): boolean {
  return authCooldownActive;
}

async function readAuthReasonSafely(response: Response): Promise<string | null> {
  try {
    const clone = response.clone();
    const contentType = clone.headers?.get?.('content-type') || '';
    if (!contentType.toLowerCase().includes('json')) {
      return null;
    }
    const body = (await clone.json()) as { authReason?: unknown } | null;
    return typeof body?.authReason === 'string' ? body.authReason : null;
  } catch {
    return null;
  }
}

export async function fetchWorkerWithAuth(
  url: string,
  init: RequestInit = {},
  options: WorkerAuthFetchOptions = {},
): Promise<Response | null> {
  const resolveToken =
    options.getToken ??
    ((forceRefresh?: boolean, failedToken?: string | null) =>
      supabaseAuth.getSupabaseAccessToken(forceRefresh, failedToken));

  let token: string | null = null;
  try {
    token = await resolveToken(false);
  } catch {
    token = null;
  }

  if (token) {
    authCooldownActive = false;
  } else {
    if (options.skipIfUnauthenticated) {
      return null;
    }
    if (options.respectAuthCooldown && authCooldownActive) {
      return null;
    }
  }

  const headers = new Headers(init.headers);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  } else {
    headers.delete('Authorization');
  }

  let response = await fetch(url, {
    ...init,
    headers,
  });

  if (response.ok) {
    authCooldownActive = false;
    return response;
  }

  if (
    response.status === 401 &&
    options.retryOn401 !== false &&
    !init.signal?.aborted
  ) {
    const authReason = await readAuthReasonSafely(response);
    if (
      authReason === 'auth_upstream_unavailable' ||
      authReason === 'auth_upstream_rate_limited'
    ) {
      // Transient upstream auth outage or rate limit: do not mark user session as expired.
      return response;
    }

    let renewedToken: string | null = null;
    try {
      renewedToken = await resolveToken(true, token);
    } catch {
      renewedToken = null;
    }

    if (renewedToken && (!token || renewedToken !== token) && !init.signal?.aborted) {
      const retryHeaders = new Headers(init.headers);
      retryHeaders.set('Authorization', `Bearer ${renewedToken}`);
      response = await fetch(url, {
        ...init,
        headers: retryHeaders,
      });
      if (response.ok) {
        authCooldownActive = false;
        return response;
      }
      if (response.status === 401) {
        const retryAuthReason = await readAuthReasonSafely(response);
        if (
          retryAuthReason !== 'auth_upstream_unavailable' &&
          retryAuthReason !== 'auth_upstream_rate_limited'
        ) {
          authCooldownActive = true;
          supabaseAuth.reportWorkerAuthRejected();
        }
      }
      return response;
    }

    authCooldownActive = true;
    supabaseAuth.reportWorkerAuthRejected();
  }

  return response;
}
