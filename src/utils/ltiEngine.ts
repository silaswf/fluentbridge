/**
 * @file src/utils/ltiEngine.ts
 * @description Motor frontend LTI 1.3 (#75) para Canvas, Moodle e Google Classroom: geração de manifesto JSON, leitura de parâmetros de launch na URL e envio de notas (grade passback).
 * @exports buildLtiToolConfiguration, parseLtiLaunchFromUrl, sendLtiGradePassback
 */
import type { SchoolTenant } from '../types/learning';

export interface LtiToolConfiguration {
  title: string;
  description: string;
  platform: string;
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
}

export interface LtiGradePassbackPayload {
  launchId: string;
  schoolId: string;
  studentEmail: string;
  scoreGiven: number;
  scoreMaximum: number;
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
    description: `Portal de Línguas CEFR integrado via LTI 1.3 para ${school.name}.`,
    platform,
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

export function parseLtiLaunchFromUrl(search: string): ParsedLtiLaunch | null {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  if (params.get('lti_launch') !== '1') {
    return null;
  }

  return {
    isLtiLaunch: true,
    schoolId: params.get('lti_school')?.trim() || undefined,
    courseId: params.get('lti_course')?.trim() || undefined,
    userEmail: params.get('lti_user')?.trim().toLowerCase() || undefined,
    launchId: params.get('lti_launch_id')?.trim() || undefined,
  };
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
    return {
      ok: true,
      offlineFallback: true,
      receiptId: `lti_local_${Date.now()}`,
      normalizedScore,
      syncedAt: new Date().toISOString(),
    };
  }

  try {
    const res = await fetch(`${cleanWorker}/api/lti/grade-passback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as LtiGradePassbackResult;
    if (!res.ok) {
      return {
        ok: false,
        error: data?.error || `HTTP ${res.status}`,
      };
    }
    return data;
  } catch {
    return {
      ok: true,
      offlineFallback: true,
      receiptId: `lti_offline_${Date.now()}`,
      normalizedScore,
      syncedAt: new Date().toISOString(),
    };
  }
}
