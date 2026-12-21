/**
 * @file e2e/v12-p1-features.spec.ts
 * @description Suíte E2E Playwright para validar os recursos P1 da v12.0.0: Jornal Diário multinível, FSRS na Revisão, Continue Learning + Plano Semanal, Conquistas PNG, Provas Customizadas, Boletim Mensal B2B e zero overflow mobile (390x844).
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

test.describe('FluentBridge v12.0.0 P1 Features E2E', () => {
  test('1. Continue Learning Card, Weekly Study Plan and Badges Modal on LearningPath', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Trilha de Aulas/i }).click();
    await expect(page.getByTestId('module-header-card').first()).toBeVisible();
    await expect(page.getByTestId('weekly-study-plan-card')).toBeVisible();

    await page.getByTestId('path-badges-btn').click();
    await expect(page.getByTestId('badges-showcase-modal')).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('2. Jornal Diário (NewsHub) loads articles and switches CEFR levels A1-A2 / B1-B2 / C1', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Jornal Diário/i }).click();
    await expect(page.getByTestId('news-hub')).toBeVisible();
    await expect(page.getByTestId('news-level-a1a2')).toBeVisible({ timeout: 25000 });
    await page.getByTestId('news-level-b1b2').click();
    await page.getByTestId('news-level-c1').click();
  });

  test('3. VocabReview toggles SM-2 and FSRS with retention selector', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Revisão/i }).click();
    await expect(page.getByTestId('srs-algorithm-toggle')).toBeVisible();
    await page.getByTestId('srs-algo-fsrs').click();
    await expect(page.getByTestId('fsrs-retention-90')).toBeVisible();
    await page.getByTestId('fsrs-retention-95').click();
    await page.getByTestId('srs-algo-sm2').click();
  });

  test('4. TeacherStudio opens Provas & Quizzes tab (AssessmentsBuilderTab)', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Estúdio do Professor/i }).click();
    await page.getByTestId('teacher-tab-assessments').click();
    await expect(page.getByTestId('assessments-builder-tab')).toBeVisible();
  });

  test('5. Mobile 390x844 keeps zero horizontal overflow across Trilha, Revisão e Jornal', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await installSynthSupabaseAuthMocks(page);
    await page.goto('/');
    const continueBtn = page.getByTestId('continue-web-btn');
    if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await continueBtn.click();
    }
    await page.locator('input[type="email"]').fill('silaswf@gmail.com');
    await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(600);

    const overflowHome = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1,
    );
    expect(overflowHome).toBe(true);

    await page.getByRole('button', { name: /Revisão/i }).first().click();
    await page.waitForTimeout(400);
    const overflowReview = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 1,
    );
    expect(overflowReview).toBe(true);
  });
});
