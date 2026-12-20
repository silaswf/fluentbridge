/**
 * @file src/data/courseLoader.ts
 * @description Carregador assíncrono (code-splitting) sob demanda dos currículos por idioma com cache em memória.
 * @exports LoadedCourseBundle, getCachedCourseData, loadLanguageCourseData
 */
import type { CEFRLevel, LanguageCode, Topic, VocabCard } from '../types/learning';
import {
  CHECKPOINT_POLICY_VERSION,
  CURRICULUM_FLAGS,
  getExerciseMixPolicyVersion,
  getImmersionPolicyVersion,
  isExerciseMixEnabled,
} from '../config/curriculumFlags';
import { applyExerciseMixInjections, enrichCourseCohesion } from '../utils/courseCohesion';
import { computeMixDiagnostics, type UnitMixDiagnostic } from '../utils/curriculum/exerciseMix';
import type {
  CourseModuleInfo,
  PlanDiagnostics,
} from '../utils/curriculum/curriculumPlanner';
import type { VocabularyLedger } from '../utils/curriculum/vocabLedger';
import {
  LEGACY_TOPIC_ID_ALIASES,
  resolveCanonicalTopicId,
} from '../utils/curriculum/migrateState';
import { mergeCourseVocab } from './curriculum/vocabExpansion';

export interface CourseLoadMetrics {
  planningMs: number;
  ledgerMs: number;
  totalLoadMs: number;
  budgetOk: boolean;
}

export interface LoadedCourseBundle {
  topics: Topic[];
  vocab: VocabCard[];
  /** F2 — módulos semânticos derivados do planejador (5 unidades por bloco). */
  modules?: CourseModuleInfo[];
  /** F1 — donos, reciclagens e itens novos por unidade. */
  ledger?: VocabularyLedger;
  /** F2 — ciclos, overrides de pré-requisitos e tempo de planejamento. */
  diagnostics?: PlanDiagnostics;
  /** F7 — diagnóstico observacional do mix (somente quando exerciseMix=true). */
  mixDiagnostics?: Record<string, UnitMixDiagnostic>;
  /** F11 — hash determinístico do conteúdo carregado para rastreabilidade/cache. */
  contentHash?: string;
  /** F11 — métricas de performance (orçamento: planning + ledger ≤ 120 ms/idioma). */
  loadMetrics?: CourseLoadMetrics;
}

const LEVEL_ORDER: Record<string, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
export const MAX_COURSE_CACHE_ENTRIES = 4;
const courseCache = new Map<string, LoadedCourseBundle>();

export function getCourseCacheSize(): number {
  return courseCache.size;
}

/**
 * F11 — Hash determinístico dual-lane 64-bit (FNV-1a × 2, 16 hex chars)
 * sensível a metadados de unidade, conteúdo textual de passos e assinaturas de vocabulário.
 */
export function computeBundleContentHash(topics: Topic[], vocab: VocabCard[]): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b1;
  const feed = (str: string) => {
    for (let i = 0; i < str.length; i += 1) {
      const code = str.charCodeAt(i);
      h1 ^= code;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= code + ((i & 0xff) << 1);
      h2 = Math.imul(h2, 0x85ebca6b);
    }
  };
  feed(`t:${topics.length}|v:${vocab.length}|`);
  for (const t of topics) {
    feed(
      `${t.id}|${t.level}|${t.moduleId ?? ''}|${t.conceptKey ?? ''}|${t.textProfilePending ? 1 : 0}|${t.steps.length}|`,
    );
    for (const s of t.steps) {
      feed(`${s.id}:${s.type}:`);
      if (s.type === 'listening') {
        feed(`L${s.audioText.length}:${s.audioText.slice(0, 24)}:${s.audioText.slice(-24)};`);
      } else if (s.type === 'speaking') {
        feed(`S${s.targetSentence.length}:${s.targetSentence.slice(0, 24)};`);
      } else if (s.type === 'writing_free') {
        feed(`W${s.modelAnswer.length}:${s.modelAnswer.slice(0, 24)}:${s.modelAnswer.slice(-24)};`);
      } else if (s.type === 'reading') {
        feed(`R${s.text.length}:${s.text.slice(0, 20)};`);
      } else if (s.type === 'extensive_reading') {
        const joined = s.paragraphs.join(' ');
        feed(`E${joined.length}:${joined.slice(0, 20)};`);
      }
    }
  }
  for (const c of vocab) {
    feed(`${c.topicId}|${c.word}|${c.isRecycled ? 1 : 0};`);
  }
  return (
    (h1 >>> 0).toString(16).padStart(8, '0') +
    (h2 >>> 0).toString(16).padStart(8, '0')
  );
}

export function clearCourseCache(): void {
  courseCache.clear();
}

function setCourseCacheEntry(key: string, bundle: LoadedCourseBundle): void {
  if (courseCache.has(key)) {
    courseCache.delete(key);
  }
  courseCache.set(key, bundle);
  while (courseCache.size > MAX_COURSE_CACHE_ENTRIES) {
    const oldestKey = courseCache.keys().next().value;
    if (oldestKey === undefined) break;
    courseCache.delete(oldestKey);
  }
}

function sortByLevel(list: Topic[]): Topic[] {
  return [...list].sort(
    (a, b) => (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9),
  );
}

export function getCourseCacheKey(lang: LanguageCode): string {
  return [
    lang,
    getImmersionPolicyVersion(),
    getExerciseMixPolicyVersion(),
    `chk${CHECKPOINT_POLICY_VERSION}`,
    `po${CURRICULUM_FLAGS.plannedOrder ? 1 : 0}`,
    `tp${CURRICULUM_FLAGS.textProfiles ? 1 : 0}`,
    `vl${CURRICULUM_FLAGS.vocabLedger ? 1 : 0}`,
  ].join('::');
}

export function getCachedCourseData(lang: LanguageCode): LoadedCourseBundle | null {
  const key = getCourseCacheKey(lang);
  const hit = courseCache.get(key);
  if (!hit) return null;
  // Touch LRU order
  courseCache.delete(key);
  courseCache.set(key, hit);
  return hit;
}

export async function loadLanguageCourseData(
  lang: LanguageCode,
): Promise<LoadedCourseBundle> {
  const cacheKey = getCourseCacheKey(lang);
  const cached = getCachedCourseData(lang);
  if (cached) return cached;

  const loadStartedAt =
    typeof performance !== 'undefined' ? performance.now() : Date.now();
  const idiomsMod = await import('./curriculum/idiomsSlangExpansion');
  const idiomTopics = idiomsMod.IDIOMS_SLANG_TOPICS_BY_LANG[lang] ?? [];
  const idiomVocab = idiomsMod.IDIOMS_SLANG_VOCAB_BY_LANG[lang] ?? [];

  let bundle: LoadedCourseBundle;

  switch (lang) {
    case 'en': {
      const [
        gA1A2,
        gB1B2,
        gC1,
        lA1,
        lA2,
        lB1,
        lB2,
        lC1,
        sp,
        exp,
        v4,
        v9,
        vExp,
      ] = await Promise.all([
        import('./curriculum/grammarA1A2'),
        import('./curriculum/grammarB1B2'),
        import('./curriculum/grammarC1'),
        import('./curriculum/levelA1'),
        import('./curriculum/levelA2'),
        import('./curriculum/levelB1'),
        import('./curriculum/levelB2'),
        import('./curriculum/levelC1'),
        import('./curriculum/enSpecialTracks'),
        import('./curriculum/enExpansion'),
        import('./curriculum/enExpansionV4'),
        import('./curriculum/expansionV9/expV9_en'),
        import('./curriculum/vocabExpansion/vocabExpEn'),
      ]);
      const topics = sortByLevel([
        ...lA1.TOPICS_A1,
        ...gA1A2.GRAMMAR_TOPICS_A1_A2.filter((t) => t.level === 'A1'),
        ...lA2.TOPICS_A2,
        ...gA1A2.GRAMMAR_TOPICS_A1_A2.filter((t) => t.level === 'A2'),
        ...lB1.TOPICS_B1,
        ...gB1B2.GRAMMAR_TOPICS_B1_B2.filter((t) => t.level === 'B1'),
        ...lB2.TOPICS_B2,
        ...gB1B2.GRAMMAR_TOPICS_B1_B2.filter((t) => t.level === 'B2'),
        ...lC1.TOPICS_C1,
        ...gC1.GRAMMAR_TOPICS_C1,
        ...sp.TOPICS_EN_SPECIAL,
        ...exp.TOPICS_EN_EXPANSION,
        ...v4.EN_V4_TOPICS,
        ...v9.EN_V9_TOPICS,
        ...idiomTopics,
      ])
        .filter((t) => !(t.id in LEGACY_TOPIC_ID_ALIASES))
        .map((t) => ({ ...t, languageCode: t.languageCode ?? ('en' as LanguageCode) }));

      const seenEnWords = new Set<string>();
      const baseVocab = [
        ...lA1.VOCAB_A1,
        ...lA2.VOCAB_A2,
        ...lB1.VOCAB_B1,
        ...lB2.VOCAB_B2,
        ...lC1.VOCAB_C1,
        ...gA1A2.GRAMMAR_VOCAB_A1_A2,
        ...gB1B2.GRAMMAR_VOCAB_B1_B2,
        ...gC1.GRAMMAR_VOCAB_C1,
        ...sp.VOCAB_EN_SPECIAL,
        ...exp.VOCAB_EN_EXPANSION,
        ...v4.EN_V4_VOCAB,
        ...v9.EN_V9_VOCAB,
        ...idiomVocab,
      ]
        .map((v) => ({
          ...v,
          topicId: resolveCanonicalTopicId(v.topicId),
          languageCode: v.languageCode ?? ('en' as LanguageCode),
        }))
        .filter((v) => {
          const key = `${v.topicId}::${v.word.trim().toLowerCase()}`;
          if (seenEnWords.has(key)) return false;
          seenEnWords.add(key);
          return true;
        });

      const remappedEnExp = vExp.VOCAB_EXP_EN.map(
        (tuple) =>
          [
            resolveCanonicalTopicId(tuple[0]),
            tuple[1],
            tuple[2],
            tuple[3],
            tuple[4],
            tuple[5],
            tuple[6],
          ] as typeof tuple,
      );

      bundle = {
        topics,
        vocab: mergeCourseVocab('en', baseVocab, remappedEnExp, vExp.VOCAB_FIXES_EN),
      };
      break;
    }
    case 'es': {
      const [base, v4, v9, vExp] = await Promise.all([
        import('./curriculum/spanishCourse'),
        import('./curriculum/spanishExpansionV4'),
        import('./curriculum/expansionV9/expV9_es'),
        import('./curriculum/vocabExpansion/vocabExpEs'),
      ]);
      bundle = {
        topics: sortByLevel([...base.SPANISH_ALL_TOPICS, ...v4.SPANISH_V4_TOPICS, ...v9.ES_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('es', [...base.SPANISH_ALL_VOCAB, ...v4.SPANISH_V4_VOCAB, ...v9.ES_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_ES, vExp.VOCAB_FIXES_ES),
      };
      break;
    }
    case 'fr': {
      const [base, v4, v9, vExp] = await Promise.all([
        import('./curriculum/frenchCourse'),
        import('./curriculum/frenchExpansionV4'),
        import('./curriculum/expansionV9/expV9_fr'),
        import('./curriculum/vocabExpansion/vocabExpFr'),
      ]);
      bundle = {
        topics: sortByLevel([...base.FRENCH_ALL_TOPICS, ...v4.FRENCH_V4_TOPICS, ...v9.FR_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('fr', [...base.FRENCH_ALL_VOCAB, ...v4.FRENCH_V4_VOCAB, ...v9.FR_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_FR, vExp.VOCAB_FIXES_FR),
      };
      break;
    }
    case 'it': {
      const [base, v4, v9, vExp] = await Promise.all([
        import('./curriculum/italianExtra'),
        import('./curriculum/italianExpansionV4'),
        import('./curriculum/expansionV9/expV9_it'),
        import('./curriculum/vocabExpansion/vocabExpIt'),
      ]);
      bundle = {
        topics: sortByLevel([...base.ITALIAN_ALL_TOPICS, ...v4.ITALIAN_V4_TOPICS, ...v9.IT_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('it', [...base.ITALIAN_ALL_VOCAB, ...v4.ITALIAN_V4_VOCAB, ...v9.IT_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_IT, vExp.VOCAB_FIXES_IT),
      };
      break;
    }
    case 'de': {
      const [base, v4, v9, vExp] = await Promise.all([
        import('./curriculum/germanExtra'),
        import('./curriculum/germanExpansionV4'),
        import('./curriculum/expansionV9/expV9_de'),
        import('./curriculum/vocabExpansion/vocabExpDe'),
      ]);
      bundle = {
        topics: sortByLevel([...base.GERMAN_ALL_TOPICS, ...v4.GERMAN_V4_TOPICS, ...v9.DE_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('de', [...base.GERMAN_ALL_VOCAB, ...v4.GERMAN_V4_VOCAB, ...v9.DE_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_DE, vExp.VOCAB_FIXES_DE),
      };
      break;
    }
    case 'ru': {
      const [base, v4, v9, vExp] = await Promise.all([
        import('./curriculum/russianExtra'),
        import('./curriculum/russianExpansionV4'),
        import('./curriculum/expansionV9/expV9_ru'),
        import('./curriculum/vocabExpansion/vocabExpRu'),
      ]);
      bundle = {
        topics: sortByLevel([...base.RUSSIAN_ALL_TOPICS, ...v4.RUSSIAN_V4_TOPICS, ...v9.RU_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('ru', [...base.RUSSIAN_ALL_VOCAB, ...v4.RUSSIAN_V4_VOCAB, ...v9.RU_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_RU, vExp.VOCAB_FIXES_RU),
      };
      break;
    }
    case 'ja': {
      const [base, v4, v9, vExp] = await Promise.all([
        import('./curriculum/japaneseExtra'),
        import('./curriculum/japaneseExpansionV4'),
        import('./curriculum/expansionV9/expV9_ja'),
        import('./curriculum/vocabExpansion/vocabExpJa'),
      ]);
      bundle = {
        topics: sortByLevel([...base.JAPANESE_ALL_TOPICS, ...v4.JAPANESE_V4_TOPICS, ...v9.JA_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('ja', [...base.JAPANESE_ALL_VOCAB, ...v4.JAPANESE_V4_VOCAB, ...v9.JA_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_JA, vExp.VOCAB_FIXES_JA),
      };
      break;
    }
    case 'zh': {
      const [base, v4, v9, vExp] = await Promise.all([
        import('./curriculum/chineseExtra'),
        import('./curriculum/chineseExpansionV4'),
        import('./curriculum/expansionV9/expV9_zh'),
        import('./curriculum/vocabExpansion/vocabExpZh'),
      ]);
      bundle = {
        topics: sortByLevel([...base.CHINESE_ALL_TOPICS, ...v4.CHINESE_V4_TOPICS, ...v9.ZH_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('zh', [...base.CHINESE_ALL_VOCAB, ...v4.CHINESE_V4_VOCAB, ...v9.ZH_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_ZH, vExp.VOCAB_FIXES_ZH),
      };
      break;
    }
    case 'ar': {
      const [exp, v9, vExp] = await Promise.all([
        import('./curriculum/arabicExpansion'),
        import('./curriculum/expansionV9/expV9_ar'),
        import('./curriculum/vocabExpansion/vocabExpAr'),
      ]);
      bundle = {
        topics: sortByLevel([...exp.ARABIC_100_TOPICS, ...v9.AR_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('ar', [...exp.ARABIC_100_VOCAB, ...v9.AR_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_AR, vExp.VOCAB_FIXES_AR),
      };
      break;
    }
    case 'nl': {
      const [exp, v9, vExp] = await Promise.all([
        import('./curriculum/dutchExpansion'),
        import('./curriculum/expansionV9/expV9_nl'),
        import('./curriculum/vocabExpansion/vocabExpNl'),
      ]);
      bundle = {
        topics: sortByLevel([...exp.DUTCH_100_TOPICS, ...v9.NL_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('nl', [...exp.DUTCH_100_VOCAB, ...v9.NL_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_NL, vExp.VOCAB_FIXES_NL),
      };
      break;
    }
    case 'af': {
      const [exp, v9, vExp] = await Promise.all([
        import('./curriculum/afrikaansExpansion'),
        import('./curriculum/expansionV9/expV9_af'),
        import('./curriculum/vocabExpansion/vocabExpAf'),
      ]);
      bundle = {
        topics: sortByLevel([...exp.AFRIKAANS_100_TOPICS, ...v9.AF_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('af', [...exp.AFRIKAANS_100_VOCAB, ...v9.AF_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_AF, vExp.VOCAB_FIXES_AF),
      };
      break;
    }
    case 'sv': {
      const [exp, v9, vExp] = await Promise.all([
        import('./curriculum/swedishExpansion'),
        import('./curriculum/expansionV9/expV9_sv'),
        import('./curriculum/vocabExpansion/vocabExpSv'),
      ]);
      bundle = {
        topics: sortByLevel([...exp.SWEDISH_100_TOPICS, ...v9.SV_V9_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('sv', [...exp.SWEDISH_100_VOCAB, ...v9.SV_V9_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_SV, vExp.VOCAB_FIXES_SV),
      };
      break;
    }
    case 'tr': {
      const [exp, vExp] = await Promise.all([
        import('./curriculum/turkishExpansion'),
        import('./curriculum/vocabExpansion/vocabExpTr'),
      ]);
      bundle = {
        topics: sortByLevel([...exp.TURKISH_150_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('tr', [...exp.TURKISH_150_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_TR, vExp.VOCAB_FIXES_TR),
      };
      break;
    }
    case 'he': {
      const exp = await import('./curriculum/hebrewExpansion');
      bundle = {
        topics: sortByLevel([...exp.HEBREW_150_TOPICS, ...idiomTopics]),
        vocab: [...exp.HEBREW_150_VOCAB, ...idiomVocab],
      };
      break;
    }
    case 'nb': {
      const [exp, vExp] = await Promise.all([
        import('./curriculum/norwegianExpansion'),
        import('./curriculum/vocabExpansion/vocabExpNb'),
      ]);
      bundle = {
        topics: sortByLevel([...exp.NORWEGIAN_150_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('nb', [...exp.NORWEGIAN_150_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_NB, vExp.VOCAB_FIXES_NB),
      };
      break;
    }
    case 'da': {
      const [exp, vExp] = await Promise.all([
        import('./curriculum/danishExpansion'),
        import('./curriculum/vocabExpansion/vocabExpDa'),
      ]);
      bundle = {
        topics: sortByLevel([...exp.DANISH_150_TOPICS, ...idiomTopics]),
        vocab: mergeCourseVocab('da', [...exp.DANISH_150_VOCAB, ...idiomVocab], vExp.VOCAB_EXP_DA, vExp.VOCAB_FIXES_DA),
      };
      break;
    }
    case 'pt': {
      const [base, exp] = await Promise.all([
        import('./curriculum/portugueseCourse'),
        import('./curriculum/portugueseExpansion'),
      ]);
      bundle = {
        topics: sortByLevel([...base.PORTUGUESE_TOPICS, ...exp.PORTUGUESE_EXPANSION_TOPICS, ...idiomTopics]),
        vocab: [...base.PORTUGUESE_VOCAB, ...exp.PORTUGUESE_EXPANSION_VOCAB, ...idiomVocab],
      };
      break;
    }
  }

  // C8.3 (CUR-07) — consolidação v4×v9: unidades legadas mapeadas em
  // LEGACY_TOPIC_ID_ALIASES saem da trilha em TODOS os idiomas (o caminho EN já
  // filtrava na montagem) e o vocabulário delas passa à unidade canônica,
  // preservando progresso e SRS. Idempotente para idiomas sem aliases.
  bundle = {
    ...bundle,
    topics: bundle.topics.filter((t) => !(t.id in LEGACY_TOPIC_ID_ALIASES)),
    vocab: bundle.vocab.map((v) =>
      'topicId' in v && typeof v.topicId === 'string'
        ? { ...v, topicId: resolveCanonicalTopicId(v.topicId) }
        : v,
    ),
  };

  let plannedModules: CourseModuleInfo[] | undefined;
  let planDiagnostics: PlanDiagnostics | undefined;
  let planningMs = 0;

  if (CURRICULUM_FLAGS.plannedOrder) {
    const planStartedAt =
      typeof performance !== 'undefined' ? performance.now() : Date.now();
    const { assignCanDoAndModules, planCurriculum } = await import(
      '../utils/curriculum/curriculumPlanner'
    );
    const plan = planCurriculum(lang, bundle.topics);
    const assigned = assignCanDoAndModules(lang, plan.topics, plan.resolved);
    bundle = { ...bundle, topics: assigned.topics };
    plannedModules = assigned.modules;
    planDiagnostics = plan.diagnostics;
    planningMs = Number(
      (
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
        planStartedAt
      ).toFixed(2),
    );
  }

  bundle = enrichCourseCohesion(lang, bundle.topics, bundle.vocab);

  // F5 extensive_reading autoral por idioma (Ondas A–D); nao gera texto; funde conteudo autoral. Lazy por idioma (chunk <500kB).
  {
    const { mergeExtensiveReading } = await import('../utils/curriculum/extensiveReadingMerge');
    let registry: Record<string, import('../utils/curriculum/extensiveReadingMerge').ExtensiveReadingData> = {};
    if (lang === 'en') registry = (await import('./curriculum/extensiveReading/ext_en')).EXTENSIVE_READING_EN;
    else if (lang === 'es') registry = (await import('./curriculum/extensiveReading/ext_es')).EXTENSIVE_READING_ES;
    else if (lang === 'fr') registry = (await import('./curriculum/extensiveReading/ext_fr')).EXTENSIVE_READING_FR;
    else if (lang === 'it') registry = (await import('./curriculum/extensiveReading/ext_it')).EXTENSIVE_READING_IT;
    else if (lang === 'de') registry = (await import('./curriculum/extensiveReading/ext_de')).EXTENSIVE_READING_DE;
    else if (lang === 'pt') registry = (await import('./curriculum/extensiveReading/ext_pt')).EXTENSIVE_READING_PT;
    else if (lang === 'ru') {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_ru_b1b2'),
        import('./curriculum/extensiveReading/ext_ru_c1'),
      ]);
      registry = { ...b1b2.EXTENSIVE_READING_RU_B1B2, ...c1.EXTENSIVE_READING_RU_C1 };
    } else if (lang === 'ja') {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_ja_b1b2'),
        import('./curriculum/extensiveReading/ext_ja_c1'),
      ]);
      registry = { ...b1b2.EXTENSIVE_READING_JA_B1B2, ...c1.EXTENSIVE_READING_JA_C1 };
    } else if (lang === 'zh') registry = (await import('./curriculum/extensiveReading/ext_zh')).EXTENSIVE_READING_ZH;
    else if (lang === 'ar') {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_ar_b1b2'),
        import('./curriculum/extensiveReading/ext_ar_c1'),
      ]);
      registry = { ...b1b2.EXTENSIVE_READING_AR_B1B2, ...c1.EXTENSIVE_READING_AR_C1 };
    } else if (lang === 'nl') registry = (await import('./curriculum/extensiveReading/ext_nl')).EXTENSIVE_READING_NL;
    else if (lang === 'af') registry = (await import('./curriculum/extensiveReading/ext_af')).EXTENSIVE_READING_AF;
    else if (lang === 'sv') registry = (await import('./curriculum/extensiveReading/ext_sv')).EXTENSIVE_READING_SV;
    else if (lang === 'tr') registry = (await import('./curriculum/extensiveReading/ext_tr')).EXTENSIVE_READING_TR;
    else if (lang === 'he') {
      const [b1b2, c1] = await Promise.all([
        import('./curriculum/extensiveReading/ext_he_b1b2'),
        import('./curriculum/extensiveReading/ext_he_c1'),
      ]);
      registry = { ...b1b2.EXTENSIVE_READING_HE_B1B2, ...c1.EXTENSIVE_READING_HE_C1 };
    } else if (lang === 'nb') registry = (await import('./curriculum/extensiveReading/ext_nb')).EXTENSIVE_READING_NB;
    else if (lang === 'da') registry = (await import('./curriculum/extensiveReading/ext_da')).EXTENSIVE_READING_DA;
    bundle = { ...bundle, topics: mergeExtensiveReading(lang, bundle.topics, registry) };
  }

  if (CURRICULUM_FLAGS.exerciseMix) {
    bundle = { ...bundle, topics: applyExerciseMixInjections(lang, bundle.topics, bundle.vocab) };
  }

  if (CURRICULUM_FLAGS.exerciseMix) {
    const authorizedTopics = bundle.topics.filter((topic) =>
      isExerciseMixEnabled(lang, topic.level as CEFRLevel),
    );
    bundle = { ...bundle, mixDiagnostics: computeMixDiagnostics(authorizedTopics, bundle.vocab) };
  }

  // F5 — `mergeA1A2Reading` + `applyTextProfilesWithExtensiveReading` after cohesion; `textProfiles`. Marca `textProfile`/`textProfilePending`; não gera texto.
  if (CURRICULUM_FLAGS.textProfiles) {
    const { mergeA1A2Reading } = await import('../utils/curriculum/a1a2ReadingMerge');
    let a1a2Registry: Record<string, import('../utils/curriculum/a1a2ReadingMerge').A1A2ReadingPassage> = {};
    if (lang === 'en') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_en')).A1A2_READING_EN;
    else if (lang === 'es') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_es')).A1A2_READING_ES;
    else if (lang === 'fr') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_fr')).A1A2_READING_FR;
    else if (lang === 'it') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_it')).A1A2_READING_IT;
    else if (lang === 'de') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_de')).A1A2_READING_DE;
    else if (lang === 'pt') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_pt')).A1A2_READING_PT;
    else if (lang === 'ru') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_ru')).A1A2_READING_RU;
    else if (lang === 'ja') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_ja')).A1A2_READING_JA;
    else if (lang === 'zh') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_zh')).A1A2_READING_ZH;
    else if (lang === 'ar') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_ar')).A1A2_READING_AR;
    else if (lang === 'nl') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_nl')).A1A2_READING_NL;
    else if (lang === 'af') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_af')).A1A2_READING_AF;
    else if (lang === 'sv') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_sv')).A1A2_READING_SV;
    else if (lang === 'tr') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_tr')).A1A2_READING_TR;
    else if (lang === 'he') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_he')).A1A2_READING_HE;
    else if (lang === 'nb') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_nb')).A1A2_READING_NB;
    else if (lang === 'da') a1a2Registry = (await import('./curriculum/a1a2Reading/a1a2_da')).A1A2_READING_DA;
    const mergedA1A2 = mergeA1A2Reading(bundle.topics, a1a2Registry);
    let mergedTopics: typeof mergedA1A2;
    {
      const { mergeTextDepth } = await import('../utils/curriculum/textDepthMerge');
      let depthRegistry: import('../utils/curriculum/textDepthMerge').TextDepthRegistry = {};
      if (lang === 'en') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_en_a1b1'),
          import('./curriculum/textDepth/depth_en_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_EN_A1B1, ...d2.TEXT_DEPTH_EN_B2C1 };
      } else if (lang === 'es') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_es_a1b1'),
          import('./curriculum/textDepth/depth_es_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_ES_A1B1, ...d2.TEXT_DEPTH_ES_B2C1 };
      } else if (lang === 'fr') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_fr_a1b1'),
          import('./curriculum/textDepth/depth_fr_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_FR_A1B1, ...d2.TEXT_DEPTH_FR_B2C1 };
      } else if (lang === 'it') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_it_a1b1'),
          import('./curriculum/textDepth/depth_it_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_IT_A1B1, ...d2.TEXT_DEPTH_IT_B2C1 };
      } else if (lang === 'de') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_de_a1b1'),
          import('./curriculum/textDepth/depth_de_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_DE_A1B1, ...d2.TEXT_DEPTH_DE_B2C1 };
      } else if (lang === 'pt') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_pt_a1b1'),
          import('./curriculum/textDepth/depth_pt_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_PT_A1B1, ...d2.TEXT_DEPTH_PT_B2C1 };
      } else if (lang === 'ru') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_ru_a1b1'),
          import('./curriculum/textDepth/depth_ru_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_RU_A1B1, ...d2.TEXT_DEPTH_RU_B2C1 };
      } else if (lang === 'ja') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_ja_a1b1'),
          import('./curriculum/textDepth/depth_ja_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_JA_A1B1, ...d2.TEXT_DEPTH_JA_B2C1 };
      } else if (lang === 'zh') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_zh_a1b1'),
          import('./curriculum/textDepth/depth_zh_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_ZH_A1B1, ...d2.TEXT_DEPTH_ZH_B2C1 };
      } else if (lang === 'ar') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_ar_a1b1'),
          import('./curriculum/textDepth/depth_ar_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_AR_A1B1, ...d2.TEXT_DEPTH_AR_B2C1 };
      } else if (lang === 'nl') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_nl_a1b1'),
          import('./curriculum/textDepth/depth_nl_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_NL_A1B1, ...d2.TEXT_DEPTH_NL_B2C1 };
      } else if (lang === 'af') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_af_a1b1'),
          import('./curriculum/textDepth/depth_af_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_AF_A1B1, ...d2.TEXT_DEPTH_AF_B2C1 };
      } else if (lang === 'sv') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_sv_a1b1'),
          import('./curriculum/textDepth/depth_sv_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_SV_A1B1, ...d2.TEXT_DEPTH_SV_B2C1 };
      } else if (lang === 'tr') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_tr_a1b1'),
          import('./curriculum/textDepth/depth_tr_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_TR_A1B1, ...d2.TEXT_DEPTH_TR_B2C1 };
      } else if (lang === 'he') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_he_a1b1'),
          import('./curriculum/textDepth/depth_he_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_HE_A1B1, ...d2.TEXT_DEPTH_HE_B2C1 };
      } else if (lang === 'nb') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_nb_a1b1'),
          import('./curriculum/textDepth/depth_nb_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_NB_A1B1, ...d2.TEXT_DEPTH_NB_B2C1 };
      } else if (lang === 'da') {
        const [d1, d2] = await Promise.all([
          import('./curriculum/textDepth/depth_da_a1b1'),
          import('./curriculum/textDepth/depth_da_b2c1'),
        ]);
        depthRegistry = { ...d1.TEXT_DEPTH_DA_A1B1, ...d2.TEXT_DEPTH_DA_B2C1 };
      }
      mergedTopics = mergeTextDepth(mergedA1A2, depthRegistry);
    }
    const { applyTextProfilesWithExtensiveReading } = await import('../utils/curriculum/textProfile');
    const applied = applyTextProfilesWithExtensiveReading(mergedTopics, lang);
    bundle = { ...bundle, topics: applied.topics };
  }

  let ledger: VocabularyLedger | undefined;
  let ledgerMs = 0;
  if (CURRICULUM_FLAGS.vocabLedger) {
    const ledgerStartedAt =
      typeof performance !== 'undefined' ? performance.now() : Date.now();
    const { buildVocabularyLedger } = await import(
      '../utils/curriculum/vocabLedger'
    );
    const ledgered = buildVocabularyLedger(lang, bundle.topics, bundle.vocab);
    const byId = new Map(ledgered.cards.map((card) => [card.id, card]));
    // Preserva a ordem original do bundle (consumidores não dependem da ordem do ledger).
    bundle = {
      ...bundle,
      vocab: bundle.vocab.map((card) => byId.get(card.id) ?? card),
    };
    ledger = ledgered.ledger;
    ledgerMs = Number(
      (
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
        ledgerStartedAt
      ).toFixed(2),
    );
  }

  const totalLoadMs = Number(
    (
      (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
      loadStartedAt
    ).toFixed(2),
  );
  const contentHash = computeBundleContentHash(bundle.topics, bundle.vocab);
  const loadMetrics: CourseLoadMetrics = {
    planningMs,
    ledgerMs,
    totalLoadMs,
    budgetOk: planningMs + ledgerMs <= 120,
  };

  if ((import.meta as { env?: { DEV?: boolean } }).env?.DEV) {
    const msg = `[courseLoader] ${lang}: plan=${planningMs}ms ledger=${ledgerMs}ms total=${totalLoadMs}ms hash=${contentHash}`;
    if (!loadMetrics.budgetOk) {
      console.warn(`${msg} (acima do orçamento de 120ms)`);
    } else {
      console.debug(msg);
    }
  }

  bundle = {
    ...bundle,
    modules: plannedModules,
    diagnostics: planDiagnostics,
    contentHash,
    loadMetrics,
    ...(ledger ? { ledger } : {}),
  };
  setCourseCacheEntry(cacheKey, bundle);
  return bundle;
}
