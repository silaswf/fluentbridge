/**
 * @file src/data/curriculum/extensiveReading/ext_ru.ts
 * @description Barrel re-export de leitura extensiva autoral (ru), fatiado em ext_ru_b1b2 e ext_ru_c1 (F11).
 * @exports EXTENSIVE_READING_RU
 */
import type { ExtensiveReadingData } from '../../../utils/curriculum/extensiveReadingMerge';
import { EXTENSIVE_READING_RU_B1B2 } from './ext_ru_b1b2';
import { EXTENSIVE_READING_RU_C1 } from './ext_ru_c1';

export const EXTENSIVE_READING_RU: Record<string, ExtensiveReadingData> = {
  ...EXTENSIVE_READING_RU_B1B2,
  ...EXTENSIVE_READING_RU_C1,
};
