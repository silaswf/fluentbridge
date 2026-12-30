/**
 * @file cloudflare-worker/lib/auth.js
 * @description Verificação fresca de JWT Supabase (/auth/v1/user) e controle de acesso administrativo fail-closed para o Cloudflare Worker: admin exige AMBOS e-mail em ADMIN_EMAILS E app_metadata.role de admin (user_metadata nunca conta).
 * @exports verifySupabaseJwt, isAdminAuth, requireAuthenticated, requireAdminAuth
 */
import { jsonResponse } from './http.js';

const AUTH_FETCH_TIMEOUT_MS = 6_000;

function unauthenticatedResult(reason) {
  return {
    authenticated: false,
    userId: null,
    email: null,
    role: null,
    isAdmin: false,
    reason,
  };
}

/**
 * Valida o Bearer token JWT junto ao Supabase Auth (`/auth/v1/user`) em cada requisição.
 * Revogação, expiração, e-mail e privilégios são relidos; não há cache stale.
 * Extrai `role` exclusivamente de `app_metadata.role` (somente gravável pelo servidor), nunca de `user_metadata`.
 */
export async function verifySupabaseJwt(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.toLowerCase().startsWith('bearer ')) {
    return unauthenticatedResult('missing_bearer');
  }
  const token = authHeader.slice(7).trim();
  if (!token || token.length < 20) {
    return unauthenticatedResult('malformed_token');
  }
  const supabaseUrl = (env.SUPABASE_URL || 'https://wyonvrrcdoikrspbpeis.supabase.co').replace(/\/+$/, '');
  const apiKey = (env.SUPABASE_ANON_KEY || 'sb_publishable_IIRfAMcQTelBwQurVxGPgg_UZqUI3OJ').trim();
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller
    ? setTimeout(() => controller.abort(), AUTH_FETCH_TIMEOUT_MS)
    : null;
  try {
    const headers = { Authorization: `Bearer ${token}` };
    if (apiKey) headers.apikey = apiKey;
    const res = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers,
      signal: controller?.signal,
    });
    if (!res.ok) {
      if (res.status === 429) {
        return unauthenticatedResult('auth_upstream_rate_limited');
      }
      if (res.status >= 500) {
        return unauthenticatedResult('auth_upstream_unavailable');
      }
      return unauthenticatedResult('token_rejected');
    }
    const user = await res.json().catch(() => null);
    if (!user || typeof user !== 'object' || !user.id) {
      return unauthenticatedResult('invalid_user_payload');
    }
    const email = typeof user?.email === 'string' ? user.email.trim().toLowerCase() : null;
    const appRole = typeof user?.app_metadata?.role === 'string'
      ? user.app_metadata.role.trim().toLowerCase()
      : null;
    const value = {
      authenticated: true,
      userId: user.id,
      email,
      role: appRole,
      isAdmin: appRole === 'admin' || appRole === 'master_admin' || appRole === 'superadmin',
      reason: null,
    };
    return value;
  } catch {
    return unauthenticatedResult('auth_upstream_unavailable');
  } finally {
    if (timeoutId !== null) clearTimeout(timeoutId);
  }
}

const ADMIN_ROLES = new Set(['admin', 'master_admin', 'superadmin']);

/**
 * Admin do Worker (fail-closed, mesmo critério de routes/adminAuth.js):
 * exige AMBOS (1) e-mail na allowlist `ADMIN_EMAILS` do Worker — sem
 * fallback hardcoded; allowlist vazia/ausente nega todo mundo — e
 * (2) role de admin em `app_metadata.role`, relida do Supabase Auth a
 * cada requisição por verifySupabaseJwt (`auth.role`/`auth.isAdmin` são
 * derivados exclusivamente dela; `user_metadata` nunca concede
 * privilégio). Role sozinha ou e-mail sozinho NÃO autoriza mais nenhuma
 * rota admin (adminQuotas, googleMeet/reencrypt, pitrBackup, push,
 * requireAdminAuth). Provisionamento: definir
 * `app_metadata.role='admin'` na conta do Admin Mestre via Supabase
 * Dashboard (Authentication > Users) ou Auth Admin API com service_role,
 * mantendo o e-mail em `ADMIN_EMAILS`; até lá, rotas admin respondem 403
 * inclusive para a allowlist.
 */
export function isAdminAuth(auth, env = {}) {
  if (!auth?.authenticated) return false;
  const email = String(auth.email || '').trim().toLowerCase();
  if (!email) return false;
  const allowlist = String(env?.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (!allowlist.includes(email)) return false;
  const role = String(auth.role || auth.app_metadata?.role || '').trim().toLowerCase();
  if (ADMIN_ROLES.has(role)) return true;
  // Saída verificada de verifySupabaseJwt sem role explícita no objeto
  // injetado: `isAdmin` só é true quando derivado de app_metadata.role.
  return auth.isAdmin === true && !role;
}

export function isSupabaseJwtRequired(env) {
  return String(env?.REQUIRE_SUPABASE_JWT ?? '').trim().toLowerCase() !== 'false';
}

export async function requireAuthenticated(request, env, verifyFn = verifySupabaseJwt) {
  const auth = await verifyFn(request, env);
  if (!auth?.authenticated) {
    return {
      ok: false,
      response: jsonResponse(
        {
          ok: false,
          error: 'Authentication required (valid Supabase JWT)',
          reason: 'auth_required',
          authReason: auth?.reason || 'auth_required',
        },
        401,
      ),
    };
  }
  return { ok: true, auth };
}

export async function requireAdminAuth(request, env, verifyFn = verifySupabaseJwt) {
  const authCheck = await requireAuthenticated(request, env, verifyFn);
  if (!authCheck.ok) return authCheck;
  if (!isAdminAuth(authCheck.auth, env)) {
    return {
      ok: false,
      response: jsonResponse(
        { ok: false, error: 'Forbidden: administrator privileges required', reason: 'admin_required' },
        403,
      ),
    };
  }
  return authCheck;
}
