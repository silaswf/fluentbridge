/**
 * @file e2e/v14-cycle3-features.spec.ts
 * @description Suíte E2E Playwright v14.0.0 (Cycle 3) validando Jornal FluentBridge 2.0 (categorias, arquivo e ditado), busca instantânea via Web Worker, badge IRT no LessonPlayer, Barge-In Full-Duplex no AITutor e Mapa de Calor CEFR + Boletim 1:1 no Estúdio do Professor.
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

test.describe('FluentBridge v14.0.0 Cycle 3 Features E2E', () => {
  test('1. Jornal FluentBridge 2.0: 5 category filters, archive select & dictation gap-fill', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Jornal Diário/i }).click();
    await expect(page.getByTestId('news-hub')).toBeVisible();
    await expect(page.getByTestId('news-level-a1a2')).toBeVisible({ timeout: 25000 });

    const categoryTestIds = [
      'news-category-all',
      'news-category-atualidades',
      'news-category-politica',
      'news-category-esportes',
      'news-category-curiosidades',
      'news-category-cultura',
    ];
    for (const id of categoryTestIds) {
      await expect(page.getByTestId(id)).toBeVisible();
    }

    await page.getByTestId('news-category-cultura').click();
    await page.getByTestId('news-category-all').click();

    await expect(page.getByTestId('news-archive-select')).toBeVisible();

    await expect(page.getByTestId('news-dictation-section')).toBeVisible();
    const dictationInput = page.getByTestId('news-dictation-input-0');
    await expect(dictationInput).toBeVisible();
    await dictationInput.fill('language');
    await page.getByTestId('news-dictation-check-btn').click();
  });

  test('2. Web Worker Instant Search in LearningPath & VocabReview catalog', async ({
    page,
  }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Trilha de Aulas/i }).click();

    const pathSearch = page.getByTestId('learning-path-search-input');
    await expect(pathSearch).toBeVisible();
    await pathSearch.fill('airport');
    await page.waitForTimeout(250);
    await pathSearch.fill('');

    await page.getByRole('button', { name: /Revisão & Vocab/i }).click();
    const catalogBtn = page.getByRole('button', { name: /Espiar catálogo/i });
    if (await catalogBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await catalogBtn.click();
    } else {
      await page.getByRole('button', { name: /Lista/i }).first().click();
    }

    const vocabSearch = page.getByTestId('vocab-catalog-search-input');
    await expect(vocabSearch).toBeVisible();
    await vocabSearch.fill('hello');
    await page.waitForTimeout(250);
  });

  test('3. IRT Adaptive Difficulty Badge in LessonPlayer', async ({ page }) => {
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Trilha de Aulas/i }).click();

    await expect(page.getByTestId('module-header-card').first()).toBeVisible();
    await page
      .getByRole('button', { name: /^(Começar|Refazer|Continuar)$/i })
      .first()
      .click();

    await expect(page.getByTestId('irt-difficulty-badge')).toBeVisible({
      timeout: 10000,
    });
  });

  test('4. AITutor Full-Duplex Barge-In Toggle', async ({ page }) => {
    await page.addInitScript(() => {
      if (navigator.mediaDevices) {
        navigator.mediaDevices.getUserMedia = async () =>
          ({
            getTracks: () => [{ stop: () => {} }],
          }) as unknown as MediaStream;
      }
    });

    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Conversação IA/i }).click();
    await expect(page.getByText(/Tutor de Conversação IA/i)).toBeVisible();

    await page.locator('article button', { hasText: /^Iniciar$/ }).first().click();
    await page.getByRole('button', { name: /Chamada IA/i }).click();

    const bargeInToggle = page.getByTestId('barge-in-toggle');
    await expect(bargeInToggle).toBeVisible({ timeout: 10000 });
    const initialPressed = await bargeInToggle.getAttribute('aria-pressed');
    await bargeInToggle.click();
    const nextPressed = await bargeInToggle.getAttribute('aria-pressed');
    expect(nextPressed).not.toBe(initialPressed);
  });

  test('5. B2B 4.0 CEFR Heatmap & Boletim 1:1 Modal in TeacherStudio', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const storageKey = 'fluentbridge_platform_v3';
      const existingRaw = window.localStorage.getItem(storageKey);
      const base = existingRaw ? JSON.parse(existingRaw) : {};
      const users = Array.isArray(base.users) ? base.users : [];
      if (!users.some((u: { id?: string }) => u.id === 'e2e-synth-student-1')) {
        users.push({
          id: 'e2e-synth-student-1',
          name: 'Aluno Sintetico E2E',
          email: 'synth.student@example.test',
          password: '',
          role: 'student',
          classId: 'class-a1',
          avatarColor: '#2563EB',
          activeLanguage: 'en',
          recommendedLevel: 'B1',
          recommendedLevelByLanguage: { en: 'B1' },
          skillScores: { listening: 78, reading: 82, speaking: 64, writing: 71 },
          xp: 320,
          streak: 3,
          completedTopicIds: [],
        });
      }
      window.localStorage.setItem(storageKey, JSON.stringify({ ...base, users }));
    });
    await loginAsMasterAdmin(page);
    await page.getByRole('button', { name: /Estúdio do Professor/i }).click();
    await page.getByTestId('teacher-tab-heatmap').click();

    await expect(page.getByTestId('cefr-heatmap-view')).toBeVisible();
    await expect(page.getByTestId('cefr-heatmap-table')).toBeVisible();
    await expect(page.getByTestId('export-class-csv-btn')).toBeEnabled();

    await page.getByRole('button', { name: /Boletim 1:1/i }).first().click();
    await expect(page.getByTestId('student-individual-report-modal')).toBeVisible();
    await expect(page.getByTestId('student-report-print-btn')).toBeVisible();
    await expect(page.getByTestId('student-report-csv-btn')).toBeVisible();
  });
});
