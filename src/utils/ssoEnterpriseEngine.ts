/**
 * @file src/utils/ssoEnterpriseEngine.ts
 * @description Motor de SSO Corporativo B2B (#74) para Google Workspace, Microsoft Entra ID e OIDC genérico: validação de domínio, construção de URL OAuth e rótulos.
 * @exports validateSsoConfig, doesEmailMatchSchoolSso, buildSchoolSsoAuthUrl, getSsoProviderLabel
 */
import type { SchoolSsoConfig, SchoolTenant } from '../types/learning';

export interface SsoValidationResult {
  valid: boolean;
  errors: string[];
}

export function getSsoProviderLabel(
  provider: SchoolSsoConfig['provider'],
): string {
  switch (provider) {
    case 'google-workspace':
      return 'Google Workspace';
    case 'microsoft-entra':
      return 'Microsoft Entra ID';
    case 'oidc':
      return 'OIDC Corporativo';
    default:
      return 'SSO Corporativo';
  }
}

export function validateSsoConfig(
  config: Partial<SchoolSsoConfig>,
): SsoValidationResult {
  const errors: string[] = [];

  if (!config.provider) {
    errors.push('Selecione um provedor de SSO.');
  }

  const domains = (config.allowedDomains ?? [])
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean);

  if (config.enabled && domains.length === 0) {
    errors.push(
      'Informe ao menos um domínio corporativo permitido (ex: escola.edu.br).',
    );
  }

  for (const domain of domains) {
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) {
      errors.push(`Domínio inválido: "${domain}".`);
    }
  }

  if (config.provider === 'microsoft-entra' && config.enabled) {
    if (!config.tenantId?.trim() && domains.length === 0) {
      errors.push('Informe o Tenant ID do Microsoft Entra ID ou um domínio.');
    }
  }

  if (config.provider === 'oidc' && config.enabled) {
    const issuer = (config.issuerUrl ?? '').trim();
    if (!issuer || !/^https?:\/\//i.test(issuer)) {
      errors.push('Informe uma Issuer URL OIDC válida (https://...).');
    }
    if (!config.clientId?.trim()) {
      errors.push('Informe o Client ID do provedor OIDC.');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function doesEmailMatchSchoolSso(
  email: string,
  school: SchoolTenant,
): boolean {
  const sso = school.ssoConfig;
  if (!sso?.enabled) return false;
  const cleanEmail = email.trim().toLowerCase();
  const atIndex = cleanEmail.lastIndexOf('@');
  if (atIndex === -1) return false;
  const domain = cleanEmail.slice(atIndex + 1);
  if (!domain) return false;

  const allowed = (sso.allowedDomains ?? [])
    .map((d) => d.trim().toLowerCase().replace(/^@/, ''))
    .filter(Boolean);

  return allowed.includes(domain);
}

export function buildSchoolSsoAuthUrl(
  school: SchoolTenant,
  supabaseUrl: string,
  redirectTo: string,
): string {
  const sso = school.ssoConfig;
  const cleanSupabase = supabaseUrl.trim().replace(/\/+$/, '');
  const primaryDomain = (sso?.allowedDomains?.[0] ?? '')
    .trim()
    .toLowerCase()
    .replace(/^@/, '');

  if (!sso) {
    return `${cleanSupabase}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redirectTo)}`;
  }

  if (sso.provider === 'google-workspace') {
    const params = new URLSearchParams({
      provider: 'google',
      redirect_to: redirectTo,
    });
    if (primaryDomain) {
      params.set('hd', primaryDomain);
    }
    return `${cleanSupabase}/auth/v1/authorize?${params.toString()}`;
  }

  if (sso.provider === 'microsoft-entra') {
    const params = new URLSearchParams({
      provider: 'azure',
      redirect_to: redirectTo,
      scopes: 'email profile openid',
    });
    const domainHint = primaryDomain || sso.tenantId?.trim() || '';
    if (domainHint) {
      params.set('domain_hint', domainHint);
    }
    return `${cleanSupabase}/auth/v1/authorize?${params.toString()}`;
  }

  // OIDC generic provider
  const rawIssuer = (sso.issuerUrl ?? '').trim().replace(/\/+$/, '');
  const authorizeBase = rawIssuer.endsWith('/authorize')
    ? rawIssuer
    : `${rawIssuer}/authorize`;
  const params = new URLSearchParams({
    client_id: sso.clientId?.trim() || school.slug,
    response_type: 'code',
    scope: 'openid email profile',
    redirect_uri: redirectTo,
    state: `school:${school.id}`,
  });
  return `${authorizeBase}?${params.toString()}`;
}
