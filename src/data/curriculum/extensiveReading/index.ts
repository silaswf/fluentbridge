/**
 * @file src/data/curriculum/extensiveReading/index.ts
 * @description F5 — Registro de `extensive_reading` autoral por idioma. Onda A `en`/`es`; Onda B `fr`/`it`/`de`/`pt`, B1–C1; Onda C `ru`/`ja`/`zh`/`ar`; Onda D `nl`/`af`/`sv`/`tr`/`he`/`nb`/`da`. Fundido no `courseLoader` via `mergeExtensiveReading`.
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
import { EXTENSIVE_READING_RU } from './ext_ru';
import { EXTENSIVE_READING_JA } from './ext_ja';
import { EXTENSIVE_READING_ZH } from './ext_zh';
import { EXTENSIVE_READING_AR } from './ext_ar';
import { EXTENSIVE_READING_NL } from './ext_nl';
import { EXTENSIVE_READING_AF } from './ext_af';
import { EXTENSIVE_READING_SV } from './ext_sv';
import { EXTENSIVE_READING_TR } from './ext_tr';
import { EXTENSIVE_READING_HE } from './ext_he';
import { EXTENSIVE_READING_NB } from './ext_nb';
import { EXTENSIVE_READING_DA } from './ext_da';

/** `extensive_reading` autoral por idioma, keyed por `topicId`. */
export const EXTENSIVE_READING_BY_LANG: Partial<Record<LanguageCode, Record<string, ExtensiveReadingData>>> = {
  en: EXTENSIVE_READING_EN,
  es: EXTENSIVE_READING_ES,
  fr: EXTENSIVE_READING_FR,
  it: EXTENSIVE_READING_IT,
  de: EXTENSIVE_READING_DE,
  pt: EXTENSIVE_READING_PT,
  ru: EXTENSIVE_READING_RU,
  ja: EXTENSIVE_READING_JA,
  zh: EXTENSIVE_READING_ZH,
  ar: EXTENSIVE_READING_AR,
  nl: EXTENSIVE_READING_NL,
  af: EXTENSIVE_READING_AF,
  sv: EXTENSIVE_READING_SV,
  tr: EXTENSIVE_READING_TR,
  he: EXTENSIVE_READING_HE,
  nb: EXTENSIVE_READING_NB,
  da: EXTENSIVE_READING_DA,
};
