/**
 * @file e2e/v19-cycle5-axes2to5.spec.ts
 * @description Testes E2E da v19.0.0 (Ciclo 5 Eixos II–V): Sala ao Vivo 3.0 (materialização 14d, Outlook/WhatsApp, lousa e presença automática), Tutor IA 4.0 (memória episódica + debate multi-locutor), Web Push VAPID em Configurações, LGPD v2 assinado e Painel SOC2/PITR + Quotas Preditivas no Admin.
 * @exports
 */
import { expect, test, type Page } from '@playwright/test';
import { E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks } from './helpers/auth';

async function loginAsMasterAdmin(page: Page) {
  await installSynthSupabaseAuthMocks(page);
  await page.goto('/');
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 2500 }).catch(() => false)) {
    await continueBtn.click();
  }
  await page.locator('input[type="email"]').fill('silaswf@gmail.com');
  await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 15000 });
}

test.describe('FluentBridge v19.0.0 — Ciclo 5 Eixos II–V', () => {
  test('1. Sala ao Vivo 3.0: Materializar 14d, Lousa Interativa, Outlook/WhatsApp e Presença Automática', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Aulas ao Vivo/i }).click();
    await expect(page.getByTestId('materialize-sessions-btn')).toBeVisible();

    await page
      .getByTestId('live-session-title-input')
      .fill('Aula Live 3.0 v19');
    await page.getByRole('button', { name: /Agendar Aula/i }).click();
    await expect(page.getByText('Aula Live 3.0 v19')).toBeVisible();
    await expect(page.getByTestId('open-outlook-btn').first()).toBeVisible();
    await expect(page.getByTestId('whatsapp-reminder-btn').first()).toBeVisible();

    await page.getByRole('button', { name: /Entrar na Sala/i }).first().click();
    await expect(page.getByTestId('live-whiteboard-panel')).toBeVisible({ timeout: 10000 });
    await expect(page.getByTestId('auto-attendance-btn')).toBeVisible();
  });

  test('2. Tutor IA 4.0: Memória Episódica 7/30/90d e Cenários de Debate Multi-Locutor', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Conversação IA/i }).click();

    await expect(page.getByTestId('debate-scenarios-section')).toBeVisible();
    await page.getByRole('button', { name: /Iniciar Debate Multi-Locutor/i }).first().click();

    await expect(page.getByTestId('open-tutor-memory-btn')).toBeVisible({ timeout: 10000 });
    await page.getByTestId('open-tutor-memory-btn').click();
    await expect(page.getByTestId('tutor-memory-drawer')).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('3. Configurações exibem Web Push VAPID e Admin exibe Painel SOC2/PITR + Quotas Preditivas', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByTestId('open-settings-btn').click();
    await page.getByTestId('settings-tab-offline').click();
    await expect(page.getByTestId('web-push-toggle')).toBeVisible();
    await page.getByTestId('settings-modal').getByRole('button').first().click();

    await page.getByRole('button', { name: /Admin Mestre/i }).click();
    await page.getByTestId('admin-tab-security').click();
    await expect(page.getByTestId('security-compliance-panel')).toBeVisible({ timeout: 10000 });
    await page.getByTestId('admin-tab-voices').click();
    await expect(page.getByTestId('tenant-cost-observability-card')).toBeVisible({ timeout: 10000 });
  });
});
