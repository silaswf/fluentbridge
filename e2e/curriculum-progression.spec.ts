/**
 * @file e2e/curriculum-progression.spec.ts
 * @description F2 — E2E do gate suave de pré-requisitos: selo "Recomendado após" e override "Praticar mesmo assim" na trilha.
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

  // O estado sincronizado da conta pode abrir em outro idioma; fixamos inglês para
  // validar os pré-requisitos curriculares do syllabus EN.
  await page.getByTestId('language-switcher-trigger').click();
  await page.getByTestId('lang-option-en').click();
  await expect(page.getByTestId('language-switcher-trigger')).toContainText('Inglês');
  await page.getByRole('button', { name: /Trilha de Aulas/i }).click();
}

test.describe('Ciclo 6 — progressão curricular (soft gate)', () => {
  test('B1 sem pré-requisito mostra selo e permite praticar mesmo assim', async ({ page }) => {
    await loginAsMasterAdmin(page);

    const search = page.getByTestId('learning-path-search-input');
    await search.fill('Entrevista Técnica');
    await expect(search).toHaveValue('Entrevista Técnica');

    const badge = page.getByTestId('prerequisite-badge-en-v9-b1-1');
    await expect(badge).toBeVisible({ timeout: 15000 });
    await expect(badge).toContainText('Recomendado após');

    const article = page.locator('article', { hasText: 'Entrevista Técnica' }).first();
    await article.getByRole('button', { name: /Começar|Continuar/i }).click();

    await expect(page.getByText('Pré-requisito recomendado')).toBeVisible();
    await page.getByRole('button', { name: 'Praticar mesmo assim' }).click();

    await expect(page.getByTestId('unit-vocab-drawer-btn')).toBeVisible({ timeout: 15000 });
  });
});
