/**
 * @file src/utils/__tests__/legalDocuments.test.ts
 * @description Testes de completude dos documentos legais (Privacidade LGPD + Termos) e ausência de links root-relative quebrados em Electron/Capacitor.
 * @exports
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  LEGAL_DOCS_VERSION,
  LEGAL_WEB_URLS,
  PRIVACY_POLICY_DOC,
  TERMS_OF_SERVICE_DOC,
  getLegalDocument,
  resolveExternalLegalUrl,
} from '../../data/legalDocuments';

describe('Legal documents completeness & multiplatform safety', () => {
  it('provides complete 12-section Privacy Policy and Terms of Service', () => {
    expect(PRIVACY_POLICY_DOC.version).toBe(LEGAL_DOCS_VERSION);
    expect(TERMS_OF_SERVICE_DOC.version).toBe(LEGAL_DOCS_VERSION);
    expect(PRIVACY_POLICY_DOC.sections.length).toBe(12);
    expect(TERMS_OF_SERVICE_DOC.sections.length).toBe(12);
    expect(getLegalDocument('privacy')).toBe(PRIVACY_POLICY_DOC);
    expect(getLegalDocument('terms')).toBe(TERMS_OF_SERVICE_DOC);

    const privacyText = JSON.stringify(PRIVACY_POLICY_DOC);
    expect(privacyText).toContain('LGPD');
    expect(privacyText).toContain('Limited Use');
    expect(privacyText).toContain('60 dias');
    expect(privacyText).toContain('AES-256-GCM');
    expect(privacyText).toContain('Electron');
    expect(privacyText).toContain('Capacitor');

    const termsText = JSON.stringify(TERMS_OF_SERVICE_DOC);
    expect(termsText).toContain('IELTS');
    expect(termsText).toContain('Inteligência Artificial');
    expect(termsText).toContain('rate limiting');
    expect(termsText).toContain('Código de Defesa do Consumidor');
  });

  it('uses relative links in public/privacidade.html and public/termos.html (no root-relative href="/")', () => {
    const privPath = path.resolve(process.cwd(), 'public/privacidade.html');
    const termsPath = path.resolve(process.cwd(), 'public/termos.html');
    const privHtml = readFileSync(privPath, 'utf8');
    const termsHtml = readFileSync(termsPath, 'utf8');

    expect(privHtml).not.toMatch(/href="\/(privacidade\.html|termos\.html)?"/);
    expect(termsHtml).not.toMatch(/href="\/(privacidade\.html|termos\.html)?"/);
    expect(privHtml).toContain('href="./termos.html"');
    expect(privHtml).toContain('href="./"');
    expect(termsHtml).toContain('href="./privacidade.html"');
    expect(termsHtml).toContain('href="./"');
  });

  it('resolves safe external URLs for both web and non-http origins', () => {
    expect(LEGAL_WEB_URLS.privacy).toMatch(/^https:\/\//);
    expect(LEGAL_WEB_URLS.terms).toMatch(/^https:\/\//);
    const url = resolveExternalLegalUrl('privacy');
    expect(url === './privacidade.html' || url === LEGAL_WEB_URLS.privacy).toBe(true);
  });
});
