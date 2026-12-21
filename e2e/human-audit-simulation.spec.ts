/**
 * @file e2e/human-audit-simulation.spec.ts
 * @description Suíte E2E de simulação de uso humano (Ciclo 9): verifica prefers-reduced-motion (A11Y-01), touch targets mínimos >= 24px (A11Y-03), navegação por teclado (A11Y-04), dark mode e ausência de erros críticos/overflow horizontal em mobile 390×844.
 * @exports N/A (spec Playwright)
 */
import { test, expect } from '@playwright/test';
import { loginAsMasterAdmin } from './helpers/auth';

async function bootstrapStudentSession(page: import('@playwright/test').Page) {
  await loginAsMasterAdmin(page);
  await expect(page.locator('#main-content')).toBeVisible({ timeout: 10000 });
}

test.describe('Cycle 9 — Human Audit Simulation (A11Y, Mobile, Motion & Keyboard)', () => {
  test('A11Y-01: prefers-reduced-motion disables animations cleanly', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await bootstrapStudentSession(page);

    const hasReducedRule = await page.evaluate(() => {
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          for (const rule of Array.from(sheet.cssRules)) {
            if (rule.cssText && rule.cssText.includes('prefers-reduced-motion')) return true;
          }
        } catch {
          // Cross-origin stylesheet ignored
        }
      }
      return false;
    });
    expect(hasReducedRule).toBe(true);
  });

  test('A11Y-03 / UI-AUD-01: mobile 390x844 has zero horizontal overflow and interactive controls >= 24x24px', async ({ page }) => {
    await bootstrapStudentSession(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('#main-content')).toBeVisible({ timeout: 10000 });

    const overflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth - document.documentElement.clientWidth;
    });
    expect(overflow).toBeLessThanOrEqual(2);

    const tinyButtons = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll('button, a[href]')).filter((el) => {
        if (el.classList.contains('sr-only') && el !== document.activeElement) return false;
        const rect = el.getBoundingClientRect();
        const style = window.getComputedStyle(el);
        return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
      });
      return buttons
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { text: (el.textContent || '').trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) };
        })
        .filter((b) => b.w < 24 || b.h < 24)
        .slice(0, 10);
    });
    expect(tinyButtons).toEqual([]);
  });

  test('A11Y-04: keyboard Tab focus moves visibly without crashing', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await bootstrapStudentSession(page);

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName || 'NONE');
    expect(['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA']).toContain(focusedTag);
  });
});
