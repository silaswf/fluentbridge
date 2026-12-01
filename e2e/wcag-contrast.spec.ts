/**
 * @file e2e/wcag-contrast.spec.ts
 * @description Suíte E2E Playwright (Cycle 3 P0 #52) validando zero violações de contraste WCAG 2.1 AA via @axe-core/playwright em Light Mode e Dark Mode nas principais telas do FluentBridge.
 */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function loginAsMasterAdmin(page: Page) {
  await page.goto('/');
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await continueBtn.click();
  }
  await page.locator('input[type="email"]').fill('silaswf@gmail.com');
  await page.locator('input[type="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 10000 });
}

async function setThemeMode(page: Page, mode: 'light' | 'dark') {
  const wantDark = mode === 'dark';
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const isDark = await page.evaluate(() =>
      document.documentElement.classList.contains('dark'),
    );
    if (isDark === wantDark) return;

    const themeBtn = page.getByRole('button', { name: /^Tema/i }).first();
    if (await themeBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
      await themeBtn.click();
      await page.waitForTimeout(150);
    } else {
      await page.evaluate((dark) => {
        document.documentElement.classList.toggle('dark', dark);
      }, wantDark);
      return;
    }
  }
  await page.evaluate((dark) => {
    document.documentElement.classList.toggle('dark', dark);
  }, wantDark);
}

async function assertZeroContrastViolations(page: Page, label: string) {
  await page.waitForTimeout(200);
  const results = await new AxeBuilder({ page })
    .withRules(['color-contrast'])
    .analyze();

  const summary = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    nodeCount: v.nodes.length,
    sampleHtml: v.nodes[0]?.html ?? '',
    failureSummary: v.nodes[0]?.failureSummary ?? '',
  }));

  expect(
    results.violations,
    `[${label}] Encontradas violações WCAG color-contrast:\n${JSON.stringify(summary, null, 2)}`,
  ).toHaveLength(0);
}

test.describe('FluentBridge WCAG 2.1 AA Contrast Audit (Light & Dark)', () => {
  test('1. AuthScreen & Student Core Views (LearningPath, SpecializedTracksHub, VocabReview)', async ({
    page,
  }) => {
    await page.goto('/');
    const continueBtn = page.getByTestId('continue-web-btn');
    if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await continueBtn.click();
    }
    await expect(page.locator('input[type="email"]')).toBeVisible({ timeout: 10000 });
    await assertZeroContrastViolations(page, 'AuthScreen (Light)');

    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
    });
    await assertZeroContrastViolations(page, 'AuthScreen (Dark)');
    await page.evaluate(() => {
      document.documentElement.classList.remove('dark');
    });

    await page.locator('input[type="email"]').fill('silaswf@gmail.com');
    await page.locator('input[type="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 10000 });

    for (const mode of ['light', 'dark'] as const) {
      await setThemeMode(page, mode);

      await page.getByRole('button', { name: /Trilha de Aulas/i }).click();
      await expect(page.getByTestId('continue-learning-card')).toBeVisible();
      await assertZeroContrastViolations(page, `LearningPath (${mode})`);

      await page.getByRole('button', { name: /Trilhas Especializadas/i }).click();
      await expect(page.getByTestId('specialized-tracks-hub')).toBeVisible();
      await assertZeroContrastViolations(page, `SpecializedTracksHub (${mode})`);

      await page.getByRole('button', { name: /Revisão/i }).click();
      await expect(page.getByTestId('srs-algorithm-toggle')).toBeVisible();
      await assertZeroContrastViolations(page, `VocabReview (${mode})`);
    }
  });

  test('2. Immersion, AI Tutor, Community, Live Classroom & Mock Exams', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);

    for (const mode of ['light', 'dark'] as const) {
      await setThemeMode(page, mode);

      await page.getByRole('button', { name: /Jornal Diário/i }).click();
      await expect(page.getByTestId('news-hub')).toBeVisible();
      await expect(page.getByTestId('news-level-a1a2')).toBeVisible({ timeout: 25000 });
      await assertZeroContrastViolations(page, `NewsHub (${mode})`);

      await page.getByRole('button', { name: /Conversação IA/i }).click();
      await expect(page.getByText(/Tutor de Conversação IA/i)).toBeVisible();
      await assertZeroContrastViolations(page, `AITutor (${mode})`);

      await page.getByRole('button', { name: /Comunidade/i }).click();
      await expect(page.getByTestId('school-weekly-challenge-card')).toBeVisible();
      await assertZeroContrastViolations(page, `CommunityHub (${mode})`);

      await page.getByRole('button', { name: /Ao Vivo/i }).click();
      await expect(page.getByTestId('live-classroom-view')).toBeVisible();
      await assertZeroContrastViolations(page, `LiveClassroomView (${mode})`);

      await page.getByRole('button', { name: /Simulados/i }).click();
      await expect(page.getByText(/Simulados de Proficiência/i)).toBeVisible();
      await assertZeroContrastViolations(page, `MockExamHub (${mode})`);
    }
  });

  test('3. TeacherStudio & AdminPanel', async ({ page }) => {
    await loginAsMasterAdmin(page);

    for (const mode of ['light', 'dark'] as const) {
      await setThemeMode(page, mode);

      await page.getByRole('button', { name: /Estúdio do Professor/i }).click();
      await expect(page.getByTestId('teacher-tab-heatmap')).toBeVisible();
      await assertZeroContrastViolations(page, `TeacherStudio (${mode})`);

      await page.getByRole('button', { name: /Admin Mestre/i }).click();
      await expect(page.getByText(/Painel Administrativo do Sistema/i)).toBeVisible();
      await assertZeroContrastViolations(page, `AdminPanel (${mode})`);
    }
  });
});
