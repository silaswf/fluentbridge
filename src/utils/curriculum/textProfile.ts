/**
 * @file src/utils/curriculum/textProfile.ts
 * @description F5 — `TEXT_PROFILE` por CEFR, `validateTextProfile`, `applyTextProfiles`, `countWords`, `textProfilePending`. Marca, não simula; conteúdo extensivo autoral. Sem inventar texto; sem concatenar frases/glossários. Sem `@file` extras.
 * @exports TEXT_PROFILE, TextProfileRange, TextProfileKind, TopicTextProfile, TextProfileViolation, validateTextProfile, applyTextProfiles, countWords, measureTextProfile, applyExtensiveReadingValidation
 */
import type { CEFRLevel, LanguageCode, LessonStep, Topic } from '../../types/learning';
import { countWords } from './text';

/** `TEXT_PROFILE` por nível (palavras). reading/listening/speaking/writing. */
export const TEXT_PROFILE: Record<CEFRLevel, Record<TextProfileKind, TextProfileRange>> = {
  A1: { reading: { min: 40, max: 70 }, listening: { min: 25, max: 40 }, speaking: { min: 8, max: 14 }, writing: { min: 20, max: 35 } },
  A2: { reading: { min: 70, max: 120 }, listening: { min: 40, max: 70 }, speaking: { min: 10, max: 16 }, writing: { min: 30, max: 60 } },
  B1: { reading: { min: 150, max: 250 }, listening: { min: 70, max: 120 }, speaking: { min: 14, max: 22 }, writing: { min: 60, max: 100 } },
  B2: { reading: { min: 280, max: 400 }, listening: { min: 120, max: 180 }, speaking: { min: 18, max: 28 }, writing: { min: 100, max: 160 } },
  C1: { reading: { min: 450, max: 650 }, listening: { min: 180, max: 260 }, speaking: { min: 22, max: 35 }, writing: { min: 160, max: 240 } },
};

export type TextProfileKind = 'reading' | 'listening' | 'speaking' | 'writing';
export interface TextProfileRange { min: number; max: number; }

export interface TopicTextProfile {
  readingWordCount: number;
  listeningWordCount: number;
  speakingWordCount: number;
  writingModelWordCount: number;
  /** p50/p90 por unidade não; `applyTextProfiles` marca. */
  violations: TextProfileViolation[];
  ok: boolean;
  /** Extensive reading `wordCount`. */
  extensiveReadingWordCount?: number;
  /** Verdadeiro quando o requisito de leitura do nível CEFR é atendido (por `extensive_reading` ou `reading`). */
  readingProfileOk?: boolean;
}

export interface TextProfileViolation {
  kind: TextProfileKind | 'extensive_reading';
  stepId?: string;
  wordCount: number;
  min: number;
  max: number;
  message: string;
}

export interface ValidateTextProfileResult {
  ok: boolean;
  violations: TextProfileViolation[];
}

/** `countWords`. */
export { countWords };

function readingSteps(topic: Topic): LessonStep[] {
  return topic.steps.filter((s) => s.type === 'reading');
}
function listeningSteps(topic: Topic): LessonStep[] {
  return topic.steps.filter((s) => s.type === 'listening');
}
function speakingSteps(topic: Topic): LessonStep[] {
  return topic.steps.filter((s) => s.type === 'speaking');
}
function writingSteps(topic: Topic): LessonStep[] {
  return topic.steps.filter((s) => s.type === 'writing_free' || s.type === 'writing_builder');
}

/** `measureTextProfile`. */
export function measureTextProfile(topic: Topic): TopicTextProfile {
  const profile = TEXT_PROFILE[topic.level] ?? TEXT_PROFILE.A1;
  const readingWordCount = readingSteps(topic).reduce((a, s) => a + countWords((s as { text: string }).text), 0);
  const listeningWordCount = listeningSteps(topic).reduce((a, s) => a + countWords((s as { audioText: string }).audioText), 0);
  const speakingWordCount = speakingSteps(topic).reduce((a, s) => a + countWords((s as { targetSentence: string }).targetSentence), 0);
  const writingModelWordCount = writingSteps(topic).reduce(
    (a, s) => a + (s.type === 'writing_free' ? countWords((s as { modelAnswer: string }).modelAnswer) : countWords((s as { targetSentence: string }).targetSentence)),
    0,
  );
  const ext = topic.steps.find((s) => s.type === 'extensive_reading') as { wordCount?: number; paragraphs?: string[] } | undefined;
  const extensiveReadingWordCount = ext ? (ext.wordCount ?? (ext.paragraphs ?? []).reduce((a, p) => a + countWords(p), 0)) : undefined;
  const extStep = topic.steps.find((s) => s.type === 'extensive_reading') as
    | Extract<LessonStep, { type: 'extensive_reading' }>
    | undefined;
  const extWords = extStep
    ? extStep.paragraphs.reduce((a, p) => a + countWords(p), 0)
    : 0;
  const hasValidExtensiveReading =
    Boolean(extStep) &&
    extWords >= profile.reading.min &&
    extWords <= profile.reading.max;

  const r = validateTextProfile(topic);
  const readingOk = hasValidExtensiveReading
    ? true
    : readingSteps(topic).length > 0 &&
      !r.violations.some((v) => v.kind === 'reading');

  return {
    readingWordCount: hasValidExtensiveReading ? extWords : readingWordCount,
    listeningWordCount,
    speakingWordCount,
    writingModelWordCount,
    violations: r.violations,
    ok: r.ok,
    extensiveReadingWordCount,
    readingProfileOk: readingOk,
  };
}

/** `validateTextProfile(topic)` — `{ok, violations[]}`. Marca; não inventa. */
export function validateTextProfile(topic: Topic): ValidateTextProfileResult {
  const profile = TEXT_PROFILE[topic.level] ?? TEXT_PROFILE.A1;
  const violations: TextProfileViolation[] = [];

  const check = (kind: TextProfileKind, words: number, stepId?: string, range?: TextProfileRange) => {
    const r = range ?? profile[kind];
    // `textProfilePending` não bloqueia; unidade autoral ainda não migrada.
    if (words < r.min) {
      violations.push({ kind, stepId, wordCount: words, min: r.min, max: r.max, message: `${kind} ${words} < ${r.min}` });
    } else if (words > r.max) {
      violations.push({ kind, stepId, wordCount: words, min: r.min, max: r.max, message: `${kind} ${words} > ${r.max}` });
    }
  };

  const extStep = topic.steps.find((s) => s.type === 'extensive_reading') as
    | Extract<LessonStep, { type: 'extensive_reading' }>
    | undefined;
  const extWords = extStep
    ? extStep.paragraphs.reduce((a, p) => a + countWords(p), 0)
    : 0;
  const hasValidExtensiveReading =
    Boolean(extStep) &&
    extWords >= profile.reading.min &&
    extWords <= profile.reading.max;

  if (!hasValidExtensiveReading) {
    for (const s of readingSteps(topic)) check('reading', countWords((s as { text: string }).text), s.id);
  }
  for (const s of listeningSteps(topic)) check('listening', countWords((s as { audioText: string }).audioText), s.id);
  for (const s of speakingSteps(topic)) check('speaking', countWords((s as { targetSentence: string }).targetSentence), s.id);
  const wSteps = writingSteps(topic);
  const freeWritingSteps = wSteps.filter((s) => s.type === 'writing_free');
  const writingToCheck = freeWritingSteps.length > 0 ? freeWritingSteps : wSteps;
  for (const s of writingToCheck) {
    const w = s.type === 'writing_free' ? countWords((s as { modelAnswer: string }).modelAnswer) : countWords((s as { targetSentence: string }).targetSentence);
    check('writing', w, s.id);
  }

  return { ok: violations.length === 0, violations };
}

/** `applyTextProfiles(topics, opts)`. Marca `topic.textProfile` + `textProfilePending`; `diagnostics`. Não gera texto. */
/** `applyExtensiveReadingValidation` + `applyTextProfiles`. */
export function applyTextProfilesWithExtensiveReading(topics: Topic[], languageCode?: LanguageCode) {
  const applied = applyTextProfiles(topics, languageCode);
  const violations = [...applied.diagnostics.violations];
  const out = applied.topics.map((topic) => {
    const ext = applyExtensiveReadingValidation(topic);
    violations.push(...ext.violations);
    return ext.ok ? topic : { ...topic, textProfilePending: true };
  });
  return { ...applied, topics: out, diagnostics: { ...applied.diagnostics, violations } };
}

export function applyTextProfiles(
  topics: Topic[],
  _languageCode?: LanguageCode,
  opts: { pendingBelowMin?: boolean } = {},
): { topics: Topic[]; diagnostics: { total: number; ok: number; pending: number; violations: TextProfileViolation[] } } {
  const diagnostics = { total: topics.length, ok: 0, pending: 0, violations: [] as TextProfileViolation[] };
  const pendingBelowMin = opts.pendingBelowMin ?? true;
  const out = topics.map((topic) => {
    const measured = measureTextProfile(topic);
    const pending = measured.violations.length > 0 && pendingBelowMin;
    if (measured.ok) diagnostics.ok += 1;
    if (pending) diagnostics.pending += 1;
    diagnostics.violations.push(...measured.violations.map((v) => ({ ...v, stepId: v.stepId })));
    return {
      ...topic,
      textProfile: { ...measured },
      textProfilePending: pending || topic.textProfilePending || false,
    };
  });
  return { topics: out, diagnostics };
}

/** F5 `extensive_reading` — conteúdo autoral; não gerado por `courseCohesion`. */
export function applyExtensiveReadingValidation(topic: Topic): { ok: boolean; violations: TextProfileViolation[] } {
  const violations: TextProfileViolation[] = [];
  for (const step of topic.steps.filter((s) => s.type === 'extensive_reading')) {
    const s = step as Extract<LessonStep, { type: 'extensive_reading' }>;
    const words = s.wordCount ?? s.paragraphs.reduce((a, p) => a + countWords(p), 0);
    const real = s.paragraphs.reduce((a, p) => a + countWords(p), 0);
    if (Math.abs(words - real) > Math.max(1, real * 0.02)) {
      violations.push({ kind: 'extensive_reading', stepId: s.id, wordCount: words, min: 0, max: 0, message: `wordCount ${words} != ${real}` });
    }
    // F5 — `extensive_reading` também respeita `TEXT_PROFILE.reading`; não simula tamanho.
    const readingRange = TEXT_PROFILE[s.level ?? topic.level ?? 'B1'].reading;
    if (real < readingRange.min || real > readingRange.max) {
      violations.push({ kind: 'extensive_reading', stepId: s.id, wordCount: real, min: readingRange.min, max: readingRange.max, message: `extensive_reading ${real} fora do perfil ${readingRange.min}-${readingRange.max}` });
    }
    const text = s.paragraphs.join(' ').toLowerCase();
    for (const w of s.targetWords ?? []) {
      if (w && !text.includes(w.toLowerCase())) violations.push({ kind: 'extensive_reading', stepId: s.id, wordCount: words, min: 0, max: 0, message: `targetWord ${w} ausente` });
    }
    if (!Array.isArray(s.questions) || s.questions.length < 4) {
      violations.push({ kind: 'extensive_reading', stepId: s.id, wordCount: words, min: 4, max: 4, message: '4 questões (literal/inferência/contexto/propósito)' });
    }
    for (const q of s.questions ?? []) {
      if (q.correctIndex < 0 || q.correctIndex >= q.options.length || new Set(q.options).size !== q.options.length || q.options.length < 2) {
        violations.push({ kind: 'extensive_reading', stepId: s.id, wordCount: words, min: 0, max: 0, message: 'correctIndex/opções inválido' });
      }
    }
  }
  return { ok: violations.length === 0, violations };
}
