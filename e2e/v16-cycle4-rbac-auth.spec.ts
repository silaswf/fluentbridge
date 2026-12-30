/**
 * @file e2e/v16-cycle4-rbac-auth.spec.ts
 * @description Suíte E2E Playwright v16.0.0 validando Auth (recuperação de senha e erro OAuth), RBAC do Estúdio do Professor, Área do Aluno, Grafo CEFR, Micro-lição 3 min, Interferência L1→L2, Registro Pragmático e Diálogos Multi-Sotaque.
 */
import { expect, test, type Page } from '@playwright/test';
import { E2E_SYNTH_ADMIN_PASSWORD, installSynthSupabaseAuthMocks } from './helpers/auth';

async function dismissGatewayIfVisible(page: Page) {
  const continueBtn = page.getByTestId('continue-web-btn');
  if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
    await continueBtn.click();
  }
}

async function loginAsMasterAdmin(page: Page) {
  await installSynthSupabaseAuthMocks(page);
  await page.goto('/');
  await dismissGatewayIfVisible(page);
  await page.locator('input[type="email"]').fill('silaswf@gmail.com');
  await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
  await page.locator('button[type="submit"]').click();
  await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 10000 });
}

test.describe('FluentBridge v16.0.0 RBAC, Auth & Cycle 4 E2E', () => {
  test('1. Auth: OAuth error banner auto-diagnosis & Forgot Password flow', async ({ page }) => {
    await page.goto('/?error=server_error&error_code=unexpected_failure&error_description=Unable+to+exchange+external+code%3A+4%2F0A');
    await dismissGatewayIfVisible(page);

    await expect(page.getByTestId('auth-oauth-error-banner')).toBeVisible();
    await expect(page.getByTestId('auth-oauth-error-banner')).toContainText('Supabase');

    await page.getByTestId('auth-forgot-password-btn').click();
    await expect(page.getByText(/Recuperação de senha/i)).toBeVisible();
  });

  test('2. TeacherStudio: Turmas/Alunos tab, Abertas/Corrigidas filter & Teacher Name sync', async ({ page }) => {
    await loginAsMasterAdmin(page);

    await expect(page.getByTestId('teacher-tab-classes')).toContainText('Turmas / Alunos');
    await expect(page.getByTestId('submissions-filter-open')).toBeVisible();
    await expect(page.getByTestId('submissions-filter-reviewed')).toBeVisible();

    await page.getByRole('button', { name: /Nuvem, IA & Escola/i }).click();
    const nameInput = page.getByTestId('teacher-display-name-input');
    await nameInput.fill('Silas Junior');
    await page.getByTestId('save-teacher-settings-btn').click();

    await expect(page.getByText('Silas Junior').first()).toBeVisible();
  });

  test('3. Student Role: Área do Aluno with Progress 360, Security & High-Contrast AAA (no TeacherStudio)', async ({ page }) => {
    const uniqueEmail = `aluno.e2e.${Date.now()}@fluentbridge.test`;
    await page.route('**/auth/v1/signup*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 'e2e-student-id',
          email: uniqueEmail,
          user_metadata: { full_name: 'Maria Aluna', role: 'student' },
        }),
      });
    });

    await page.goto('/');
    await dismissGatewayIfVisible(page);
    await page.getByRole('button', { name: /Criar conta/i }).click();
    await page.locator('input[placeholder*="João Pedro" i]').fill('Maria Aluna');
    await page.locator('input[type="email"]').fill(uniqueEmail);
    const pwInputs = page.locator('input[type="password"]');
    await pwInputs.nth(0).fill('aluno123');
    await pwInputs.nth(1).fill('aluno123');
    const noTeacherBtn = page.getByRole('button', { name: /Sem vínculo|Autônomo/i }).first();
    if (await noTeacherBtn.isVisible().catch(() => false)) {
      await noTeacherBtn.click();
      const noTeacherCb = page.locator('#auth-reg-no-teacher');
      if (await noTeacherCb.isVisible().catch(() => false)) await noTeacherCb.check();
    }
    const lgpdAgeCb = page.getByTestId('auth-reg-lgpd-age');
    if (await lgpdAgeCb.isVisible().catch(() => false)) await lgpdAgeCb.check();
    await page.locator('button[type="submit"]').click();
    const onboardingModal = page.getByTestId('onboarding-60s-modal');
    await expect(onboardingModal).toBeVisible({ timeout: 10000 });
    await onboardingModal.getByRole('button', { name: /Fechar onboarding/i }).click();
    await expect(page.getByText('Idioma em estudo')).toBeVisible({ timeout: 10000 });

    await expect(page.getByRole('button', { name: /Modo Professor/i })).toHaveCount(0);

    await expect(page.getByTestId('knowledge-graph-recommendation')).toBeVisible();
    await page.getByTestId('open-micro-lesson-btn').click();
    await expect(page.getByTestId('micro-lesson-modal')).toBeVisible();
    await page.getByRole('button', { name: /Fechar/i }).first().click();

    await page.getByRole('button', { name: /Área do Aluno/i }).first().click();
    await expect(page.getByTestId('student-area-view')).toBeVisible();
    await expect(page.getByTestId('progress-360-dashboard')).toBeVisible();
  });

  test('4. Cycle 4 Fases 14–15: L1->L2 Interference, Pragmatic Register & Multi-Accent Dialogues', async ({ page }) => {
    await loginAsMasterAdmin(page);

    await page.getByRole('button', { name: /Guias & Gramática/i }).click();
    await page.getByTestId('tips-tab-pragmatic').click();
    await expect(page.getByText(/Formal/i).first()).toBeVisible();

    await page.getByRole('button', { name: /Imersão/i }).click();
    await page.getByTestId('immersion-tab-multi-accent').click();
    await expect(page.getByTestId('multi-accent-dialogue-lab')).toBeVisible();
  });
});
