/**
 * @file src/utils/adminAuthClient.ts
 * @description Cliente autenticado para ações administrativas de senha no Cloudflare Worker (/api/admin/users/reset-password), suportando envio de e-mail oficial de recuperação e definição direta na nuvem sem fallbacks silenciosos.
 * @exports AdminPasswordResetMode, AdminPasswordResetPayload, AdminPasswordResetResult, requestAdminUserPasswordReset
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { resolvePasswordResetRedirectUrl } from './supabaseAuth';
import { fetchWorkerWithAuth } from './workerApiClient';

export type AdminPasswordResetMode = 'email' | 'direct';

export interface AdminPasswordResetPayload {
  mode: AdminPasswordResetMode;
  email: string;
  newPassword?: string;
  name?: string;
  role?: 'student' | 'teacher';
}

export interface AdminPasswordResetResult {
  ok: boolean;
  mode: AdminPasswordResetMode;
  status?: number;
  cloudSent?: boolean;
  cloudUpdated?: boolean;
  createdInAuth?: boolean;
  reason?: string;
  error?: string;
}

const ADMIN_AUTH_TIMEOUT_MS = 12_000;

export async function requestAdminUserPasswordReset(
  payload: AdminPasswordResetPayload,
): Promise<AdminPasswordResetResult> {
  const base = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
  if (!base) {
    return {
      ok: false,
      mode: payload.mode,
      reason: 'backend_not_configured',
      error: 'URL do Cloudflare Worker não configurada.',
    };
  }

  const body: Record<string, unknown> = {
    mode: payload.mode,
    email: payload.email.trim().toLowerCase(),
  };
  if (payload.mode === 'email') {
    body.redirectTo = resolvePasswordResetRedirectUrl();
  } else {
    body.newPassword = payload.newPassword ?? '';
    if (payload.name) body.name = payload.name;
    if (payload.role) body.role = payload.role;
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller
    ? setTimeout(() => controller.abort(), ADMIN_AUTH_TIMEOUT_MS)
    : null;

  try {
    const res = await fetchWorkerWithAuth(
      `${base}/api/admin/users/reset-password`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        signal: controller?.signal,
      },
    );

    if (!res) {
      return {
        ok: false,
        mode: payload.mode,
        status: 401,
        reason: 'auth_required',
        error: 'Sua sessão de administrador na nuvem expirou. Faça login novamente.',
      };
    }

    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      cloudSent?: boolean;
      cloudUpdated?: boolean;
      createdInAuth?: boolean;
      reason?: string;
      error?: string;
    } | null;

    if (!res.ok || !data?.ok) {
      let fallbackError = `Falha na solicitação (HTTP ${res.status}).`;
      if (res.status === 401) {
        fallbackError = 'Sua sessão de administrador na nuvem expirou. Faça login novamente.';
      } else if (res.status === 403) {
        fallbackError = 'Permissão negada: apenas o Administrador Mestre pode redefinir senhas na nuvem.';
      } else if (res.status === 429) {
        fallbackError = 'Limite temporário atingido. Aguarde alguns instantes e tente novamente.';
      }
      return {
        ok: false,
        mode: payload.mode,
        status: res.status,
        cloudSent: false,
        cloudUpdated: false,
        reason: data?.reason || (res.status === 503 ? 'service_role_not_configured' : `http_${res.status}`),
        error: data?.error || fallbackError,
      };
    }

    return {
      ok: true,
      mode: payload.mode,
      status: res.status,
      cloudSent: Boolean(data.cloudSent),
      cloudUpdated: Boolean(data.cloudUpdated),
      createdInAuth: Boolean(data.createdInAuth),
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      mode: payload.mode,
      cloudSent: false,
      cloudUpdated: false,
      reason: isAbort ? 'timeout' : 'network_error',
      error: isAbort
        ? 'Tempo esgotado ao comunicar com o servidor. Tente novamente.'
        : 'Falha de rede ao comunicar com o servidor.',
    };
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId);
  }
}
