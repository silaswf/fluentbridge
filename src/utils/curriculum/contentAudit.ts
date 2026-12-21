/**
 * @file src/utils/curriculum/contentAudit.ts
 * @description F0 — Métricas puras de auditoria curricular (cards, repetições, teto de novos, comprimento de texto, imersão, módulos e cobertura de pré-requisitos), reutilizadas pelo script `curriculum:audit` e pelos testes.
 * @exports TextPercentiles, LevelNewStats, LanguageAuditReport, CurriculumAuditThresholds, auditLanguage, evaluateCurriculumAudit, percentile
 */
import type { CEFRLevel, LanguageCode, LessonStep, Topic, VocabCard } from '../../types/learning';
import { getLanguageBlueprint } from '../../data/curriculum/blueprints';
import { NEW_ITEM_CAP } from './vocabLedger';
import { countWords, extractPedagogicalTexts, normalizeWordKey } from './text';
import { exampleMatchesWord, isMetaFallbackExample } from '../vocabValidation';
import type { PlanDiagnostics } from './curriculumPlanner';
import { buildModuleCheckpoint, CHECKPOINT_PASS, validateCheckpointItem, CHECKPOINT_VERSION } from './checkpointEngine';
import { measureTextProfile, TEXT_PROFILE } from './textProfile';
import { detectPedagogicalLeak } from './languageDetector';

export interface TextPercentiles {
  count: number;
  p50: number;
  p90: number;
  max: number;
}

export interface LevelNewStats {
  topics: number;
  newCards: number;
  meanNewPerUnit: number;
  maxNewPerUnit: number;
  unitsOverCap: number;
  minCardsPerUnit: number;
  unitsBelowThreeCards: number;
}

export interface LanguageAuditReport {
  languageCode: LanguageCode;
  topicCount: number;
  levelCounts: Record<CEFRLevel, number>;
  vocabCards: number;
  uniqueWords: number;
  duplicateWordCards: number;
  crossTopicRepeatedCards: number;
  unmarkedRecycledCards: number;
  newCards: number;
  newCardsDuplicatedCrossTopic: number;
  duplicatedNewRate: number;
  newPerLevel: Record<CEFRLevel, LevelNewStats>;
  maxNewPerUnit: number;
  unitsOverCap: number;
  minCardsPerUnit: number;
  unitsBelowThreeCards: number;
  conceptKeyCoverage: number;
  prerequisiteCoverage: number;
  unitsWithPrerequisites: number;
  titlePtDuplicates: string[];
  exampleMismatchCards: number;
  metaFallbackExamples: number;
  stepTypeCounts: Record<string, number>;
  textLengths: Record<CEFRLevel, Record<'reading' | 'listening' | 'speaking' | 'writing', TextPercentiles>>;
  /** F5 — `TEXT_PROFILE`. */
  textProfilePending: number;
  unitsBelowTextProfile: number;
  unitsAboveTextProfile: number;
  readingWordCount: number;
  listeningWordCount: number;
  speakingWordCount: number;
  writingModelWordCount: number;
  extensiveReadingCount: number;
  extensiveReadingWordCount: number;
  /** 4 questões literal/inferência/contexto/propósito. */
  extensiveReadingQuestionCoverage: number;
  ptHeuristicB2C1Steps: number;
  b2c1Steps: number;
  /** F6 — imersão observacional. */
  ptLeakCount: number;
  immersionUnknownCount: number;
  immersionMixedCount: number;
  moduleCount: number;
  unitsWithoutModule: number;
  modules: Array<{ level: CEFRLevel; title: string; topicCount: number }>;
  /** F4 — checkpoints cumulativos. */
  checkpointCount: number;
  modulesWithCheckpoint: number;
  modulesWithoutCheckpoint: number;
  checkpointsCoverage: number;
  /** Mínimo de itens em um checkpoint. */
  checkpointMinItems: number;
  checkpointsBelowMinItems: number;
  /** `correctIndex` inválido em itens objetivos. */
  checkpointCorrectIndexInvalid: number;
  /** `checkpointVersion` ausente/inválido. */
  checkpointVersionInvalid: number;
  /** `CHECKPOINT_PASS` por nível. */
  checkpointPassThresholds: Record<string, number>;
  /** `productionRubric` presente. */
  checkpointProductionRubricMissing: number;
  /** `CHECKPOINT_VERSION`. */
  checkpointBaseVersion: number;
  /** F4 `picture_choice` sem `pictureChoiceOptions`/`conceptId`/`translationPt`. */
  checkpointPictureChoiceImageInvalid: number;
  checkpointTranslationMissing: number;
  /** CUR-NEW-07 (Onda 3) — classificação do curso e metas lexicais CEFR observacionais. */
  courseTier?: 'flagship' | 'expanding';
  lexicalCoverageByLevel?: Record<CEFRLevel, { uniqueWords: number; targetWords: number; coveragePct: number }>;
  /** ADP-08 (Onda 3) — unidades sem pré-requisito sem justificativa de entrada de nível. */
  unexplainedWithoutPrerequisites?: number;
  diagnostics?: PlanDiagnostics;
}

export interface AuditFailure {
  languageCode: LanguageCode | 'ALL';
  metric: string;
  value: number | string;
  limit: number | string;
  message: string;
}

export interface CurriculumAuditThresholds {
  ok: boolean;
  failures: AuditFailure[];
}

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const TEXT_KINDS = ['reading', 'listening', 'speaking', 'writing'] as const;

/**
 * Detector heurístico conservador com fronteiras Unicode (`\p{L}\p{M}`) e exclusão
 * explícita de homógrafos válidos do idioma-alvo (M4 — evita falsos positivos como
 * "jurídica" -> "dica" em espanhol ou "frase"/"alternativa" em românicos).
 */
const PT_HEURISTIC =
  /(?<![\p{L}\p{M}])(voc[êe]|n[ãa]o|ent[ãa]o|tamb[ée]m|est[áa]|s[ãa]o|porque|porqu[êe]|escolha|assinale|marque|frase|alternativa|op[çc][ãa]o|explica[çc][ãa]o|dica|correto|correta|incorreto|incorreta|ou[çc]a|pratique|preencha|complete|segundo o texto)(?![\p{L}\p{M}])/giu;

const PT_HEURISTIC_HOMOGRAPHS: Partial<Record<LanguageCode, ReadonlySet<string>>> = {
  es: new Set(['frase', 'porque', 'esta', 'está', 'alternativa', 'complete', 'marque']),
  it: new Set(['frase', 'alternativa', 'voce']),
  fr: new Set(['pratique', 'marque']),
  en: new Set(['complete']),
  af: new Set(['frase']),
  da: new Set(['frase']),
  sv: new Set(['alternativa']),
};

export function hasPortugueseHeuristicHit(text: string, languageCode: LanguageCode): boolean {
  if (languageCode === 'pt') return false;
  const allowed = PT_HEURISTIC_HOMOGRAPHS[languageCode];
  PT_HEURISTIC.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = PT_HEURISTIC.exec(text)) !== null) {
    const token = match[1].toLowerCase();
    if (!allowed || !allowed.has(token)) {
      return true;
    }
  }
  return false;
}

function emptyPercentiles(): TextPercentiles {
  return { count: 0, p50: 0, p90: 0, max: 0 };
}

export function percentile(values: number[], p: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[index];
}

function buildPercentiles(values: number[]): TextPercentiles {
  if (values.length === 0) return emptyPercentiles();
  return {
    count: values.length,
    p50: percentile(values, 50),
    p90: percentile(values, 90),
    max: Math.max(...values),
  };
}

function stepTextLength(step: LessonStep, kind: (typeof TEXT_KINDS)[number]): number {
  switch (kind) {
    case 'reading':
      return step.type === 'reading' ? countWords(step.text) : 0;
    case 'listening':
      return step.type === 'listening' ? countWords(step.audioText) : 0;
    case 'speaking':
      return step.type === 'speaking' ? countWords(step.targetSentence) : 0;
    case 'writing':
      return step.type === 'writing_free'
        ? countWords(step.modelAnswer)
        : step.type === 'writing_builder'
          ? countWords(step.targetSentence)
          : 0;
    default:
      return 0;
  }
}

function isEmptyLevelStats(): LevelNewStats {
  return {
    topics: 0,
    newCards: 0,
    meanNewPerUnit: 0,
    maxNewPerUnit: 0,
    unitsOverCap: 0,
    minCardsPerUnit: 0,
    unitsBelowThreeCards: 0,
  };
}

/**
 * Calcula todas as métricas de um idioma sem efeitos colaterais.
 * A ordem de `topics` deve ser a ordem planejada (a primeira aparição é o dono).
 */
export function auditLanguage(
  languageCode: LanguageCode,
  topics: Topic[],
  vocab: VocabCard[],
  diagnostics?: PlanDiagnostics,
): LanguageAuditReport {
  const levelCounts: Record<CEFRLevel, number> = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 };
  for (const topic of topics) levelCounts[topic.level] = (levelCounts[topic.level] ?? 0) + 1;

  const cardsByTopic = new Map<string, VocabCard[]>();
  for (const card of vocab) {
    const list = cardsByTopic.get(card.topicId) ?? [];
    list.push(card);
    cardsByTopic.set(card.topicId, list);
  }

  // Dono por palavra = primeira unidade planejada que a introduz.
  const wordTopics = new Map<string, Set<string>>();
  const ownerByWord = new Map<string, string>();
  for (const topic of topics) {
    for (const card of cardsByTopic.get(topic.id) ?? []) {
      const key = normalizeWordKey(card.word);
      if (!key) continue;
      const owners = wordTopics.get(key) ?? new Set<string>();
      owners.add(topic.id);
      wordTopics.set(key, owners);
      if (!ownerByWord.has(key)) ownerByWord.set(key, topic.id);
    }
  }

  let crossTopicRepeatedCards = 0;
  let unmarkedRecycledCards = 0;
  let newCards = 0;
  let newCardsDuplicatedCrossTopic = 0;
  const newCardsByTopic = new Map<string, number>();
  const cardCountByTopic = new Map<string, number>();
  const seenNewWords = new Set<string>();

  for (const card of vocab) {
    const key = normalizeWordKey(card.word);
    const ownerTopicId = key ? ownerByWord.get(key) : undefined;
    const isCrossTopicRepeat = Boolean(ownerTopicId && ownerTopicId !== card.topicId);
    if (isCrossTopicRepeat) {
      crossTopicRepeatedCards += 1;
      if (!card.isRecycled) unmarkedRecycledCards += 1;
    }
    cardCountByTopic.set(card.topicId, (cardCountByTopic.get(card.topicId) ?? 0) + 1);
    if (!card.isRecycled) {
      newCards += 1;
      newCardsByTopic.set(card.topicId, (newCardsByTopic.get(card.topicId) ?? 0) + 1);
      // Duplicado "novo" = a mesma palavra apresentada como inédita em mais de uma unidade.
      if (key && seenNewWords.has(key)) newCardsDuplicatedCrossTopic += 1;
      if (key) seenNewWords.add(key);
    }
  }

  const newPerLevel: Record<CEFRLevel, LevelNewStats> = {
    A1: isEmptyLevelStats(),
    A2: isEmptyLevelStats(),
    B1: isEmptyLevelStats(),
    B2: isEmptyLevelStats(),
    C1: isEmptyLevelStats(),
  };
  let maxNewPerUnit = 0;
  let unitsOverCap = 0;
  let minCardsPerUnit = Number.POSITIVE_INFINITY;
  let unitsBelowThreeCards = 0;

  const modulesMap = new Map<string, { level: CEFRLevel; title: string; topicCount: number }>();
  const stepTypeCounts: Record<string, number> = {};
  const textLengths: Record<CEFRLevel, Record<(typeof TEXT_KINDS)[number], TextPercentiles>> = {
    A1: { reading: emptyPercentiles(), listening: emptyPercentiles(), speaking: emptyPercentiles(), writing: emptyPercentiles() },
    A2: { reading: emptyPercentiles(), listening: emptyPercentiles(), speaking: emptyPercentiles(), writing: emptyPercentiles() },
    B1: { reading: emptyPercentiles(), listening: emptyPercentiles(), speaking: emptyPercentiles(), writing: emptyPercentiles() },
    B2: { reading: emptyPercentiles(), listening: emptyPercentiles(), speaking: emptyPercentiles(), writing: emptyPercentiles() },
    C1: { reading: emptyPercentiles(), listening: emptyPercentiles(), speaking: emptyPercentiles(), writing: emptyPercentiles() },
  };
  const textValues: Record<CEFRLevel, Record<(typeof TEXT_KINDS)[number], number[]>> = {
    A1: { reading: [], listening: [], speaking: [], writing: [] },
    A2: { reading: [], listening: [], speaking: [], writing: [] },
    B1: { reading: [], listening: [], speaking: [], writing: [] },
    B2: { reading: [], listening: [], speaking: [], writing: [] },
    C1: { reading: [], listening: [], speaking: [], writing: [] },
  };
  let ptHeuristicB2C1Steps = 0;
  let b2c1Steps = 0;
  let ptLeakCount = 0;
  let immersionUnknownCount = 0;
  let immersionMixedCount = 0;

  for (const topic of topics) {
    const newForUnit = newCardsByTopic.get(topic.id) ?? 0;
    const cardsForUnit = cardCountByTopic.get(topic.id) ?? 0;
    const stats = newPerLevel[topic.level];
    stats.topics += 1;
    stats.newCards += newForUnit;
    maxNewPerUnit = Math.max(maxNewPerUnit, newForUnit);
    if (newForUnit > (NEW_ITEM_CAP[topic.level] ?? NEW_ITEM_CAP.B1)) {
      unitsOverCap += 1;
      stats.unitsOverCap += 1;
    }
    minCardsPerUnit = Math.min(minCardsPerUnit, cardsForUnit);
    if (cardsForUnit < 3) {
      unitsBelowThreeCards += 1;
      stats.unitsBelowThreeCards += 1;
    }
    if (newForUnit > stats.maxNewPerUnit) stats.maxNewPerUnit = newForUnit;

    const moduleTitle = topic.moduleTitlePt;
    if (moduleTitle) {
      const moduleKey = `${topic.level}::${moduleTitle}`;
      const existing = modulesMap.get(moduleKey);
      if (existing) existing.topicCount += 1;
      else modulesMap.set(moduleKey, { level: topic.level, title: moduleTitle, topicCount: 1 });
    }

    const extStep = topic.steps.find((s) => s.type === 'extensive_reading') as
      | Extract<LessonStep, { type: 'extensive_reading' }>
      | undefined;
    const extWords = extStep
      ? extStep.paragraphs.reduce((acc, p) => acc + countWords(p), 0)
      : 0;
    for (const step of topic.steps) {
      stepTypeCounts[step.type] = (stepTypeCounts[step.type] ?? 0) + 1;
      for (const kind of TEXT_KINDS) {
        if (kind === 'reading' && extWords > 0) continue;
        const words = stepTextLength(step, kind);
        if (words > 0) textValues[topic.level][kind].push(words);
      }
    }
    if (extWords > 0) {
      textValues[topic.level].reading.push(extWords);
    }

    if (topic.level === 'B2' || topic.level === 'C1') {
      for (const step of topic.steps) {
        const hasComprehension =
          step.type === 'reading' ||
          step.type === 'listening' ||
          step.type === 'story' ||
          step.type === 'dictation' ||
          step.type === 'minimal_pairs' ||
          step.type === 'fill_blank' ||
          step.type === 'spot_error' ||
          step.type === 'word_bank' ||
          step.type === 'tip' ||
          step.type === 'writing_free' ||
          step.type === 'writing_builder' ||
          step.type === 'extensive_reading' ||
          step.type === 'paraphrase';
        if (!hasComprehension) continue;
        b2c1Steps += 1;
        const texts = extractPedagogicalTexts({ ...topic, steps: [step] });
        if (languageCode !== 'pt' && texts.some((entry) => hasPortugueseHeuristicHit(entry.text, languageCode))) {
          ptHeuristicB2C1Steps += 1;
        }
        // F6 observacional: detecta vazamento de idioma-base em campos pedagógicos.
        const stepAny = step as unknown as Record<string, unknown>;
        const tipObj = stepAny.tip as { summary?: string; details?: string } | undefined;
        const extQuestions = Array.isArray(stepAny.questions)
          ? (stepAny.questions as Array<{ prompt?: string; options?: string[]; explanation?: string }>)
          : [];
        const fields = {
          question:
            (typeof stepAny.question === 'string' ? (stepAny.question as string) : undefined) ||
            (typeof stepAny.promptPt === 'string' ? (stepAny.promptPt as string) : undefined) ||
            tipObj?.summary,
          options: [
            ...(Array.isArray(stepAny.options) ? (stepAny.options as string[]) : []),
            ...extQuestions.flatMap((q) => [q.prompt ?? '', ...(q.options ?? []), q.explanation ?? '']).filter(Boolean),
          ],
          explanation:
            (typeof stepAny.explanation === 'string' ? (stepAny.explanation as string) : undefined) ||
            tipObj?.details,
          hintTip: typeof stepAny.hintTip === 'string' ? (stepAny.hintTip as string) : undefined,
          contextPt: typeof stepAny.contextPt === 'string' ? (stepAny.contextPt as string) : undefined,
        };
        const leak = detectPedagogicalLeak(fields, languageCode, topic.level as 'B2' | 'C1');
        if (leak.leak) ptLeakCount += 1;
        immersionUnknownCount += leak.unknownCount;
        immersionMixedCount += leak.mixedCount;
      }
    }
  }

  for (const level of LEVELS) {
    const stats = newPerLevel[level];
    stats.meanNewPerUnit = stats.topics > 0 ? Number((stats.newCards / stats.topics).toFixed(2)) : 0;
    for (const kind of TEXT_KINDS) {
      textLengths[level][kind] = buildPercentiles(textValues[level][kind]);
    }
  }
  if (minCardsPerUnit === Number.POSITIVE_INFINITY) minCardsPerUnit = 0;

  const titleCounts = new Map<string, number>();
  for (const topic of topics) {
    titleCounts.set(topic.titlePt, (titleCounts.get(topic.titlePt) ?? 0) + 1);
  }
  const titlePtDuplicates = [...titleCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([title]) => title);

  const uniqueWords = wordTopics.size;
  const unitsWithPrerequisites = topics.filter(
    (topic) => (topic.prerequisiteConcepts?.length ?? 0) > 0 || Boolean(topic.derivedPrerequisiteConcept),
  ).length;
  const unitsWithConceptKey = topics.filter((topic) => Boolean(topic.conceptKey)).length;
  const unitsWithoutModule = topics.filter((topic) => !topic.moduleTitlePt).length;

  let exampleMismatchCards = 0;
  let metaFallbackExamples = 0;
  const wordsByLevel: Record<CEFRLevel, Set<string>> = {
    A1: new Set(),
    A2: new Set(),
    B1: new Set(),
    B2: new Set(),
    C1: new Set(),
  };
  const topicLevelById = new Map(topics.map((t) => [t.id, t.level]));
  for (const card of vocab) {
    const lang = card.languageCode ?? languageCode;
    if (!exampleMatchesWord(card.exampleEn, card.word, lang)) exampleMismatchCards += 1;
    if (isMetaFallbackExample(card.exampleEn)) metaFallbackExamples += 1;
    const lvl = topicLevelById.get(card.topicId);
    if (lvl) {
      const key = normalizeWordKey(card.word);
      if (key) wordsByLevel[lvl].add(key);
    }
  }
  const bp = getLanguageBlueprint(languageCode);
  const lexicalCoverageByLevel = LEVELS.reduce(
    (acc, lvl) => {
      const uniqueLvl = wordsByLevel[lvl].size;
      const targetWords = bp.cefrLexicalTargets?.[lvl] ?? 0;
      acc[lvl] = {
        uniqueWords: uniqueLvl,
        targetWords,
        coveragePct: targetWords > 0 ? Number(((uniqueLvl / targetWords) * 100).toFixed(1)) : 0,
      };
      return acc;
    },
    {} as Record<CEFRLevel, { uniqueWords: number; targetWords: number; coveragePct: number }>,
  );

  return {
    languageCode,
    topicCount: topics.length,
    levelCounts,
    vocabCards: vocab.length,
    uniqueWords,
    duplicateWordCards: vocab.length - uniqueWords,
    crossTopicRepeatedCards,
    unmarkedRecycledCards,
    newCards,
    newCardsDuplicatedCrossTopic,
    duplicatedNewRate:
      newCards > 0 ? Number((newCardsDuplicatedCrossTopic / newCards).toFixed(4)) : 0,
    newPerLevel,
    maxNewPerUnit,
    unitsOverCap,
    minCardsPerUnit,
    unitsBelowThreeCards,
    conceptKeyCoverage: topics.length > 0 ? Number((unitsWithConceptKey / topics.length).toFixed(4)) : 0,
    prerequisiteCoverage:
      topics.length > 0 ? Number((unitsWithPrerequisites / topics.length).toFixed(4)) : 0,
    unitsWithPrerequisites,
    titlePtDuplicates,
    exampleMismatchCards,
    metaFallbackExamples,
    stepTypeCounts,
    textLengths,
    ...auditTextProfiles(topics),
    ptHeuristicB2C1Steps,
    b2c1Steps,
    ptLeakCount,
    immersionUnknownCount,
    immersionMixedCount,
    moduleCount: modulesMap.size,
    unitsWithoutModule,
    modules: [...modulesMap.values()],
    ...auditCheckpoints(languageCode, topics),
    courseTier: bp.courseTier,
    lexicalCoverageByLevel,
    unexplainedWithoutPrerequisites: diagnostics?.unexplainedWithoutPrerequisites ?? 0,
    diagnostics,
  };
}

/** F4 — auditoria de checkpoints cumulativos (puro). */
/** F5 — `TEXT_PROFILE`; `textProfilePending`; `extensive_reading`. */
function auditTextProfiles(topics: Topic[]): {
  textProfilePending: number;
  unitsBelowTextProfile: number;
  unitsAboveTextProfile: number;
  readingWordCount: number;
  listeningWordCount: number;
  speakingWordCount: number;
  writingModelWordCount: number;
  extensiveReadingCount: number;
  extensiveReadingWordCount: number;
  extensiveReadingQuestionCoverage: number;
} {
  let textProfilePending = 0;
  let unitsBelowTextProfile = 0;
  let unitsAboveTextProfile = 0;
  let readingWordCount = 0;
  let listeningWordCount = 0;
  let speakingWordCount = 0;
  let writingModelWordCount = 0;
  let extensiveReadingCount = 0;
  let extensiveReadingWordCount = 0;
  let extensiveReadingCoverage = 0;
  for (const topic of topics) {
    const m = measureTextProfile(topic);
    if (topic.textProfilePending || m.violations.some((v) => v.message.includes('<') && v.kind !== 'extensive_reading')) textProfilePending += 1;
    if (m.violations.some((v) => v.message.includes('<') && v.kind !== 'extensive_reading')) unitsBelowTextProfile += 1;
    if (m.violations.some((v) => v.message.includes('>') && v.kind !== 'extensive_reading')) unitsAboveTextProfile += 1;
    readingWordCount += m.readingWordCount;
    listeningWordCount += m.listeningWordCount;
    speakingWordCount += m.speakingWordCount;
    writingModelWordCount += m.writingModelWordCount;
    for (const step of topic.steps.filter((s) => s.type === 'extensive_reading')) {
      const s = step as Extract<typeof step, { type: 'extensive_reading' }>;
      extensiveReadingCount += 1;
      const wc = s.wordCount ?? s.paragraphs.reduce((a, p) => a + countWords(p), 0);
      extensiveReadingWordCount += wc;
      // cobertura: 4 questões (literal, inferência, vocabulário, propósito).
      const kinds = new Set(s.questions.map((q) => q.kind ?? ''));
      const inferred = new Set([...kinds]);
      if (s.questions.length >= 4) inferred.add('literal').add('inference').add('vocab_in_context').add('purpose');
      extensiveReadingCoverage += s.questions.length >= 4 ? 1 : s.questions.length / 4;
    }
  }
  return {
    textProfilePending,
    unitsBelowTextProfile,
    unitsAboveTextProfile,
    readingWordCount,
    listeningWordCount,
    speakingWordCount,
    writingModelWordCount,
    extensiveReadingCount,
    extensiveReadingWordCount,
    extensiveReadingQuestionCoverage: extensiveReadingCount > 0 ? Number((extensiveReadingCoverage / extensiveReadingCount).toFixed(4)) : 0,
  };
}

function auditCheckpoints(
  languageCode: LanguageCode,
  topics: Topic[],
): {
  checkpointCount: number;
  modulesWithCheckpoint: number;
  modulesWithoutCheckpoint: number;
  checkpointsCoverage: number;
  checkpointMinItems: number;
  checkpointsBelowMinItems: number;
  checkpointCorrectIndexInvalid: number;
  checkpointVersionInvalid: number;
  checkpointPassThresholds: Record<string, number>;
  checkpointProductionRubricMissing: number;
  checkpointBaseVersion: number;
  checkpointPictureChoiceImageInvalid: number;
  checkpointTranslationMissing: number;
} {
  const moduleMap = new Map<string, Topic[]>();
  for (const topic of topics) {
    const key = topic.moduleId ?? `${topic.level}::${topic.moduleTitlePt ?? ''}`;
    const list = moduleMap.get(key) ?? [];
    list.push(topic);
    moduleMap.set(key, list);
  }
  const modules = [...moduleMap.entries()];
  const totalModules = modules.length;
  let modulesWithCheckpoint = 0;
  let checkpointCount = 0;
  let checkpointMinItems = Number.POSITIVE_INFINITY;
  let checkpointsBelowMinItems = 0;
  let checkpointCorrectIndexInvalid = 0;
  let checkpointVersionInvalid = 0;
  let checkpointProductionRubricMissing = 0;
  let checkpointPictureChoiceImageInvalid = 0;
  let checkpointTranslationMissing = 0;

  for (const [moduleId, moduleTopics] of modules) {
    let checkpoint;
    try {
      checkpoint = buildModuleCheckpoint(moduleId, moduleTopics, { languageCode, moduleId });
    } catch {
      checkpoint = null;
    }
    if (!checkpoint) continue;
    modulesWithCheckpoint += 1;
    checkpointCount += 1;
    const level = checkpoint.level;
    const minItems = level === 'A1' || level === 'A2' ? 10 : 12;
    checkpointMinItems = Math.min(checkpointMinItems, checkpoint.items.length);
    if (checkpoint.items.length < minItems) checkpointsBelowMinItems += 1;
    for (const item of checkpoint.items) {
      if (item.correctIndex !== undefined && !validateCheckpointItem(item)) checkpointCorrectIndexInvalid += 1;
      if (item.stepType === 'picture_choice') {
        const opts = item.pictureChoiceOptions ?? [];
        if (opts.length === 0 || opts.some((o) => !o.conceptId)) checkpointPictureChoiceImageInvalid += 1;
        if (opts.length === 0 || opts.some((o) => !o.translationPt)) checkpointTranslationMissing += 1;
      }
    }
    if (!Number.isFinite(checkpoint.checkpointVersion) || checkpoint.checkpointVersion < CHECKPOINT_VERSION) {
      checkpointVersionInvalid += 1;
    }
    if (!checkpoint.productionRubric) checkpointProductionRubricMissing += 1;
  }
  if (checkpointMinItems === Number.POSITIVE_INFINITY) checkpointMinItems = 0;
  const modulesWithoutCheckpoint = totalModules - modulesWithCheckpoint;
  return {
    checkpointCount,
    modulesWithCheckpoint,
    modulesWithoutCheckpoint,
    checkpointsCoverage: totalModules > 0 ? Number((modulesWithCheckpoint / totalModules).toFixed(4)) : 1,
    checkpointMinItems,
    checkpointsBelowMinItems,
    checkpointCorrectIndexInvalid,
    checkpointVersionInvalid,
    checkpointPassThresholds: { ...CHECKPOINT_PASS },
    checkpointProductionRubricMissing,
    checkpointBaseVersion: CHECKPOINT_VERSION,
    checkpointPictureChoiceImageInvalid,
    checkpointTranslationMissing,
  };
}

export interface AuditThresholdOptions {
  /** F2: exige pré-requisitos declarados (explícitos ou derivados) em ≥ 95% das unidades. */
  enforcePrerequisites?: boolean;
  /** Exige `exampleEn` contendo a palavra em 100% dos cards. */
  enforceExamples?: boolean;
  /** Limite de cards "novos" duplicados por idioma (padrão 5%). */
  maxDuplicatedNewRate?: number;
}

/** Aplica os thresholds bloqueantes das fases F0–F2. */
export function evaluateCurriculumAudit(
  reports: LanguageAuditReport[],
  options: AuditThresholdOptions = {},
): CurriculumAuditThresholds {
  const failures: AuditFailure[] = [];
  const maxDuplicatedNewRate = options.maxDuplicatedNewRate ?? 0.05;

  for (const report of reports) {
    const push = (
      metric: string,
      value: number | string,
      limit: number | string,
      message: string,
    ) => failures.push({ languageCode: report.languageCode, metric, value, limit, message });

    const bp = getLanguageBlueprint(report.languageCode);
    if (report.topicCount < bp.minUnits || report.topicCount > bp.maxUnits) {
      push(
        'topicCount',
        report.topicCount,
        `${bp.minUnits}-${bp.maxUnits}`,
        `Contagem de unidades (${report.topicCount}) fora da faixa do blueprint (${bp.minUnits}-${bp.maxUnits}).`,
      );
    }
    for (const level of LEVELS) {
      const minLvl = bp.minUnitsPerLevel[level];
      const maxLvl = bp.maxUnitsPerLevel[level];
      if (report.levelCounts[level] < minLvl || report.levelCounts[level] > maxLvl) {
        push(
          `levelCounts.${level}`,
          report.levelCounts[level],
          `${minLvl}-${maxLvl}`,
          `Nível ${level} (${report.levelCounts[level]}) fora da faixa do blueprint (${minLvl}-${maxLvl}).`,
        );
      }
    }
    if ((report.diagnostics?.unresolvedPrerequisites?.length ?? 0) > 0) {
      push(
        'unresolvedPrerequisites',
        report.diagnostics?.unresolvedPrerequisites.length ?? 0,
        0,
        'Nenhum pré-requisito pode permanecer sem resolução.',
      );
    }
    if ((report.diagnostics?.cycles?.length ?? 0) > 0) {
      push(
        'cycles',
        report.diagnostics?.cycles.length ?? 0,
        0,
        'Nenhum nível pode ter ciclos de pré-requisitos.',
      );
    }
    if (bp.requireCuratedSyllabus && (report.diagnostics?.derivedSyllabusCount ?? 0) > 0) {
      push(
        'derivedSyllabusCount',
        report.diagnostics?.derivedSyllabusCount ?? 0,
        0,
        'Todos os idiomas devem usar syllabus curado (0 unidades derivadas por heurística).',
      );
    }
    if (report.uniqueWords < bp.minUniqueWords) {
      push(
        'uniqueWords',
        report.uniqueWords,
        bp.minUniqueWords,
        `Léxico único (${report.uniqueWords}) abaixo da meta mínima do blueprint (${bp.minUniqueWords}).`,
      );
    }
    if (report.unitsBelowThreeCards > 0) {
      push('unitsBelowThreeCards', report.unitsBelowThreeCards, 0, 'Nenhuma unidade pode ter menos de 3 cards.');
    }
    if (report.unmarkedRecycledCards > 0) {
      push('unmarkedRecycledCards', report.unmarkedRecycledCards, 0, 'Toda repetição cross-topic deve estar marcada isRecycled.');
    }
    if (report.unitsOverCap > 0) {
      push('unitsOverCap', report.unitsOverCap, 0, 'Nenhuma unidade pode introduzir mais itens novos que o teto do nível.');
    }
    if (report.duplicatedNewRate > maxDuplicatedNewRate) {
      push(
        'duplicatedNewRate',
        report.duplicatedNewRate,
        maxDuplicatedNewRate,
        'Cards "novos" duplicados acima do limite.',
      );
    }
    if (report.titlePtDuplicates.length > 0) {
      push('titlePtDuplicates', report.titlePtDuplicates.length, 0, 'Títulos de unidade duplicados.');
    }
    if (report.unitsWithoutModule > 0) {
      push('unitsWithoutModule', report.unitsWithoutModule, 0, 'Toda unidade precisa pertencer a um módulo.');
    }
    if (options.enforcePrerequisites && report.prerequisiteCoverage < 0.95) {
      push(
        'prerequisiteCoverage',
        report.prerequisiteCoverage,
        0.95,
        'Cobertura de pré-requisitos abaixo de 95%.',
      );
    }
    if (options.enforceExamples && report.exampleMismatchCards > 0) {
      push('exampleMismatchCards', report.exampleMismatchCards, 0, 'exampleEn precisa conter a palavra do card.');
    }
    // F4 — checkpoints cumulativos.
    if (report.modulesWithoutCheckpoint > 0) {
      push('modulesWithoutCheckpoint', report.modulesWithoutCheckpoint, 0, 'Todo módulo precisa de checkpoint.');
    }
    if (report.checkpointsCoverage < 1) {
      push('checkpointsCoverage', report.checkpointsCoverage, 1, 'Cobertura de checkpoint deve ser 100%.');
    }
    if (report.checkpointsBelowMinItems > 0) {
      push('checkpointsBelowMinItems', report.checkpointsBelowMinItems, 0, 'Checkpoint com menos itens que o mínimo (10/12).');
    }
    if (report.checkpointCorrectIndexInvalid > 0) {
      push('checkpointCorrectIndexInvalid', report.checkpointCorrectIndexInvalid, 0, 'correctIndex inválido em item de checkpoint.');
    }
    if (report.checkpointVersionInvalid > 0) {
      push('checkpointVersionInvalid', report.checkpointVersionInvalid, 0, 'checkpointVersion ausente/inválido.');
    }
    // F5 §10.5 — reading p50 por nível CEFR (A1..C1) dentro de TEXT_PROFILE.
    for (const level of LEVELS) {
      const p50 = report.textLengths[level]?.reading?.p50 ?? 0;
      const range = TEXT_PROFILE[level].reading;
      if (p50 < range.min || p50 > range.max) {
        push(
          `textLengths.${level}.reading.p50`,
          p50,
          `${range.min}-${range.max}`,
          `p50 de leitura em ${level} (${p50}) fora do perfil CEFR (${range.min}-${range.max}).`,
        );
      }
    }
    if (report.checkpointPictureChoiceImageInvalid > 0) {
      push('checkpointPictureChoiceImageInvalid', report.checkpointPictureChoiceImageInvalid, 0, 'picture_choice no checkpoint sem imagem/conceito.');
    }
    if (report.checkpointTranslationMissing > 0) {
      push('checkpointTranslationMissing', report.checkpointTranslationMissing, 0, 'picture_choice no checkpoint sem translationPt.');
    }
  }

  return { ok: failures.length === 0, failures };
}
