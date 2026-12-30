/**
 * @file src/utils/storage.ts
 * @description Persistência local segura (localStorage), hashing de senha PBKDF2-HMAC-SHA256 (fbp2:) e normalização/migração de PlatformState preservando todas as coleções escolares.
 * @exports PLATFORM_STORAGE_KEY, hashPassword, hashPasswordAsync, verifyPassword, verifyPasswordAsync, preferStrongerPasswordHash, generateTeacherInviteCode, normalizePlatformState, mergeLoadedLanguageVocab, loadPlatformState, compactPlatformStateForStorage (+2)
 */
import { isMasterAdminEmail } from '../config/appConfig';
import type { LanguageCode, PlatformState, UserProfile, VocabCard } from '../types/learning';
import { migratePlatformCurriculumState } from './curriculum/migrateState';
import { DEFAULT_SCHOOL_ID, ensureSchoolsList } from './tenantEngine';

export const PLATFORM_STORAGE_KEY = 'fluentbridge_platform_v3';
export const LAST_LANGUAGE_STORAGE_KEY = 'fluentbridge_last_lang_v1';

interface StoredLanguageChoice {
  languageCode: LanguageCode;
  updatedAt: number;
}

export function saveLastPracticedLanguage(
  userKey: string,
  languageCode: LanguageCode,
  updatedAt: number = Date.now(),
): void {
  if (typeof window === 'undefined' || !window.localStorage || !languageCode) return;
  try {
    const raw = window.localStorage.getItem(LAST_LANGUAGE_STORAGE_KEY);
    const map: Record<string, StoredLanguageChoice> = raw ? JSON.parse(raw) : {};
    const entry: StoredLanguageChoice = { languageCode, updatedAt };
    const normalized = (userKey || '').trim().toLowerCase();
    if (normalized) {
      map[normalized] = entry;
    }
    map.__last__ = entry;
    window.localStorage.setItem(LAST_LANGUAGE_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota or serialization errors
  }
}

export function getLastPracticedLanguage(
  userKey?: string,
): StoredLanguageChoice | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(LAST_LANGUAGE_STORAGE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, StoredLanguageChoice>;
    const normalized = (userKey || '').trim().toLowerCase();
    const candidate = (normalized && map[normalized]) || map.__last__;
    if (
      candidate &&
      typeof candidate.languageCode === 'string' &&
      typeof candidate.updatedAt === 'number' &&
      Number.isFinite(candidate.updatedAt)
    ) {
      return candidate;
    }
    return null;
  } catch {
    return null;
  }
}

const PBKDF2_ITERATIONS = 100_000;
const PBKDF2_SALT_BYTES = 16;
const PBKDF2_KEY_BITS = 256;

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array | null {
  if (!hex || hex.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function timingSafeEqualStr(a: string, b: string): boolean {
  if (!a || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Gera hash de senha forte usando Web Crypto PBKDF2-HMAC-SHA256 com salt aleatório por senha.
 * Formato: `fbp2:<saltHex>:<hashHex>`.
 */
export async function hashPasswordAsync(raw: string): Promise<string> {
  const value = (raw ?? '').trim();
  if (!value) return '';
  if (value.startsWith('fbp2:')) return value;
  const subtle = globalThis.crypto?.subtle;
  if (!subtle || typeof globalThis.crypto?.getRandomValues !== 'function') {
    throw new Error('Web Crypto PBKDF2 unavailable in this runtime');
  }
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(PBKDF2_SALT_BYTES));
  const encoder = new TextEncoder();
  const baseKey = await subtle.importKey('raw', encoder.encode(value), 'PBKDF2', false, ['deriveBits']);
  const derived = await subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITERATIONS },
    baseKey,
    PBKDF2_KEY_BITS,
  );
  return `fbp2:${bytesToHex(salt)}:${bytesToHex(new Uint8Array(derived))}`;
}

export async function verifyPasswordAsync(input: string, stored: string): Promise<boolean> {
  const cleanStored = (stored ?? '').trim();
  const cleanInput = (input ?? '').trim();
  if (!cleanStored || !cleanInput) return false;
  if (cleanStored.startsWith('fbp2:')) {
    const [, saltHex, hashHex] = cleanStored.split(':');
    const salt = hexToBytes(saltHex || '');
    if (!salt || !hashHex) return false;
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) return false;
    const encoder = new TextEncoder();
    const baseKey = await subtle.importKey('raw', encoder.encode(cleanInput), 'PBKDF2', false, ['deriveBits']);
    const derived = await subtle.deriveBits(
      { name: 'PBKDF2', hash: 'SHA-256', salt: salt as BufferSource, iterations: PBKDF2_ITERATIONS },
      baseKey,
      PBKDF2_KEY_BITS,
    );
    return timingSafeEqualStr(bytesToHex(new Uint8Array(derived)), hashHex);
  }
  return verifyPassword(cleanInput, cleanStored);
}

/**
 * SHA-256 / HMAC / PBKDF2 síncronos em JS puro.
 *
 * Existem porque o login local (AuthScreen) verifica a senha de forma síncrona e o
 * Web Crypto (`crypto.subtle`) é apenas assíncrono: sem isto, contas cadastradas com
 * hash forte `fbp2:` nunca autenticavam localmente. Os parâmetros são exatamente os
 * mesmos de `hashPasswordAsync` (PBKDF2-HMAC-SHA256, 100 mil iterações, salt de
 * 16 bytes, chave de 256 bits), então hashes gerados por um caminho verificam no outro.
 */
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

const SHA256_INITIAL_STATE = new Uint32Array([
  0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
]);

const sha256Work = new Uint32Array(64);

function sha256CompressInto(
  state: Uint32Array,
  block: Uint8Array,
  offset: number,
  out: Uint32Array,
): Uint32Array {
  const w = sha256Work;
  for (let i = 0; i < 16; i += 1) {
    const j = offset + i * 4;
    w[i] = ((block[j] << 24) | (block[j + 1] << 16) | (block[j + 2] << 8) | block[j + 3]) >>> 0;
  }
  for (let i = 16; i < 64; i += 1) {
    const x = w[i - 15];
    const y = w[i - 2];
    const s0 = (((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3)) >>> 0;
    const s1 = (((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10)) >>> 0;
    w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
  }
  let a = state[0];
  let b = state[1];
  let c = state[2];
  let d = state[3];
  let e = state[4];
  let f = state[5];
  let g = state[6];
  let h = state[7];
  for (let i = 0; i < 64; i += 1) {
    const s1 = (((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7))) >>> 0;
    const ch = ((e & f) ^ (~e & g)) >>> 0;
    const temp1 = (h + s1 + ch + SHA256_K[i] + w[i]) >>> 0;
    const s0 = (((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10))) >>> 0;
    const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
    const temp2 = (s0 + maj) >>> 0;
    h = g;
    g = f;
    f = e;
    e = (d + temp1) >>> 0;
    d = c;
    c = b;
    b = a;
    a = (temp1 + temp2) >>> 0;
  }
  out[0] = (state[0] + a) >>> 0;
  out[1] = (state[1] + b) >>> 0;
  out[2] = (state[2] + c) >>> 0;
  out[3] = (state[3] + d) >>> 0;
  out[4] = (state[4] + e) >>> 0;
  out[5] = (state[5] + f) >>> 0;
  out[6] = (state[6] + g) >>> 0;
  out[7] = (state[7] + h) >>> 0;
  return out;
}

function sha256Compress(state: Uint32Array, block: Uint8Array, offset: number): Uint32Array {
  return sha256CompressInto(state, block, offset, new Uint32Array(8));
}

function sha256StateToBytes(state: Uint32Array): Uint8Array {
  const out = new Uint8Array(32);
  for (let i = 0; i < 8; i += 1) {
    out[i * 4] = (state[i] >>> 24) & 0xff;
    out[i * 4 + 1] = (state[i] >>> 16) & 0xff;
    out[i * 4 + 2] = (state[i] >>> 8) & 0xff;
    out[i * 4 + 3] = state[i] & 0xff;
  }
  return out;
}

/** SHA-256 de `data` continuando de um estado intermediário (prefixo de `prefixLength` bytes já comprimido). */
function sha256FromState(
  initialState: Uint32Array,
  data: Uint8Array,
  prefixLength: number,
): Uint8Array {
  const totalLength = prefixLength + data.length;
  const paddedLength = Math.ceil((data.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLength);
  padded.set(data);
  padded[data.length] = 0x80;
  const bitLength = totalLength * 8;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLength - 4, bitLength >>> 0);
  view.setUint32(paddedLength - 8, Math.floor(bitLength / 0x100000000));
  let state = initialState;
  for (let offset = 0; offset < paddedLength; offset += 64) {
    state = sha256Compress(state, padded, offset);
  }
  return sha256StateToBytes(state);
}

function sha256(data: Uint8Array): Uint8Array {
  return sha256FromState(SHA256_INITIAL_STATE, data, 0);
}

/** PBKDF2-HMAC-SHA256 síncrono, chave derivada de 32 bytes (um único bloco). */
function pbkdf2Sha256Sync(password: string, salt: Uint8Array): Uint8Array {
  let key: Uint8Array = new TextEncoder().encode(password);
  if (key.length > 64) key = sha256(key);
  const ipad = new Uint8Array(64).fill(0x36);
  const opad = new Uint8Array(64).fill(0x5c);
  for (let i = 0; i < key.length; i += 1) {
    ipad[i] ^= key[i];
    opad[i] ^= key[i];
  }
  const innerState = sha256Compress(SHA256_INITIAL_STATE, ipad, 0);
  const outerState = sha256Compress(SHA256_INITIAL_STATE, opad, 0);

  // Buffers reutilizados: 100 mil iterações sem alocação por rodada. As mensagens do
  // HMAC aqui têm no máximo 36 bytes (salt+INT) ou 32 (digest), logo após o bloco de
  // prefixo (ipad/opad, 64 bytes) sempre cabe um único bloco final com padding.
  const block = new Uint8Array(64);
  const stateOut = new Uint32Array(8);
  const digest = new Uint8Array(32);
  const hmacInto = (message: Uint8Array, out: Uint8Array): void => {
    for (const [prefixState, target] of [
      [innerState, digest],
      [outerState, out],
    ] as const) {
      const input = target === digest ? message : digest;
      block.fill(0);
      block.set(input);
      block[input.length] = 0x80;
      const bitLength = (64 + input.length) * 8;
      block[60] = (bitLength >>> 24) & 0xff;
      block[61] = (bitLength >>> 16) & 0xff;
      block[62] = (bitLength >>> 8) & 0xff;
      block[63] = bitLength & 0xff;
      sha256CompressInto(prefixState, block, 0, stateOut);
      for (let i = 0; i < 8; i += 1) {
        target[i * 4] = (stateOut[i] >>> 24) & 0xff;
        target[i * 4 + 1] = (stateOut[i] >>> 16) & 0xff;
        target[i * 4 + 2] = (stateOut[i] >>> 8) & 0xff;
        target[i * 4 + 3] = stateOut[i] & 0xff;
      }
    }
  };

  const firstMessage = new Uint8Array(salt.length + 4);
  firstMessage.set(salt);
  firstMessage[salt.length + 3] = 1; // INT32BE(1)
  let u = new Uint8Array(32);
  let next = new Uint8Array(32);
  hmacInto(firstMessage, u);
  const derived = new Uint8Array(u);
  for (let iteration = 1; iteration < PBKDF2_ITERATIONS; iteration += 1) {
    hmacInto(u, next);
    const swap = u;
    u = next;
    next = swap;
    for (let i = 0; i < derived.length; i += 1) {
      derived[i] ^= u[i];
    }
  }
  return derived;
}

function timingSafeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

/**
 * Força relativa do formato de hash armazenado. Migrações só podem subir de nível:
 * `fbp2:` (PBKDF2 com salt) > `fbk2:` (legado síncrono sem salt, só verificação de
 * hashes já existentes) > vazio/legado desconhecido.
 */
function passwordHashStrength(stored: string): number {
  const value = (stored ?? '').trim();
  if (value.startsWith('fbp2:')) return 2;
  if (value.startsWith('fbk2:')) return 1;
  return 0;
}

/**
 * Escolhe o hash a persistir após login/troca de senha sem nunca rebaixar o formato:
 * se o candidato for mais fraco que o já armazenado (ex.: PBKDF2 indisponível no
 * runtime e fallback legado), mantém o hash forte existente.
 */
export function preferStrongerPasswordHash(existing: string, candidate: string): string {
  const cleanExisting = (existing ?? '').trim();
  const cleanCandidate = (candidate ?? '').trim();
  if (!cleanCandidate) return cleanExisting;
  return passwordHashStrength(cleanCandidate) >= passwordHashStrength(cleanExisting)
    ? cleanCandidate
    : cleanExisting;
}

/**
 * Gera hash de senha forte `fbp2:` de forma síncrona (PBKDF2-HMAC-SHA256 com salt
 * aleatório por senha). Nunca gera o formato legado fraco `fbk2:` — ele só é aceito
 * na verificação de hashes antigos. Sem RNG seguro disponível, lança erro em vez de
 * rebaixar silenciosamente para um formato fraco (fail-closed).
 */
export function hashPassword(raw: string): string {
  const value = (raw ?? '').trim();
  if (!value) return '';
  if (value.startsWith('fbp2:')) return value;
  if (typeof globalThis.crypto?.getRandomValues !== 'function') {
    throw new Error('Secure random source unavailable for password hashing');
  }
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(PBKDF2_SALT_BYTES));
  return `fbp2:${bytesToHex(salt)}:${bytesToHex(pbkdf2Sha256Sync(value, salt))}`;
}

/** Verificação do formato legado `fbk2:` (sem salt). Somente leitura: nunca gera hashes novos neste formato. */
function verifyLegacyFbk2Password(input: string, stored: string): boolean {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  let h3 = 0x85ebca6b;
  let h4 = 0xc2b2ae35;
  const domain = `fluentbridge-local-k2::${input}`;
  for (let i = 0; i < domain.length; i += 1) {
    const ch = domain.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ (ch + i * 17), 0x85ebca6b);
    h3 = Math.imul(h3 ^ (ch * 31 + i), 0xc2b2ae35);
    h4 = Math.imul(h4 ^ (ch + (h1 >>> 3)), 0x27d4eb2f);
  }
  const part = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  return timingSafeEqualStr(`fbk2:${part(h1)}${part(h2)}${part(h3)}${part(h4)}`, stored);
}

export function verifyPassword(input: string, stored: string): boolean {
  const cleanStored = (stored ?? '').trim();
  const cleanInput = (input ?? '').trim();
  if (!cleanStored || !cleanInput) return false;
  if (cleanStored.startsWith('fbp2:')) {
    const parts = cleanStored.split(':');
    if (parts.length !== 3) return false;
    const salt = hexToBytes(parts[1]);
    const expected = hexToBytes(parts[2]);
    // Salt gerado tem 16 bytes e a chave derivada 32; rejeita formatos truncados/adulterados.
    if (!salt || salt.length < 8 || salt.length > 32) return false;
    if (!expected || expected.length !== PBKDF2_KEY_BITS / 8) return false;
    return timingSafeEqualBytes(pbkdf2Sha256Sync(cleanInput, salt), expected);
  }
  if (cleanStored.startsWith('fbk2:')) {
    return verifyLegacyFbk2Password(cleanInput, cleanStored);
  }
  // Bloqueia hashes legados fracos e comparações em texto plano inseguras
  return false;
}

function normalizeStoredPassword(rawPassword?: string): string {
  const trimmed = (rawPassword ?? '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('fbp2:') || trimmed.startsWith('fbk2:')) return trimmed;
  // Descarta automaticamente hashes legados fracos para forçar reautenticação segura
  if (/^fb[h]1:/i.test(trimmed)) return '';
  try {
    // Texto plano legado é migrado direto para PBKDF2 (fbp2:), nunca para fbk2:.
    return hashPassword(trimmed);
  } catch {
    // Sem RNG seguro neste runtime: descarta em vez de persistir formato fraco.
    return '';
  }
}

export function generateTeacherInviteCode(name: string, id: string, email?: string): string {
  if (email && isMasterAdminEmail(email)) return 'PROF-SILAS';
  const cleanFirst = (name || 'PROF')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 6) || 'PROF';
  const suffix = (id || '01').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(-4) || '01';
  return `PROF-${cleanFirst}-${suffix}`;
}

const LEGACY_DEMO_USER_IDS = new Set([
  'user-teacher-1',
  'user-student-mariana',
  'user-student-lucas',
  'user-student-sofia',
]);

const LEGACY_DEMO_SUB_IDS = new Set([
  'sub-demo-1',
  'sub-demo-speaking-1',
  'sub-demo-2',
]);

function syncUserVocab(
  userVocab: VocabCard[] | undefined,
  masterVocab: VocabCard[],
): VocabCard[] {
  const savedList = userVocab ?? [];
  if (masterVocab.length === 0) {
    return savedList.map((c) => ({ ...c }));
  }

  const existingMap = new Map<string, VocabCard>();
  for (const card of savedList) {
    existingMap.set(card.id, card);
  }
  const masterIdSet = new Set(masterVocab.map((m) => m.id));
  const preservedOtherCards = savedList
    .filter((c) => !masterIdSet.has(c.id))
    .map((c) => ({ ...c }));

  const hydratedMaster = masterVocab.map((masterCard) => {
    const saved = existingMap.get(masterCard.id);
    if (!saved) return { ...masterCard };
    return {
      ...masterCard,
      strength: saved.strength,
      reviewCount: saved.reviewCount,
      nextReviewAt: saved.nextReviewAt,
      intervalDays: saved.intervalDays,
      easeFactor: saved.easeFactor,
      repetitions: saved.repetitions,
      lapses: saved.lapses,
      fsrsStability: saved.fsrsStability,
      fsrsDifficulty: saved.fsrsDifficulty,
      fsrsLapses: saved.fsrsLapses,
    };
  });

  return [...preservedOtherCards, ...hydratedMaster];
}

export function normalizePlatformState(
  raw: Partial<PlatformState>,
  defaults: PlatformState,
  masterVocab: VocabCard[],
): PlatformState {
  const cleanedRawUsers = Array.isArray(raw.users)
    ? raw.users.filter(
        (u) =>
          !LEGACY_DEMO_USER_IDS.has(u.id) &&
          u.email.toLowerCase() !== 'gabriel@fluentbridge.com',
      )
    : [];

  const rawMergedUsers: UserProfile[] =
    cleanedRawUsers.length > 0
      ? cleanedRawUsers.map((u) => {
          const resolvedRole = isMasterAdminEmail(u.email) ? 'teacher' : u.role;
          const resolvedEnrollment =
            resolvedRole === 'student'
              ? u.enrollmentType ??
                (u.classId
                  ? 'class'
                  : u.assignedTeacherId
                    ? 'vip'
                    : 'independent')
              : undefined;
          return {
            ...u,
            schoolId: u.schoolId?.trim() || DEFAULT_SCHOOL_ID,
            name:
              isMasterAdminEmail(u.email) &&
              (u.name === 'Silas (Admin Mestre)' || !u.name.trim())
                ? 'Prof. Silas'
                : u.name,
            password: normalizeStoredPassword(u.password),
            isMasterAdmin: u.isMasterAdmin || isMasterAdminEmail(u.email),
            role: resolvedRole,
            teacherInviteCode:
              resolvedRole === 'teacher'
                ? (u.teacherInviteCode?.trim() || generateTeacherInviteCode(u.name, u.id, u.email))
                : u.teacherInviteCode,
            enrollmentType: resolvedEnrollment,
            ...(() => {
              const savedLang = getLastPracticedLanguage(u.email || u.id);
              const existingTs = u.activeLanguageUpdatedAt ?? 0;
              if (savedLang && savedLang.updatedAt > existingTs) {
                return {
                  activeLanguage: savedLang.languageCode,
                  activeLanguageUpdatedAt: savedLang.updatedAt,
                };
              }
              return {
                activeLanguage: u.activeLanguage ?? savedLang?.languageCode ?? 'en',
                activeLanguageUpdatedAt: u.activeLanguageUpdatedAt ?? savedLang?.updatedAt,
              };
            })(),
          dialectByLanguage: {
            en: u.accent ?? 'en-US',
            es: 'es-ES',
            fr: 'fr-FR',
            it: 'it-IT',
            de: 'de-DE',
            ru: 'ru-RU',
            ja: 'ja-JP',
            zh: 'zh-CN',
            ar: 'ar-SA',
            nl: 'nl-NL',
            af: 'af-ZA',
            sv: 'sv-SE',
            tr: 'tr-TR',
            da: 'da-DK',
            nb: 'nb-NO',
            he: 'he-IL',
            pt: 'pt-BR',
            ...(u.dialectByLanguage ?? {}),
          },
          completedTopicIds: Array.isArray(u.completedTopicIds)
            ? u.completedTopicIds
            : [],
          topicStepProgress: u.topicStepProgress ?? {},
          learnedVocabIds: Array.isArray(u.learnedVocabIds)
            ? u.learnedVocabIds
            : [],
          mistakeBank: Array.isArray(u.mistakeBank) ? u.mistakeBank : [],
          skillScores: {
            listening: u.skillScores?.listening ?? 50,
            reading: u.skillScores?.reading ?? 50,
            speaking: u.skillScores?.speaking ?? 50,
            writing: u.skillScores?.writing ?? 50,
          },
          vocab: syncUserVocab(u.vocab, masterVocab),
          issuedCertificates: Array.isArray(u.issuedCertificates)
            ? u.issuedCertificates
            : [],
          dailyQuests: {
            lessonsCompletedToday: u.dailyQuests?.lessonsCompletedToday ?? 0,
            vocabReviewedToday: u.dailyQuests?.vocabReviewedToday ?? 0,
            tutorSessionsToday: u.dailyQuests?.tutorSessionsToday ?? 0,
            claimedQuestIds: Array.isArray(u.dailyQuests?.claimedQuestIds)
              ? u.dailyQuests.claimedQuestIds
              : [],
          },
          };
        })
      : defaults.users.map((u) => ({
          ...u,
          password: normalizeStoredPassword(u.password),
          vocab: syncUserVocab(u.vocab, masterVocab),
        }));

  // Ensure Master Admin (silaswf@gmail.com) is always present even on migrated local storage
  const hasMaster = rawMergedUsers.some((u) => isMasterAdminEmail(u.email));
  const masterTemplate = defaults.users.find((u) => isMasterAdminEmail(u.email));
  const mergedUsers =
    !hasMaster && masterTemplate
      ? [
          {
            ...masterTemplate,
            password: normalizeStoredPassword(masterTemplate.password),
            vocab: syncUserVocab(masterTemplate.vocab, masterVocab),
          },
          ...rawMergedUsers,
        ]
      : rawMergedUsers;

  const cleanedSubmissions = Array.isArray(raw.submissions)
    ? raw.submissions.filter((s) => !LEGACY_DEMO_SUB_IDS.has(s.id))
    : defaults.submissions;

  const resolvedTeacherName =
    !raw.teacherName || raw.teacherName.trim() === 'Prof. Gabriel'
      ? defaults.teacherName
      : raw.teacherName;

  const resolvedSchoolName = raw.schoolName ?? defaults.schoolName;
  const resolvedSchools = ensureSchoolsList(raw.schools, resolvedSchoolName);
  const rawClasses =
    Array.isArray(raw.classes) && raw.classes.length > 0
      ? raw.classes
      : defaults.classes;

  return migratePlatformCurriculumState({
    schoolName: resolvedSchoolName,
    schools: resolvedSchools,
    teacherName: resolvedTeacherName,
    teacherAccessCode: raw.teacherAccessCode ?? defaults.teacherAccessCode,
    currentUserId:
      raw.currentUserId !== undefined ? raw.currentUserId : defaults.currentUserId,
    classes: rawClasses.map((c) => ({
      ...c,
      schoolId: c.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    users: mergedUsers.map((u) => ({
      ...u,
      schoolId: u.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    customTopics: (Array.isArray(raw.customTopics)
      ? raw.customTopics
      : defaults.customTopics
    ).map((t) => ({
      ...t,
      schoolId: t.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    submissions: cleanedSubmissions.map((s) => ({
      ...s,
      schoolId: s.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    assignments: (Array.isArray(raw.assignments)
      ? raw.assignments
      : defaults.assignments ?? []
    ).map((a) => ({
      ...a,
      schoolId: a.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    communityPosts: (Array.isArray(raw.communityPosts)
      ? raw.communityPosts
      : defaults.communityPosts ?? []
    ).map((p) => ({
      ...p,
      schoolId: p.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    liveSessions: (Array.isArray(raw.liveSessions)
      ? raw.liveSessions
      : defaults.liveSessions ?? []
    ).map((ls) => ({
      ...ls,
      schoolId: ls.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    schoolNotices: (Array.isArray(raw.schoolNotices)
      ? raw.schoolNotices
      : defaults.schoolNotices ?? []
    ).map((n) => ({
      ...n,
      schoolId: n.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    customAssessments: (Array.isArray(raw.customAssessments)
      ? raw.customAssessments
      : defaults.customAssessments ?? []
    ).map((a) => ({
      ...a,
      schoolId: a.schoolId?.trim() || DEFAULT_SCHOOL_ID,
    })),
    assessmentAttempts: Array.isArray(raw.assessmentAttempts)
      ? raw.assessmentAttempts.map((att) => ({ ...att }))
      : [...(defaults.assessmentAttempts ?? [])],
    auditLogs: Array.isArray(raw.auditLogs)
      ? raw.auditLogs.map((log) => ({ ...log }))
      : [...(defaults.auditLogs ?? [])],
    billingConfig:
      raw.billingConfig !== undefined
        ? { ...raw.billingConfig }
        : defaults.billingConfig
          ? { ...defaults.billingConfig }
          : undefined,
    deletedUserIds: Array.isArray(raw.deletedUserIds)
      ? raw.deletedUserIds
      : defaults.deletedUserIds ?? [],
    deletedClassIds: Array.isArray(raw.deletedClassIds)
      ? raw.deletedClassIds
      : defaults.deletedClassIds ?? [],
    deletedTopicIds: Array.isArray(raw.deletedTopicIds)
      ? raw.deletedTopicIds
      : defaults.deletedTopicIds ?? [],
    deletedAssignmentIds: Array.isArray(raw.deletedAssignmentIds)
      ? raw.deletedAssignmentIds
      : defaults.deletedAssignmentIds ?? [],
    deletedCommunityPostIds: Array.isArray(raw.deletedCommunityPostIds)
      ? raw.deletedCommunityPostIds
      : defaults.deletedCommunityPostIds ?? [],
    deletedLiveSessionIds: Array.isArray(raw.deletedLiveSessionIds)
      ? raw.deletedLiveSessionIds
      : defaults.deletedLiveSessionIds ?? [],
    cloudConfig: {
      ...defaults.cloudConfig,
      ...(raw.cloudConfig ?? {}),
    },
  });
}

export function mergeLoadedLanguageVocab(
  existingVocab: VocabCard[] | undefined,
  loadedLangVocab: VocabCard[],
  langCode: LanguageCode,
): VocabCard[] {
  const savedById = new Map<string, VocabCard>();
  for (const c of existingVocab ?? []) {
    savedById.set(c.id, c);
  }
  const loadedIdSet = new Set(loadedLangVocab.map((m) => m.id));
  const otherLangCards = (existingVocab ?? []).filter(
    (c) => (c.languageCode ?? 'en') !== langCode,
  );
  // AUD-P1-02: preserva flashcards customizados (voc-vid-*, etc.) do mesmo idioma
  const customLangCards = (existingVocab ?? [])
    .filter((c) => (c.languageCode ?? 'en') === langCode && !loadedIdSet.has(c.id))
    .map((c) => ({ ...c }));
  const hydratedLangCards = loadedLangVocab.map((masterCard) => {
    const saved = savedById.get(masterCard.id);
    if (!saved) return { ...masterCard };
    return {
      ...masterCard,
      strength: saved.strength,
      reviewCount: saved.reviewCount,
      nextReviewAt: saved.nextReviewAt,
      intervalDays: saved.intervalDays,
      easeFactor: saved.easeFactor,
      repetitions: saved.repetitions,
      lapses: saved.lapses,
      fsrsStability: saved.fsrsStability,
      fsrsDifficulty: saved.fsrsDifficulty,
      fsrsLapses: saved.fsrsLapses,
    };
  });
  return [...otherLangCards, ...customLangCards, ...hydratedLangCards];
}

export function loadPlatformState(
  defaults: PlatformState,
  masterVocab: VocabCard[],
): PlatformState {
  if (typeof window === 'undefined') return defaults;
  try {
    const rawText = window.localStorage.getItem(PLATFORM_STORAGE_KEY);
    if (!rawText) return normalizePlatformState(defaults, defaults, masterVocab);
    const parsed = JSON.parse(rawText) as Partial<PlatformState>;
    return normalizePlatformState(parsed, defaults, masterVocab);
  } catch {
    return normalizePlatformState(defaults, defaults, masterVocab);
  }
}

/**
 * Compacta o estado antes de gravar no localStorage / Supabase JSONB:
 * remove cards de vocabulário ainda intocados (reviewCount === 0, weak, sem nextReviewAt),
 * pois o catálogo completo (~2.900+ cards) é reidratado automaticamente em normalizePlatformState.
 */
export function compactPlatformStateForStorage(
  state: PlatformState,
): PlatformState {
  return {
    ...state,
    users: state.users.map((u) => ({
      ...u,
      vocab: (u.vocab ?? []).filter(
        (c) =>
          c.reviewCount > 0 ||
          c.strength !== 'weak' ||
          Boolean(c.nextReviewAt) ||
          (c.repetitions ?? 0) > 0 ||
          (c.lapses ?? 0) > 0,
      ),
      mistakeBank: (u.mistakeBank ?? []).slice(0, 150),
    })),
  };
}

export function savePlatformState(state: PlatformState): void {
  if (typeof window === 'undefined') return;
  try {
    const compacted = compactPlatformStateForStorage(state);
    window.localStorage.setItem(PLATFORM_STORAGE_KEY, JSON.stringify(compacted));
  } catch (err) {
    // AUD-P2-08: evita perda silenciosa em QuotaExceededError — notifica UI via evento
    const isQuota =
      err instanceof Error &&
      (err.name === 'QuotaExceededError' || /quota/i.test(err.message));
    if (isQuota && typeof window.dispatchEvent === 'function' && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('fb:storage-quota-exceeded'));
    }
  }
}

export function clearPlatformState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PLATFORM_STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
