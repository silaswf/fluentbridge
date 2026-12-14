/**
 * @file src/data/curriculum/extensiveReading/ext_he.ts
 * @description Barrel re-export de leitura extensiva autoral (he), fatiado em ext_he_b1b2 e ext_he_c1 (F11).
 * @exports EXTENSIVE_READING_HE
 */
import type { ExtensiveReadingData } from '../../../utils/curriculum/extensiveReadingMerge';
import { EXTENSIVE_READING_HE_B1B2 } from './ext_he_b1b2';
import { EXTENSIVE_READING_HE_C1 } from './ext_he_c1';

export const EXTENSIVE_READING_HE: Record<string, ExtensiveReadingData> = {
  ...EXTENSIVE_READING_HE_B1B2,
  ...EXTENSIVE_READING_HE_C1,
};
