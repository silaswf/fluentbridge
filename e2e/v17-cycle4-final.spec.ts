/**
 * @file e2e/v17-cycle4-final.spec.ts
 * @description Testes E2E da v17.0.0: persistência do último idioma após reload, verificação pública de certificados (/verificar), moderação IA no fórum, catálogo de vocabulário, Wi-Fi/áudio nas configurações e ausência de Multi-Campus (#76).
 * @exports
 */
import { expect, test, type Page } from '@playwright/test';
import { E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks } from './helpers/auth';

async function dismissWebGatewayIfVisible(page: Page) {
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 2500 }).catch(() => false)) {
    await continueBtn.click();
  }
}

async function loginAsMasterAdmin(page: Page) {
  await installSynthSupabaseAuthMocks(page);
  await page.goto('/');
  await dismissWebGatewayIfVisible(page);
  await page.locator('input[type="email"]').fill('silaswf@gmail.com');
  await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 15000 });
}

test.describe('FluentBridge v17.0.0 — Ciclo 4 Fases 16 & 17', () => {
  test('1. Idioma selecionado persiste após reload (não volta para pt)', async ({ page }) => {
    await loginAsMasterAdmin(page);

    await page.getByTestId('language-switcher-trigger').click();
    await page.getByTestId('lang-option-fr').click();
    await expect(page.getByTestId('language-switcher-trigger')).toContainText(/Francês|Français/i);

    await page.reload();
    await dismissWebGatewayIfVisible(page);
    await expect(page.getByTestId('language-switcher-trigger')).toContainText(/Francês|Français/i, {
      timeout: 15000,
    });
  });

  test('2. Rota pública /verificar?cert=FB-A1-DEMO e botões públicos de validação abrem sem login', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByTestId('gateway-verify-cert-btn')).toBeVisible({ timeout: 10000 });
    const continueBtn = page.getByTestId('continue-web-btn');
    if (await continueBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
      await continueBtn.click();
    }
    await expect(page.getByTestId('auth-verify-cert-btn')).toBeVisible({ timeout: 10000 });
    await page.getByTestId('auth-verify-cert-btn').click();
    await expect(page.getByTestId('public-cert-page')).toBeVisible({ timeout: 10000 });

    await page.goto('/verificar?cert=FB-A1-DEMO');
    await expect(page.getByTestId('public-cert-page')).toBeVisible({ timeout: 10000 });
    await expect(page.getByTestId('public-cert-input')).toHaveValue('FB-A1-DEMO');
    await page.getByTestId('public-cert-verify-btn').click();
    await expect(page.getByTestId('public-cert-page')).toContainText(/FB-A1-DEMO|inválido|não encontrado/i);
  });

  test('3. Moderação IA bloqueia CPF no Fórum e aba Ligas exibe Liga Nacional', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Comunidade/i }).click();
    await page.getByTestId('community-tab-forum').click();

    await page.getByTestId('community-new-post-btn').click();
    await page.getByTestId('community-post-title').fill('Teste de moderação v17');
    await page
      .getByTestId('community-post-body')
      .fill('Meu CPF é 123.456.789-00, me adicione!');
    await page.getByTestId('community-publish-btn').click();

    await expect(page.getByTestId('forum-moderation-alert')).toBeVisible({
      timeout: 8000,
    });

    await page.getByTestId('community-tab-leagues').click();
    await expect(page.getByTestId('national-league-card')).toBeVisible();
  });

  test('4. Configurações exibem preferência Wi-Fi Background Fetch e Catálogo busca sem Multi-Campus', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByTestId('open-settings-btn').click();
    await page.getByTestId('settings-tab-offline').click();
    await expect(page.getByTestId('offline-wifi-only-toggle')).toBeVisible();
    await expect(page.getByTestId('offline-bg-pack-btn')).toBeVisible();
    await page.getByTestId('settings-modal').getByRole('button').first().click();

    await page.getByRole('button', { name: /Revisão/i }).click();
    await page.getByRole('button', { name: /Catálogo/i }).first().click();
    await page.getByRole('button', { name: /Lista/i }).click();
    await expect(page.getByTestId('vocab-catalog-search-input')).toBeVisible();
    await expect(page.locator('body')).not.toContainText(/Multi-Campus/i);
  });
});
