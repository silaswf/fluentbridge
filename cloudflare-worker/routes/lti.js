/**
 * @file cloudflare-worker/routes/lti.js
 * @description Rotas LTI do Cloudflare Worker — STUB fail-closed, NÃO é LTI 1.3 (sem OIDC/JWT/AGS/NRPS; auditoria v26.1.3, item 6). Sem o segredo compartilhado LTI_SHARED_SECRET configurado, launch e grade passback são recusados (503) e nada é gravado. Com o segredo, o launch exige o header x-lti-shared-secret (comparação em tempo constante) e emite um token de launch assinado (HMAC-SHA256, vinculado a launchId/escola/aluno, expirável); o passback só grava nota com o segredo (server-to-server) ou com esse token válido. O JWKS só é servido se LTI_PUBLIC_JWK estiver configurado — não há chave fictícia embutida.
 * @exports handleLtiRequest
 */
import { jsonResponse } from '../lib/http.js';

const LTI_LAUNCHES_KEY = 'lti/launches.json';
const LTI_GRADES_KEY = 'lti/grades.json';
const LTI_MIN_SECRET_LENGTH = 16;
const LTI_LAUNCH_TOKEN_TTL_SEC = 8 * 60 * 60;

function getR2Bucket(env) {
  return env?.MEDIA_BUCKET || env?.R2_BUCKET || env?.FLUENTBRIDGE_R2 || null;
}

function getConfiguredSecret(env) {
  const secret = typeof env?.LTI_SHARED_SECRET === 'string' ? env.LTI_SHARED_SECRET : '';
  return secret.length >= LTI_MIN_SECRET_LENGTH ? secret : null;
}

function bytesToHex(bytes) {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function sha256Hex(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return bytesToHex(new Uint8Array(digest));
}

/** Comparação em tempo constante sobre os hashes (independente do comprimento). */
async function timingSafeEqualString(a, b) {
  const [hashA, hashB] = await Promise.all([sha256Hex(String(a ?? '')), sha256Hex(String(b ?? ''))]);
  let diff = 0;
  for (let i = 0; i < hashA.length; i += 1) {
    diff |= hashA.charCodeAt(i) ^ hashB.charCodeAt(i);
  }
  return diff === 0;
}

async function hmacSha256Hex(message, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return bytesToHex(new Uint8Array(sig));
}

function base64UrlEncode(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(value) {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(padded + '='.repeat((4 - (padded.length % 4)) % 4));
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/**
 * Token de launch do stub: prova que o launch foi emitido por quem conhece o
 * segredo compartilhado e vincula o passback a launchId/escola/aluno até expirar.
 * Não é um id_token OIDC nem substitui LTI 1.3.
 */
async function issueLaunchToken(secret, { launchId, schoolId, email }) {
  const payload = {
    launchId,
    schoolId,
    email,
    exp: Math.floor(Date.now() / 1000) + LTI_LAUNCH_TOKEN_TTL_SEC,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  const signature = await hmacSha256Hex(`lti-launch-token.v1.${encoded}`, secret);
  return `v1.${encoded}.${signature}`;
}

async function verifyLaunchToken(secret, token, { launchId, schoolId, studentEmail }) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3 || parts[0] !== 'v1' || !parts[1] || !parts[2]) return false;
  const expected = await hmacSha256Hex(`lti-launch-token.v1.${parts[1]}`, secret);
  if (!(await timingSafeEqualString(expected, parts[2].toLowerCase()))) return false;
  let payload;
  try {
    payload = JSON.parse(base64UrlDecode(parts[1]));
  } catch {
    return false;
  }
  if (!payload || typeof payload !== 'object') return false;
  if (!Number.isFinite(payload.exp) || payload.exp <= Math.floor(Date.now() / 1000)) return false;
  return (
    payload.launchId === launchId &&
    payload.schoolId === schoolId &&
    String(payload.email || '').toLowerCase() === studentEmail
  );
}

async function hasValidSharedSecret(request, secret) {
  const presented = request.headers.get('x-lti-shared-secret');
  if (!presented) return false;
  return timingSafeEqualString(presented, secret);
}

function notConfiguredResponse() {
  return jsonResponse(
    {
      ok: false,
      error:
        'Integração LTI não configurada (stub fail-closed, não é LTI 1.3): defina LTI_SHARED_SECRET no Worker.',
      reason: 'lti_not_configured',
    },
    503,
  );
}

function unauthorizedResponse() {
  return jsonResponse(
    { ok: false, error: 'Credencial LTI ausente ou inválida.', reason: 'lti_unauthorized' },
    401,
  );
}

async function readR2JsonArray(bucket, key) {
  const obj = await bucket.get(key);
  if (!obj) return [];
  const parsed = await obj.json();
  return Array.isArray(parsed) ? parsed : [];
}

async function appendR2JsonArray(bucket, key, record) {
  const existing = await readR2JsonArray(bucket, key);
  existing.push(record);
  const trimmed = existing.slice(-500);
  await bucket.put(key, JSON.stringify(trimmed, null, 2), {
    httpMetadata: { contentType: 'application/json; charset=utf-8' },
  });
}

function buildConfiguredJwkSet(env) {
  if (!env?.LTI_PUBLIC_JWK) return null;
  try {
    const parsed = JSON.parse(env.LTI_PUBLIC_JWK);
    if (parsed && Array.isArray(parsed.keys) && parsed.keys.length > 0) return parsed;
    if (parsed && parsed.kty) return { keys: [parsed] };
  } catch {
    return null;
  }
  return null;
}

export async function handleLtiRequest(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const bucket = getR2Bucket(env);
  const secret = getConfiguredSecret(env);

  if (request.method === 'GET' && path === '/api/lti/jwks') {
    const jwkSet = buildConfiguredJwkSet(env);
    if (!jwkSet) {
      return jsonResponse(
        {
          ok: false,
          error:
            'JWKS não configurado (stub fail-closed, não é LTI 1.3): defina LTI_PUBLIC_JWK no Worker.',
          reason: 'lti_jwks_not_configured',
        },
        503,
      );
    }
    return jsonResponse(jwkSet, 200, { 'Cache-Control': 'public, max-age=3600' });
  }

  if (request.method === 'POST' && path === '/api/lti/launch') {
    if (!secret) return notConfiguredResponse();
    if (!(await hasValidSharedSecret(request, secret))) return unauthorizedResponse();
    if (!bucket) {
      return jsonResponse(
        { ok: false, error: 'Armazenamento R2 não configurado para o launch LTI.', reason: 'lti_storage_not_configured' },
        503,
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'JSON inválido no launch LTI.' }, 400);
    }

    const iss = String(body?.iss || '').trim();
    const clientId = String(body?.client_id || '').trim();
    const deploymentId = String(body?.deployment_id || '').trim();
    const email = String(body?.email || '').trim().toLowerCase();
    const schoolId = String(body?.school_id || '').trim();
    const contextId = String(body?.context_id || '').trim();

    if (!iss || !clientId || !deploymentId || !email || !schoolId || !contextId) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Campos obrigatórios ausentes: iss, client_id, deployment_id, email, school_id, context_id.',
        },
        400,
      );
    }

    const launchId = `lti_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`;
    const name = String(body?.name || email.split('@')[0] || 'Aluno LTI').trim();
    const role = String(body?.role || 'student').trim();
    const createdAt = new Date().toISOString();

    const record = {
      launchId,
      iss,
      clientId,
      deploymentId,
      schoolId,
      contextId,
      email,
      name,
      role,
      createdAt,
    };

    try {
      await appendR2JsonArray(bucket, LTI_LAUNCHES_KEY, record);
    } catch {
      return jsonResponse(
        { ok: false, error: 'Falha ao registrar o launch LTI.', reason: 'lti_storage_write_failed' },
        500,
      );
    }

    const launchToken = await issueLaunchToken(secret, { launchId, schoolId, email });
    const appOrigin = String(env?.APP_BASE_URL || url.origin).replace(/\/+$/, '');
    const redirectUrl = `${appOrigin}/?lti_launch=1&lti_school=${encodeURIComponent(
      schoolId,
    )}&lti_course=${encodeURIComponent(contextId)}&lti_user=${encodeURIComponent(
      email,
    )}&lti_launch_id=${encodeURIComponent(launchId)}&lti_token=${encodeURIComponent(launchToken)}`;

    return jsonResponse({
      ok: true,
      launchId,
      redirectUrl,
      user: { email, name, role },
    });
  }

  if (request.method === 'POST' && path === '/api/lti/grade-passback') {
    if (!secret) return notConfiguredResponse();
    if (!bucket) {
      return jsonResponse(
        { ok: false, error: 'Armazenamento R2 não configurado para o grade passback LTI.', reason: 'lti_storage_not_configured' },
        503,
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(
        { ok: false, error: 'JSON inválido no grade passback LTI.' },
        400,
      );
    }

    const launchId = String(body?.launchId || '').trim();
    const schoolId = String(body?.schoolId || '').trim();
    const studentEmail = String(body?.studentEmail || '').trim().toLowerCase();
    const scoreGiven = Number(body?.scoreGiven);
    const scoreMaximum = Number(body?.scoreMaximum);

    if (
      !launchId ||
      !schoolId ||
      !studentEmail ||
      !Number.isFinite(scoreGiven) ||
      !Number.isFinite(scoreMaximum) ||
      scoreMaximum <= 0 ||
      scoreGiven < 0 ||
      scoreGiven > scoreMaximum
    ) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Payload inválido: informe launchId, schoolId, studentEmail e 0 <= scoreGiven <= scoreMaximum (scoreMaximum > 0).',
        },
        400,
      );
    }

    const authHeader = request.headers.get('authorization') || '';
    const bearerToken = authHeader.toLowerCase().startsWith('bearer ')
      ? authHeader.slice('bearer '.length).trim()
      : '';
    const authorized =
      (await hasValidSharedSecret(request, secret)) ||
      (bearerToken
        ? await verifyLaunchToken(secret, bearerToken, { launchId, schoolId, studentEmail })
        : false);
    if (!authorized) return unauthorizedResponse();

    const normalizedScore = Math.round((scoreGiven / scoreMaximum) * 10000) / 100;
    const receiptId = `lti_grade_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`;
    const syncedAt = new Date().toISOString();

    const receipt = {
      receiptId,
      launchId,
      schoolId,
      studentEmail,
      scoreGiven,
      scoreMaximum,
      normalizedScore,
      syncedAt,
    };

    try {
      await appendR2JsonArray(bucket, LTI_GRADES_KEY, receipt);
    } catch {
      return jsonResponse(
        { ok: false, error: 'Falha ao gravar a nota do grade passback LTI.', reason: 'lti_storage_write_failed' },
        500,
      );
    }

    return jsonResponse({
      ok: true,
      receiptId,
      normalizedScore,
      syncedAt,
    });
  }

  return jsonResponse({ ok: false, error: 'Rota LTI não encontrada.' }, 404);
}
