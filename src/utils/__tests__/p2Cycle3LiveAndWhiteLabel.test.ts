/**
 * @file src/utils/__tests__/p2Cycle3LiveAndWhiteLabel.test.ts
 * @description Testes unitários para White-Label B2B (#51): geração de favicon SVG dinâmico, aplicação de branding no DOM e campos de tenant/live session.
 * @exports (test suite)
 */
// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { LiveSessionRecord, SchoolTenant } from '../../types/learning';
import {
  applySchoolWhiteLabelBranding,
  buildSchoolFaviconDataUrl,
} from '../whiteLabelEngine';

describe('whiteLabelEngine (#51)', () => {
  beforeEach(() => {
    document.title = 'Initial';
    document.head.innerHTML = '';
    document.documentElement.style.removeProperty('--school-primary');
  });

  afterEach(() => {
    document.head.innerHTML = '';
  });

  it('gera favicon SVG data URL com iniciais da escola e cor primária', () => {
    const dataUrl = buildSchoolFaviconDataUrl('Aurora Academy', '#0F766E');
    expect(dataUrl.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
    const decoded = decodeURIComponent(dataUrl.split(',')[1]);
    expect(decoded).toContain('<svg');
    expect(decoded).toContain('#0F766E');
    expect(decoded).toContain('>AA<');
  });

  it('usa fallback seguro para nome vazio ou cor inválida no favicon SVG', () => {
    const dataUrl = buildSchoolFaviconDataUrl('   ', 'javascript:alert(1)');
    const decoded = decodeURIComponent(dataUrl.split(',')[1]);
    expect(decoded).toContain('#116DFF');
    expect(decoded).toContain('>FB<');
  });

  it('aplica document.title, meta[name="theme-color"] e link[rel="icon"] no DOM', () => {
    applySchoolWhiteLabelBranding({
      name: 'Instituto Horizonte',
      primaryColor: '#7C3AED',
    });

    expect(document.title).toBe('Instituto Horizonte — FluentBridge');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    expect(themeMeta?.getAttribute('content')).toBe('#7C3AED');

    const iconLink = document.querySelector('link[rel="icon"]');
    expect(iconLink?.getAttribute('href')).toContain('data:image/svg+xml');
    expect(
      document.documentElement.style.getPropertyValue('--school-primary'),
    ).toBe('#7C3AED');
  });

  it('prioriza logoUrl customizada quando fornecida e reutiliza tags existentes', () => {
    const existingMeta = document.createElement('meta');
    existingMeta.setAttribute('name', 'theme-color');
    existingMeta.setAttribute('content', '#000000');
    document.head.appendChild(existingMeta);

    const existingLink = document.createElement('link');
    existingLink.setAttribute('rel', 'icon');
    existingLink.setAttribute('href', '/old.ico');
    document.head.appendChild(existingLink);

    applySchoolWhiteLabelBranding({
      name: 'Global Lingua',
      primaryColor: '#DC2626',
      logoUrl: 'https://cdn.example.com/global-logo.png',
    });

    expect(document.querySelectorAll('meta[name="theme-color"]')).toHaveLength(1);
    expect(document.querySelectorAll('link[rel="icon"]')).toHaveLength(1);
    expect(existingMeta.getAttribute('content')).toBe('#DC2626');
    expect(existingLink.getAttribute('href')).toBe(
      'https://cdn.example.com/global-logo.png',
    );
  });

  it('aceita campos opcionais de assinatura do coordenador em SchoolTenant e calendar/transcript em LiveSessionRecord', () => {
    const tenant: SchoolTenant = {
      id: 'school-1',
      slug: 'aurora',
      name: 'Aurora',
      inviteCode: 'AURORA2026',
      status: 'active',
      createdAt: '2026-12-01T00:00:00Z',
      coordinatorSignatureName: 'Dra. Beatriz Nogueira',
      coordinatorTitle: 'Coordenadora Pedagógica',
    };
    const live: LiveSessionRecord = {
      id: 'live-1',
      languageCode: 'en',
      teacherId: 't-1',
      teacherName: 'Prof. Carlos',
      title: 'Speaking Lab',
      scheduledAt: '2026-12-02T19:00:00Z',
      durationMin: 45,
      roomSlug: 'speaking-lab-1',
      status: 'completed',
      notes: 'Ótima participação',
      createdAt: '2026-12-01T10:00:00Z',
      calendarEventUrl: 'https://calendar.google.com/event?eid=123',
      transcriptMinutes: 'Resumo: prática de phrasal verbs.',
    };

    expect(tenant.coordinatorSignatureName).toBe('Dra. Beatriz Nogueira');
    expect(tenant.coordinatorTitle).toBe('Coordenadora Pedagógica');
    expect(live.calendarEventUrl).toContain('calendar.google.com');
    expect(live.transcriptMinutes).toContain('phrasal verbs');
  });
});
