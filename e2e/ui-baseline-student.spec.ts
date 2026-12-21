/**
 * @file e2e/ui-baseline-student.spec.ts
 * @description UX-26 — Baseline E2E visual/a11y das views de aprendizagem (LearningPath, Sidebar em 5 hubs, AITutor, StudentAreaView, SettingsModal ARIA/Escape e zero overflow horizontal) em Desktop 1440×900 e Mobile 390×844 usando a sessão local de `vite preview` (sem criar contas no Supabase de produção).
 */
import { expect, test, type Page } from '@playwright/test';
import { E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks } from './helpers/auth';

async function loginLocalPreview(page: Page) {
  await installSynthSupabaseAuthMocks(page);
  await page.goto('/');
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await continueBtn.click();
  }
  await page.locator('input[type="email"]').fill('silaswf@gmail.com');
  await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
  await page.locator('button[type="submit"]').click();
  await expect(
    page.getByRole('button', { name: /Trilha de Aulas/i }).or(page.getByTestId('mobile-more-trigger')).first(),
  ).toBeVisible({
    timeout: 15_000,
  });
}

test.describe('UX-26: Student Learning Views UI/UX Baseline', () => {
  test('Desktop 1440×900: 5 sidebar hubs, AITutor, StudentAreaView, zero horizontal overflow and accessible SettingsModal', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width: 1440, height: 900 });

    await loginLocalPreview(page);

    // UX-21: 5 hubs temáticos visíveis na Sidebar desktop
    await expect(page.getByTestId('sidebar-hub-learn')).toBeVisible();
    await expect(page.getByTestId('sidebar-hub-practice')).toBeVisible();
    await expect(page.getByTestId('sidebar-hub-immersion')).toBeVisible();
    await expect(page.getByTestId('sidebar-hub-community')).toBeVisible();
    await expect(page.getByTestId('sidebar-hub-progress')).toBeVisible();

    // Zero overflow horizontal na Trilha
    const overflowLearn = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflowLearn).toBeLessThanOrEqual(2);

    // AITutor
    await page.getByRole('button', { name: /Conversação IA/i }).click();
    await expect(page.getByText(/Tutor de Conversação IA/i)).toBeVisible();
    const overflowTutor = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflowTutor).toBeLessThanOrEqual(2);

    // Certificados / Meu Progresso (visível para todos os papéis)
    await page.getByRole('button', { name: /Certificados/i }).click();
    const overflowProgress = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflowProgress).toBeLessThanOrEqual(2);

    // UX-19: SettingsModal acessível (role=dialog, aria-modal, Escape)
    await page.getByRole('button', { name: /Configurações/i }).first().click();
    const dialog = page.getByRole('dialog').first();
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    expect(errors).toEqual([]);
  });

  test('Mobile 390×844: zero horizontal overflow and clean navigation', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width: 390, height: 844 });

    await loginLocalPreview(page);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(2);
    expect(errors).toEqual([]);
  });
});
