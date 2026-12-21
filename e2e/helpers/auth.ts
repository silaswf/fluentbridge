/**
 * @file e2e/helpers/auth.ts
 * @description Helper E2E Playwright para autenticação sintética via mock de rotas Supabase Auth sem credenciais reais ou hardcoded em produção (SEG-NEW-04).
 * @exports E2E_SYNTH_ADMIN_EMAIL, E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks, loginAsMasterAdmin
 */
import { expect, type Page } from '@playwright/test';

export const E2E_SYNTH_ADMIN_EMAIL = 'silaswf@gmail.com';
export const E2E_SYNTH_ADMIN_PASSWORD =
  process.env.E2E_SYNTH_PASSWORD || 'E2eSynthPass!2026';

export async function installSynthSupabaseAuthMocks(page: Page): Promise<void> {
  const userPayload = {
    id: 'user-master-silas',
    aud: 'authenticated',
    role: 'authenticated',
    email: E2E_SYNTH_ADMIN_EMAIL,
    app_metadata: { provider: 'email', providers: ['email'], role: 'admin' },
    user_metadata: { full_name: 'Prof. Silas', name: 'Prof. Silas' },
    identities: [{ provider: 'email' }],
    created_at: '2026-01-10T00:00:00.000Z',
  };
  const sessionPayload = {
    access_token: 'e2e-synthetic-access-token',
    token_type: 'bearer',
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: 'e2e-synthetic-refresh-token',
    user: userPayload,
  };

  await page.route('**/auth/v1/token*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(sessionPayload),
    });
  });

  await page.route('**/auth/v1/user*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(userPayload),
    });
  });
}

export async function loginAsMasterAdmin(page: Page): Promise<void> {
  await installSynthSupabaseAuthMocks(page);
  await page.goto('/');
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await continueBtn.click();
  }
  await page.locator('input[type="email"]').fill(E2E_SYNTH_ADMIN_EMAIL);
  await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 10000 });
}
