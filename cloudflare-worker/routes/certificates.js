/**
 * @file cloudflare-worker/routes/certificates.js
 * @description Rota de registro e verificação pública de certificados CEFR no Worker (R2 certificates/index.json com fallback em memória).
 * @exports handleCertificatesRequest
 */
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';

const R2_INDEX_KEY = 'certificates/index.json';
const memoryCertificates = new Map();

function sanitizePublicCertificate(raw) {
  return {
    verificationCode: String(raw.verificationCode || '').trim(),
    sha256Hash: String(raw.sha256Hash || '').trim().toLowerCase(),
    studentName: String(raw.studentName || '').trim(),
    level: String(raw.level || '').trim(),
    languageCode: String(raw.languageCode || 'en').trim(),
    issuedAt: String(raw.issuedAt || '').trim(),
    issuedBy: String(raw.issuedBy || '').trim(),
    schoolName: String(raw.schoolName || '').trim(),
    avgScore: Number(raw.avgScore ?? 0),
    totalHours: Number(raw.totalHours ?? 0),
  };
}

async function readIndex(env) {
  const map = new Map(memoryCertificates);
  const bucket = env?.MEDIA_BUCKET;
  if (!bucket) return map;

  try {
    const obj = await bucket.get(R2_INDEX_KEY);
    if (obj) {
      const parsed = await obj.json();
      const entries = Array.isArray(parsed?.entries) ? parsed.entries : [];
      for (const entry of entries) {
        if (entry?.verificationCode) {
          map.set(String(entry.verificationCode).toUpperCase(), sanitizePublicCertificate(entry));
        }
      }
    }
  } catch {
    // Fallback para índice em memória quando R2 não estiver acessível
  }

  return map;
}

async function writeIndex(env, map) {
  for (const [key, value] of map.entries()) {
    memoryCertificates.set(key, value);
  }

  const bucket = env?.MEDIA_BUCKET;
  if (!bucket) return;

  try {
    const payload = JSON.stringify({
      updatedAt: new Date().toISOString(),
      entries: Array.from(map.values()),
    });
    await bucket.put(R2_INDEX_KEY, payload, {
      httpMetadata: { contentType: 'application/json; charset=utf-8' },
    });
  } catch {
    // Mantém cópia em memória mesmo se escrita no R2 falhar
  }
}

export async function handleCertificatesRequest(request, env, deps = {}) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '');

  if (pathname === '/api/certificates/register') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }

    // AUD-P0-01: exigir autenticação Supabase válida antes de registrar certificados públicos
    const verifyJwt = typeof deps?.verifySupabaseJwt === 'function' ? deps.verifySupabaseJwt : null;
    if (!verifyJwt) {
      return jsonResponse(
        { ok: false, error: 'Authentication verifier not configured', reason: 'auth_required' },
        401,
      );
    }
    const auth = await verifyJwt(request, env);
    if (!auth?.authenticated) {
      return jsonResponse(
        { ok: false, error: 'Authentication required', reason: 'auth_required' },
        401,
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
    }

    const verificationCode = String(body?.verificationCode || '').trim();
    const sha256Hash = String(body?.sha256Hash || '').trim().toLowerCase();
    const studentName = String(body?.studentName || '').trim();
    const schoolName = String(body?.schoolName || '').trim();
    const level = String(body?.level || '').trim().toUpperCase();
    if (!verificationCode || !sha256Hash) {
      return jsonResponse(
        { ok: false, error: 'verificationCode and sha256Hash are required' },
        400,
      );
    }
    if (
      verificationCode.length > 64 ||
      !/^[A-Za-z0-9_-]+$/.test(verificationCode) ||
      !/^[a-f0-9]{64}$/.test(sha256Hash) ||
      studentName.length > 120 ||
      schoolName.length > 120 ||
      (level && !['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(level))
    ) {
      return jsonResponse(
        { ok: false, error: 'Invalid certificate payload format or length' },
        400,
      );
    }

    const record = sanitizePublicCertificate({
      ...body,
      verificationCode,
      sha256Hash,
      studentName,
      schoolName,
      level: level || String(body?.level || '').trim(),
    });

    const normalizedCode = verificationCode.toUpperCase();
    const index = await readIndex(env);
    if (index.has(normalizedCode)) {
      return jsonResponse(
        { ok: false, error: 'Certificate already registered', reason: 'already_exists' },
        409,
      );
    }

    // Proteção atômica contra sobrescrita por corrida no R2 quando suportado
    const bucket = env?.MEDIA_BUCKET;
    if (bucket) {
      try {
        const perCodeKey = `certificates/by-code/${normalizedCode}.json`;
        const putResult = await bucket.put(perCodeKey, JSON.stringify(record), {
          httpMetadata: { contentType: 'application/json; charset=utf-8' },
          onlyIf: { etagDoesNotMatch: '*' },
        });
        if (putResult === null) {
          return jsonResponse(
            { ok: false, error: 'Certificate already registered', reason: 'already_exists' },
            409,
          );
        }
      } catch {
        // Segue verificação do índice em memória/R2 se o mock não suportar onlyIf
      }
    }

    index.set(normalizedCode, record);
    await writeIndex(env, index);

    return jsonResponse({
      ok: true,
      verificationCode: record.verificationCode,
      sha256Hash: record.sha256Hash,
    });
  }

  if (pathname === '/api/certificates/verify') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
    }

    const certQuery = String(url.searchParams.get('cert') || '').trim();
    if (!certQuery) {
      return jsonResponse({ ok: false, valid: false, error: 'Missing cert parameter' }, 400);
    }

    const normalized = certQuery.toLowerCase();
    const index = await readIndex(env);

    let found = index.get(certQuery.toUpperCase()) || null;
    if (!found) {
      for (const entry of index.values()) {
        if (
          entry.verificationCode.toLowerCase() === normalized ||
          entry.sha256Hash.toLowerCase() === normalized
        ) {
          found = entry;
          break;
        }
      }
    }

    if (!found) {
      return jsonResponse({ ok: true, valid: false });
    }

    return jsonResponse({
      ok: true,
      valid: true,
      certificate: sanitizePublicCertificate(found),
    });
  }

  return jsonResponse({ ok: false, error: 'Not found' }, 404);
}
