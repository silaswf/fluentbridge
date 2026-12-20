/**
 * @file src/data/courseLanguageRegistry.ts
 * @description Registro declarativo por idioma (ARQ-02 / v25.0.0) para loaders sob demanda de extensiveReading, a1a2Reading e textDepth, preservando literais de import() dinâmico para code-splitting Vite.
 * @exports CourseLanguageAddonLoaders, COURSE_LANGUAGE_REGISTRY
 */
import type { LanguageCode } from '../types/learning';
import type { A1A2ReadingPassage } from '../utils/curriculum/a1a2ReadingMerge';
import type { ExtensiveReadingData } from '../utils/curriculum/extensiveReadingMerge';
import type { TextDepthRegistry } from '../utils/curriculum/textDepthMerge';

export interface CourseLanguageAddonLoaders {
  loadExtensiveReading: () => Promise<Record<string, ExtensiveReadingData>>;
  loadA1A2Reading: () => Promise<Record<string, A1A2ReadingPassage>>;
  loadTextDepth: () => Promise<TextDepthRegistry>;
}

export const COURSE_LANGUAGE_REGISTRY: Record<LanguageCode, CourseLanguageAddonLoaders> = {
  en: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_en')).EXTENSIVE_READING_EN,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_en')).A1A2_READING_EN,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_en_a1b1'),
        import('./curriculum/textDepth/depth_en_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_EN_A1B1, ...d2.TEXT_DEPTH_EN_B2C1 };
    },
  },
  es: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_es')).EXTENSIVE_READING_ES,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_es')).A1A2_READING_ES,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_es_a1b1'),
        import('./curriculum/textDepth/depth_es_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_ES_A1B1, ...d2.TEXT_DEPTH_ES_B2C1 };
    },
  },
  fr: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_fr')).EXTENSIVE_READING_FR,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_fr')).A1A2_READING_FR,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_fr_a1b1'),
        import('./curriculum/textDepth/depth_fr_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_FR_A1B1, ...d2.TEXT_DEPTH_FR_B2C1 };
    },
  },
  it: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_it')).EXTENSIVE_READING_IT,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_it')).A1A2_READING_IT,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_it_a1b1'),
        import('./curriculum/textDepth/depth_it_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_IT_A1B1, ...d2.TEXT_DEPTH_IT_B2C1 };
    },
  },
  de: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_de')).EXTENSIVE_READING_DE,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_de')).A1A2_READING_DE,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_de_a1b1'),
        import('./curriculum/textDepth/depth_de_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_DE_A1B1, ...d2.TEXT_DEPTH_DE_B2C1 };
    },
  },
  pt: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_pt')).EXTENSIVE_READING_PT,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_pt')).A1A2_READING_PT,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_pt_a1b1'),
        import('./curriculum/textDepth/depth_pt_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_PT_A1B1, ...d2.TEXT_DEPTH_PT_B2C1 };
    },
  },
  ru: {
    loadExtensiveReading: async () => {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_ru_b1b2'),
        import('./curriculum/extensiveReading/ext_ru_c1'),
      ]);
      return { ...b1b2.EXTENSIVE_READING_RU_B1B2, ...c1.EXTENSIVE_READING_RU_C1 };
    },
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_ru')).A1A2_READING_RU,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_ru_a1b1'),
        import('./curriculum/textDepth/depth_ru_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_RU_A1B1, ...d2.TEXT_DEPTH_RU_B2C1 };
    },
  },
  ja: {
    loadExtensiveReading: async () => {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_ja_b1b2'),
        import('./curriculum/extensiveReading/ext_ja_c1'),
      ]);
      return { ...b1b2.EXTENSIVE_READING_JA_B1B2, ...c1.EXTENSIVE_READING_JA_C1 };
    },
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_ja')).A1A2_READING_JA,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_ja_a1b1'),
        import('./curriculum/textDepth/depth_ja_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_JA_A1B1, ...d2.TEXT_DEPTH_JA_B2C1 };
    },
  },
  zh: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_zh')).EXTENSIVE_READING_ZH,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_zh')).A1A2_READING_ZH,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_zh_a1b1'),
        import('./curriculum/textDepth/depth_zh_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_ZH_A1B1, ...d2.TEXT_DEPTH_ZH_B2C1 };
    },
  },
  ar: {
    loadExtensiveReading: async () => {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_ar_b1b2'),
        import('./curriculum/extensiveReading/ext_ar_c1'),
      ]);
      return { ...b1b2.EXTENSIVE_READING_AR_B1B2, ...c1.EXTENSIVE_READING_AR_C1 };
    },
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_ar')).A1A2_READING_AR,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_ar_a1b1'),
        import('./curriculum/textDepth/depth_ar_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_AR_A1B1, ...d2.TEXT_DEPTH_AR_B2C1 };
    },
  },
  nl: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_nl')).EXTENSIVE_READING_NL,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_nl')).A1A2_READING_NL,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_nl_a1b1'),
        import('./curriculum/textDepth/depth_nl_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_NL_A1B1, ...d2.TEXT_DEPTH_NL_B2C1 };
    },
  },
  af: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_af')).EXTENSIVE_READING_AF,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_af')).A1A2_READING_AF,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_af_a1b1'),
        import('./curriculum/textDepth/depth_af_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_AF_A1B1, ...d2.TEXT_DEPTH_AF_B2C1 };
    },
  },
  sv: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_sv')).EXTENSIVE_READING_SV,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_sv')).A1A2_READING_SV,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_sv_a1b1'),
        import('./curriculum/textDepth/depth_sv_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_SV_A1B1, ...d2.TEXT_DEPTH_SV_B2C1 };
    },
  },
  tr: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_tr')).EXTENSIVE_READING_TR,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_tr')).A1A2_READING_TR,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_tr_a1b1'),
        import('./curriculum/textDepth/depth_tr_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_TR_A1B1, ...d2.TEXT_DEPTH_TR_B2C1 };
    },
  },
  he: {
    loadExtensiveReading: async () => {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_he_b1b2'),
        import('./curriculum/extensiveReading/ext_he_c1'),
      ]);
      return { ...b1b2.EXTENSIVE_READING_HE_B1B2, ...c1.EXTENSIVE_READING_HE_C1 };
    },
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_he')).A1A2_READING_HE,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_he_a1b1'),
        import('./curriculum/textDepth/depth_he_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_HE_A1B1, ...d2.TEXT_DEPTH_HE_B2C1 };
    },
  },
  nb: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_nb')).EXTENSIVE_READING_NB,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_nb')).A1A2_READING_NB,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_nb_a1b1'),
        import('./curriculum/textDepth/depth_nb_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_NB_A1B1, ...d2.TEXT_DEPTH_NB_B2C1 };
    },
  },
  da: {
    loadExtensiveReading: async () => (await import('./curriculum/extensiveReading/ext_da')).EXTENSIVE_READING_DA,
    loadA1A2Reading: async () => (await import('./curriculum/a1a2Reading/a1a2_da')).A1A2_READING_DA,
    loadTextDepth: async () => {
      const [d1, d2] = await Promise.all([
        import('./curriculum/textDepth/depth_da_a1b1'),
        import('./curriculum/textDepth/depth_da_b2c1'),
      ]);
      return { ...d1.TEXT_DEPTH_DA_A1B1, ...d2.TEXT_DEPTH_DA_B2C1 };
    },
  },
};
