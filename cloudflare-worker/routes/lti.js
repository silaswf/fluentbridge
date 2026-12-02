/**
 * @file cloudflare-worker/routes/lti.js
 * @description Rotas LTI 1.3 (#75) do Cloudflare Worker para integração com Canvas, Moodle e Google Classroom: JWKS público, launch audit e grade passback em R2.
 * @exports handleLtiRequest
 */
import { jsonResponse } from '../lib/http.js';

const LTI_LAUNCHES_KEY = 'lti/launches.json';
const LTI_GRADES_KEY = 'lti/grades.json';

const memoryLaunches = [];
const memoryGrades = [];

function getR2Bucket(env) {
  return env?.MEDIA_BUCKET || env?.R2_BUCKET || env?.FLUENTBRIDGE_R2 || null;
}

async function readR2JsonArray(bucket, key, fallbackMemory) {
  if (!bucket) return [...fallbackMemory];
  try {
    const obj = await bucket.get(key);
    if (!obj) return [];
    const parsed = await obj.json();
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [...fallbackMemory];
  }
}

async function writeR2JsonArray(bucket, key, records, fallbackMemory) {
  const trimmed = records.slice(-500);
  fallbackMemory.length = 0;
  fallbackMemory.push(...trimmed);
  if (!bucket) return false;
  try {
    await bucket.put(key, JSON.stringify(trimmed, null, 2), {
      httpMetadata: { contentType: 'application/json; charset=utf-8' },
    });
    return true;
  } catch {
    return false;
  }
}

function buildDefaultJwkSet(env) {
  if (env?.LTI_PUBLIC_JWK) {
    try {
      const parsed = JSON.parse(env.LTI_PUBLIC_JWK);
      if (parsed && Array.isArray(parsed.keys)) return parsed;
      if (parsed && parsed.kty) return { keys: [parsed] };
    } catch {
      // fallback below
    }
  }
  return {
    keys: [
      {
        kty: 'RSA',
        use: 'sig',
        alg: 'RS256',
        kid: env?.LTI_KEY_ID || 'fluentbridge-lti-2026-v1',
        n: '0vx7agoebGcQSuuPiLJXZptN9nndrQmbXEps2aiAFbWhM78LhWx4cbbfAAtVT86zwu1RK7aPFFxuhDR1L6tSoc_BJECPebWKRXjBZCiFV4n3oknjhMstn64tZ_2W-5JsGY4Hc5n9yBXArwl93lqt7_RN5w6Cf0h4QyQ5v-65YGjQR0_FDW2QvzqY368QQMicAtaSqzs8KJZgnYb9c7d0zgdAZHzu6qMQvRL5hajrn1n91CbOpbIS',
        e: 'AQAB',
      },
    ],
  };
}

export async function handleLtiRequest(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const bucket = getR2Bucket(env);

  if (request.method === 'GET' && path === '/api/lti/jwks') {
    return jsonResponse(buildDefaultJwkSet(env), 200, {
      'Cache-Control': 'public, max-age=3600',
    });
  }

  if (request.method === 'POST' && path === '/api/lti/launch') {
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

    const launchId = `lti_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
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

    const existing = await readR2JsonArray(bucket, LTI_LAUNCHES_KEY, memoryLaunches);
    existing.push(record);
    await writeR2JsonArray(bucket, LTI_LAUNCHES_KEY, existing, memoryLaunches);

    const appOrigin = String(env?.APP_BASE_URL || url.origin).replace(/\/+$/, '');
    const redirectUrl = `${appOrigin}/?lti_launch=1&lti_school=${encodeURIComponent(
      schoolId,
    )}&lti_course=${encodeURIComponent(contextId)}&lti_user=${encodeURIComponent(
      email,
    )}&lti_launch_id=${encodeURIComponent(launchId)}`;

    return jsonResponse({
      ok: true,
      launchId,
      redirectUrl,
      user: { email, name, role },
    });
  }

  if (request.method === 'POST' && path === '/api/lti/grade-passback') {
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
      scoreMaximum <= 0
    ) {
      return jsonResponse(
        {
          ok: false,
          error:
            'Payload inválido: informe launchId, schoolId, studentEmail, scoreGiven e scoreMaximum > 0.',
        },
        400,
      );
    }

    const normalizedScore = Math.max(
      0,
      Math.min(100, Math.round((scoreGiven / scoreMaximum) * 10000) / 100),
    );
    const receiptId = `lti_grade_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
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

    const existing = await readR2JsonArray(bucket, LTI_GRADES_KEY, memoryGrades);
    existing.push(receipt);
    await writeR2JsonArray(bucket, LTI_GRADES_KEY, existing, memoryGrades);

    return jsonResponse({
      ok: true,
      receiptId,
      normalizedScore,
      syncedAt,
    });
  }

  return jsonResponse({ ok: false, error: 'Rota LTI não encontrada.' }, 404);
}
