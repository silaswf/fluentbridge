/**
 * @file src/utils/certificateVerification.ts
 * @description Cálculo determinístico de hash SHA-256, geração de URL de verificação e registro/consulta pública de certificados (Worker + fallback localStorage).
 * @exports computeCertificateSha256, buildCertificateVerifyUrl, registerCertificateVerification, verifyCertificateOnline, VerifiedCertificatePayload, CertificateVerificationResult
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { fetchWorkerWithAuth } from './workerApiClient';
import type { CertificateRecord, UserProfile } from '../types/learning';

export const CERT_REGISTRY_STORAGE_KEY = 'fluentbridge_cert_registry_v1';

export interface VerifiedCertificatePayload {
  verificationCode: string;
  sha256Hash: string;
  studentName: string;
  level: string;
  languageCode: string;
  issuedAt: string;
  issuedBy: string;
  schoolName: string;
  avgScore: number;
  totalHours: number;
}

export interface CertificateVerificationResult {
  valid: boolean;
  source: 'worker' | 'local' | 'none';
  certificate?: VerifiedCertificatePayload;
  error?: string;
}

function buildCanonicalString(
  cert: Pick<
    CertificateRecord,
    'verificationCode' | 'studentName' | 'level' | 'issuedAt' | 'issuedBy' | 'avgScore'
  > & { languageCode?: string; totalHours?: number },
): string {
  return [
    cert.verificationCode.trim(),
    cert.studentName.trim(),
    cert.level,
    cert.languageCode ?? 'en',
    cert.issuedAt,
    cert.issuedBy.trim(),
    String(cert.avgScore),
    String(cert.totalHours ?? 0),
  ].join('|');
}

function deterministicHexFallback(input: string): string {
  const seeds = [
    0x811c9dc5, 0x9e3779b9, 0x85ebca6b, 0xc2b2ae35,
    0x27d4eb2f, 0x165667b1, 0x94d049bb, 0xbf58476d,
  ];
  const out = [...seeds];
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    for (let s = 0; s < out.length; s += 1) {
      out[s] = Math.imul(out[s] ^ (ch + i + s * 31), 0x01000193) >>> 0;
    }
  }
  return out.map((n) => n.toString(16).padStart(8, '0')).join('');
}

export async function computeCertificateSha256(
  cert: Pick<
    CertificateRecord,
    'verificationCode' | 'studentName' | 'level' | 'issuedAt' | 'issuedBy' | 'avgScore'
  > & { languageCode?: string; totalHours?: number },
): Promise<string> {
  const canonical = buildCanonicalString(cert);
  try {
    if (typeof globalThis !== 'undefined' && globalThis.crypto?.subtle && typeof TextEncoder !== 'undefined') {
      const encoded = new TextEncoder().encode(canonical);
      const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
      const bytes = Array.from(new Uint8Array(digest));
      return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    // Fallback síncrono determinístico quando SubtleCrypto não estiver disponível
  }
  return deterministicHexFallback(canonical);
}

export function buildCertificateVerifyUrl(codeOrHash: string, baseUrl?: string): string {
  const origin =
    baseUrl?.replace(/\/+$/, '') ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://fluentbridge.app');
  return `${origin}/verificar?cert=${encodeURIComponent(codeOrHash.trim())}`;
}

function readLocalRegistry(): VerifiedCertificatePayload[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(CERT_REGISTRY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalRegistry(entries: VerifiedCertificatePayload[]): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(CERT_REGISTRY_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export async function registerCertificateVerification(
  cert: CertificateRecord,
  schoolName = 'FluentBridge',
): Promise<{ verificationCode: string; sha256Hash: string; verifyUrl: string }> {
  const sha256Hash = cert.sha256Hash || (await computeCertificateSha256(cert));
  const verifyUrl = cert.verifyUrl || buildCertificateVerifyUrl(cert.verificationCode);

  const payload: VerifiedCertificatePayload = {
    verificationCode: cert.verificationCode,
    sha256Hash,
    studentName: cert.studentName,
    level: cert.level,
    languageCode: cert.languageCode ?? 'en',
    issuedAt: cert.issuedAt,
    issuedBy: cert.issuedBy,
    schoolName,
    avgScore: cert.avgScore,
    totalHours: cert.totalHours,
  };

  const existing = readLocalRegistry().filter(
    (item) => item.verificationCode.toLowerCase() !== cert.verificationCode.toLowerCase(),
  );
  writeLocalRegistry([payload, ...existing]);

  if (typeof fetch !== 'undefined' && DEFAULT_BACKEND_API_URL) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      await fetchWorkerWithAuth(`${DEFAULT_BACKEND_API_URL}/api/certificates/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timer);
    } catch {
      // Best-effort sync with Worker; local registry already saved
    }
  }

  return {
    verificationCode: cert.verificationCode,
    sha256Hash,
    verifyUrl,
  };
}

export async function verifyCertificateOnline(
  codeOrHash: string,
  localUsers: UserProfile[] = [],
): Promise<CertificateVerificationResult> {
  const query = codeOrHash.trim();
  if (!query) {
    return { valid: false, source: 'none', error: 'Informe um código ou hash SHA-256.' };
  }

  if (typeof fetch !== 'undefined' && DEFAULT_BACKEND_API_URL) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(
        `${DEFAULT_BACKEND_API_URL}/api/certificates/verify?cert=${encodeURIComponent(query)}`,
        { signal: controller.signal },
      );
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (data?.valid && data?.certificate) {
          return {
            valid: true,
            source: 'worker',
            certificate: data.certificate as VerifiedCertificatePayload,
          };
        }
      }
    } catch {
      // Offline or Worker unreachable; fallback to local registry
    }
  }

  const normalized = query.toLowerCase();
  const localRegistry = readLocalRegistry();
  const registryHit = localRegistry.find(
    (entry) =>
      entry.verificationCode.toLowerCase() === normalized ||
      entry.sha256Hash.toLowerCase() === normalized,
  );
  if (registryHit) {
    return { valid: true, source: 'local', certificate: registryHit };
  }

  for (const user of localUsers) {
    for (const cert of user.issuedCertificates ?? []) {
      const hash = cert.sha256Hash || (await computeCertificateSha256(cert));
      if (
        cert.verificationCode.toLowerCase() === normalized ||
        hash.toLowerCase() === normalized
      ) {
        return {
          valid: true,
          source: 'local',
          certificate: {
            verificationCode: cert.verificationCode,
            sha256Hash: hash,
            studentName: cert.studentName,
            level: cert.level,
            languageCode: cert.languageCode ?? 'en',
            issuedAt: cert.issuedAt,
            issuedBy: cert.issuedBy,
            schoolName: cert.schoolId ?? 'FluentBridge',
            avgScore: cert.avgScore,
            totalHours: cert.totalHours,
          },
        };
      }
    }
  }

  return { valid: false, source: 'local' };
}
