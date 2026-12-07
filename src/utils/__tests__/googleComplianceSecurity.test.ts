/**
 * @file src/utils/__tests__/googleComplianceSecurity.test.ts
 * @description Frente B (G01–G06) — Testes de segurança, sanitização de secrets, revogação OAuth na exclusão de conta, validação de origem/state em postMessage, escopos mínimos e consistência documental.
 * @exports (testes)
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
// @ts-expect-error Worker ESM route has no .d.ts
import { handleGoogleMeetRequest } from '../../../cloudflare-worker/routes/googleMeet.js';
import { revokeGoogleCalendarBeforeAccountDelete } from '../../hooks/useAuthSession';
import { disconnectGoogleMeet } from '../googleMeetClient';
import { DEFAULT_PLATFORM_STATE } from '../../data/platformDefaults';
import type { PlatformState } from '../../types/learning';
import { sanitizeStateForCloudSnapshot } from '../cloudSync';

describe('Frente B — Google Compliance & Security (G01–G06)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('G05: sanitizeStateForCloudSnapshot remove cloudConfig.geminiApiKey e schools[].geminiApiKey', () => {
    const dirty: PlatformState = {
      ...DEFAULT_PLATFORM_STATE,
      cloudConfig: {
        ...DEFAULT_PLATFORM_STATE.cloudConfig,
        geminiApiKey: 'AIzaSecretCloudKey123456',
      },
      schools: [
        {
          ...(DEFAULT_PLATFORM_STATE.schools?.[0] ?? {
            id: 'school-1',
            name: 'Escola 1',
            slug: 'escola-1',
            inviteCode: 'ESC-1',
            status: 'active' as const,
            createdAt: '2026-01-01T00:00:00Z',
          }),
          geminiApiKey: 'AIzaSecretSchoolKey999999',
        },
      ],
    };

    const clean = sanitizeStateForCloudSnapshot(dirty, '2026-12-07T08:00:00Z');
    expect(clean.cloudConfig.geminiApiKey).toBe('');
    expect(clean.schools?.every((s) => s.geminiApiKey === '')).toBe(true);
    const serialized = JSON.stringify(clean);
    expect(serialized).not.toContain('AIzaSecretCloudKey123456');
    expect(serialized).not.toContain('AIzaSecretSchoolKey999999');
  });

  it('G03: revokeGoogleCalendarBeforeAccountDelete faz retry em falha parcial e bloqueia exclusão se conectado e revogação falhar', async () => {
    const retryOk = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, error: 'network_timeout' })
      .mockResolvedValueOnce({ ok: true, disconnected: true });

    const res1 = await revokeGoogleCalendarBeforeAccountDelete(
      { email: 'prof@escola.com', googleCalendarConnected: true },
      retryOk,
    );
    expect(res1.ok).toBe(true);
    expect(retryOk).toHaveBeenCalledTimes(2);
    expect(retryOk).toHaveBeenNthCalledWith(1, 'prof@escola.com');
    expect(retryOk).toHaveBeenNthCalledWith(2, 'prof@escola.com');

    // Integração real com disconnectGoogleMeet: email vai para o body/1º arg, nunca como baseUrl
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true, disconnected: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const resReal = await revokeGoogleCalendarBeforeAccountDelete(
      { email: 'prof@escola.com', googleCalendarConnected: true },
      disconnectGoogleMeet,
    );
    expect(resReal.ok).toBe(true);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(String(fetchSpy.mock.calls[0]?.[0])).toMatch(
      /^https:\/\/.+\/api\/google-meet\/disconnect$/,
    );

    const alwaysFail = vi.fn().mockResolvedValue({ ok: false, error: 'r2_error' });
    const res2 = await revokeGoogleCalendarBeforeAccountDelete(
      { email: 'prof@escola.com', googleCalendarConnected: true },
      alwaysFail,
    );
    expect(res2.ok).toBe(false);
    expect(res2.error).toBe('r2_error');

    // Falha remota ou local não pode ser reportada como revogação/desconexão com sucesso.
    const res3 = await revokeGoogleCalendarBeforeAccountDelete(
      { email: 'aluno@escola.com', googleCalendarConnected: false },
      alwaysFail,
    );
    expect(res3.ok).toBe(false);
    expect(res3.error).toBe('r2_error');
  });

  it('G04 & G06: OAuth callback valida state assinado, não usa postMessage wildcard *, omite accessToken quando persistido e nunca chama userinfo', async () => {
    const store = new Map<string, string>();
    const env = {
      GOOGLE_CLIENT_ID: 'cid',
      GOOGLE_CLIENT_SECRET: 'csecret',
      MEDIA_BUCKET: {
        get: async (k: string) => {
          const val = store.get(k);
          return val ? { json: async () => JSON.parse(val) } : null;
        },
        put: async (k: string, v: string) => {
          store.set(k, v);
        },
        delete: async (k: string) => {
          store.delete(k);
        },
      },
    };
    const deps = {
      verifySupabaseJwt: async () => ({
        authenticated: true,
        userId: 'uid-prof',
        email: 'prof@escola.com',
      }),
    };

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (url) => {
      const u = String(url);
      if (u.includes('oauth2.googleapis.com/token')) {
        return new Response(
          JSON.stringify({
            access_token: 'ya29.secret-access-token',
            refresh_token: '1//secret-refresh-token',
            expires_in: 3600,
          }),
          { status: 200 },
        );
      }
      if (u.includes('userinfo')) {
        throw new Error('G06 VIOLATION: userinfo must never be called');
      }
      return new Response('{}', { status: 200 });
    });

    // 1) State adulterado deve ser rejeitado antes de trocar code por token
    const tamperedRes = await handleGoogleMeetRequest(
      new Request('https://worker.test/api/google-meet/callback?code=abc&state=forged.sig'),
      env,
      '/api/google-meet/callback',
      deps,
    );
    const tamperedHtml = await tamperedRes.text();
    expect(tamperedHtml).toContain('invalid_state');
    expect(fetchSpy).not.toHaveBeenCalled();

    // 2) Fluxo válido com origin allowlisted
    const authRes = await (
      await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/auth-url?origin=https%3A%2F%2Ffluentbridge.pages.dev'),
        env,
        '/api/google-meet/auth-url',
        deps,
      )
    ).json();
    const state = new URL(authRes.authUrl).searchParams.get('state')!;
    expect(new URL(authRes.authUrl).searchParams.get('scope')).toBe(
      'https://www.googleapis.com/auth/calendar.events',
    );

    const cbHtml = await (
      await handleGoogleMeetRequest(
        new Request(`https://worker.test/api/google-meet/callback?code=valid-code&state=${encodeURIComponent(state)}`),
        env,
        '/api/google-meet/callback',
        deps,
      )
    ).text();

    expect(cbHtml).not.toContain("postMessage(data, '*')");
    expect(cbHtml).toContain('https://fluentbridge.pages.dev');
    expect(cbHtml).not.toContain('ya29.secret-access-token');
    expect(fetchSpy.mock.calls.some(([u]) => String(u).includes('userinfo'))).toBe(false);

    // Callback sem state deve ser rejeitado com invalid_state
    const missingStateHtml = await (
      await handleGoogleMeetRequest(
        new Request('https://worker.test/api/google-meet/callback?code=auth-code-2'),
        env,
        '/api/google-meet/callback',
      )
    ).text();
    expect(missingStateHtml).toContain('invalid_state');
    expect(missingStateHtml).not.toContain('ya29.secret-access-token');
  });

  it('G01 & G02: Política de Privacidade, Termos de Serviço e componentes UI mantêm coerência e links ativos', () => {
    const root = process.cwd();
    const priv = readFileSync(path.join(root, 'public', 'privacidade.html'), 'utf8');
    const terms = readFileSync(path.join(root, 'public', 'termos.html'), 'utf8');

    expect(priv).toContain('https://developers.google.com/terms/api-services-user-data-policy');
    expect(priv).toContain('https://developers.google.com/workspace/workspace-api-developer-policy');
    expect(priv).toContain('Google Gemini API');
    expect(priv).toContain('Cloudflare Workers AI');
    expect(priv).toContain('https://www.googleapis.com/auth/calendar.events');
    expect(terms).toContain('/privacidade.html');
    expect(terms).toContain('billingEnabled: false');

    for (const rel of [
      'src/components/AuthScreen.tsx',
      'src/components/SettingsModal.tsx',
      'src/components/PrivacyLgpdModal.tsx',
    ]) {
      const code = readFileSync(path.join(root, rel), 'utf8');
      expect(code, rel).toContain('/privacidade.html');
      expect(code, rel).toContain('/termos.html');
    }
  });
});
