/**
 * @file src/utils/whiteLabelEngine.ts
 * @description Motor de White-Label B2B: geração de favicon SVG dinâmico da escola e aplicação segura de título, theme-color e ícone no navegador.
 * @exports buildSchoolFaviconDataUrl, applySchoolWhiteLabelBranding
 */
import type { SchoolTenant } from '../types/learning';

const DEFAULT_PRIMARY_COLOR = '#116DFF';

function sanitizeHexColor(color?: string): string {
  const trimmed = color?.trim() ?? '';
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(trimmed)) {
    return trimmed;
  }
  return DEFAULT_PRIMARY_COLOR;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function extractSchoolInitials(schoolName: string): string {
  const words = schoolName
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  if (words.length === 0) return 'FB';
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function buildSchoolFaviconDataUrl(
  schoolName: string,
  primaryColor?: string,
): string {
  const bg = sanitizeHexColor(primaryColor);
  const initials = escapeXml(extractSchoolInitials(schoolName));
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    `<rect width="64" height="64" rx="14" fill="${bg}"/>`,
    `<text x="32" y="40" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="26" font-weight="700" fill="#FFFFFF">${initials}</text>`,
    '</svg>',
  ].join('');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function applySchoolWhiteLabelBranding(
  school: Pick<SchoolTenant, 'name' | 'primaryColor' | 'logoUrl'>,
): void {
  if (typeof document === 'undefined') return;

  const cleanName = school.name?.trim() || 'FluentBridge';
  const color = sanitizeHexColor(school.primaryColor);
  const isDefaultBrand =
    cleanName === 'FluentBridge' || cleanName === 'FluentBridge Academy';
  const faviconHref =
    school.logoUrl?.trim() ||
    (isDefaultBrand ? './favicon.png' : buildSchoolFaviconDataUrl(cleanName, color));

  document.title =
    cleanName === 'FluentBridge'
      ? 'FluentBridge'
      : `${cleanName} — FluentBridge`;

  if (document.documentElement?.style) {
    document.documentElement.style.setProperty('--school-primary', color);
  }

  let themeMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (!themeMeta && document.head) {
    themeMeta = document.createElement('meta');
    themeMeta.setAttribute('name', 'theme-color');
    document.head.appendChild(themeMeta);
  }
  if (themeMeta) {
    themeMeta.setAttribute('content', color);
  }

  let iconLink =
    document.querySelector<HTMLLinkElement>('link[rel="icon"]') ??
    document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
  if (!iconLink && document.head) {
    iconLink = document.createElement('link');
    iconLink.setAttribute('rel', 'icon');
    document.head.appendChild(iconLink);
  }
  if (iconLink) {
    iconLink.setAttribute('href', faviconHref);
  }
}
