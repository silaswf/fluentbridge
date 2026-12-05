/**
 * @file src/data/curriculum/extensiveReading/index.ts
 * @description F5 — Registro de `extensive_reading` autoral por idioma (Onda A: `en`,`es` B1–C1). Fundido no `courseLoader` via `mergeExtensiveReading`.
 * @exports EXTENSIVE_READING_BY_LANG
 */
import type { LanguageCode } from '../../../types/learning';
import type { ExtensiveReadingData } from '../../../utils/curriculum/extensiveReadingMerge';
import { EXTENSIVE_READING_EN } from './ext_en';
import { EXTENSIVE_READING_ES } from './ext_es';

/** `extensive_reading` autoral por idioma, keyed por `topicId`. */
export const EXTENSIVE_READING_BY_LANG: Partial<Record<LanguageCode, Record<string, ExtensiveReadingData>>> = {
  en: EXTENSIVE_READING_EN,
  es: EXTENSIVE_READING_ES,
};
