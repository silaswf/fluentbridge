/**
 * @file src/utils/curriculum/checkpointEngine.ts
 * @description F4 â€” Checkpoints cumulativos reais: `buildModuleCheckpoint`, `CHECKPOINT_PASS`, extraÃ§Ã£o objetiva de steps existentes, produÃ§Ã£o por rubrica, seed determinÃ­stico, idempotÃªncia por `checkpointId`, estados locked/available/in_progress/passed/failed/review. Sem `score=100` sem responder.
 * @exports CheckpointItem, CheckpointPictureChoiceOption, BuiltModuleCheckpoint, CheckpointProductionRubric, CheckpointState, CheckpointResult, CHECKPOINT_PASS, CHECKPOINT_VERSION, checkpointVersionForContent, finalCheckpointIdForLevel, evaluateProduction, buildModuleCheckpoint, hashSeed, validateCheckpointItem, checkpointPassed, scoreCheckpoint, applyCheckpointResult, mergeCheckpointResults, checkpointStateForModule, finalCheckpointIdForLevel
 */
import type { CEFRLevel, LanguageCode, LessonStep, Topic } from '../../types/learning';
import type { CheckpointResult } from '../../types/learning';
import { similarity } from './masteryEngine';

/** F4 `picture_choice` â€” opÃ§Ã£o rica (imagem, traduÃ§Ã£o, conceito); `options` mantÃ©m `label`. */
export interface CheckpointPictureChoiceOption {
  conceptId: string;
  label: string;
  translationPt?: string;
  imageUrl?: string;
}

export interface CheckpointItem {
  id: string;
  sourceTopicId: string;
  stepType: LessonStep['type'];
  prompt: string;
  options?: string[];
  correctIndex?: number;
  answerText?: string;
  explanation: string;
  difficulty: 1 | 2 | 3;
  /** F4 `picture_choice`. */
  pictureChoiceOptions?: CheckpointPictureChoiceOption[];
  imageUrl?: string;
  conceptId?: string;
  translationPt?: string;
  targetWord?: string;
  audioText?: string;
  stageLabelPt?: string;
  explanationPt?: string;
  promptPt?: string;
}

export interface BuiltModuleCheckpoint {
  id: string;
  moduleId: string;
  languageCode: LanguageCode;
  level: CEFRLevel;
  titlePt: string;
  items: CheckpointItem[];
  passPercent: number;
  timeLimitMin: number;
  checkpointVersion: number;
  /** ProduÃ§Ã£o (writing/speaking) avaliada por rubrica; objetivos via `correctIndex`. */
  productionRubric?: CheckpointProductionRubric;
}

/** F4 â€” rubrica de produÃ§Ã£o (writing/speaking) para itens nÃ£o-objetivos. */
export interface CheckpointProductionRubric {
  skill: 'writing' | 'speaking';
  /** MÃ­nimo de palavras. */
  minWords?: number;
  /** Frase-alvo (similaridade textual mÃ­nima quando presente). */
  targetSentence?: string;
  /** Ato de fala / intenÃ§Ã£o comunicativa. */
  speechAct?: string;
  /** Grupos de slots obrigatÃ³rios (cada grupo = qualquer um dos itens). */
  slots?: string[][];
  /** Palavras-chave exigidas (qualquer uma). */
  keywords?: string[];
  /** CritÃ©rios humanos da rubrica (checklist pedagÃ³gico; nÃ£o reduz score automÃ¡tico). */
  criteria?: string[];
  /** Similaridade mÃ­nima com `targetSentence` quando houver. */
  minSimilarity?: number;
}

/** `CHECKPOINT_VERSION` base; incrementa automaticamente quando o conteÃºdo do mÃ³dulo muda. */
export function checkpointVersionForContent(topics: Topic[], base = CHECKPOINT_VERSION): number {
  const signature = topics
    .map((t) => {
      const stepSig = t.steps
        .map((s) => {
          const explanation =
            ('explanation' in s ? (s.explanation ?? '') : '') +
            ('explanationPt' in s ? ((s as { explanationPt?: string }).explanationPt ?? '') : '') +
            ('hintTip' in s ? (s.hintTip ?? '') : '');
          // F4 `picture_choice` `imageUrl`/`translationPt`/`conceptId`/`promptPt` contam no `checkpointVersion`.
          const picture =
            s.type === 'picture_choice'
              ? s.options
                  .map((o) => `${o.conceptId}:${o.label}:${o.translationPt ?? ''}:${o.imageUrl ?? ''}`)
                  .join(',') +
                `|${s.promptPt}|${s.targetWord}|${s.audioText}|${s.stageLabelPt ?? ''}`
              : '';
          return `${s.type}:${s.id}:${explanation}:${picture}`;
        })
        .join(',');
      return `${t.id}:${t.level}:${stepSig}`;
    })
    .join('||');
  return base + (hashSeed(signature) % 100000);
}

/** `finalCheckpointIdForLevel`. */
export function finalCheckpointIdForLevel(languageCode: string, _level: CEFRLevel, moduleIds: string[]): string | null {
  const sorted = [...moduleIds].filter(Boolean).sort();
  if (sorted.length === 0) return null;
  return `chk-${languageCode}-${sorted[sorted.length - 1]}`;
}

/** `evaluateProduction` â€” rubrica de produÃ§Ã£o; sem texto suficiente â‡’ false. */
export function evaluateProduction(
  text: string,
  rubric?: CheckpointProductionRubric,
  fallbackTarget?: string,
): boolean {
  const t = (text ?? '').trim();
  if (!t) return false;
  const words = t.split(/\s+/).filter(Boolean).length;
  if ((rubric?.minWords ?? 1) > words) return false;
  const target = rubric?.targetSentence ?? fallbackTarget;
  if (target && (rubric?.minSimilarity ?? 0) > 0) {
    if (similarity(t, target) < (rubric?.minSimilarity ?? 0)) return false;
  } else if (target && !rubric) {
    // sem rubrica, exige similaridade mÃ­nima razoÃ¡vel com o alvo
    if (similarity(t, target) < 0.3) return false;
  }
  const norm = t.toLowerCase();
  const keywords = rubric?.keywords ?? [];
  if (keywords.length > 0 && !keywords.some((k) => norm.includes(k.toLowerCase()))) return false;
  const slots = rubric?.slots ?? [];
  for (const group of slots) {
    if (group.length === 0) continue;
    if (!group.some((k) => norm.includes(k.toLowerCase()))) return false;
  }
  return true;
}

export type CheckpointState = 'locked' | 'available' | 'in_progress' | 'passed' | 'failed' | 'review';

/** Nota mÃ­nima por nÃ­vel. */
export const CHECKPOINT_PASS: Record<CEFRLevel, number> = {
  A1: 70,
  A2: 70,
  B1: 75,
  B2: 80,
  C1: 80,
};

export const CHECKPOINT_VERSION = 1;

const OBJECTIVE_TYPES: LessonStep['type'][] = [
  'listening',
  'reading',
  'story',
  'fill_blank',
  'spot_error',
  'word_bank',
  'picture_choice',
  'minimal_pairs',
];

const PRODUCTION_TYPES: LessonStep['type'][] = ['writing_free', 'writing_builder', 'speaking'];

/** Hash determinÃ­stico (nÃ£o criptogrÃ¡fico) para seed. */
export function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  let s = hashSeed(seed) || 1;
  const rand = () => {
    s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function difficultyFor(level: CEFRLevel, stepType: LessonStep['type']): 1 | 2 | 3 {
  if (PRODUCTION_TYPES.includes(stepType)) return 3;
  if (level === 'A1' || level === 'A2') return 1;
  if (level === 'B1') return 2;
  return 3;
}

function extractFromStep(topic: Topic, step: LessonStep, index: number): CheckpointItem | null {
  const base = {
    id: `chk-item-${topic.id}-${step.id}-${index}`,
    sourceTopicId: topic.id,
    explanation: 'explanation' in step && typeof step.explanation === 'string' ? step.explanation : `Revise ${topic.titlePt}.`,
  };
  if (step.type === 'listening' || step.type === 'reading' || step.type === 'story') {
    const options = step.options;
    if (options.length < 3) return null;
    return {
      ...base,
      stepType: step.type,
      prompt: step.type === 'reading' ? step.question : step.type === 'story' ? step.question : step.question,
      options,
      correctIndex: step.correctIndex,
      difficulty: difficultyFor(topic.level, step.type),
    };
  }
  if (step.type === 'fill_blank') {
    if (step.options.length < 3) return null;
    return {
      ...base,
      stepType: 'fill_blank',
      prompt: `${step.sentenceBefore} ___ ${step.sentenceAfter}`,
      options: step.options,
      correctIndex: step.correctIndex,
      difficulty: difficultyFor(topic.level, step.type),
    };
  }
  if (step.type === 'spot_error') {
    if (step.options.length < 3) return null;
    return {
      ...base,
      stepType: 'spot_error',
      prompt: step.promptPt ?? `Em "${step.sentenceWithError}", qual opÃ§Ã£o corrige o erro?`,
      options: step.options,
      correctIndex: step.correctIndex,
      difficulty: difficultyFor(topic.level, step.type),
    };
  }
  if (step.type === 'word_bank') {
    const answer = step.targetSentence;
    const options = Array.from(new Set([answer, ...(step.distractors ?? []), ...step.tokens])).filter(Boolean).slice(0, 4);
    while (options.length < 3) options.push(`opcao-${options.length}`);
    const correctIndex = options.indexOf(answer);
    if (correctIndex < 0) return null;
    return {
      ...base,
      stepType: 'word_bank',
      prompt: step.promptPt ?? 'Monte a frase correta.',
      options,
      correctIndex,
      answerText: answer,
      difficulty: difficultyFor(topic.level, step.type),
    };
  }
  if (step.type === 'picture_choice') {
    const correctObj = step.options[step.correctIndex];
    if (!correctObj) return null;
    const correct = correctObj.label;
    // F4 `picture_choice`: preservar `imageUrl`/`translationPt`/`conceptId`; `options` mantÃ©m `label`.
    const options = step.options.map((o) => o.label);
    const shuffled = [correct, ...options.filter((label) => label !== correct)].slice(0, 4);
    while (shuffled.length < 3) shuffled.push(`opcao-${shuffled.length}`);
    const pictureChoiceOptions = step.options
      .filter((o) => shuffled.includes(o.label))
      .map((o) => ({
        conceptId: o.conceptId,
        label: o.label,
        translationPt: o.translationPt,
        imageUrl: o.imageUrl,
      }));
    return {
      ...base,
      stepType: 'picture_choice',
      prompt: step.promptPt,
      promptPt: step.promptPt,
      options: shuffled,
      correctIndex: 0,
      explanation: step.explanationPt,
      explanationPt: step.explanationPt,
      pictureChoiceOptions,
      imageUrl: correctObj.imageUrl,
      conceptId: correctObj.conceptId,
      translationPt: correctObj.translationPt,
      targetWord: step.targetWord,
      audioText: step.audioText,
      stageLabelPt: step.stageLabelPt,
      difficulty: difficultyFor(topic.level, step.type),
    };
  }
  if (step.type === 'minimal_pairs') {
    const correct = step.options[step.correctIndex]?.word ?? '';
    const incorrect = step.options.find((_, i) => i !== step.correctIndex)?.word ?? '';
    const options = Array.from(new Set([correct, incorrect, `${correct} `])).filter(Boolean).slice(0, 3);
    while (options.length < 3) options.push(`opcao-${options.length}`);
    const correctIndex = options.indexOf(correct);
    return {
      ...base,
      stepType: 'minimal_pairs',
      prompt: step.promptPt,
      options,
      correctIndex: correctIndex >= 0 ? correctIndex : 0,
      difficulty: difficultyFor(topic.level, step.type),
    };
  }
  return null;
}

function fallbackFromTopic(topic: Topic, index: number): CheckpointItem | null {
  const vocab = topic.steps.find((s) => s.type === 'vocab_intro');
  if (vocab && vocab.type === 'vocab_intro' && vocab.cards.length >= 3) {
    const card = vocab.cards[index % vocab.cards.length];
    const correct = card.word;
    const options = [correct, ...vocab.cards.filter((c) => c.word !== correct).map((c) => c.word).slice(0, 3)].slice(0, 4);
    while (options.length < 3) options.push(`opcao-${options.length}`);
    return {
      id: `chk-fallback-${topic.id}-${index}`,
      sourceTopicId: topic.id,
      stepType: 'reading',
      prompt: `Qual palavra pertence Ã  unidade "${topic.titlePt}"?`,
      options,
      correctIndex: 0,
      explanation: `"${correct}" Ã© vocabulÃ¡rio da unidade.`,
      difficulty: difficultyFor(topic.level, 'reading'),
    };
  }
  return null;
}

export interface BuildModuleCheckpointOptions {
  languageCode?: LanguageCode;
  titlePt?: string;
  moduleId?: string;
  checkpointVersion?: number;
  retakeSeed?: number;
}

/** `buildModuleCheckpoint(module, topics, opts)`. â‰¥10 (A1/A2) / â‰¥12 (B1â€“C1), cobrindo todos os topics. */
export function buildModuleCheckpoint(
  moduleId: string,
  topics: Topic[],
  opts: BuildModuleCheckpointOptions = {},
): BuiltModuleCheckpoint {
  const level = topics[0]?.level ?? 'A1';
  const languageCode = opts.languageCode ?? topics[0]?.languageCode ?? 'en';
  const passPercent = CHECKPOINT_PASS[level] ?? 70;
  const minItems = level === 'A1' || level === 'A2' ? 10 : 12;
  // F4 â€” `checkpointVersion` incrementa automaticamente quando o conteÃºdo do mÃ³dulo muda.
  const checkpointVersion = opts.checkpointVersion ?? checkpointVersionForContent(topics, CHECKPOINT_VERSION);
  const titlePt = opts.titlePt ?? `Checkpoint ${moduleId}`;
  const stableModuleId = opts.moduleId ?? moduleId;

  const perUnit = new Map<string, CheckpointItem[]>();
  const production: CheckpointItem[] = [];

  for (const topic of topics) {
    const obj: CheckpointItem[] = [];
    topic.steps.forEach((step, index) => {
      if (OBJECTIVE_TYPES.includes(step.type)) {
        const item = extractFromStep(topic, step, index);
        if (item) obj.push(item);
      } else if (PRODUCTION_TYPES.includes(step.type)) {
        const item = productionItem(topic, step, index);
        if (item) production.push(item);
      }
    });
    // Garante mÃ­nimo 1 objetivo por unidade quando possÃ­vel, sem inventar conteÃºdo.
    if (obj.length === 0) {
      const fb = fallbackFromTopic(topic, perUnit.size);
      if (fb) obj.push(fb);
    }
    perUnit.set(topic.id, obj);
  }

  // Cobertura: pelo menos 1 item por unidade.
  const items: CheckpointItem[] = [];
  for (const topic of topics) {
    const unitItems = perUnit.get(topic.id) ?? [];
    if (unitItems.length > 0) items.push(unitItems[0]);
  }

  // Completa atÃ© minItems com os itens objetivos restantes (nÃ£o inventa questÃµes).
  const rest: CheckpointItem[] = [];
  for (const topic of topics) {
    for (const item of (perUnit.get(topic.id) ?? []).slice(1)) rest.push(item);
  }
  const seed = `${languageCode}:${stableModuleId}:${checkpointVersion}:${opts.retakeSeed ?? 0}`;
  for (const item of seededShuffle(rest, seed)) {
    if (items.length >= minItems) break;
    items.push(item);
  }

  // Seed estÃ¡vel para embaralhar opÃ§Ãµes.
  const stableItems = seededShuffle(items, seed).map((item) => shuffleOptions(item, seed));

  // Garante minItems preservando cobertura; se ainda faltar, adiciona produÃ§Ã£o/rubrica.
  let finalItems = stableItems;
  if (finalItems.length < minItems && production.length > 0) {
    for (const item of seededShuffle(production, `${seed}:production`)) {
      if (finalItems.length >= minItems) break;
      if (!finalItems.some((x) => x.id === item.id)) finalItems.push(item);
    }
  }

  // Se o currÃ­culo nÃ£o tem itens objetivos suficientes, nÃ£o inventa resposta; mas garante cobertura mÃ­nima.
  // (Unidades reais sempre tÃªm â‰¥3 cards + etapas; auditoria F4 verifica.)
  return {
    id: `chk-${languageCode}-${stableModuleId}`,
    moduleId: stableModuleId,
    languageCode,
    level,
    titlePt,
    items: finalItems,
    passPercent,
    timeLimitMin: Math.ceil(finalItems.length * 1.2),
    checkpointVersion,
    productionRubric: {
      skill: 'writing',
      minWords: level === 'A1' || level === 'A2' ? 8 : 15,
      speechAct: 'communicate',
      criteria: ['on-topic', 'grammatically-adequate', 'meets-min-words'],
      minSimilarity: 0,
    },
  };
}

function productionItem(topic: Topic, step: LessonStep, index: number): CheckpointItem | null {
  if (step.type === 'writing_free') {
    return {
      id: `chk-production-${topic.id}-${step.id}-${index}`,
      sourceTopicId: topic.id,
      stepType: 'writing_free',
      prompt: step.promptPt,
      answerText: step.modelAnswer,
      explanation: step.hintTip ?? `Revise ${topic.titlePt}.`,
      difficulty: 3,
    };
  }
  if (step.type === 'writing_builder') {
    return {
      id: `chk-production-${topic.id}-${step.id}-${index}`,
      sourceTopicId: topic.id,
      stepType: 'writing_builder',
      prompt: step.promptPt,
      answerText: step.targetSentence,
      explanation: step.explanation ?? `Revise ${topic.titlePt}.`,
      difficulty: 3,
    };
  }
  if (step.type === 'speaking') {
    return {
      id: `chk-production-${topic.id}-${step.id}-${index}`,
      sourceTopicId: topic.id,
      stepType: 'speaking',
      prompt: step.promptPt,
      answerText: step.targetSentence,
      explanation: step.focusTip ?? `Fale com confianÃ§a; similaridade mÃ­nima.`,
      difficulty: 3,
    };
  }
  return null;
}

function shuffleOptions(item: CheckpointItem, seed: string): CheckpointItem {
  if (!item.options || item.options.length < 2 || item.correctIndex === undefined) return item;
  const correct = item.options[item.correctIndex];
  const others = item.options.filter((_, i) => i !== item.correctIndex);
  const shuffledOthers = seededShuffle(others, `${seed}:${item.id}`);
  const options = [correct, ...shuffledOthers];
  // Re-embaralha incluindo a correta, mantendo `correctIndex` vÃ¡lido.
  const all = seededShuffle(options, `${seed}:opts:${item.id}`);
  const correctIndex = all.indexOf(correct);
  // F4 `picture_choice`: embaralha `pictureChoiceOptions` junto com `options`; `imageUrl`/`translationPt` acompanham `label`.
  let pictureChoiceOptions = item.pictureChoiceOptions;
  if (pictureChoiceOptions) {
    const byLabel = new Map(pictureChoiceOptions.map((o) => [o.label, o]));
    pictureChoiceOptions = all.map((label) => {
      const found = byLabel.get(label);
      if (found) return found;
      return { conceptId: label.toLowerCase().replace(/\s+/g, '-') || 'default', label };
    });
  }
  return {
    ...item,
    options: all,
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    pictureChoiceOptions,
  };
}

/** `correctIndex` sempre vÃ¡lido; opÃ§Ãµes â‰¥3 sem duplicatas (objetivos). */
export function validateCheckpointItem(item: CheckpointItem): boolean {
  if (item.correctIndex === undefined) return true; // produÃ§Ã£o por rubrica
  if (!item.options || item.options.length < 3) return false;
  if (item.correctIndex < 0 || item.correctIndex >= item.options.length) return false;
  if (new Set(item.options).size !== item.options.length) return false;
  return Boolean(item.options[item.correctIndex]);
}

export function checkpointPassed(scorePercent: number, level: CEFRLevel): boolean {
  return scorePercent >= (CHECKPOINT_PASS[level] ?? 70);
}

/** `scoreCheckpoint` â€” sÃ³ score real; sem `100` sem responder. */
export function scoreCheckpoint(answers: Array<{ correct: boolean }>, total = answers.length): number {
  if (total <= 0) return 0;
  const correct = answers.filter((a) => a.correct).length;
  return Math.round((correct / total) * 100);
}

export interface ApplyCheckpointResult {
  checkpointResults: Record<string, CheckpointResult>;
  completedCheckpoints: string[];
  passed: boolean;
  attempts: number;
  xpBonus: number;
}

/** PersistÃªncia `checkpointResults` + espelho `completedCheckpoints`; XP bÃ´nus sÃ³ se `passed`, idempotente por `checkpointId`. */
export function applyCheckpointResult(
  current: {
    checkpointResults?: Record<string, CheckpointResult>;
    completedCheckpoints?: string[];
    checkpointXpClaimed?: string[];
  },
  checkpointId: string,
  scorePercent: number,
  level: CEFRLevel,
  opts: { checkpointVersion?: number; awardXp?: number; completedAt?: string } = {},
): ApplyCheckpointResult {
  const prev = current.checkpointResults ?? {};
  const prevEntry = prev[checkpointId];
  const passed = checkpointPassed(scorePercent, level);
  const attempts = (prevEntry?.attempts ?? 0) + 1;
  const completedAt = opts.completedAt ?? new Date().toISOString();

  const checkpointResults = {
    ...prev,
    [checkpointId]: {
      scorePercent,
      passed,
      attempts,
      completedAt,
      checkpointVersion: opts.checkpointVersion ?? prevEntry?.checkpointVersion,
    },
  };

  const completedSet = new Set(current.completedCheckpoints ?? []);
  if (passed) completedSet.add(checkpointId);
  const completedCheckpoints = [...completedSet];

  const xpClaimed = new Set(current.checkpointXpClaimed ?? []);
  let xpBonus = 0;
  if (passed && !xpClaimed.has(checkpointId) && !prevEntry?.passed) {
    xpBonus = opts.awardXp ?? 60;
    xpClaimed.add(checkpointId);
  }

  return { checkpointResults, completedCheckpoints, passed, attempts, xpBonus };
}

export function mergeCheckpointResults(
  a: Record<string, CheckpointResult> | undefined,
  b: Record<string, CheckpointResult> | undefined,
): Record<string, CheckpointResult> {
  const out: Record<string, CheckpointResult> = { ...(a ?? {}) };
  for (const [id, result] of Object.entries(b ?? {})) {
    const prev = out[id];
    // checkpoint aprovado vence; score maior vence; attempts soma max.
    if (!prev) out[id] = result;
    else {
      out[id] = {
        ...result,
        passed: prev.passed || result.passed,
        scorePercent: Math.max(prev.scorePercent, result.scorePercent),
        attempts: Math.max(prev.attempts, result.attempts),
        completedAt: result.completedAt ?? prev.completedAt,
        // `checkpointVersion` preservado; `undefined` nÃ£o sobrescreve.
        checkpointVersion: result.checkpointVersion ?? prev.checkpointVersion,
      };
    }
  }
  return out;
}

export function checkpointStateForModule(
  passed: boolean | undefined,
  completedUnits: number,
  totalUnits: number,
  started = false,
): CheckpointState {
  if (totalUnits > 0 && completedUnits < totalUnits && !passed) return 'locked';
  if (passed) return 'passed';
  if (started) return 'in_progress';
  if (totalUnits > 0 && completedUnits >= totalUnits) return 'available';
  return 'locked';
}
