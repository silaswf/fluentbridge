/**
 * @file src/utils/theme.ts
 * @description Utilitário theme da camada de lógica do FluentBridge.
 * @exports ThemeMode, loadStoredThemeMode, saveThemeMode, resolveEffectiveDark, applyThemeMode, nextThemeMode, getAccessibleAvatarColor
 */
export type ThemeMode = 'light' | 'dark' | 'system';

const THEME_STORAGE_KEY = 'fluentbridge_theme_mode';

export function loadStoredThemeMode(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

export function saveThemeMode(mode: ThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage errors
  }
}

export function resolveEffectiveDark(mode: ThemeMode): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export function applyThemeMode(mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const isDark = resolveEffectiveDark(mode);
  document.documentElement.classList.toggle('dark', isDark);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', isDark ? '#0B1120' : '#116DFF');
  }
}

export function nextThemeMode(current: ThemeMode): ThemeMode {
  if (current === 'light') return 'dark';
  if (current === 'dark') return 'system';
  return 'light';
}

const ACCESSIBLE_AVATAR_MAP: Record<string, string> = {
  '#0d9488': '#0f766e',
  '#d97706': '#b45309',
  '#116dff': '#1d4ed8',
  '#2563eb': '#1d4ed8',
  '#059669': '#047857',
  '#e11d48': '#be123c',
};

export function getAccessibleAvatarColor(color?: string): string {
  if (!color) return '#1d4ed8';
  const normalized = color.trim().toLowerCase();
  return ACCESSIBLE_AVATAR_MAP[normalized] ?? color;
}
