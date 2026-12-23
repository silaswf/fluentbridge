/**
 * @file cloudflare-worker/routes/adminAuth.js
 * @description Rota administrativa POST /api/admin/users/reset-password: permite ao Admin Mestre disparar e-mail oficial de recuperação no Supabase Auth (/auth/v1/recover) ou redefinir a senha diretamente via Supabase Admin API (/auth/v1/admin/users) quando SUPABASE_SERVICE_ROLE_KEY estiver configurado. Fail-closed, sem logs de senhas/segredos e com proteção contra reset de contas admin (allowlist de e-mail OU role em app_metadata).
 * Autorização do chamador (fail-closed): exige AMBOS (1) e-mail na allowlist ADMIN_EMAILS do Worker e
 * (2) role de admin em app_metadata (admin/master_admin/superadmin), relida do Supabase Auth a cada
 * requisição por verifySupabaseJwt — user_metadata nunca concede privilégio. Provisionamento da role:
 * definir app_metadata.role='admin' na conta do Admin Mestre via Supabase Dashboard (Authentication >
 * Users) ou Auth Admin API com service_role, e manter o e-mail em ADMIN_EMAILS. Sem a role provisionada,
 * esta rota responde 403 admin_role_required para todos (inclusive allowlist) até a configuração ser feita.
 * @exports isAllowedRecoveryRedirect, hasAdminRoleClaim, isProtectedAdminTarget, handleAdminPasswordResetRequest
 */
import { requireAdminAuth, verifySupabaseJwt } from '../lib/auth.js';
import { jsonResponse } from '../lib/http.js';

const DEFAULT_SUPABASE_URL = 'https://wyonvrrcdoikrspbpeis.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_IIRfAMcQTelBwQurVxGPgg_UZqUI3OJ';
const DEFAULT_RECOVERY_REDIRECT = 'https://fluentbridge.pages.dev/?recovery=1';
const SUPABASE_ADMIN_TIMEOUT_MS = 8_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ADMIN_ROLES = new Set(['admin', 'master_admin', 'superadmin']);

/**
 * Role de admin vinda de claim do servidor: `auth.role`/`auth.isAdmin` são derivados
 * por verifySupabaseJwt exclusivamente de app_metadata.role (gravável só pelo
 * servidor). user_metadata é ignorado de propósito.
 */
export function hasAdminRoleClaim(auth) {
  if (!auth?.authenticated) return false;
  const role = String(auth.role || auth.app_metadata?.role || '').trim().toLowerCase();
  if (ADMIN_ROLES.has(role)) return true;
  return auth.isAdmin === true && !role;
}

/** Conta-alvo protegida contra reset por outro admin: role admin em app_metadata. */
export function isProtectedAdminTarget(user) {
  const role = String(user?.app_metadata?.role || '').trim().toLowerCase();
  return ADMIN_ROLES.has(role);
}

function getAdminAllowlist(env) {
  const raw = String(env?.ADMIN_EMAILS || 'silaswf@gmail.com');
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedRecoveryRedirect(candidate) {
  if (typeof candidate !== 'string' || !candidate.trim()) return false;
  try {
    const parsed = new URL(candidate.trim());
    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol === 'https:') {
      if (host === 'fluentbridge.pages.dev' || host === 'stage.fluentbridge.pages.dev') {
        return true;
      }
      if (host.endsWith('.fluentbridge.pages.dev') && /^[a-z0-9-]+\.fluentbridge\.pages\.dev$/.test(host)) {
        return true;
      }
      return false;
    }
    if (parsed.protocol === 'http:' && (host === 'localhost' || host === '127.0.0.1')) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function fetchWithTimeout(url, init = {}, timeoutMs = SUPABASE_ADMIN_TIMEOUT_MS) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller
    ? setTimeout(() => controller.abort(), timeoutMs)
    : null;
  try {
    return await fetch(url, {
      ...init,
      signal: controller?.signal,
    });
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId);
  }
}

async function readSafeSupabaseErrorMessage(res, fallback) {
  try {
    const payload = await res.json();
    const raw =
      (typeof payload?.msg === 'string' && payload.msg) ||
      (typeof payload?.message === 'string' && payload.message) ||
      (typeof payload?.error_description === 'string' && payload.error_description) ||
      (typeof payload?.error === 'string' && payload.error) ||
      '';
    return raw ? raw.slice(0, 220) : fallback;
  } catch {
    return fallback;
  }
}

async function findSupabaseUserByEmail(supabaseUrl, serviceRoleKey, targetEmail) {
  const maxPages = 10;
  const perPage = 100;
  for (let page = 1; page <= maxPages; page++) {
    const res = await fetchWithTimeout(
      `${supabaseUrl}/auth/v1/admin/users?page=${page}&per_page=${perPage}`,
      {
        method: 'GET',
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
        },
      },
    );
    if (!res.ok) {
      const detail = await readSafeSupabaseErrorMessage(res, 'Falha ao consultar usuários no Supabase Auth.');
      return { ok: false, status: res.status >= 500 ? 502 : res.status, error: detail };
    }
    const data = await res.json().catch(() => null);
    const users = Array.isArray(data?.users) ? data.users : Array.isArray(data) ? data : [];
    const match = users.find(
      (u) => typeof u?.email === 'string' && u.email.trim().toLowerCase() === targetEmail,
    );
    if (match?.id) {
      return { ok: true, user: match };
    }
    if (users.length < perPage) {
      return { ok: true, user: null };
    }
  }
  return { ok: true, user: null };
}

export async function handleAdminPasswordResetRequest(request, env, options = {}) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  let auth = options.auth || null;
  if (!auth) {
    const verifyFn = options.verifySupabaseJwt || verifySupabaseJwt;
    const adminCheck = await requireAdminAuth(request, env, verifyFn);
    if (!adminCheck.ok) return adminCheck.response;
    auth = adminCheck.auth;
  }

  // Fail-closed: allowlist de e-mail sozinha não autoriza mais esta rota sensível.
  // Exige também role de admin em app_metadata (ver provisionamento no cabeçalho).
  const callerEmail = String(auth?.email || '').trim().toLowerCase();
  if (!auth?.authenticated || !getAdminAllowlist(env).includes(callerEmail)) {
    return jsonResponse(
      { ok: false, error: 'Forbidden: administrator privileges required', reason: 'admin_required' },
      403,
    );
  }
  if (!hasAdminRoleClaim(auth)) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Forbidden: administrator role claim (app_metadata.role) required in addition to the email allowlist',
        reason: 'admin_role_required',
      },
      403,
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Payload JSON inválido.' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse({ ok: false, error: 'Payload JSON inválido.' }, 400);
  }

  const mode = typeof body.mode === 'string' ? body.mode.trim().toLowerCase() : '';
  if (mode !== 'email' && mode !== 'direct') {
    return jsonResponse(
      { ok: false, error: 'Modo inválido. Use "email" ou "direct".', reason: 'invalid_mode' },
      400,
    );
  }

  const targetEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!targetEmail || !EMAIL_RE.test(targetEmail) || targetEmail.length > 254) {
    return jsonResponse(
      { ok: false, error: 'Informe um e-mail válido.', reason: 'invalid_email' },
      400,
    );
  }

  if (getAdminAllowlist(env).includes(targetEmail)) {
    return jsonResponse(
      {
        ok: false,
        reason: 'cannot_reset_admin_account',
        error:
          'Contas de Administrador Mestre devem redefinir a própria senha pelo perfil ou recuperação própria.',
      },
      403,
    );
  }

  const supabaseUrl = String(env?.SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/+$/, '');
  const supabaseAnonKey = String(env?.SUPABASE_ANON_KEY || DEFAULT_SUPABASE_ANON_KEY).trim();
  const serviceRoleKey = String(env?.SUPABASE_SERVICE_ROLE_KEY || '').trim();

  if (mode === 'email') {
    if (serviceRoleKey) {
      // Protege também contas admin por role (fora da allowlist): sem conseguir
      // verificar o alvo, não envia (fail-closed).
      try {
        const lookup = await findSupabaseUserByEmail(supabaseUrl, serviceRoleKey, targetEmail);
        if (!lookup.ok) {
          return jsonResponse(
            {
              ok: false,
              mode: 'email',
              cloudSent: false,
              reason: 'admin_lookup_failed',
              error: lookup.error,
            },
            lookup.status,
          );
        }
        if (lookup.user && isProtectedAdminTarget(lookup.user)) {
          return jsonResponse(
            {
              ok: false,
              reason: 'cannot_reset_admin_account',
              error:
                'Contas de Administrador Mestre devem redefinir a própria senha pelo perfil ou recuperação própria.',
            },
            403,
          );
        }
      } catch {
        return jsonResponse(
          {
            ok: false,
            mode: 'email',
            cloudSent: false,
            reason: 'auth_upstream_unavailable',
            error: 'Supabase Auth indisponível ou tempo esgotado ao verificar a conta-alvo.',
          },
          502,
        );
      }
    }
    // Sem SUPABASE_SERVICE_ROLE_KEY não há como ler app_metadata do alvo: neste modo
    // a proteção do alvo é só a allowlist acima (o e-mail vai para a caixa do próprio
    // alvo). Configure a service role para a proteção completa por role.
    const safeRedirectTo = isAllowedRecoveryRedirect(body.redirectTo)
      ? body.redirectTo.trim()
      : DEFAULT_RECOVERY_REDIRECT;
    try {
      const res = await fetchWithTimeout(
        `${supabaseUrl}/auth/v1/recover?redirect_to=${encodeURIComponent(safeRedirectTo)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: serviceRoleKey || supabaseAnonKey,
          },
          body: JSON.stringify({ email: targetEmail }),
        },
      );
      if (res.status === 429) {
        return jsonResponse(
          {
            ok: false,
            mode: 'email',
            cloudSent: false,
            reason: 'email_rate_limited',
            error:
              'Limite temporário de envio de e-mails do Supabase atingido. Aguarde alguns minutos e tente novamente.',
          },
          429,
        );
      }
      if (!res.ok) {
        const detail = await readSafeSupabaseErrorMessage(
          res,
          'Não foi possível enviar o e-mail de recuperação pelo Supabase Auth.',
        );
        return jsonResponse(
          {
            ok: false,
            mode: 'email',
            cloudSent: false,
            reason: res.status >= 500 ? 'auth_upstream_unavailable' : 'recover_failed',
            error: detail,
          },
          res.status >= 500 ? 502 : res.status,
        );
      }
      return jsonResponse({ ok: true, mode: 'email', cloudSent: true }, 200);
    } catch {
      return jsonResponse(
        {
          ok: false,
          mode: 'email',
          cloudSent: false,
          reason: 'auth_upstream_unavailable',
          error: 'Supabase Auth indisponível ou tempo esgotado ao enviar o e-mail.',
        },
        502,
      );
    }
  }

  // mode === 'direct'
  const newPassword = typeof body.newPassword === 'string' ? body.newPassword : '';
  if (newPassword.length < 6 || newPassword.length > 128) {
    return jsonResponse(
      {
        ok: false,
        mode: 'direct',
        cloudUpdated: false,
        reason: 'invalid_password',
        error: 'A nova senha deve ter entre 6 e 128 caracteres.',
      },
      400,
    );
  }

  if (!serviceRoleKey) {
    return jsonResponse(
      {
        ok: false,
        mode: 'direct',
        cloudUpdated: false,
        reason: 'service_role_not_configured',
        error:
          'Chave SUPABASE_SERVICE_ROLE_KEY não configurada no Cloudflare Worker. Use "Enviar e-mail" para redefinir na nuvem agora ou configure o segredo no Worker para redefinição direta.',
      },
      503,
    );
  }

  try {
    const lookup = await findSupabaseUserByEmail(supabaseUrl, serviceRoleKey, targetEmail);
    if (!lookup.ok) {
      return jsonResponse(
        {
          ok: false,
          mode: 'direct',
          cloudUpdated: false,
          reason: 'admin_lookup_failed',
          error: lookup.error,
        },
        lookup.status,
      );
    }

    if (lookup.user?.id && isProtectedAdminTarget(lookup.user)) {
      return jsonResponse(
        {
          ok: false,
          mode: 'direct',
          cloudUpdated: false,
          reason: 'cannot_reset_admin_account',
          error:
            'Contas de Administrador Mestre devem redefinir a própria senha pelo perfil ou recuperação própria.',
        },
        403,
      );
    }

    if (lookup.user?.id) {
      const updateRes = await fetchWithTimeout(
        `${supabaseUrl}/auth/v1/admin/users/${encodeURIComponent(lookup.user.id)}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            apikey: serviceRoleKey,
            Authorization: `Bearer ${serviceRoleKey}`,
          },
          body: JSON.stringify({
            password: newPassword,
            email_confirm: true,
          }),
        },
      );
      if (!updateRes.ok) {
        const detail = await readSafeSupabaseErrorMessage(
          updateRes,
          'Falha ao atualizar a senha no Supabase Auth.',
        );
        return jsonResponse(
          {
            ok: false,
            mode: 'direct',
            cloudUpdated: false,
            reason: 'admin_update_failed',
            error: detail,
          },
          updateRes.status >= 500 ? 502 : updateRes.status,
        );
      }
      return jsonResponse(
        { ok: true, mode: 'direct', cloudUpdated: true, createdInAuth: false },
        200,
      );
    }

    const safeName =
      typeof body.name === 'string' && body.name.trim()
        ? body.name.trim().slice(0, 120)
        : targetEmail.split('@')[0];
    const safeRole = body.role === 'teacher' ? 'teacher' : 'student';

    const createRes = await fetchWithTimeout(`${supabaseUrl}/auth/v1/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
      },
      body: JSON.stringify({
        email: targetEmail,
        password: newPassword,
        email_confirm: true,
        user_metadata: {
          full_name: safeName,
          role: safeRole,
        },
      }),
    });
    if (!createRes.ok) {
      const detail = await readSafeSupabaseErrorMessage(
        createRes,
        'Falha ao criar o usuário no Supabase Auth.',
      );
      return jsonResponse(
        {
          ok: false,
          mode: 'direct',
          cloudUpdated: false,
          reason: 'admin_create_failed',
          error: detail,
        },
        createRes.status >= 500 ? 502 : createRes.status,
      );
    }

    return jsonResponse(
      { ok: true, mode: 'direct', cloudUpdated: true, createdInAuth: true },
      200,
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        mode: 'direct',
        cloudUpdated: false,
        reason: 'auth_upstream_unavailable',
        error: 'Supabase Auth indisponível ou tempo esgotado ao redefinir a senha.',
      },
      502,
    );
  }
}
