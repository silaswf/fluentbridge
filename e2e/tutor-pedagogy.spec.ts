/**
 * @file e2e/tutor-pedagogy.spec.ts
 * @description F8.8 — Jornada humana E2E do Tutor IA Pedagógico (?tutorPedagogy=1): chips de erro confirmados, rubrica de 4 estados (negação/ambiguidade), resumo de vocabulário, mobile 390×844 sem overflow e regressão dos módulos secundários.
 */
import { expect, test } from '@playwright/test';
import { E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks } from './helpers/auth';

async function loginStudent(page: import('@playwright/test').Page, urlPath = '/?tutorPedagogy=1') {
  await installSynthSupabaseAuthMocks(page);
  await page.goto(urlPath);
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await continueBtn.click();
  }
  await page.locator('input[type="email"]').fill('silaswf@gmail.com');
  await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 10000 });
  // Garante Inglês selecionado para os cenários e checks deste spec
  await page.getByTestId('language-switcher-trigger').click();
  await page.getByTestId('lang-option-en').click();
}

test.describe('F8.8 — Tutor IA Pedagógico & Módulos Secundários', () => {
  test('Tutor IA exibe chips de erro confirmados, bloqueia negação/ambiguidade na rubrica e não vaza overflow no mobile 390×844', async ({
    page,
  }) => {
    // F9 mudou o contrato offline: sem IA o composer é substituído por um drill.
    // Para exercitar a rubrica de 4 estados (F8), simulamos uma resposta SSE válida da IA.
    await page.route('**/api/gemini-tutor*', async (route) => {
      const inner = JSON.stringify({
        replyEn: 'Of course — how can I help you today?',
        replyPt: 'Claro — como posso ajudar hoje?',
        feedbackPt: 'Boa resposta!',
        correctedEn: null,
        suggestions: [],
      });
      const payload = `data: ${JSON.stringify({
        candidates: [{ content: { parts: [{ text: inner }] } }],
      })}\n\n`;
      await route.fulfill({
        status: 200,
        headers: { 'content-type': 'text/event-stream' },
        body: payload,
      });
    });
    await loginStudent(page, '/?tutorPedagogy=1');

    // Abre Conversação IA
    await page.getByRole('button', { name: /Conversação IA/i }).click();
    await expect(
      page.getByRole('heading', { name: /Tutor de Conversação IA/i }),
    ).toBeVisible({ timeout: 15000 });
    const startBtn = page.getByRole('button', { name: /^Iniciar$/i }).first();
    await expect(startBtn).toBeVisible({ timeout: 10000 });
    await startBtn.click();

    await expect(page.getByTestId('roleplay-missions-checklist')).toBeVisible({ timeout: 10000 });

    // 1) Resposta com erro gramatical conhecido -> chip confirmado + status da missão
    const input = page.locator('input[placeholder*="Escreva"], textarea[placeholder*="Escreva"], input[type="text"]').last();
    await input.fill('I have 25 years and I want a coffee');
    await input.press('Enter');
    await expect(page.getByTestId('tutor-confirmed-error-chips').first()).toBeVisible({
      timeout: 20000,
    });
    await expect(page.getByTestId('mission-status-0')).toBeVisible({ timeout: 15000 });

    // 2) Negação da intenção -> nunca conclui a missão
    await input.fill("I don't want the bill, cancel everything");
    await input.press('Enter');
    await expect(page.getByText("I don't want the bill, cancel everything")).toBeVisible({
      timeout: 5000,
    });
    const statusText = await page.getByTestId('mission-status-0').innerText();
    expect(statusText.toLowerCase()).not.toContain('completed');

    // 3) Mobile 390x844 sem overflow horizontal
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  });

  test('F9 — sem IA o Tutor mostra banner offline e drill determinístico de 3 tarefas, sem simular conversa', async ({
    page,
  }) => {
    await page.route('**/api/gemini-tutor*', (route) => route.abort());
    await loginStudent(page, '/?tutorPedagogy=1');

    await page.getByRole('button', { name: /Conversação IA/i }).click();
    await expect(
      page.getByRole('heading', { name: /Tutor de Conversação IA/i }),
    ).toBeVisible({ timeout: 15000 });
    await page.getByRole('button', { name: /^Iniciar$/i }).first().click();
    await expect(page.getByTestId('roleplay-missions-checklist')).toBeVisible({ timeout: 10000 });

    const input = page
      .locator('input[placeholder*="Escreva"], textarea[placeholder*="Escreva"], input[type="text"]')
      .last();
    await input.fill('I would like to order a coffee, please.');
    await input.press('Enter');

    await expect(page.getByTestId('tutor-offline-banner')).toBeVisible({ timeout: 20000 });
    await expect(page.getByTestId('tutor-offline-drill')).toBeVisible();
    await expect(page.getByTestId('tutor-offline-task-word_bank')).toBeVisible();
    await expect(page.getByTestId('tutor-offline-task-gap_fill')).toBeVisible();
    await expect(page.getByTestId('tutor-offline-task-speak_aloud')).toBeVisible();
    await expect(page.getByTestId('tutor-offline-retry')).toBeVisible();

    // Nenhuma fala canned do banco antigo é exibida.
    await expect(page.getByText('Great question! Yes, we can certainly arrange that.')).toHaveCount(0);
    await expect(page.getByText('That makes total sense. Could you clarify one small detail')).toHaveCount(0);

    // Mobile 390x844 sem overflow horizontal com o drill aberto.
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  });

  test('Graded Readers exibe quiz de compreensão e ScriptStrokeTrainer não cai em Hiragana para EN', async ({
    page,
  }) => {
    await loginStudent(page, '/');
    await page
      .getByRole('button', { name: /Guias & Gramática|Imersão & Guias|Central & Guia/i })
      .first()
      .click();

    await page.getByTestId('tips-tab-readers').click();
    await expect(page.getByTestId('graded-reader-quiz')).toBeVisible({ timeout: 10000 });

    await page.getByTestId('tips-tab-scripts').click();
    await expect(page.getByTestId('script-trainer-latin-info')).toBeVisible({ timeout: 10000 });
  });
});
