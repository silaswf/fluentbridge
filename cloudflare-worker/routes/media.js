/**
 * @file cloudflare-worker/routes/media.js
 * @description Rotas de mídia R2 (/api/media/upload, /api/media/list e streaming /api/media/* com suporte a HTTP 206 Partial Content Range, allowlist estrita de MIME, proteção anti-traversal e headers defensivos).
 * @exports handleMediaRequest
 */
import { isSupabaseJwtRequired } from '../lib/auth.js';
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';

const ALLOWED_MEDIA_MIME_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'image/webp',
  'image/png',
  'image/jpeg',
  'audio/mpeg',
  'audio/mp4',
  'audio/webm',
  'audio/ogg',
  'audio/wav',
]);

const PUBLIC_MEDIA_PREFIXES = [
  'videos/',
  'images/concepts/',
  'images/schools/',
  'images/topics/',
];

const MEDIA_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'",
};

function normalizeMimeType(raw) {
  return String(raw || '').split(';', 1)[0].trim().toLowerCase();
}

function isUnsafeMediaKey(rawKey) {
  const decoded = String(rawKey || '');
  if (!decoded) return true;
  if (
    decoded.includes('..') ||
    decoded.includes('\\') ||
    decoded.includes('\0') ||
    decoded.includes('//') ||
    /[\x00-\x1f\x7f]/.test(decoded) ||
    decoded.startsWith('/')
  ) {
    return true;
  }
  const segments = decoded.split('/');
  return segments.some((seg) => seg === '.' || seg === '..' || seg.length === 0);
}

function validateMediaKey(rawKey) {
  const raw = String(rawKey || '');
  if (!raw) return { ok: false, reason: 'invalid_key' };
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return { ok: false, reason: 'invalid_key' };
  }
  if (/%2e|%2f|%5c/i.test(decoded)) {
    return { ok: false, reason: 'invalid_key' };
  }
  if (isUnsafeMediaKey(decoded)) {
    return { ok: false, reason: 'invalid_key' };
  }
  return { ok: true, key: decoded };
}

function isAllowedPublicMediaKey(key) {
  return PUBLIC_MEDIA_PREFIXES.some((prefix) => key.startsWith(prefix));
}

function isAdminOrSchoolStaff(auth) {
  const role = String(auth?.role || auth?.appRole || '').toLowerCase();
  if (role === 'admin' || role === 'super_admin' || role === 'teacher' || role === 'school_admin') {
    return true;
  }
  return Boolean(auth?.isAdmin || auth?.isSchoolAdmin);
}

export async function handleMediaRequest(request, env, path, { verifySupabaseJwt }) {
  if (!env.MEDIA_BUCKET) {
    return jsonResponse({ error: 'R2 MEDIA_BUCKET not configured' }, 503);
  }

  if (path === '/api/media/upload') {
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405);
    }
    const auth = await verifySupabaseJwt(request, env);
    if (!auth?.authenticated) {
      return jsonResponse({ ok: false, error: 'Authentication required for media upload', reason: 'auth_required' }, 401);
    }
    const url = new URL(request.url);
    let rawKey = (url.searchParams.get('key') || `clip-${Date.now()}.mp4`).trim();
    let contentType = request.headers.get('content-type') || 'video/mp4';
    let bodyBytes;

    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      const file = form.get('file');
      if (!file || typeof file === 'string') {
        return jsonResponse({ error: 'Missing file in multipart form' }, 400);
      }
      rawKey = String(form.get('key') || file.name || rawKey);
      contentType = file.type || 'video/mp4';
      bodyBytes = await file.arrayBuffer();
    } else {
      bodyBytes = await request.arrayBuffer();
    }

    if (isUnsafeMediaKey(rawKey)) {
      return jsonResponse({ ok: false, error: 'Invalid media key', reason: 'invalid_key' }, 400);
    }

    const normalizedMime = normalizeMimeType(contentType);
    if (!ALLOWED_MEDIA_MIME_TYPES.has(normalizedMime)) {
      return jsonResponse(
        { ok: false, error: `Unsupported media content type: ${normalizedMime || 'unknown'}`, reason: 'unsupported_media_type' },
        415,
      );
    }

    if (!bodyBytes || bodyBytes.byteLength === 0) {
      return jsonResponse({ error: 'Empty media payload' }, 400);
    }
    if (bodyBytes.byteLength > 15 * 1024 * 1024) {
      return jsonResponse({ error: 'Media payload exceeds 15MB limit' }, 413);
    }

    const safeName = rawKey
      .replace(/\.\.+/g, '')
      .replace(/[^a-zA-Z0-9._/-]/g, '_')
      .replace(/^\/+|_+$/g, '');
    const key = isAllowedPublicMediaKey(safeName)
      ? safeName
      : `videos/${safeName.replace(/^\/+/, '')}`;

    // AUD-P1-08: exigir staff/admin para sobrescrita/upload nos prefixos globais do curso (fail-closed)
    if (
      isSupabaseJwtRequired(env) &&
      (key.startsWith('images/schools/') ||
        key.startsWith('images/topics/') ||
        key.startsWith('images/concepts/') ||
        key.startsWith('videos/')) &&
      !isAdminOrSchoolStaff(auth)
    ) {
      return jsonResponse({ ok: false, error: 'Staff role required for institutional media upload', reason: 'forbidden' }, 403);
    }

    await env.MEDIA_BUCKET.put(key, bodyBytes, {
      httpMetadata: { contentType: normalizedMime },
      customMetadata: { uploadedBy: auth.userId || 'local' },
    });
    const baseUrl = `${url.origin}/api/media/${key}`;
    return jsonResponse({ ok: true, key, url: baseUrl, size: bodyBytes.byteLength });
  }

  if (path === '/api/media/list') {
    if (request.method !== 'GET') {
      return jsonResponse({ error: 'Method not allowed' }, 405);
    }
    const auth = await verifySupabaseJwt(request, env);
    if (!auth?.authenticated) {
      return jsonResponse({ ok: false, error: 'Authentication required', reason: 'auth_required' }, 401);
    }
    const url = new URL(request.url);
    const reqPrefixRaw = (url.searchParams.get('prefix') || '').trim();
    const reqPrefix = reqPrefixRaw ? reqPrefixRaw.replace(/^\/+/, '') : 'videos/';
    if (reqPrefixRaw && (isUnsafeMediaKey(reqPrefix.replace(/\/+$/, '')) || !isAllowedPublicMediaKey(reqPrefix))) {
      return jsonResponse(
        { ok: false, error: 'Forbidden media prefix', reason: 'forbidden_media_prefix' },
        403,
      );
    }
    const prefix = reqPrefix;
    const listed = await env.MEDIA_BUCKET.list({ prefix, limit: 500 });
    const items = (listed.objects || []).map((obj) => ({
      key: obj.key,
      url: `${url.origin}/api/media/${obj.key}`,
      size: obj.size,
      uploaded: obj.uploaded,
    }));
    return jsonResponse({ ok: true, items });
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  const rawPathKey = path.replace(/^\/api\/media\//, '');
  const keyCheck = validateMediaKey(rawPathKey);
  if (!keyCheck.ok) {
    return jsonResponse({ ok: false, error: 'Invalid or missing media key', reason: keyCheck.reason }, 400);
  }
  const key = keyCheck.key;

  if (!isAllowedPublicMediaKey(key)) {
    const auth = typeof verifySupabaseJwt === 'function' ? await verifySupabaseJwt(request, env) : null;
    if (!auth?.authenticated) {
      return jsonResponse(
        { ok: false, error: 'Authentication required', reason: 'auth_required' },
        401,
      );
    }
    return jsonResponse(
      { ok: false, error: 'Forbidden media prefix', reason: 'forbidden_media_prefix' },
      403,
    );
  }

  if (env.REQUIRE_MEDIA_READ_AUTH === 'true') {
    const auth = typeof verifySupabaseJwt === 'function' ? await verifySupabaseJwt(request, env) : null;
    if (!auth?.authenticated) {
      return jsonResponse(
        { ok: false, error: 'Authentication required', reason: 'auth_required' },
        401,
      );
    }
  }
  const rangeHeader = request.headers.get('Range');
  if (rangeHeader) {
    const headObj = await env.MEDIA_BUCKET.head(key);
    if (!headObj) {
      return jsonResponse({ error: 'Media not found' }, 404);
    }
    const total = headObj.size;
    const match = /^bytes=(\d+)-(\d*)$/i.exec(rangeHeader.trim());
    if (!match) {
      return new Response('Invalid Range', { status: 416, headers: { ...CORS_HEADERS, ...MEDIA_SECURITY_HEADERS } });
    }
    const start = Number(match[1]);
    const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
    if (start >= total || start > end) {
      return new Response('Range Not Satisfiable', {
        status: 416,
        headers: { ...CORS_HEADERS, ...MEDIA_SECURITY_HEADERS, 'Content-Range': `bytes */${total}` },
      });
    }
    const length = end - start + 1;
    const sliced = await env.MEDIA_BUCKET.get(key, { range: { offset: start, length } });
    if (!sliced) {
      return jsonResponse({ error: 'Media not found' }, 404);
    }
    const headers = new Headers();
    sliced.writeHttpMetadata(headers);
    if (!headers.get('Content-Type')) headers.set('Content-Type', 'video/mp4');
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
    headers.set('Content-Length', String(length));
    headers.set('Cache-Control', 'public, max-age=31536000');
    Object.entries(MEDIA_SECURITY_HEADERS).forEach(([k, v]) => headers.set(k, v));
    Object.entries(CORS_HEADERS).forEach(([k, v]) => headers.set(k, v));
    return new Response(sliced.body, { status: 206, headers });
  }

  const obj = await env.MEDIA_BUCKET.get(key);
  if (!obj) {
    return jsonResponse({ error: 'Media not found' }, 404);
  }
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  if (!headers.get('Content-Type')) {
    const inferredType = key.endsWith('.webp')
      ? 'image/webp'
      : key.endsWith('.svg')
        ? 'image/svg+xml'
        : key.endsWith('.png')
          ? 'image/png'
          : key.endsWith('.jpg') || key.endsWith('.jpeg')
            ? 'image/jpeg'
            : key.endsWith('.mp4')
              ? 'video/mp4'
              : 'application/octet-stream';
    headers.set('Content-Type', inferredType);
  }
  headers.set('Accept-Ranges', 'bytes');
  if (typeof obj.size === 'number') {
    headers.set('Content-Length', String(obj.size));
  }
  headers.set('Cache-Control', 'public, max-age=31536000');
  Object.entries(MEDIA_SECURITY_HEADERS).forEach(([k, v]) => headers.set(k, v));
  Object.entries(CORS_HEADERS).forEach(([k, v]) => headers.set(k, v));
  return new Response(obj.body, { status: 200, headers });
}
