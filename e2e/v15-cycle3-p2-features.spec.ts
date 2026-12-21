/**
 * @file e2e/v15-cycle3-p2-features.spec.ts
 * @description Suíte E2E Playwright v15.0.0 (Cycle 3 P2) validando LiveClassroom 2.0 (Google Meet, guia OAuth e ata por transcrição), Caderno de Collocations & Phrasal Verbs, Exame Oral Encadeado (Partes 1–3), CommunityHub 3.0 (Clube de Leitura de Notícias e Desafio Interturmas) e Auditoria de Worker no AdminPanel.
 */
import { expect, test, type Page } from '@playwright/test';
import { E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks } from './helpers/auth';

async function loginAsMasterAdmin(page: Page) {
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

test.describe('FluentBridge v15.0.0 Cycle 3 P2 Features E2E', () => {
  test('1. LiveClassroom 2.0: Google Meet provider, auto-Meet button, setup guide & Transcript Minutes', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Ao Vivo/i }).click();

    const providerSelect = page.getByTestId('live-provider-select');
    await expect(providerSelect).toBeVisible();
    await providerSelect.selectOption('google_meet');

    await expect(page.getByTestId('live-auto-meet-btn')).toBeVisible();

    const setupGuide = page.getByTestId('google-meet-setup-guide');
    await expect(setupGuide).toBeVisible();
    await setupGuide.getByRole('button').first().click();
    await setupGuide.getByRole('button', { name: /Modo B/i }).click();
    await expect(setupGuide.getByText(/Google Cloud Console/i).first()).toBeVisible();
    await expect(setupGuide.getByText(/wrangler secret put/i).first()).toBeVisible();

    await page.getByTestId('live-session-title-input').fill('Aula Meet v15');
    await page.getByTestId('schedule-live-session-btn').click();

    await expect(page.getByText('Aula Meet v15')).toBeVisible();
    await page.getByRole('button', { name: /^Notas$/i }).first().click();

    await expect(page.getByTestId('live-transcript-panel')).toBeVisible();
    await expect(page.getByTestId('live-generate-minutes-btn')).toBeVisible();
  });

  test('2. VocabReview: Collocations & Phrasal Verbs tab', async ({ page }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Revisão & Vocab/i }).click();

    const collocationsTab = page.getByTestId('vocab-tab-collocations');
    await expect(collocationsTab).toBeVisible();
    await collocationsTab.click();

    const notebook = page.getByTestId('collocations-notebook');
    await expect(notebook).toBeVisible();
    await expect(
      notebook.getByText(/Phrasal Verbs, Idioms e Colocações Naturais/i),
    ).toBeVisible();
  });

  test('3. MockExamHub: Chained Oral Exam (Part 1–3)', async ({ page }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Simulados/i }).click();

    const openBtn = page.getByTestId('open-chained-oral-exam-btn');
    await expect(openBtn).toBeVisible();
    await openBtn.click();

    const panel = page.getByTestId('chained-oral-exam-panel');
    await expect(panel).toBeVisible();

    await page
      .getByTestId('chained-oral-answer-input')
      .fill(
        'I enjoy working on international software projects because I collaborate with diverse teams every day.',
      );
    await page.getByTestId('chained-oral-submit-btn').click();

    await expect(
      panel.getByText(/Parte 2 · Experiência Pessoal/i).first(),
    ).toBeVisible();
  });

  test('4. CommunityHub 3.0: News Reading Club & Interclass Cooperative Challenge', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Comunidade/i }).click();

    await expect(page.getByTestId('news-reading-club-card')).toBeVisible();
    await expect(page.getByTestId('interclass-challenge-card')).toBeVisible();
  });

  test('5. AdminPanel: Worker Audit Panel (Rate Limits, Feeds, R2 & Secrets)', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Admin Mestre/i }).click();
    await page.getByTestId('admin-tab-security').click();

    await expect(page.getByTestId('admin-worker-audit-panel')).toBeVisible();
  });
});
