/**
 * @file e2e/checkpoint-flow.spec.ts
 * @description F11 — Jornada E2E do checkpoint cumulativo (abrir → responder → resultado real → refazer → confirmar) com a11y ARIA, modal legal acessível e mobile 390×844 sem overflow horizontal.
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

  await page.getByTestId('language-switcher-trigger').click();
  await page.getByTestId('lang-option-en').click();
  await expect(page.getByTestId('language-switcher-trigger')).toContainText('Inglês');
  await page.getByRole('button', { name: /Trilha de Aulas/i }).click();
}

async function answerAllCheckpointItems(page: Page) {
  for (let step = 0; step < 20; step += 1) {
    const result = page.getByTestId('checkpoint-result');
    if (await result.isVisible().catch(() => false)) {
      return;
    }
    const opt0 = page.getByTestId('checkpoint-option-0');
    if (await opt0.isVisible().catch(() => false)) {
      await opt0.click();
    } else {
      const textarea = page.locator('textarea[aria-label="Resposta do checkpoint"]');
      if (await textarea.isVisible().catch(() => false)) {
        await textarea.fill('This is a complete practice response for the checkpoint.');
      }
    }
    await page.getByTestId('checkpoint-next-btn').click();
  }
}

test.describe('F11 — Fluxo completo do checkpoint cumulativo & documentos legais', () => {
  test('abre checkpoint, exige respostas reais, permite refazer, confirma resultado e mantém 390×844 sem overflow', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);

    const card = page.getByTestId('trail-checkpoint-card').first();
    await expect(card).toBeVisible({ timeout: 15000 });
    await card.getByRole('button').click();

    const modal = page.getByTestId('trail-checkpoint-modal');
    await expect(modal).toBeVisible();
    const dialog = modal.locator('[role="dialog"]');
    await expect(dialog).toHaveAttribute('aria-modal', 'true');

    // Mobile 390x844 sem overflow horizontal com modal aberto
    await page.setViewportSize({ width: 390, height: 844 });
    const modalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(modalOverflow).toBe(false);
    await page.setViewportSize({ width: 1280, height: 800 });

    await answerAllCheckpointItems(page);

    const result = page.getByTestId('checkpoint-result');
    await expect(result).toBeVisible({ timeout: 10000 });
    await expect(result).toHaveAttribute('aria-live', 'polite');
    const scoreText = await page.getByTestId('checkpoint-score-value').innerText();
    expect(scoreText).toMatch(/^\d+%$/);

    // Refazer reinicia o quiz na questão 1
    await page.getByTestId('checkpoint-retake-btn').click();
    await expect(modal.getByText(/Questão 1 de/)).toBeVisible();

    await answerAllCheckpointItems(page);
    await expect(result).toBeVisible({ timeout: 10000 });
    await page.getByTestId('complete-checkpoint-btn').click();
    await expect(modal).toBeHidden();
  });

  test('abre Política de Privacidade e Termos de Serviço no app sem overflow no mobile 390×844', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);

    await page.getByTestId('sidebar-privacy-link').click();
    const legalModal = page.getByTestId('legal-document-modal');
    await expect(legalModal).toBeVisible();
    await expect(legalModal).toHaveAttribute('aria-modal', 'true');

    await page.getByTestId('legal-tab-terms').click();
    await expect(legalModal.getByRole('heading', { name: 'Termos de Serviço' })).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    const legalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(legalOverflow).toBe(false);

    await page.keyboard.press('Escape');
    await expect(legalModal).toBeHidden();
  });
});
