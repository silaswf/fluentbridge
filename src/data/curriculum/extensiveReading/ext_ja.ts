/**
 * @file src/data/curriculum/extensiveReading/ext_ja.ts
 * @description Barrel re-export de leitura extensiva autoral (ja), fatiado em ext_ja_b1b2 e ext_ja_c1 (F11).
 * @exports EXTENSIVE_READING_JA
 */
import type { ExtensiveReadingData } from '../../../utils/curriculum/extensiveReadingMerge';
import { EXTENSIVE_READING_JA_B1B2 } from './ext_ja_b1b2';
import { EXTENSIVE_READING_JA_C1 } from './ext_ja_c1';

export const EXTENSIVE_READING_JA: Record<string, ExtensiveReadingData> = {
  ...EXTENSIVE_READING_JA_B1B2,
  ...EXTENSIVE_READING_JA_C1,
};
