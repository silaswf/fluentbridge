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
import { COURSE_LANGUAGE_REGISTRY } from './courseLanguageRegistry';

export interface CourseLoadMetrics {
  planningMs: number;
  ledgerMs: number;
  totalLoadMs: number;
  budgetOk: boolean;
  importMs?: number;
  cohesionMs?: number;
  enrichmentMs?: number;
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
const inFlightLoads = new Map<string, Promise<LoadedCourseBundle>>();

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

  const existing = inFlightLoads.get(cacheKey);
  if (existing) return existing;

  const promise = loadLanguageCourseDataUncached(lang, cacheKey).finally(() => {
    inFlightLoads.delete(cacheKey);
  });
  inFlightLoads.set(cacheKey, promise);
  return promise;
}

async function loadLanguageCourseDataUncached(
  lang: LanguageCode,
  cacheKey: string,
): Promise<LoadedCourseBundle> {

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

  // Ciclo 12 / v26.3.0 (CUR-NEW-07) & AUD-P1-21:
  // Expansão lexical lazy B1–C1 nos 17/17 idiomas INJETADA ANTES de enrichCourseCohesion
  // e applyExerciseMixInjections para que os cards novos entrem nos exercícios gerados,
  // priorizando tópicos com menor contagem de cards no nível para reduzir overflow.
  const FLAGSHIP_LEX_LOADERS: Partial<
    Record<LanguageCode, () => Promise<import('./curriculum/lexicalExpansion_en').LexicalExpansionEntry[]>>
  > = {
    en: async () => (await import('./curriculum/lexicalExpansion_en')).EN_LEXICAL_EXPANSION,
    es: async () => (await import('./curriculum/lexicalExpansion_es')).ES_LEXICAL_EXPANSION,
    fr: async () => (await import('./curriculum/lexicalExpansion_fr')).FR_LEXICAL_EXPANSION,
    pt: async () => (await import('./curriculum/lexicalExpansion_pt')).PT_LEXICAL_EXPANSION,
    de: async () => (await import('./curriculum/lexicalExpansion_de')).DE_LEXICAL_EXPANSION,
    it: async () => (await import('./curriculum/lexicalExpansion_it')).IT_LEXICAL_EXPANSION,
    ja: async () => (await import('./curriculum/lexicalExpansion_ja')).JA_LEXICAL_EXPANSION,
    zh: async () => (await import('./curriculum/lexicalExpansion_zh')).ZH_LEXICAL_EXPANSION,
    ar: async () => (await import('./curriculum/lexicalExpansion_ar')).AR_LEXICAL_EXPANSION,
    ru: async () => (await import('./curriculum/lexicalExpansion_ru')).RU_LEXICAL_EXPANSION,
    nl: async () => (await import('./curriculum/lexicalExpansion_nl')).NL_LEXICAL_EXPANSION,
    af: async () => (await import('./curriculum/lexicalExpansion_af')).AF_LEXICAL_EXPANSION,
    sv: async () => (await import('./curriculum/lexicalExpansion_sv')).SV_LEXICAL_EXPANSION,
    tr: async () => (await import('./curriculum/lexicalExpansion_tr')).TR_LEXICAL_EXPANSION,
    he: async () => (await import('./curriculum/lexicalExpansion_he')).HE_LEXICAL_EXPANSION,
    nb: async () => (await import('./curriculum/lexicalExpansion_nb')).NB_LEXICAL_EXPANSION,
    da: async () => (await import('./curriculum/lexicalExpansion_da')).DA_LEXICAL_EXPANSION,
  };
  const loadLex = FLAGSHIP_LEX_LOADERS[lang];
  if (loadLex) {
    const entries = await loadLex();
    const topicsByLevel = new Map<CEFRLevel, Topic[]>();
    for (const t of bundle.topics) {
      const list = topicsByLevel.get(t.level) ?? [];
      list.push(t);
      topicsByLevel.set(t.level, list);
    }
    const cardCountByTopic = new Map<string, number>();
    for (const c of bundle.vocab) {
      cardCountByTopic.set(c.topicId, (cardCountByTopic.get(c.topicId) ?? 0) + 1);
    }
    const existingKeys = new Set(bundle.vocab.map((c) => c.word.trim().toLowerCase()));
    const extraCards: VocabCard[] = [];
    entries.forEach((entry, idx) => {
      const key = entry.word.trim().toLowerCase();
      if (existingKeys.has(key)) return;
      const lvlTopics = topicsByLevel.get(entry.level) ?? [];
      if (lvlTopics.length === 0) return;
      // Escolhe o tópico com menor quantidade de cards no nível (desempate determinístico por ordem)
      let targetTopic = lvlTopics[0];
      let minCount = cardCountByTopic.get(targetTopic.id) ?? 0;
      for (let i = 1; i < lvlTopics.length; i += 1) {
        const candidate = lvlTopics[i];
        const count = cardCountByTopic.get(candidate.id) ?? 0;
        if (count < minCount) {
          minCount = count;
          targetTopic = candidate;
        }
      }
      cardCountByTopic.set(targetTopic.id, minCount + 1);
      existingKeys.add(key);
      extraCards.push({
        id: `${lang}-lex12-${entry.level.toLowerCase()}-${idx + 1}`,
        topicId: targetTopic.id,
        languageCode: lang,
        word: entry.word,
        translation: entry.translation,
        ipa: entry.ipa,
        exampleEn: entry.exampleTarget,
        examplePt: entry.examplePt,
        category: entry.category,
        strength: 'weak',
        reviewCount: 0,
      });
    });
    if (extraCards.length > 0) {
      bundle = { ...bundle, vocab: [...bundle.vocab, ...extraCards] };
    }
  }

  // AUD-P1-21: converte Romaji/Pinyin no campo `ipa` de ja/zh para transcrição IPA autêntica
  if (lang === 'ja' || lang === 'zh') {
    const { ensureAuthenticCjkIpa } = await import('../utils/curriculum/cjkIpaHelper');
    bundle = {
      ...bundle,
      vocab: bundle.vocab.map((c) => {
        if (!c.ipa) return c;
        const nextIpa = ensureAuthenticCjkIpa(lang, c.ipa);
        return nextIpa === c.ipa ? c : { ...c, ipa: nextIpa };
      }),
    };
  }

  const cohesionStartedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const [{ applyExerciseMixInjections, enrichCourseCohesion }, { enrichTopicsMcDistractors }] =
    await Promise.all([
      import('../utils/courseCohesion'),
      import('../utils/curriculum/distractorEnricher'),
    ]);
  const enrichedMcTopics = enrichTopicsMcDistractors(bundle.topics, 4);
  bundle = enrichCourseCohesion(lang, enrichedMcTopics, bundle.vocab);
  const cohesionMs = Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - cohesionStartedAt).toFixed(2));

  const enrichmentStartedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const addons = COURSE_LANGUAGE_REGISTRY[lang];

  // F5 extensive_reading autoral por idioma (Ondas A–D) via registro declarativo (ARQ-02).
  {
    const [{ mergeExtensiveReading }, registry] = await Promise.all([
      import('../utils/curriculum/extensiveReadingMerge'),
      addons.loadExtensiveReading(),
    ]);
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

  // F5 — mergeA1A2Reading + mergeTextDepth + applyTextProfilesWithExtensiveReading via registro declarativo (ARQ-02).
  if (CURRICULUM_FLAGS.textProfiles) {
    const [{ mergeA1A2Reading }, { mergeTextDepth }, { applyTextProfilesWithExtensiveReading }, a1a2Registry, depthRegistry] =
      await Promise.all([
        import('../utils/curriculum/a1a2ReadingMerge'),
        import('../utils/curriculum/textDepthMerge'),
        import('../utils/curriculum/textProfile'),
        addons.loadA1A2Reading(),
        addons.loadTextDepth(),
      ]);
    const mergedA1A2 = mergeA1A2Reading(bundle.topics, a1a2Registry);
    const mergedTopics = mergeTextDepth(mergedA1A2, depthRegistry);
    const applied = applyTextProfilesWithExtensiveReading(mergedTopics, lang);
    bundle = { ...bundle, topics: applied.topics };
  }
  const enrichmentMs = Number(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - enrichmentStartedAt).toFixed(2));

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
    cohesionMs,
    enrichmentMs,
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
