/**
 * @file src/utils/ltiEngine.ts
 * @description Motor frontend do stub LTI (#75) para Canvas, Moodle e Google Classroom — NÃO é LTI 1.3: não há OIDC/JWT/AGS/NRPS (auditoria v26.1.3, item 6). Gera o manifesto de configuração (rotulado como stub), lê os parâmetros de launch da URL como dicas não confiáveis (quem valida é o Worker, com o segredo compartilhado LTI_SHARED_SECRET) e envia a nota ao grade passback apresentando o token de launch emitido pelo Worker. Sem token válido o Worker recusa e nada é gravado; este módulo nunca finge sucesso offline.
 * @exports buildLtiToolConfiguration, parseLtiLaunchFromUrl, sendLtiGradePassback
 */
import type { SchoolTenant } from '../types/learning';

export interface LtiToolConfiguration {
  title: string;
  description: string;
  platform: string;
  /** Stub fail-closed: não é uma integração LTI 1.3. */
  integration_status: 'stub_fail_closed_not_lti_1_3';
  oidc_initiation_url: string;
  target_link_uri: string;
  public_jwk_url: string;
  scopes: string[];
  custom_fields: Record<string, string>;
  extensions: Array<{
    platform: string;
    settings: {
      placements: Array<{
        placement: string;
        message_type: string;
        target_link_uri: string;
      }>;
    };
  }>;
}

export interface ParsedLtiLaunch {
  isLtiLaunch: boolean;
  schoolId?: string;
  courseId?: string;
  userEmail?: string;
  launchId?: string;
  /**
   * Token assinado emitido pelo Worker no launch. A presença dele aqui não
   * prova nada no cliente — o Worker valida assinatura, vínculo e expiração
   * no grade passback. Sem token, nenhuma nota é aceita.
   */
  launchToken?: string;
}

export interface LtiGradePassbackPayload {
  launchId: string;
  schoolId: string;
  studentEmail: string;
  scoreGiven: number;
  scoreMaximum: number;
  /** Token de launch do Worker; se ausente, é lido do launch salvo na sessão. */
  launchToken?: string;
}

export interface LtiGradePassbackResult {
  ok: boolean;
  receiptId?: string;
  normalizedScore?: number;
  syncedAt?: string;
  offlineFallback?: boolean;
  error?: string;
}

export function buildLtiToolConfiguration(
  school: SchoolTenant,
  workerBaseUrl: string,
  appBaseUrl: string,
): LtiToolConfiguration {
  const cleanWorker = workerBaseUrl.trim().replace(/\/+$/, '');
  const cleanApp = appBaseUrl.trim().replace(/\/+$/, '');
  const platform = school.ltiConfig?.platform ?? 'canvas';
  const targetLinkUri = `${cleanApp}/?escola=${encodeURIComponent(school.slug)}&lti_launch=1`;

  return {
    title: `FluentBridge · ${school.name}`,
    description: `Portal de Línguas CEFR de ${school.name} (stub de integração LTI fail-closed — não é LTI 1.3; exige LTI_SHARED_SECRET no Worker).`,
    platform,
    integration_status: 'stub_fail_closed_not_lti_1_3',
    oidc_initiation_url: `${cleanWorker}/api/lti/launch`,
    target_link_uri: targetLinkUri,
    public_jwk_url: `${cleanWorker}/api/lti/jwks`,
    scopes: [
      'https://purl.imsglobal.org/spec/lti-ags/scope/lineitem',
      'https://purl.imsglobal.org/spec/lti-ags/scope/score',
      'https://purl.imsglobal.org/spec/lti-nrps/scope/contextmembership.readonly',
    ],
    custom_fields: {
      school_id: school.id,
      school_slug: school.slug,
      deployment_id: school.ltiConfig?.deploymentId ?? '',
    },
    extensions: [
      {
        platform,
        settings: {
          placements: [
            {
              placement: 'course_navigation',
              message_type: 'LtiResourceLinkRequest',
              target_link_uri: targetLinkUri,
            },
            {
              placement: 'assignment_selection',
              message_type: 'LtiResourceLinkRequest',
              target_link_uri: targetLinkUri,
            },
          ],
        },
      },
    ],
  };
}

/**
 * Lê os parâmetros de launch da URL. São dicas NÃO confiáveis (qualquer um pode
 * montar essa URL): servem só para carregar o contexto e o token até o
 * passback, onde o Worker decide. Nunca trate o resultado como autenticação.
 */
export function parseLtiLaunchFromUrl(search: string): ParsedLtiLaunch | null {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  if (params.get('lti_launch') !== '1') {
    return null;
  }

  const launchToken = params.get('lti_token')?.trim() || undefined;
  // AUD-P3-03: remove lti_token da barra de endereços para evitar vazamento em histórico/referrer
  if (launchToken && typeof window !== 'undefined' && typeof window.history?.replaceState === 'function') {
    try {
      const cleanUrl = new URL(window.location.href);
      if (cleanUrl.searchParams.has('lti_token')) {
        cleanUrl.searchParams.delete('lti_token');
        window.history.replaceState(null, '', cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
      }
    } catch {
      // Ignore invalid URL in non-browser test runners
    }
  }

  return {
    isLtiLaunch: true,
    schoolId: params.get('lti_school')?.trim() || undefined,
    courseId: params.get('lti_course')?.trim() || undefined,
    userEmail: params.get('lti_user')?.trim().toLowerCase() || undefined,
    launchId: params.get('lti_launch_id')?.trim() || undefined,
    launchToken,
  };
}

function readStoredLaunchToken(): string | undefined {
  try {
    if (typeof window === 'undefined') return undefined;
    const raw = window.sessionStorage.getItem('fb_lti_launch_v1');
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as { launchToken?: unknown };
    return typeof parsed.launchToken === 'string' && parsed.launchToken
      ? parsed.launchToken
      : undefined;
  } catch {
    return undefined;
  }
}

export async function sendLtiGradePassback(
  payload: LtiGradePassbackPayload,
  workerBaseUrl: string,
): Promise<LtiGradePassbackResult> {
  const cleanWorker = workerBaseUrl.trim().replace(/\/+$/, '');
  const normalizedScore =
    payload.scoreMaximum > 0
      ? Math.max(
          0,
          Math.min(
            100,
            Math.round((payload.scoreGiven / payload.scoreMaximum) * 10000) / 100,
          ),
        )
      : 0;

  if (!cleanWorker) {
    // Sem Worker não há para onde enviar: falha honesta, sem recibo fictício.
    return {
      ok: false,
      offlineFallback: true,
      normalizedScore,
      error: 'Worker LTI não configurado; nota não enviada.',
    };
  }

  const launchToken = payload.launchToken?.trim() || readStoredLaunchToken();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (launchToken) headers.Authorization = `Bearer ${launchToken}`;

  try {
    const res = await fetch(`${cleanWorker}/api/lti/grade-passback`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        launchId: payload.launchId,
        schoolId: payload.schoolId,
        studentEmail: payload.studentEmail,
        scoreGiven: payload.scoreGiven,
        scoreMaximum: payload.scoreMaximum,
      }),
    });
    const data = (await res.json().catch(() => null)) as LtiGradePassbackResult | null;
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        normalizedScore,
        error: data?.error || `HTTP ${res.status}`,
      };
    }
    return data;
  } catch {
    return {
      ok: false,
      offlineFallback: true,
      normalizedScore,
      error: 'Falha de rede no grade passback LTI; nota não confirmada.',
    };
  }
}
