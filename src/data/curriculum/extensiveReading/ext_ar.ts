/**
 * @file src/data/curriculum/extensiveReading/ext_ar.ts
 * @description Barrel re-export de leitura extensiva autoral (ar), fatiado em ext_ar_b1b2 e ext_ar_c1 (F11).
 * @exports EXTENSIVE_READING_AR
 */
import type { ExtensiveReadingData } from '../../../utils/curriculum/extensiveReadingMerge';
import { EXTENSIVE_READING_AR_B1B2 } from './ext_ar_b1b2';
import { EXTENSIVE_READING_AR_C1 } from './ext_ar_c1';

export const EXTENSIVE_READING_AR: Record<string, ExtensiveReadingData> = {
  ...EXTENSIVE_READING_AR_B1B2,
  ...EXTENSIVE_READING_AR_C1,
};
