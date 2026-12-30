/**
 * @file cloudflare-worker/routes/push.js
 * @description Rotas de Web Push VAPID (RFC 8292): exposição da chave pública, inscrição/remoção de dispositivos, envio com assinatura ECDSA P-256, deduplicação e lembretes via Cron.
 * @exports handlePushRequest, dispatchDueLiveReminders
 */
import { isAdminAuth, requireAuthenticated, verifySupabaseJwt } from '../lib/auth.js';
import { CORS_HEADERS, jsonResponse } from '../lib/http.js';

const R2_SUBS_KEY = 'push/subscriptions.json';
const R2_DEDUPE_KEY = 'push/dedupe.json';
const DEDUPE_TTL_MS = 24 * 60 * 60 * 1000;

const memorySubscriptions = new Map();
const memoryDedupe = new Map();

const PUSH_CORS_HEADERS = {
  ...CORS_HEADERS,
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
};

function base64UrlEncode(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let binary = '';
  for (let i = 0; i < arr.length; i += 1) {
    binary += String.fromCharCode(arr[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlDecode(str) {
  const padded = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const b64 = padded + '='.repeat(padLen);
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function textToBase64Url(text) {
  return base64UrlEncode(new TextEncoder().encode(text));
}

async function importVapidPrivateKey(vapidPublicKey, vapidPrivateKey) {
  const rawPriv = String(vapidPrivateKey || '').trim();
  if (rawPriv.startsWith('{')) {
    const jwk = JSON.parse(rawPriv);
    return crypto.subtle.importKey(
      'jwk',
      jwk,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['sign'],
    );
  }

  const pubBytes = base64UrlDecode(String(vapidPublicKey || '').trim());
  if (pubBytes.length !== 65 || pubBytes[0] !== 0x04) {
    throw new Error('Invalid VAPID public key format (expected 65-byte uncompressed P-256 point)');
  }
  const x = base64UrlEncode(pubBytes.slice(1, 33));
  const y = base64UrlEncode(pubBytes.slice(33, 65));
  const d = base64UrlEncode(base64UrlDecode(rawPriv));

  return crypto.subtle.importKey(
    'jwk',
    {
      kty: 'EC',
      crv: 'P-256',
      x,
      y,
      d,
      ext: true,
    },
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign'],
  );
}

function isPrivateHostname(hostname) {
  const host = String(hostname || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (host === 'localhost' || host.endsWith('.localhost') || host === 'metadata.google.internal') return true;
  if (host === '::1' || host === '0.0.0.0' || host === '::') return true;
  const ipv4 = host.split('.').map((part) => Number(part));
  if (ipv4.length === 4 && ipv4.every((part) => Number.isInteger(part) && part >= 0 && part <= 255)) {
    const [a, b] = ipv4;
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 100 && b >= 64 && b <= 127)
    );
  }
  return false;
}

const ALLOWED_PUSH_HOST_PATTERNS = [
  /^fcm\.googleapis\.com$/i,
  /^android\.googleapis\.com$/i,
  /^updates\.push\.services\.mozilla\.com$/i,
  /\.push\.services\.mozilla\.com$/i,
  /\.notify\.windows\.com$/i,
  /^web\.push\.apple\.com$/i,
  /\.push\.apple\.com$/i,
];

function isAllowedPushHost(hostname) {
  const host = String(hostname || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
  return ALLOWED_PUSH_HOST_PATTERNS.some((re) => re.test(host));
}

function isSafePushEndpoint(endpoint) {
  if (typeof endpoint !== 'string' || endpoint.length < 1 || endpoint.length > 2048) return false;
  try {
    const parsed = new URL(endpoint);
    return (
      parsed.protocol === 'https:' &&
      !isPrivateHostname(parsed.hostname) &&
      isAllowedPushHost(parsed.hostname)
    );
  } catch {
    return false;
  }
}

function isSafePayloadUrl(url) {
  if (url === undefined || url === null || url === '') return true;
  if (typeof url !== 'string' || url.length > 2048) return false;
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

function invalidPayload(message) {
  return jsonResponse({ ok: false, error: message }, 400, PUSH_CORS_HEADERS);
}

function validatePushPayloadFields(body) {
  if (body?.title !== undefined && (typeof body.title !== 'string' || body.title.length > 120)) {
    return invalidPayload('Invalid push title');
  }
  if (body?.body !== undefined && (typeof body.body !== 'string' || body.body.length > 500)) {
    return invalidPayload('Invalid push body');
  }
  if (!isSafePayloadUrl(body?.url)) return invalidPayload('Invalid push url');
  if (body?.dedupeKey !== undefined && (typeof body.dedupeKey !== 'string' || body.dedupeKey.length > 256)) {
    return invalidPayload('Invalid dedupeKey');
  }
  if (body?.userId !== undefined && (typeof body.userId !== 'string' || body.userId.length > 128)) {
    return invalidPayload('Invalid userId');
  }
  return null;
}

function ownsSubscription(record, auth) {
  if (!record) return false;
  const userId = String(auth?.userId || '').trim();
  const email = String(auth?.email || '').trim().toLowerCase();
  if (userId && String(record?.userId || '').trim() === userId) return true;
  if (!record?.userId && email && String(record?.email || '').trim().toLowerCase() === email) return true;
  return false;
}

async function createVapidJwt(endpoint, env) {
  const vapidPublicKey = String(env?.VAPID_PUBLIC_KEY || '').trim();
  const vapidPrivateKey = String(env?.VAPID_PRIVATE_KEY || '').trim();
  if (!vapidPublicKey || !vapidPrivateKey) {
    throw new Error('VAPID keys are not configured');
  }

  const origin = new URL(endpoint).origin;
  const subject = String(env?.VAPID_SUBJECT || 'mailto:suporte@fluentbridge.app').trim();
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;

  const headerB64 = textToBase64Url(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const payloadB64 = textToBase64Url(JSON.stringify({ aud: origin, exp, sub: subject }));
  const unsignedToken = `${headerB64}.${payloadB64}`;

  const key = await importVapidPrivateKey(vapidPublicKey, vapidPrivateKey);
  const sigBuffer = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    key,
    new TextEncoder().encode(unsignedToken),
  );
  const sigB64 = base64UrlEncode(new Uint8Array(sigBuffer));
  return {
    jwt: `${unsignedToken}.${sigB64}`,
    publicKey: vapidPublicKey,
  };
}

async function readSubscriptions(env) {
  const map = new Map(memorySubscriptions);
  const bucket = env?.MEDIA_BUCKET;
  if (!bucket) return map;
  try {
    const obj = await bucket.get(R2_SUBS_KEY);
    if (obj) {
      const parsed = await obj.json();
      const list = Array.isArray(parsed?.subscriptions) ? parsed.subscriptions : [];
      for (const item of list) {
        if (item?.subscription?.endpoint) {
          map.set(item.subscription.endpoint, item);
        }
      }
    }
  } catch {
    // Fallback to in-memory map
  }
  return map;
}

async function writeSubscriptions(env, map) {
  memorySubscriptions.clear();
  for (const [k, v] of map.entries()) {
    memorySubscriptions.set(k, v);
  }
  const bucket = env?.MEDIA_BUCKET;
  if (!bucket) return;
  try {
    await bucket.put(
      R2_SUBS_KEY,
      JSON.stringify({
        updatedAt: new Date().toISOString(),
        subscriptions: Array.from(map.values()),
      }),
      { httpMetadata: { contentType: 'application/json; charset=utf-8' } },
    );
  } catch {
    // Keep memory copy if R2 write fails
  }
}

async function hasDedupeKey(env, dedupeKey) {
  if (!dedupeKey) return false;
  const now = Date.now();
  const memTs = memoryDedupe.get(dedupeKey);
  if (memTs && now - memTs < DEDUPE_TTL_MS) return true;

  const bucket = env?.MEDIA_BUCKET;
  if (!bucket) return false;
  try {
    const obj = await bucket.get(R2_DEDUPE_KEY);
    if (obj) {
      const parsed = await obj.json();
      const entries = parsed?.entries && typeof parsed.entries === 'object' ? parsed.entries : {};
      const ts = Number(entries[dedupeKey] || 0);
      if (ts && now - ts < DEDUPE_TTL_MS) {
        memoryDedupe.set(dedupeKey, ts);
        return true;
      }
    }
  } catch {
    // Ignore R2 dedupe read failures
  }
  return false;
}

async function markDedupeKey(env, dedupeKey) {
  if (!dedupeKey) return;
  const now = Date.now();
  memoryDedupe.set(dedupeKey, now);

  const bucket = env?.MEDIA_BUCKET;
  if (!bucket) return;
  try {
    let entries = {};
    const obj = await bucket.get(R2_DEDUPE_KEY);
    if (obj) {
      const parsed = await obj.json();
      if (parsed?.entries && typeof parsed.entries === 'object') {
        entries = parsed.entries;
      }
    }
    for (const [k, ts] of Object.entries(entries)) {
      if (now - Number(ts) >= DEDUPE_TTL_MS) {
        delete entries[k];
      }
    }
    entries[dedupeKey] = now;
    await bucket.put(R2_DEDUPE_KEY, JSON.stringify({ entries }), {
      httpMetadata: { contentType: 'application/json; charset=utf-8' },
    });
  } catch {
    // Ignore R2 dedupe write failures
  }
}

async function sendToSubscription(record, env) {
  const endpoint = record?.subscription?.endpoint;
  if (!endpoint) return { ok: false, status: 400, expired: false };

  const { jwt, publicKey } = await createVapidJwt(endpoint, env);
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `vapid t=${jwt}, k=${publicKey}`,
      TTL: '86400',
    },
    signal: AbortSignal.timeout(5000),
  });

  if (res.status === 404 || res.status === 410) {
    return { ok: false, status: res.status, expired: true };
  }
  return { ok: res.ok, status: res.status, expired: false };
}

export async function dispatchDueLiveReminders(env) {
  const subs = await readSubscriptions(env);
  if (subs.size === 0 || !env?.VAPID_PRIVATE_KEY || !env?.VAPID_PUBLIC_KEY) {
    return { ok: true, checked: subs.size, sent: 0 };
  }

  const now = Date.now();
  let sent = 0;
  let dirty = false;

  for (const [endpoint, record] of subs.entries()) {
    const dueAt = Number(record?.nextReminderAt || 0);
    if (!dueAt || dueAt > now) continue;

    const kind = record?.reminderKind === 'srs_review' ? 'srs_review' : 'live';
    const dedupeKey = `${kind}-reminder:${endpoint}:${Math.floor(dueAt / 60000)}`;
    if (await hasDedupeKey(env, dedupeKey)) continue;

    try {
      const result = await sendToSubscription(record, env);
      if (result.expired) {
        subs.delete(endpoint);
        dirty = true;
      } else if (result.ok) {
        sent += 1;
        await markDedupeKey(env, dedupeKey);
        record.nextReminderAt = null;
        dirty = true;
      }
    } catch {
      // Ignore individual push delivery failures in cron loop
    }
  }

  if (dirty) {
    await writeSubscriptions(env, subs);
  }

  return { ok: true, checked: subs.size, sent };
}

export async function handlePushRequest(request, env, deps = {}) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: PUSH_CORS_HEADERS });
  }

  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, '');

  if (pathname === '/api/push/vapid-public-key') {
    if (request.method !== 'GET') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, PUSH_CORS_HEADERS);
    }
    const publicKey = String(env?.VAPID_PUBLIC_KEY || '').trim();
    if (!publicKey) {
      return jsonResponse({ ok: false, error: 'VAPID public key not configured' }, 503, PUSH_CORS_HEADERS);
    }
    return jsonResponse({ ok: true, publicKey }, 200, PUSH_CORS_HEADERS);
  }

  if (pathname === '/api/push/subscribe') {
    const verifyFn = typeof deps?.verifySupabaseJwt === 'function' ? deps.verifySupabaseJwt : verifySupabaseJwt;
    const authCheck = await requireAuthenticated(request, env, verifyFn);
    if (!authCheck.ok) return authCheck.response;
    const auth = authCheck.auth;
    const admin = isAdminAuth(auth, env);

    if (request.method === 'POST') {
      let body;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400, PUSH_CORS_HEADERS);
      }
      const payloadError = validatePushPayloadFields(body);
      if (payloadError) return payloadError;

      const subscription = body?.subscription;
      if (!subscription || typeof subscription !== 'object' || Array.isArray(subscription)) {
        return invalidPayload('Valid PushSubscription is required');
      }
      const endpoint = String(subscription?.endpoint || '').trim();
      if (!isSafePushEndpoint(endpoint)) {
        return invalidPayload('Valid HTTPS push endpoint is required');
      }
      const nextReminderAt = body?.nextReminderAt === undefined ? null : Number(body.nextReminderAt);
      if (nextReminderAt !== null && !Number.isFinite(nextReminderAt)) return invalidPayload('Invalid nextReminderAt');
      const rawKind = body?.reminderKind === undefined ? 'live' : String(body.reminderKind).trim();
      if (rawKind !== 'live' && rawKind !== 'srs_review') {
        return invalidPayload('Invalid reminderKind');
      }
      if (body?.reminderTitle !== undefined && (typeof body.reminderTitle !== 'string' || body.reminderTitle.length > 120)) {
        return invalidPayload('Invalid reminderTitle');
      }
      if (body?.reminderBody !== undefined && (typeof body.reminderBody !== 'string' || body.reminderBody.length > 500)) {
        return invalidPayload('Invalid reminderBody');
      }

      const subs = await readSubscriptions(env);
      const existing = subs.get(endpoint);
      if (existing && !admin && !ownsSubscription(existing, auth)) {
        return jsonResponse({ ok: false, error: 'Subscription belongs to another user' }, 403, PUSH_CORS_HEADERS);
      }
      subs.set(endpoint, {
        subscription,
        // Never trust client-supplied ownership metadata.
        userId: auth.userId || null,
        email: auth.email || null,
        nextReminderAt,
        reminderKind: rawKind,
        reminderTitle: body?.reminderTitle ? String(body.reminderTitle).trim() : null,
        reminderBody: body?.reminderBody ? String(body.reminderBody).trim() : null,
        updatedAt: new Date().toISOString(),
      });
      await writeSubscriptions(env, subs);
      return jsonResponse({ ok: true, endpoint }, 200, PUSH_CORS_HEADERS);
    }

    if (request.method === 'DELETE') {
      let endpoint = String(url.searchParams.get('endpoint') || '').trim();
      if (!endpoint) {
        try {
          const body = await request.json();
          endpoint = String(body?.endpoint || '').trim();
        } catch {
          // Ignore empty body
        }
      }
      if (!endpoint || endpoint.length > 2048) return invalidPayload('Endpoint is required');
      const subs = await readSubscriptions(env);
      const existing = subs.get(endpoint);
      if (existing && !admin && !ownsSubscription(existing, auth)) {
        return jsonResponse({ ok: false, error: 'Subscription belongs to another user' }, 403, PUSH_CORS_HEADERS);
      }
      const removed = subs.delete(endpoint);
      if (removed) await writeSubscriptions(env, subs);
      return jsonResponse({ ok: true, removed }, 200, PUSH_CORS_HEADERS);
    }

    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, PUSH_CORS_HEADERS);
  }

  if (pathname === '/api/push/send') {
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, PUSH_CORS_HEADERS);
    }
    const verifyFn = typeof deps?.verifySupabaseJwt === 'function' ? deps.verifySupabaseJwt : verifySupabaseJwt;
    const authCheck = await requireAuthenticated(request, env, verifyFn);
    if (!authCheck.ok) return authCheck.response;
    const auth = authCheck.auth;
    const admin = isAdminAuth(auth, env);

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400, PUSH_CORS_HEADERS);
    }
    const payloadError = validatePushPayloadFields(body);
    if (payloadError) return payloadError;

    const rawDedupeKey = body?.dedupeKey ? String(body.dedupeKey).trim() : '';
    const actorId = String(auth.userId || auth.email || '').trim();
    const dedupeKey = rawDedupeKey && !admin ? `${actorId}:${rawDedupeKey}` : rawDedupeKey;
    if (dedupeKey && (await hasDedupeKey(env, dedupeKey))) {
      return jsonResponse({ ok: true, deduplicated: true, sent: 0 }, 200, PUSH_CORS_HEADERS);
    }

    if (!env?.VAPID_PRIVATE_KEY || !env?.VAPID_PUBLIC_KEY) {
      return jsonResponse({ ok: false, error: 'VAPID keys not configured on Worker' }, 503, PUSH_CORS_HEADERS);
    }

    const subs = await readSubscriptions(env);
    const targetEndpoint = body?.endpoint ? String(body.endpoint).trim() : '';
    const requestedTargetUserId = body?.userId ? String(body.userId).trim() : '';
    if (targetEndpoint && targetEndpoint.length > 2048) return invalidPayload('Invalid endpoint');
    if (!admin && requestedTargetUserId && requestedTargetUserId !== String(auth.userId || '').trim()) {
      return jsonResponse({ ok: false, error: 'Cannot target another user' }, 403, PUSH_CORS_HEADERS);
    }
    if (!admin && targetEndpoint) {
      const targetRecord = subs.get(targetEndpoint);
      if (targetRecord && !ownsSubscription(targetRecord, auth)) {
        return jsonResponse({ ok: false, error: 'Cannot target another user' }, 403, PUSH_CORS_HEADERS);
      }
    }

    const targets = [];
    for (const [endpoint, record] of subs.entries()) {
      if (targetEndpoint && endpoint !== targetEndpoint) continue;
      if (!admin && !ownsSubscription(record, auth)) continue;
      if (requestedTargetUserId) {
        if (admin) {
          if (record?.userId !== requestedTargetUserId) continue;
        } else if (String(record?.userId || '').trim() !== String(auth.userId || '').trim()) {
          continue;
        }
      }
      targets.push(record);
    }

    let sent = 0;
    let dirty = false;
    for (const record of targets) {
      try {
        const result = await sendToSubscription(record, env);
        if (result.expired) {
          subs.delete(record.subscription.endpoint);
          dirty = true;
        } else if (result.ok) {
          sent += 1;
        }
      } catch {
        // Ignore individual delivery failure
      }
    }

    if (dirty) await writeSubscriptions(env, subs);
    if (dedupeKey && sent > 0) await markDedupeKey(env, dedupeKey);

    return jsonResponse({ ok: true, sent, totalTargets: targets.length }, 200, PUSH_CORS_HEADERS);
  }

  return jsonResponse({ ok: false, error: 'Push route not found' }, 404, PUSH_CORS_HEADERS);
}
