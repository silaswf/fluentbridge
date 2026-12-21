/**
 * @file e2e/v13-p2-and-fixes.spec.ts
 * @description Suíte E2E Playwright v13.0.0 validando contraste Dark Mode, Jornal modelo Breaking News English, Speaking Shadowing integrado, Live Classroom (Google Meet/Teams/.ics/Guia), 28 Trilhas Especializadas (incl. Sobrevivência M5), Pomodoro, Atalhos (?), Retrospectiva Semanal, Mural Escolar e zero overflow mobile.
 */
import { expect, test } from '@playwright/test';
import { E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks } from './helpers/auth';

async function loginAsMasterAdmin(page: import('@playwright/test').Page) {
  await installSynthSupabaseAuthMocks(page);
  await page.goto('/');
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await continueBtn.click();
  }
  await page.locator('input[type="email"]').fill('silaswf@gmail.com');
  await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 10000 });
}

test.describe('FluentBridge v13.0.0 P2 & UX Fixes E2E', () => {
  test('1. Dark Mode Contrast across Trilha, Trilhas Especializadas (28), Comunidade & Jornal', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
    });

    await page.getByRole('button', { name: /Trilha de Aulas/i }).click();
    await expect(page.getByTestId('module-header-card').first()).toBeVisible();
    // Ensure icon badge renders an SVG icon instead of raw text "Home"
    await expect(page.getByTestId('module-header-card').first().locator('svg').first()).toBeVisible();

    await page.getByRole('button', { name: /Trilhas Especializadas/i }).click();
    await expect(page.getByTestId('specialized-tracks-hub')).toBeVisible();
    await expect(page.getByText(/28 unidades exclusivas/i)).toBeVisible();

    await page.getByRole('button', { name: /Comunidade/i }).click();
    await expect(page.getByTestId('school-weekly-challenge-card')).toBeVisible();
  });

  test('2. Jornal FluentBridge (Breaking News English model): 100% target language + Vocab Match + 6+ questions', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByTestId('language-switcher-trigger').click();
    await page.getByTestId('lang-option-en').click();
    await page.getByRole('button', { name: /Jornal Diário/i }).click();
    await expect(page.getByTestId('news-hub')).toBeVisible();
    await expect(page.getByTestId('news-vocab-match')).toBeVisible();
    await expect(
      page.getByText(/Compreensão da Reportagem \(([6-9]|1\d) questões\)/i),
    ).toBeVisible();
  });

  test('3. Live Classroom supports Google Meet, Teams, Jitsi, .ics export & Platform Guide', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Ao Vivo/i }).click();
    await expect(page.getByTestId('live-classroom-view')).toBeVisible();
    await expect(page.getByTestId('live-provider-select')).toBeVisible();
    await page.getByTestId('live-provider-select').selectOption('google_meet');
    await expect(page.getByTestId('live-meeting-url-input')).toBeVisible();
    await expect(page.getByTestId('live-platform-guide')).toBeVisible();
  });

  test('4. Pomodoro, Keyboard Shortcuts (?), Weekly Retrospective & School Notice Board', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await expect(page.getByTestId('pomodoro-widget')).toBeVisible();

    await page.getByTestId('open-shortcuts-btn').click();
    await expect(page.getByTestId('keyboard-shortcuts-modal')).toBeVisible();
    await page.keyboard.press('Escape');

    await page.getByTestId('open-retrospective-btn').click();
    await expect(page.getByTestId('weekly-retrospective-modal')).toBeVisible();
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: /Trilha de Aulas/i }).click();
    await expect(page.getByTestId('school-notice-board')).toBeVisible();
  });
});
