/**
 * @file src/hooks/useAppPreferences.ts
 * @description Hook modular para gerenciar preferências visuais e regionais do aplicativo (tema dark/light/system, idioma da UI, escala de fonte e verificação de atualização).
 * @exports useAppPreferences
 */
import { useEffect, useState } from 'react';
import { checkForAppUpdate, type AppUpdateInfo } from '../utils/appUpdater';
import {
  applyFontScale,
  applyHighContrast,
  loadStoredFontScale,
  loadStoredHighContrast,
  saveFontScale,
  saveHighContrast,
  type FontScale,
} from '../utils/accessibility';
import {
  loadStoredUiLocale,
  saveUiLocale,
  uiLocaleToBcp47,
  type UiLocale,
} from '../utils/i18n';
import {
  applyThemeMode,
  loadStoredThemeMode,
  nextThemeMode,
  saveThemeMode,
  type ThemeMode,
} from '../utils/theme';

export function useAppPreferences(
  userThemeMode?: ThemeMode,
  onPersistTheme?: (next: ThemeMode) => void,
) {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => loadStoredThemeMode());
  const [uiLocale, setUiLocale] = useState<UiLocale>(() => loadStoredUiLocale());
  const [fontScale, setFontScale] = useState<FontScale>(() => loadStoredFontScale());
  const [highContrast, setHighContrast] = useState<boolean>(() => loadStoredHighContrast());
  const [appUpdateInfo, setAppUpdateInfo] = useState<AppUpdateInfo | null>(null);

  useEffect(() => {
    applyThemeMode(themeMode);
    saveThemeMode(themeMode);
  }, [themeMode]);

  useEffect(() => {
    saveUiLocale(uiLocale);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = uiLocaleToBcp47(uiLocale);
    }
  }, [uiLocale]);

  useEffect(() => {
    applyFontScale(fontScale);
    saveFontScale(fontScale);
  }, [fontScale]);

  useEffect(() => {
    applyHighContrast(highContrast);
    saveHighContrast(highContrast);
  }, [highContrast]);

  useEffect(() => {
    if (userThemeMode) {
      setThemeMode((cur) => (cur === userThemeMode ? cur : userThemeMode));
    }
  }, [userThemeMode]);

  useEffect(() => {
    let cancelled = false;
    void checkForAppUpdate().then((info) => {
      if (!cancelled && info) setAppUpdateInfo(info);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCycleTheme = () => {
    const next = nextThemeMode(themeMode);
    setThemeMode(next);
    onPersistTheme?.(next);
  };

  const toggleHighContrast = () => {
    setHighContrast((prev) => !prev);
  };

  return {
    themeMode,
    setThemeMode,
    uiLocale,
    setUiLocale,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
    toggleHighContrast,
    appUpdateInfo,
    setAppUpdateInfo,
    handleCycleTheme,
  };
}
