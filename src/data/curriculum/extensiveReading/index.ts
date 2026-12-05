/**
 * @file src/data/curriculum/extensiveReading/index.ts
 * @description F5 — Registro de `extensive_reading` autoral por idioma. Onda A `en`/`es`; Onda B `fr`/`it`/`de`/`pt`, B1–C1. Fundido no `courseLoader` via `mergeExtensiveReading`.
 * @exports EXTENSIVE_READING_BY_LANG
 */
import type { LanguageCode } from '../../../types/learning';
import type { ExtensiveReadingData } from '../../../utils/curriculum/extensiveReadingMerge';
import { EXTENSIVE_READING_EN } from './ext_en';
import { EXTENSIVE_READING_ES } from './ext_es';
import { EXTENSIVE_READING_FR } from './ext_fr';
import { EXTENSIVE_READING_IT } from './ext_it';
import { EXTENSIVE_READING_DE } from './ext_de';
import { EXTENSIVE_READING_PT } from './ext_pt';

/** `extensive_reading` autoral por idioma, keyed por `topicId`. */
export const EXTENSIVE_READING_BY_LANG: Partial<Record<LanguageCode, Record<string, ExtensiveReadingData>>> = {
  en: EXTENSIVE_READING_EN,
  es: EXTENSIVE_READING_ES,
  fr: EXTENSIVE_READING_FR,
  it: EXTENSIVE_READING_IT,
  de: EXTENSIVE_READING_DE,
  pt: EXTENSIVE_READING_PT,
};
