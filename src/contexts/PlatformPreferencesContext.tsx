/**
 * @file src/contexts/PlatformPreferencesContext.tsx
 * @description Contexto leve de domínio (ARQ-NEW-02 / Ciclo 12) para preferências de idioma, direção RTL e tema sem acoplamento global nem quebra de contratos existentes.
 * @exports PlatformPreferencesValue, PlatformPreferencesProvider, usePlatformPreferences
 */
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { LanguageCode } from '../types/learning';
import { toBcp47Lang, type UiLocale } from '../utils/i18n';
import { isRtlLanguage } from '../utils/platform';

export interface PlatformPreferencesValue {
  uiLocale: UiLocale;
  themeMode: 'light' | 'dark' | 'high-contrast' | 'system';
  activeLanguage: LanguageCode;
  isRtl: boolean;
  bcp47Lang: string;
}

const DEFAULT_PREFS: PlatformPreferencesValue = {
  uiLocale: 'pt',
  themeMode: 'light',
  activeLanguage: 'en',
  isRtl: false,
  bcp47Lang: 'en-US',
};

const PlatformPreferencesContext = createContext<PlatformPreferencesValue>(DEFAULT_PREFS);

export function PlatformPreferencesProvider({
  uiLocale,
  themeMode,
  activeLanguage,
  children,
}: {
  uiLocale: UiLocale;
  themeMode: 'light' | 'dark' | 'high-contrast' | 'system';
  activeLanguage: LanguageCode;
  children: ReactNode;
}) {
  const value = useMemo<PlatformPreferencesValue>(
    () => ({
      uiLocale,
      themeMode,
      activeLanguage,
      isRtl: isRtlLanguage(activeLanguage),
      bcp47Lang: toBcp47Lang(activeLanguage),
    }),
    [uiLocale, themeMode, activeLanguage],
  );

  return (
    <PlatformPreferencesContext.Provider value={value}>
      {children}
    </PlatformPreferencesContext.Provider>
  );
}

export function usePlatformPreferences(): PlatformPreferencesValue {
  return useContext(PlatformPreferencesContext);
}
