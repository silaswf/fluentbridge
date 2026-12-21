/**
 * @file src/utils/accessibility.ts
 * @description Preferências de acessibilidade: escala de fonte e helpers de contraste AAA/navegação por teclado.
 * @exports FontScale, FONT_SCALE_LABELS, loadStoredFontScale, saveFontScale, applyFontScale, loadStoredHighContrast, saveHighContrast, applyHighContrast
 */
export type FontScale = 'sm' | 'md' | 'lg' | 'xl';

const FONT_SCALE_KEY = 'fb_font_scale_v1';
const HIGH_CONTRAST_KEY = 'fb_high_contrast_v1';

export const FONT_SCALE_LABELS: Record<FontScale, string> = {
  sm: 'A-',
  md: 'A',
  lg: 'A+',
  xl: 'A++',
};

export function loadStoredFontScale(): FontScale {
  if (typeof window === 'undefined') return 'md';
  const raw = window.localStorage.getItem(FONT_SCALE_KEY);
  return raw === 'sm' || raw === 'lg' || raw === 'xl' ? raw : 'md';
}

export function saveFontScale(scale: FontScale): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(FONT_SCALE_KEY, scale);
}

export function applyFontScale(scale: FontScale): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-font-scale', scale);
}

export function loadStoredHighContrast(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(HIGH_CONTRAST_KEY) === 'true';
}

export function saveHighContrast(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(HIGH_CONTRAST_KEY, enabled ? 'true' : 'false');
}

export function applyHighContrast(enabled: boolean): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('high-contrast', enabled);
}

const LESSON_SHORTCUTS_KEY = 'fb_lesson_shortcuts_v1';

export function loadLessonShortcutsEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  return window.localStorage.getItem(LESSON_SHORTCUTS_KEY) !== 'false';
}

export function saveLessonShortcutsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(LESSON_SHORTCUTS_KEY, enabled ? 'true' : 'false');
}
