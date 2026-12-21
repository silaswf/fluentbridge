/**
 * @file e2e/visual-regression.spec.ts
 * @description Suíte E2E Playwright (Cycle 3 P1 #53) de regressão visual e layout responsivo (Desktop 1440x900 e Mobile 390x844, Light/Dark) com verificação de overflow, bounding box, luminância Dark Mode e snapshots.
 */
import { expect, test, type Page, type TestInfo } from '@playwright/test';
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

async function setThemeMode(page: Page, mode: 'light' | 'dark') {
  const wantDark = mode === 'dark';
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const isDark = await page.evaluate(() =>
      document.documentElement.classList.contains('dark'),
    );
    if (isDark === wantDark) return;

    const themeBtn = page
      .locator('button[title^="Tema:"], button[aria-label="Alternar tema"]')
      .first();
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

async function getBackgroundRgb(page: Page): Promise<{ raw: string; luminance: number }> {
  return page.evaluate(() => {
    const target = document.querySelector('main') ?? document.body;
    let el: HTMLElement | null = target as HTMLElement;
    let bg = 'rgba(0, 0, 0, 0)';
    while (el) {
      const style = window.getComputedStyle(el).backgroundColor;
      if (style && style !== 'rgba(0, 0, 0, 0)' && style !== 'transparent') {
        bg = style;
        break;
      }
      el = el.parentElement;
    }
    const match = bg.match(/\d+(\.\d+)?/g);
    const [r = 255, g = 255, b = 255] = (match ?? []).map(Number);
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return { raw: bg, luminance };
  });
}

async function assertLayoutAndCapture(
  page: Page,
  testInfo: TestInfo,
  snapshotName: string,
) {
  await page.waitForTimeout(250);

  const noHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  expect(
    noHorizontalOverflow,
    `[${snapshotName}] Detectado overflow horizontal`,
  ).toBe(true);

  const mainLocator = page.locator('main').first();
  const region = (await mainLocator.count()) > 0 ? mainLocator : page.locator('body');
  const box = await region.boundingBox();
  expect(box, `[${snapshotName}] Região principal sem boundingBox`).not.toBeNull();
  expect(box!.width, `[${snapshotName}] Largura insuficiente`).toBeGreaterThan(200);
  expect(box!.height, `[${snapshotName}] Altura insuficiente`).toBeGreaterThan(200);

  const screenshot = await page.screenshot({ fullPage: false });
  await testInfo.attach(`${snapshotName}.png`, {
    body: screenshot,
    contentType: 'image/png',
  });

  if (process.env.VISUAL_STRICT === '1') {
    await expect(page).toHaveScreenshot(`${snapshotName}.png`, {
      maxDiffPixelRatio: 0.03,
    });
  }
}

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
] as const;

test.describe('FluentBridge Visual Regression & Responsive Layout', () => {
  test.setTimeout(120_000);
  for (const vp of VIEWPORTS) {
    test(`${vp.name} (${vp.width}x${vp.height}) Light & Dark across key views`, async ({
      page,
    }, testInfo) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      // AuthScreen
      await page.goto('/');
      const continueBtn = page.getByTestId('continue-web-btn');
      if (await continueBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await continueBtn.click();
      }
      await expect(page.locator('input[type="email"]')).toBeVisible({ timeout: 10000 });
      await assertLayoutAndCapture(page, testInfo, `auth-${vp.name}-light`);

      await page.evaluate(() => {
        document.documentElement.classList.add('dark');
      });
      await assertLayoutAndCapture(page, testInfo, `auth-${vp.name}-dark`);
      await page.evaluate(() => {
        document.documentElement.classList.remove('dark');
      });

      // Login
      await installSynthSupabaseAuthMocks(page);
      await page.locator('input[type="email"]').fill('silaswf@gmail.com');
      await page.locator('input[type="password"]').fill(E2E_SYNTH_ADMIN_PASSWORD);
      await page.locator('button[type="submit"]').click();
      await expect(page.locator('main')).toBeVisible({ timeout: 10000 });

      const views: Array<{
        key: string;
        navigate: () => Promise<void>;
      }> = [
        {
          key: 'learning-path',
          navigate: async () => {
            if (vp.name === 'mobile') {
              await page.getByTestId('mobile-nav-learn').click();
            } else {
              await page.getByRole('button', { name: /Trilha de Aulas/i }).first().click();
            }
            await expect(page.getByTestId('module-header-card').first()).toBeVisible();
          },
        },
        {
          key: 'news-hub',
          navigate: async () => {
            const newsBtn = page.getByRole('button', { name: /Jornal Diário/i }).first();
            if (await newsBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
              await newsBtn.click();
            } else {
              await page.getByRole('button', { name: /^Mais/i }).first().click();
              await page.getByRole('button', { name: /Jornal/i }).first().click();
            }
            await expect(page.getByTestId('news-level-a1a2')).toBeVisible({
              timeout: 25000,
            });
          },
        },
        {
          key: 'specialized-tracks',
          navigate: async () => {
            const tracksBtn = page
              .getByRole('button', { name: /Trilhas Especializadas/i })
              .first();
            if (await tracksBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
              await tracksBtn.click();
            } else {
              await page.getByRole('button', { name: /^Mais/i }).first().click();
              await page
                .getByRole('button', { name: /Trilhas Pro|Trilhas Especializadas/i })
                .first()
                .click();
            }
            await expect(page.getByTestId('specialized-tracks-hub')).toBeVisible();
          },
        },
        {
          key: 'community-hub',
          navigate: async () => {
            const commBtn = page.getByRole('button', { name: /Comunidade/i }).first();
            if (await commBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
              await commBtn.click();
            } else {
              await page.getByRole('button', { name: /^Mais/i }).first().click();
              await page.getByRole('button', { name: /Comunidade/i }).first().click();
            }
            await expect(page.getByTestId('school-weekly-challenge-card')).toBeVisible();
          },
        },
        {
          key: 'teacher-studio',
          navigate: async () => {
            const teacherBtn = page
              .getByRole('button', { name: /Estúdio do Professor/i })
              .first();
            if (await teacherBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
              await teacherBtn.click();
            } else {
              await page.getByRole('button', { name: /^Mais/i }).first().click();
              await page
                .getByRole('button', { name: /Professor|Estúdio do Professor/i })
                .first()
                .click();
            }
            await expect(page.getByTestId('teacher-tab-heatmap')).toBeVisible();
          },
        },
      ];

      for (const view of views) {
        await view.navigate();

        await setThemeMode(page, 'light');
        const lightBg = await getBackgroundRgb(page);
        await assertLayoutAndCapture(page, testInfo, `${view.key}-${vp.name}-light`);

        await setThemeMode(page, 'dark');
        const darkBg = await getBackgroundRgb(page);
        expect(
          darkBg.raw,
          `[${view.key}-${vp.name}] Fundo em Dark Mode deve diferir do Light Mode`,
        ).not.toBe(lightBg.raw);
        expect(
          darkBg.luminance,
          `[${view.key}-${vp.name}] Luminância em Dark Mode deve ser genuinamente escura`,
        ).toBeLessThan(0.3);
        await assertLayoutAndCapture(page, testInfo, `${view.key}-${vp.name}-dark`);
      }

      // Garante login helper referenciado se necessário
      void loginAsMasterAdmin;
    });
  }
});
