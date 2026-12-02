// @vitest-environment jsdom
/**
 * @file src/utils/__tests__/v17Cycle4Final.test.ts
 * @description Testes unitários da v17.0.0: persistência do último idioma, CRDT Vector Clock/LWW (#82), compressão áudio (#83), Background Fetch Wi-Fi (#85), SSO (#74), LTI 1.3 (#75), Faturamento B2B opcional (#77), Certificados QR+SHA-256 (#86), Moderação IA (#87) e Liga Nacional Opt-In (#88).
 * @exports
 */
import { describe, expect, it } from 'vitest';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { CertificateRecord, SchoolTenant, UserProfile } from '../../types/learning';
import { moderateForumContentLocal } from '../aiModerationEngine';
import { getPreferredAudioRecordingMimeType } from '../audioDb';
import {
  buildCertificateVerifyUrl,
  computeCertificateSha256,
} from '../certificateVerification';
import { mergePlatformStates } from '../cloudSync/stateMerge';
import {
  compareVectorClocks,
  incrementVectorClock,
  mergeLwwElementSet,
  mergeLwwScalar,
  mergeVectorClocks,
} from '../crdtSyncEngine';
import { buildLtiToolConfiguration, parseLtiLaunchFromUrl } from '../ltiEngine';
import { buildNationalLeagueStandings } from '../nationalLeagueEngine';
import {
  detectNetworkMeteredState,
  downloadCefrPackInBackground,
} from '../offlineUnitPack';
import { buildQrCodeSvg } from '../qrCodeSvg';
import {
  calculateSchoolMonthlyInvoice,
  DEFAULT_SCHOOL_BILLING_AUTOMATION,
  evaluateInvoiceDelinquency,
  generateDelinquencyReminderEmail,
} from '../schoolBillingAutomation';
import {
  buildSchoolSsoAuthUrl,
  doesEmailMatchSchoolSso,
  validateSsoConfig,
} from '../ssoEnterpriseEngine';
import {
  getLastPracticedLanguage,
  normalizePlatformState,
  saveLastPracticedLanguage,
} from '../storage';

function makeUser(overrides: Partial<UserProfile> = {}): UserProfile {
  return {
    ...DEFAULT_PLATFORM_STATE.users[0],
    id: 'user-test-1',
    name: 'Aluno Teste',
    email: 'aluno@escola.edu.br',
    role: 'student',
    activeLanguage: 'en',
    ...overrides,
  };
}

function makeSchool(overrides: Partial<SchoolTenant> = {}): SchoolTenant {
  return {
    id: 'school-1',
    slug: 'escola-alpha',
    name: 'Escola Alpha',
    inviteCode: 'ALPHA-01',
    status: 'active',
    createdAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

describe('v17.0.0 — Persistência do último idioma & CRDT (#82)', () => {
  it('preserva activeLanguage local mais recente sobre remoto desatualizado ("pt")', () => {
    const localUser = makeUser({
      activeLanguage: 'en',
      activeLanguageUpdatedAt: 2_000_000,
    });
    const remoteUser = makeUser({
      activeLanguage: 'pt',
      activeLanguageUpdatedAt: 1_000_000,
    });

    const merged = mergePlatformStates(
      { ...DEFAULT_PLATFORM_STATE, users: [localUser] },
      { ...DEFAULT_PLATFORM_STATE, users: [remoteUser] },
      'remote',
    );

    const user = merged.users.find((u) => u.id === 'user-test-1');
    expect(user?.activeLanguage).toBe('en');
    expect(user?.activeLanguageUpdatedAt).toBe(2_000_000);
  });

  it('salva e hidrata último idioma praticado em normalizePlatformState', () => {
    saveLastPracticedLanguage('silas@teste.com', 'ja', 9_999_999);
    const saved = getLastPracticedLanguage('silas@teste.com');
    expect(saved?.languageCode).toBe('ja');

    const normalized = normalizePlatformState(
      {
        users: [
          makeUser({
            id: 'u-silas',
            email: 'silas@teste.com',
            activeLanguage: 'pt',
            activeLanguageUpdatedAt: 1_000,
          }),
        ],
      },
      DEFAULT_PLATFORM_STATE,
      [],
    );
    expect(normalized.users.find((u) => u.id === 'u-silas')?.activeLanguage).toBe('ja');
  });

  it('incrementa, compara e mescla Vector Clocks e LWW-Element-Set', () => {
    const c1 = incrementVectorClock({}, 'dev-a');
    const c2 = incrementVectorClock(c1, 'dev-b');
    expect(compareVectorClocks(c2, c1)).toBe('ahead');
    expect(compareVectorClocks(c1, c2)).toBe('behind');
    expect(mergeVectorClocks({ a: 2, b: 1 }, { a: 1, b: 3 })).toEqual({ a: 2, b: 3 });

    const lww = mergeLwwScalar('fr', 500, 'es', 300, 'remote');
    expect(lww.value).toBe('fr');

    const set = mergeLwwElementSet(['u1', 'u2'], ['u2', 'u3'], { u1: 100 });
    expect(set).toEqual(['u2', 'u3']);
  });
});

describe('v17.0.0 — Fase 16 Performance & Offline (#83, #85)', () => {
  it('retorna MIME preferido para gravação de áudio (#83)', () => {
    const mime = getPreferredAudioRecordingMimeType();
    expect(typeof mime).toBe('string');
    expect(mime.length).toBeGreaterThan(0);
  });

  it('detecta estado de rede e respeita bloqueio wifiOnly quando simulado (#85)', async () => {
    const net = detectNetworkMeteredState();
    expect(typeof net.isWifiLikely).toBe('boolean');

    const res = await downloadCefrPackInBackground({
      languageCode: 'en',
      level: 'A1',
      topics: [],
      wifiOnly: true,
    });
    expect(res.ok).toBe(true);
    expect(res.count).toBe(0);
  });
});

describe('v17.0.0 — Fase 17 Enterprise B2B (#74, #75, #77)', () => {
  it('valida domínio e gera URL SSO Google Workspace / Microsoft Entra (#74)', () => {
    const validation = validateSsoConfig({
      enabled: true,
      provider: 'google-workspace',
      allowedDomains: ['Escola.Edu.BR'],
    });
    expect(validation.valid).toBe(true);

    const school = makeSchool({
      ssoConfig: {
        enabled: true,
        provider: 'google-workspace',
        allowedDomains: ['escola.edu.br'],
      },
    });
    expect(doesEmailMatchSchoolSso('ana@escola.edu.br', school)).toBe(true);
    expect(doesEmailMatchSchoolSso('ana@gmail.com', school)).toBe(false);

    const url = buildSchoolSsoAuthUrl(
      school,
      'https://demo.supabase.co',
      'https://fluentbridge.pages.dev/',
    );
    expect(url).toContain('provider=google');
    expect(url).toContain('hd=escola.edu.br');
  });

  it('gera configuração LTI 1.3 e parseia launch params (#75)', () => {
    const school = makeSchool();
    const cfg = buildLtiToolConfiguration(
      school,
      'https://fluentbridge-api.silaswf.workers.dev',
      'https://fluentbridge.pages.dev',
    );
    expect(cfg.public_jwk_url).toContain('/api/lti/jwks');
    expect(cfg.target_link_uri).toContain('fluentbridge.pages.dev');

    const parsed = parseLtiLaunchFromUrl(
      '?lti_launch=1&lti_school=school-1&lti_course=EN-B1&lti_user=joao@escola.edu.br',
    );
    expect(parsed?.schoolId).toBe('school-1');
    expect(parsed?.courseId).toBe('EN-B1');
  });

  it('mantém faturamento B2B desativado por padrão e calcula fatura/inadimplência (#77)', () => {
    expect(DEFAULT_SCHOOL_BILLING_AUTOMATION.enabled).toBe(false);
    const school = makeSchool({
      billingAutomation: {
        ...DEFAULT_SCHOOL_BILLING_AUTOMATION,
        enabled: true,
        pricePerSeatBrl: 30,
      },
    });
    const invoice = calculateSchoolMonthlyInvoice(school, 25, '2026-12');
    expect(invoice.amountBrl).toBe(750);

    const delinquency = evaluateInvoiceDelinquency(
      { ...invoice, dueDate: '2026-11-01', status: 'overdue' },
      5,
      '2026-12-01',
    );
    expect(delinquency.isOverdue).toBe(true);
    expect(delinquency.daysPastDue).toBeGreaterThan(20);

    const email = generateDelinquencyReminderEmail(school, invoice);
    expect(email.subject).toContain('Escola Alpha');
  });
});

describe('v17.0.0 — Fase 17 Credenciais (#86), Moderação IA (#87) & Liga Nacional (#88)', () => {
  it('gera SHA-256, URL /verificar e SVG QR Code para certificado (#86)', async () => {
    const cert: CertificateRecord = {
      id: 'c1',
      languageCode: 'en',
      level: 'B2',
      studentId: 's1',
      studentName: 'Maria Silva',
      issuedAt: '2026-12-01',
      verificationCode: 'FB-B2-7777',
      issuedBy: 'Prof. Silas',
      avgScore: 92,
      totalHours: 24,
      skillScores: { listening: 90, reading: 94, speaking: 91, writing: 93 },
    };
    const hash = await computeCertificateSha256(cert);
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    const url = buildCertificateVerifyUrl(cert.verificationCode, 'https://fluentbridge.pages.dev');
    expect(url).toBe('https://fluentbridge.pages.dev/verificar?cert=FB-B2-7777');
    const svg = buildQrCodeSvg(url);
    expect(svg).toContain('<svg');
    expect(svg).toContain('<rect');
  });

  it('bloqueia PII (CPF) e ofensas na moderação local do fórum (#87)', () => {
    const pii = moderateForumContentLocal('Meu CPF é 123.456.789-00, me chama!');
    expect(pii.allowed).toBe(false);
    expect(pii.severity).toBe('block');

    const safe = moderateForumContentLocal('Alguém quer praticar phrasal verbs de negócios hoje?');
    expect(safe.allowed).toBe(true);
    expect(safe.severity).toBe('safe');
  });

  it('filtra apenas escolas com opt-in na Liga Nacional Interescolas (#88)', () => {
    const s1 = makeSchool({ id: 's-optin', name: 'Escola OptIn', nationalLeagueOptIn: true });
    const s2 = makeSchool({ id: 's-priv', name: 'Escola Privada', nationalLeagueOptIn: false });
    const users = [
      makeUser({ id: 'u1', schoolId: 's-optin', weeklyXpByLanguage: { en: 320 } }),
      makeUser({ id: 'u2', schoolId: 's-priv', weeklyXpByLanguage: { en: 900 } }),
    ];
    const standings = buildNationalLeagueStandings([s1, s2], users, 's-optin');
    expect(standings.some((e) => e.schoolId === 's-priv')).toBe(false);
    expect(standings.some((e) => e.schoolId === 's-optin' && e.isCurrentSchool)).toBe(true);
  });
});
