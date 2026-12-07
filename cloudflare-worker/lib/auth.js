/**
 * @file cloudflare-worker/lib/auth.js
 * @description Verificação fresca de JWT Supabase (/auth/v1/user) e controle de acesso administrativo (app_metadata.role / ADMIN_EMAILS) para o Cloudflare Worker.
 * @exports verifySupabaseJwt, isAdminAuth, requireAuthenticated, requireAdminAuth
 */
import { jsonResponse } from './http.js';

/**
 * Valida o Bearer token JWT junto ao Supabase Auth (`/auth/v1/user`) em cada requisição.
 * Revogação, expiração, e-mail e privilégios são relidos; não há cache stale.
 * Extrai `role` exclusivamente de `app_metadata.role` (somente gravável pelo servidor), nunca de `user_metadata`.
 */
export async function verifySupabaseJwt(request, env) {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.toLowerCase().startsWith('bearer ')) {
    return { authenticated: false, userId: null, email: null, role: null, isAdmin: false };
  }
  const token = authHeader.slice(7).trim();
  if (!token || token.length < 20) {
    return { authenticated: false, userId: null, email: null, role: null, isAdmin: false };
  }
  const supabaseUrl = (env.SUPABASE_URL || 'https://wyonvrrcdoikrspbpeis.supabase.co').replace(/\/+$/, '');
  const apiKey = (env.SUPABASE_ANON_KEY || 'sb_publishable_IIRfAMcQTelBwQurVxGPgg_UZqUI3OJ').trim();
  try {
    const headers = { Authorization: `Bearer ${token}` };
    if (apiKey) headers.apikey = apiKey;
    const res = await fetch(`${supabaseUrl}/auth/v1/user`, { headers });
    if (!res.ok) {
      return { authenticated: false, userId: null, email: null, role: null, isAdmin: false };
    }
    const user = await res.json();
    const email = typeof user?.email === 'string' ? user.email.trim().toLowerCase() : null;
    const appRole = typeof user?.app_metadata?.role === 'string'
      ? user.app_metadata.role.trim().toLowerCase()
      : null;
    const value = {
      authenticated: Boolean(user?.id),
      userId: user?.id || null,
      email,
      role: appRole,
      isAdmin: appRole === 'admin' || appRole === 'master_admin' || appRole === 'superadmin',
    };
    return value;
  } catch {
    return { authenticated: false, userId: null, email: null, role: null, isAdmin: false };
  }
}

export function isAdminAuth(auth, env = {}) {
  if (!auth?.authenticated) return false;
  if (auth.isAdmin === true) return true;
  const role = String(auth.role || '').trim().toLowerCase();
  if (role === 'admin' || role === 'master_admin' || role === 'superadmin') {
    return true;
  }
  const email = String(auth.email || '').trim().toLowerCase();
  if (!email) return false;
  const allowlist = String(env?.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowlist.includes(email);
}

export async function requireAuthenticated(request, env, verifyFn = verifySupabaseJwt) {
  const auth = await verifyFn(request, env);
  if (!auth?.authenticated) {
    return {
      ok: false,
      response: jsonResponse(
        { ok: false, error: 'Authentication required (valid Supabase JWT)', reason: 'auth_required' },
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
