/**
 * @file e2e/v18-live-schedule-icon.spec.ts
 * @description Testes E2E da v18.0.0: ícones oficiais no HTML/PWA, reagendamento e exclusão de aula ao vivo com RBAC, e agenda recorrente + sala fixa permanente no Estúdio/Aulas ao Vivo.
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

test.describe('FluentBridge v18.0.0 — Ícone Oficial, Reagendamento/Exclusão & Sala Fixa', () => {
  test('1. HTML expõe favicon oficial e apple-touch-icon 180x180 PNG', async ({ page }) => {
    await page.goto('/');
    const appleIcon = page.locator('link[rel="apple-touch-icon"][sizes="180x180"]');
    await expect(appleIcon).toHaveAttribute('href', /apple-touch-icon\.png/);
    const favPng = page.locator('link[rel="icon"][type="image/png"]');
    await expect(favPng).toHaveAttribute('href', /favicon\.png/);
  });

  test('2. Professor agenda, reagenda (badge Reagendada) e exclui aula ao vivo', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Aulas ao Vivo/i }).click();
    await expect(page.getByTestId('live-classroom-view')).toBeVisible();

    await page
      .getByTestId('live-session-title-input')
      .fill('Aula Teste Reagendamento v18');
    await page.getByRole('button', { name: /Agendar Aula/i }).click();

    await expect(page.getByText('Aula Teste Reagendamento v18')).toBeVisible();

    // Reagendar
    await page.getByTestId('reschedule-session-btn').first().click();
    await expect(page.getByTestId('reschedule-session-form')).toBeVisible();
    await page.getByTestId('reschedule-date-input').fill('2026-12-20T20:30');
    await page.getByTestId('confirm-reschedule-btn').click();
    await expect(page.getByTestId('session-rescheduled-badge').first()).toBeVisible();

    // Excluir
    await page.getByTestId('delete-session-btn').first().click();
    await page.getByRole('button', { name: /Excluir aula/i }).click();
    await expect(page.getByText('Aula Teste Reagendamento v18')).not.toBeVisible();
  });

  test('3. Configura horário recorrente e sala fixa permanente no Hub de Aulas ao Vivo', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Aulas ao Vivo/i }).click();
    await expect(page.getByTestId('fixed-classroom-hub')).toBeVisible();

    await page.getByTestId('live-quick-config-class-btn').click();
    await expect(page.getByTestId('schedule-editor-modal')).toBeVisible();
    await page.getByTestId('schedule-add-slot-btn').click();
    await page.getByTestId('schedule-gen-fixed-jitsi-btn').click();
    await expect(page.getByTestId('schedule-fixed-url-input')).toHaveValue(
      /^https:\/\/meet\.jit\.si\/FluentBridge-/,
    );
    await page.getByTestId('schedule-save-btn').click();

    await expect(page.getByTestId('enter-fixed-room-btn').first()).toBeVisible();
  });
});
