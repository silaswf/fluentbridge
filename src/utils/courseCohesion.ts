/**
 * @file src/utils/courseCohesion.ts
 * @description Enriquecimento de coesão espiral (enrichCourseCohesion): injeta vocabulário reciclado, matching, cloze, módulos sequenciais e fonética.
 * @exports CourseModuleGroup, buildCourseModules, enrichCourseCohesion
 */
import {
  CEFRLevel,
  FillBlankStep,
  LanguageCode,
  LessonStep,
  ListeningStep,
  MatchingStep,
  ParaphraseStep,
  PictureChoiceStep,
  ReadingStep,
  SpeakingStep,
  SpotErrorStep,
  StoryStep,
  TipStep,
  Topic,
  VocabCard,
  VocabIntroStep,
  WordBankStep,
  WritingBuilderStep,
  WritingFreeStep,
} from '../types/learning';
import { IN_LESSON_LEXICON, InLessonLexiconEntry } from '../data/inLessonLexicon';
import {
  inferTrackTagsFromTopic,
  resolveVisualConceptId,
} from '../data/visualConcepts';
import {
  buildUnitScriptPhonicsStep,
  createScriptPhonicsContext,
} from './unitScriptPhonics';
import { balanceMultipleChoiceStep } from './optionBalancer';
import { isExerciseMixEnabled, isImmersionEnabled } from '../config/curriculumFlags';
import { getExerciseMixConfig, injectionCandidates, type ExerciseType } from './curriculum/exerciseMix';
import { exampleMatchesWord } from './vocabValidation';
import { getExerciseImmersionStrings, getImmersionStrings, getStepUiStrings } from './immersion';

/**
 * Temas dos módulos por nível (SEM número). O número exibido é sequencial e
 * global no curso (ver `enrichCourseCohesion`), e a lista tem temas de sobra
 * para nunca reciclar o mesmo título para blocos diferentes (bug da v8.2.0:
 * só havia 3 títulos por nível para 4–5 blocos, repetindo "Módulo 1/2/3").
 */
export const MODULE_THEMES_BY_LEVEL: Record<CEFRLevel, string[]> = {
  A1: [
    'Primeiros Contatos & Sobrevivência',
    'Rotina, Cidade & Compras',
    'Comunicação do Dia a Dia',
    'Pessoas, Lugares & Hábitos',
    'Consolidação Básica',
    'Revisão & Prática Integrada',
  ],
  A2: [
    'Experiências, Viagens & Serviços',
    'Planos, Saúde & Vida Social',
    'Situações Práticas & Cultura',
    'Histórias, Opiniões Simples & Convivência',
    'Consolidação Elementar',
    'Revisão & Prática Integrada',
  ],
  B1: [
    'Trabalho, Opiniões & Narrativas',
    'Conexões, Mídia & Resolução de Problemas',
    'Autonomia Comunicativa',
    'Expressões, Registro & Situações Reais',
    'Consolidação Intermediária',
    'Revisão & Prática Integrada',
  ],
  B2: [
    'Argumentação, Negócios & Tecnologia',
    'Fluência Crítica & Debates',
    'Nuances & Expressões Reais',
    'Idiomas, Gírias & Registro',
    'Consolidação Avançada',
    'Revisão & Prática Integrada',
  ],
  C1: [
    'Alta Performance & Liderança',
    'Retórica, Cultura & Registro Nativo',
    'Domínio Avançado & Exames',
    'Precisão, Estilo & Nuances Nativas',
    'Consolidação Final',
    'Revisão & Prática Integrada',
  ],
};

const LEVEL_BASE: Record<CEFRLevel, number> = {
  A1: 0,
  A2: 3,
  B1: 6,
  B2: 9,
  C1: 12,
};

export interface CourseModuleGroup {
  moduleNumber: number;
  title: string;
  subtitle: string;
  level: string;
  topics: Topic[];
}

const CJK_OR_ARABIC_RE = /[\u3040-\u30ff\u4e00-\u9fff\u0600-\u06ff\u0590-\u05ff]/;

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeWordKey(word?: string): string {
  return (word ?? '').trim().toLowerCase();
}

function containsWordInText(
  text: string,
  word: string,
  languageCode: LanguageCode,
): boolean {
  const cleanWord = word.trim();
  if (!cleanWord || !text) return false;
  if (
    languageCode === 'ja' ||
    languageCode === 'zh' ||
    languageCode === 'ar' ||
    CJK_OR_ARABIC_RE.test(cleanWord)
  ) {
    return text.toLowerCase().includes(cleanWord.toLowerCase());
  }
  try {
    const regex = new RegExp(
      `(?<![\\p{L}\\p{N}])${escapeRegex(cleanWord)}(?![\\p{L}\\p{N}])`,
      'iu',
    );
    return regex.test(text);
  } catch {
    return text.toLowerCase().includes(cleanWord.toLowerCase());
  }
}

function extractMatchingSentence(
  sentences: string[],
  word: string,
  languageCode: LanguageCode,
): string | null {
  for (const s of sentences) {
    const trimmed = s.trim();
    if (
      trimmed.length >= 6 &&
      trimmed.length <= 160 &&
      exampleMatchesWord(trimmed, word, languageCode)
    ) {
      return trimmed;
    }
  }
  return null;
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?。！？])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const SPOT_ERROR_SWAPS_BY_LANG: Partial<
  Record<LanguageCode, Array<[string, string, string[]]>>
> = {
  en: [
    ['is', 'are', ['is', 'am', 'be', 'was']],
    ['are', 'is', ['are', 'were', 'be', 'am']],
    ['have', 'has', ['have', 'having', 'had', 'is']],
    ['has', 'have', ['has', 'is', 'was', 'having']],
    ['do', 'does', ['do', 'did', 'done', 'is']],
    ['does', 'do', ['does', 'did', 'done', 'are']],
    ['in', 'on', ['in', 'at', 'by', 'to']],
    ['on', 'in', ['on', 'at', 'for', 'from']],
    ['for', 'since', ['for', 'during', 'from', 'to']],
  ],
  es: [
    ['es', 'son', ['es', 'está', 'soy', 'ser']],
    ['son', 'es', ['son', 'están', 'somos', 'ser']],
    ['en', 'a', ['en', 'de', 'por', 'con']],
    ['para', 'por', ['para', 'de', 'en', 'con']],
  ],
  fr: [
    ['est', 'sont', ['est', 'es', 'être', 'suis']],
    ['dans', 'sur', ['dans', 'à', 'de', 'pour']],
    ['pour', 'par', ['pour', 'de', 'avec', 'sans']],
  ],
  de: [
    ['ist', 'sind', ['ist', 'bin', 'seid', 'war']],
    ['in', 'auf', ['in', 'an', 'bei', 'mit']],
  ],
  it: [
    ['è', 'sono', ['è', 'sei', 'siamo', 'era']],
    ['in', 'a', ['in', 'su', 'da', 'con']],
  ],
  pt: [
    ['é', 'são', ['é', 'sou', 'era', 'ser']],
    ['são', 'é', ['são', 'estão', 'somos', 'ser']],
    ['está', 'estão', ['está', 'estou', 'estava', 'ser']],
    ['em', 'para', ['em', 'de', 'por', 'com']],
    ['por', 'para', ['por', 'de', 'em', 'sem']],
  ],
  nl: [
    ['is', 'zijn', ['is', 'ben', 'was', 'worden']],
    ['zijn', 'is', ['zijn', 'waren', 'ben', 'hebben']],
    ['het', 'de', ['het', 'een', 'dit', 'dat']],
    ['de', 'het', ['de', 'een', 'die', 'dat']],
    ['in', 'op', ['in', 'aan', 'bij', 'met']],
    ['voor', 'van', ['voor', 'naar', 'met', 'uit']],
  ],
  af: [
    ['is', 'was', ['is', 'sal', 'kan', 'het']],
    ['het', 'is', ['het', 'sal', 'kan', 'moet']],
    ['in', 'op', ['in', 'by', 'aan', 'met']],
    ['vir', 'van', ['vir', 'met', 'uit', 'deur']],
    ['die', 'sy', ['die', 'hul', 'my', 'ons']],
  ],
  sv: [
    ['är', 'var', ['är', 'blir', 'har', 'kan']],
    ['en', 'ett', ['en', 'den', 'det', 'min']],
    ['ett', 'en', ['ett', 'det', 'den', 'mitt']],
    ['i', 'på', ['i', 'till', 'av', 'med']],
    ['för', 'av', ['för', 'med', 'från', 'om']],
  ],
  nb: [
    ['er', 'var', ['er', 'blir', 'har', 'kan']],
    ['en', 'et', ['en', 'den', 'det', 'min']],
    ['et', 'en', ['et', 'det', 'den', 'mitt']],
    ['i', 'på', ['i', 'til', 'av', 'med']],
    ['for', 'av', ['for', 'med', 'fra', 'om']],
  ],
  da: [
    ['er', 'var', ['er', 'bliver', 'har', 'kan']],
    ['en', 'et', ['en', 'den', 'det', 'min']],
    ['et', 'en', ['et', 'det', 'den', 'mit']],
    ['i', 'på', ['i', 'til', 'af', 'med']],
    ['for', 'af', ['for', 'med', 'fra', 'om']],
  ],
  tr: [
    ['ve', 'veya', ['ve', 'ama', 'ile', 'çünkü']],
    ['için', 'gibi', ['için', 'kadar', 'göre', 'üzere']],
    ['bir', 'bu', ['bir', 'şu', 'her', 'hiç']],
    ['ile', 'ama', ['ile', 've', 'fakat', 'ancak']],
  ],
  ru: [
    ['в', 'на', ['в', 'из', 'к', 'по']],
    ['на', 'в', ['на', 'под', 'за', 'при']],
    ['и', 'но', ['и', 'а', 'или', 'что']],
    ['для', 'от', ['для', 'без', 'ради', 'через']],
  ],
  ar: [
    ['في', 'على', ['في', 'من', 'إلى', 'عن']],
    ['على', 'في', ['على', 'تحت', 'فوق', 'نحو']],
    ['من', 'إلى', ['من', 'عن', 'مع', 'حتى']],
    ['مع', 'عن', ['مع', 'بين', 'دون', 'نحو']],
  ],
  he: [
    ['של', 'על', ['של', 'אל', 'עם', 'בין']],
    ['על', 'אל', ['על', 'את', 'ליד', 'מול']],
    ['את', 'עם', ['את', 'של', 'על', 'בלי']],
    ['לא', 'או', ['לא', 'גם', 'רק', 'אם']],
    ['אבל', 'או', ['אבל', 'כי', 'גם', 'רק']],
    ['כי', 'אם', ['כי', 'אבל', 'או', 'גם']],
    ['גם', 'רק', ['גם', 'לא', 'או', 'עוד']],
  ],
  ja: [
    ['は', 'が', ['は', 'を', 'に', 'で']],
    ['を', 'に', ['を', 'が', 'で', 'へ']],
    ['に', 'で', ['に', 'へ', 'から', 'まで']],
    ['で', 'に', ['で', 'を', 'と', 'より']],
  ],
  zh: [
    ['的', '了', ['的', '地', '得', '着']],
    ['在', '是', ['在', '有', '到', '从']],
    ['和', '或', ['和', '与', '但', '而']],
    ['不', '没', ['不', '很', '都', '也']],
  ],
};

function tokenizeWordBankSentence(
  text: string,
  languageCode: LanguageCode,
): string[] | null {
  const normalized = text.trim();
  if (!normalized) return [];

  if (languageCode !== 'ja' && languageCode !== 'zh') {
    return normalized.split(/\s+/).filter(Boolean);
  }

  if (typeof Intl === 'undefined' || typeof Intl.Segmenter !== 'function') {
    return null;
  }

  const locale = languageCode === 'zh' ? 'zh' : 'ja';
  const segmenter = new Intl.Segmenter(locale, { granularity: 'word' });
  return Array.from(segmenter.segment(normalized))
    .filter((segment) => segment.isWordLike)
    .map((segment) => segment.segment.trim())
    .filter(Boolean);
}

export function buildWordBankStep(
  topic: Topic,
  unitVocab: VocabCard[],
  steps: LessonStep[],
  languageCode: LanguageCode = 'en',
): WordBankStep | null {
  const immersion = isImmersionEnabled(languageCode, topic.level);
  const exImm = getExerciseImmersionStrings(languageCode, topic.level);
  let targetSentence = '';
  let promptPt = exImm.wordBankPrompt;

  for (const step of steps) {
    if (step.type === 'speaking') {
      const s = (step as SpeakingStep).targetSentence.trim();
      const words = tokenizeWordBankSentence(s, languageCode);
      if (words && words.length >= 4 && words.length <= 16) {
        targetSentence = s;
        if (!immersion && (step as SpeakingStep).translationPt) {
          promptPt =
            languageCode === 'pt'
              ? `Build the sentence matching: "${(step as SpeakingStep).translationPt}"`
              : `Monte em ordem a frase equivalente a: "${(step as SpeakingStep).translationPt}"`;
        }
        break;
      }
    }
    if (step.type === 'writing_builder') {
      const s = (step as WritingBuilderStep).targetSentence.trim();
      const words = tokenizeWordBankSentence(s, languageCode);
      if (words && words.length >= 4 && words.length <= 16) {
        targetSentence = s;
        if (!immersion && (step as WritingBuilderStep).promptPt) {
          promptPt = (step as WritingBuilderStep).promptPt;
        }
        break;
      }
    }
  }

  if (!targetSentence) {
    for (const card of unitVocab) {
      const s = card.exampleEn.trim();
      const words = tokenizeWordBankSentence(s, languageCode);
      if (words && words.length >= 4 && words.length <= 16) {
        targetSentence = s;
        if (!immersion && card.examplePt) {
          promptPt =
            languageCode === 'pt'
              ? `Build the sentence for: "${card.examplePt}"`
              : `Monte a frase para: "${card.examplePt}"`;
        }
        break;
      }
    }
  }

  if (!targetSentence) return null;
  const tokens = tokenizeWordBankSentence(targetSentence, languageCode);
  if (!tokens || tokens.length < 4) return null;

  const tokenLower = new Set(tokens.map((t) => t.toLowerCase()));
  const sortedTokenLens = tokens.map((t) => t.length).sort((a, b) => a - b);
  const medianTokenLen = sortedTokenLens[Math.floor(sortedTokenLens.length / 2)] ?? 5;
  const distractorCandidates = unitVocab
    .map((card) => card.word.trim().split(/\s+/)[0])
    .filter((w) => Boolean(w) && w.length >= 2 && !tokenLower.has(w.toLowerCase()))
    .sort((a, b) => Math.abs(a.length - medianTokenLen) - Math.abs(b.length - medianTokenLen));

  const distractors: string[] = [];
  for (const w of distractorCandidates) {
    if (tokenLower.has(w.toLowerCase())) continue;
    tokenLower.add(w.toLowerCase());
    distractors.push(w);
    if (distractors.length >= 3) break;
  }

  return {
    id: `${topic.id}-word-bank`,
    type: 'word_bank',
    stageLabelPt: exImm.wordBankStageLabel,
    promptPt,
    targetSentence,
    tokens,
    distractors,
    explanation: exImm.wordBankExplanation(targetSentence),
    hintTip: exImm.wordBankHint(tokens[0]),
  };
}

function buildSpotErrorStep(
  topic: Topic,
  unitVocab: VocabCard[],
  steps: LessonStep[],
  languageCode: LanguageCode,
): SpotErrorStep | null {
  const immersion = isImmersionEnabled(languageCode, topic.level);
  const exImm = getExerciseImmersionStrings(languageCode, topic.level);
  const isCjk = languageCode === 'ja' || languageCode === 'zh';
  const hasMinTokens = (s: string) =>
    isCjk ? (tokenizeWordBankSentence(s, languageCode)?.length ?? 0) >= 4 || s.length >= 6 : s.split(/\s+/).length >= 4;

  const candidateSentences: string[] = [];
  for (const card of unitVocab) {
    if (hasMinTokens(card.exampleEn.trim())) {
      candidateSentences.push(card.exampleEn.trim());
    }
  }
  for (const step of steps) {
    if (step.type === 'speaking') {
      const s = (step as SpeakingStep).targetSentence.trim();
      if (hasMinTokens(s)) candidateSentences.push(s);
    } else if (step.type === 'reading') {
      for (const s of splitSentences((step as ReadingStep).text)) {
        if (hasMinTokens(s) && s.length <= 140) {
          candidateSentences.push(s);
        }
      }
    }
  }

  const swaps = SPOT_ERROR_SWAPS_BY_LANG[languageCode] ?? [];
  for (const sentence of candidateSentences) {
    for (const [correctWord, wrongWord, distractors] of swaps) {
      const re = isCjk
        ? new RegExp(escapeRegex(correctWord))
        : new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(correctWord)}(?![\\p{L}\\p{N}])`, 'iu');
      const match = sentence.match(re);
      if (match) {
        const original = match[0];
        const sentenceWithError = sentence.replace(re, wrongWord);
        const rawOptions = Array.from(
          new Set([original, ...distractors.filter((d) => d.toLowerCase() !== original.toLowerCase())]),
        ).slice(0, 4);
        if (rawOptions.length < 3) continue;
        const shift =
          topic.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % rawOptions.length;
        const options = [
          ...rawOptions.slice(rawOptions.length - shift),
          ...rawOptions.slice(0, rawOptions.length - shift),
        ];
        const correctIndex = options.indexOf(original);
        return {
          id: `${topic.id}-spot-error`,
          type: 'spot_error',
          stageLabelPt: exImm.spotErrorStageLabel,
          promptPt: exImm.spotErrorPrompt,
          sentenceWithError,
          errorSegment: wrongWord,
          correctedSegment: original,
          options,
          correctIndex: correctIndex >= 0 ? correctIndex : 0,
          explanation: exImm.spotErrorExplanation(original, wrongWord),
          hintTip: exImm.spotErrorHint(wrongWord),
        };
      }
    }
  }

  // Fallback lexical determinístico percorrendo todas as frases candidatas
  if (candidateSentences.length > 0 && unitVocab.length >= 2) {
    const cleanForMatch = (w: string) => w.replace(/\s*\([^)]*\)\s*/g, '').trim();
    for (const sentence of candidateSentences) {
      const targetCard = unitVocab.find((c) => {
        const w = cleanForMatch(c.word);
        return w.length >= 2 && containsWordInText(sentence, w, languageCode);
      });
      const decoyCard = unitVocab.find((c) => c.word !== targetCard?.word && cleanForMatch(c.word).length >= 2);
      if (!targetCard || !decoyCard) continue;
      const targetToken = cleanForMatch(targetCard.word);
      const decoyToken = cleanForMatch(decoyCard.word);
      const re = new RegExp(escapeRegex(targetToken), 'i');
      if (!re.test(sentence)) continue;
      const sentenceWithError = sentence.replace(re, decoyToken);
      const extra = unitVocab
        .filter((c) => c.word !== targetCard.word && c.word !== decoyCard.word)
        .sort(
          (a, b) =>
            Math.abs(cleanForMatch(a.word).length - targetToken.length) -
            Math.abs(cleanForMatch(b.word).length - targetToken.length),
        )
        .slice(0, 2)
        .map((c) => cleanForMatch(c.word));
      const rawOptions = Array.from(new Set([targetToken, decoyToken, ...extra])).slice(0, 4);
      if (rawOptions.length >= 2) {
        const shift =
          topic.id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) %
          rawOptions.length;
        const options = [
          ...rawOptions.slice(rawOptions.length - shift),
          ...rawOptions.slice(0, rawOptions.length - shift),
        ];
        const correctIndex = options.indexOf(targetToken);
        const safeHint = immersion
          ? topic.titleEn || targetCard.category || topic.level
          : targetCard.translation;
        return {
          id: `${topic.id}-spot-error`,
          type: 'spot_error',
          stageLabelPt: exImm.spotErrorLexicalStageLabel,
          promptPt: exImm.spotErrorLexicalPrompt,
          sentenceWithError,
          errorSegment: decoyToken,
          correctedSegment: targetToken,
          options,
          correctIndex: correctIndex >= 0 ? correctIndex : 0,
          explanation: exImm.spotErrorLexicalExplanation(targetToken, safeHint),
          hintTip: exImm.spotErrorLexicalHint(safeHint),
        };
      }
    }
  }

  return null;
}

/**
 * Agrupa a trilha plana de unidades (topics) em módulos pedagógicos coesos
 * de 4 unidades por módulo, seguindo o padrão Busuu de unidades + check-in.
 */
export function buildCourseModules(topics: Topic[]): CourseModuleGroup[] {
  const groups: CourseModuleGroup[] = [];
  const chunkSize = 4;

  for (let i = 0; i < topics.length; i += chunkSize) {
    const slice = topics.slice(i, i + chunkSize);
    const first = slice[0];
    const moduleNumber = Math.floor(i / chunkSize) + 1;
    const cleanSubtitle = slice
      .map((t) => t.titlePt.split(':')[0].split('·')[0].trim())
      .filter(Boolean)
      .slice(0, 2)
      .join(' · ');

    groups.push({
      moduleNumber,
      title: `Módulo ${moduleNumber}: ${first.titlePt.split(':')[0].trim()}`,
      subtitle: cleanSubtitle || first.subtitle,
      level: first.level,
      topics: slice,
    });
  }

  return groups;
}

interface CatalogCandidate {
  word: string;
  ipa: string;
  translation: string;
  category: string;
  exampleEn: string;
  examplePt: string;
  level?: string;
}

function buildLanguageCatalog(
  languageCode: LanguageCode,
  topics: Topic[],
  vocab: VocabCard[],
): CatalogCandidate[] {
  const topicLevelMap = new Map<string, string>();
  for (const t of topics) {
    topicLevelMap.set(t.id, t.level);
  }

  const seen = new Set<string>();
  const catalog: CatalogCandidate[] = [];

  const pushCandidate = (cand: CatalogCandidate) => {
    const key = normalizeWordKey(cand.word);
    if (!key || seen.has(key)) return;
    if (!exampleMatchesWord(cand.exampleEn, cand.word, languageCode)) return;
    seen.add(key);
    catalog.push(cand);
  };

  for (const card of vocab) {
    pushCandidate({
      word: card.word,
      ipa: card.ipa,
      translation: card.translation,
      category: card.category,
      exampleEn: card.exampleEn,
      examplePt: card.examplePt,
      level: topicLevelMap.get(card.topicId),
    });
  }

  const lexiconEntries: InLessonLexiconEntry[] =
    IN_LESSON_LEXICON[languageCode] ?? [];
  for (const entry of lexiconEntries) {
    pushCandidate({
      word: entry.word,
      ipa: entry.ipa,
      translation: entry.translation,
      category: entry.category,
      exampleEn: entry.exampleEn,
      examplePt: entry.examplePt,
    });
  }

  return catalog;
}

function buildCohesiveFillBlankStep(
  topic: Topic,
  unitVocab: VocabCard[],
  languageCode: LanguageCode,
  excludedWords: Set<string> = new Set(),
  stepIdSuffix = '-cohesive-vocab-cloze',
): FillBlankStep | null {
  const immersion = isImmersionEnabled(languageCode, topic.level);
  const exImm = getExerciseImmersionStrings(languageCode, topic.level);
  // Prefer newly introduced or expanded cards (indices 4..9), fallback to any
  const orderedIndices = [
    ...Array.from({ length: Math.max(0, unitVocab.length - 4) }, (_, i) => i + 4),
    0,
    1,
    2,
    3,
  ];

  const tryBuildFromCard = (
    targetCard: { word: string; translation: string; category: string; exampleEn: string; examplePt: string },
    idx: number,
    allowStemFallback: boolean,
  ): FillBlankStep | null => {
    const sentence = targetCard.exampleEn.trim();
    const word = targetCard.word.trim();
    if (!sentence || !word || excludedWords.has(normalizeWordKey(word))) return null;

    let matchIndex = -1;
    let matchedExact = word;

    if (
      languageCode === 'ja' ||
      languageCode === 'zh' ||
      languageCode === 'ar' ||
      CJK_OR_ARABIC_RE.test(word)
    ) {
      matchIndex = sentence.toLowerCase().indexOf(word.toLowerCase());
      if (matchIndex >= 0) {
        matchedExact = sentence.slice(matchIndex, matchIndex + word.length);
      }
    } else {
      try {
        const re = new RegExp(
          `(?<![\\p{L}\\p{N}])(${escapeRegex(word)})(?![\\p{L}\\p{N}])`,
          'iu',
        );
        const m = re.exec(sentence);
        if (m && m.index !== undefined) {
          matchIndex = m.index;
          matchedExact = m[1];
        } else if (allowStemFallback && word.length >= 4) {
          const stem = word.slice(0, Math.max(3, Math.floor(word.length * 0.65)));
          const stemRe = new RegExp(
            `(?<![\\p{L}\\p{N}])(${escapeRegex(stem)}[\\p{L}\\p{N}]*)(?![\\p{L}\\p{N}])`,
            'iu',
          );
          const sm = stemRe.exec(sentence);
          if (sm && sm.index !== undefined) {
            matchIndex = sm.index;
            matchedExact = sm[1];
          }
        }
      } catch {
        matchIndex = sentence.toLowerCase().indexOf(word.toLowerCase());
        if (matchIndex >= 0) {
          matchedExact = sentence.slice(matchIndex, matchIndex + word.length);
        }
      }
    }

    if (matchIndex < 0) return null;

    const sentenceBefore = sentence.slice(0, matchIndex);
    const sentenceAfter = sentence.slice(matchIndex + matchedExact.length);

    const targetWordCount = matchedExact.trim().split(/\s+/).length;
    const distractors = unitVocab
      .filter((c) => normalizeWordKey(c.word) !== normalizeWordKey(word))
      .sort((a, b) => {
        const aWc = a.word.trim().split(/\s+/).length;
        const bWc = b.word.trim().split(/\s+/).length;
        const aScore = (aWc === targetWordCount ? 0 : 10) + Math.abs(a.word.length - matchedExact.length);
        const bScore = (bWc === targetWordCount ? 0 : 10) + Math.abs(b.word.length - matchedExact.length);
        return aScore - bScore;
      })
      .slice(0, 3)
      .map((c) => c.word);

    if (distractors.length < 3) return null;

    const correctIndex = idx % 4;
    const options = [...distractors];
    options.splice(correctIndex, 0, matchedExact);

    const promptContext = immersion
      ? topic.titleEn || targetCard.category || topic.level
      : targetCard.translation;
    const hintContext = immersion ? targetCard.category || topic.titleEn : targetCard.examplePt;
    const explainContext = immersion ? sentence : `${targetCard.translation} (${targetCard.examplePt})`;

    return {
      id: `${topic.id}${stepIdSuffix}`,
      type: 'fill_blank',
      promptPt: exImm.fillBlankCohesivePrompt(promptContext),
      sentenceBefore,
      sentenceAfter,
      verbHint: immersion ? targetCard.category : `${targetCard.translation} · ${targetCard.category}`,
      options,
      correctIndex,
      explanation: exImm.fillBlankCohesiveExplanation(matchedExact, explainContext),
      hintTip: exImm.fillBlankCohesiveHint(hintContext),
    };
  };

  for (const idx of orderedIndices) {
    const card = unitVocab[idx];
    if (!card) continue;
    const built = tryBuildFromCard(card, idx, false);
    if (built) return built;
  }

  for (const idx of orderedIndices) {
    const card = unitVocab[idx];
    if (!card) continue;
    const built = tryBuildFromCard(card, idx, true);
    if (built) return built;
  }

  const fallbackEntries = IN_LESSON_LEXICON[languageCode] ?? [];
  for (let i = 0; i < fallbackEntries.length; i++) {
    const built = tryBuildFromCard(fallbackEntries[i], i, true);
    if (built) return built;
  }

  return null;
}

/**
 * Enriquece cada unidade em tempo de carga garantindo:
 * 1. Mínimo de 10 cartões de vocabulário coesos em TODAS as unidades (incluindo Unidade 0);
 * 2. Extração de palavras usadas em Listening, Reading, Story, Dictation e Speaking para o Passo 1;
 * 3. Glossário do Reading enriquecido com até 12 termos da unidade;
 * 4. Revisão em espiral (até 2 cards de unidades anteriores quando disponível);
 * 5. Matching ampliado para 5 pares, Cloze coeso do vocabulário e Checklist no Writing;
 * 6. Passo de sons e letras (script_phonics) em idiomas com escrita não-latina (ru, ar, ja, zh).
 */
export function enrichCourseCohesion(
  languageCode: LanguageCode,
  topics: Topic[],
  vocab: VocabCard[],
): { topics: Topic[]; vocab: VocabCard[] } {
  // Número de exibição sequencial e global (1, 2, 3, … até o último bloco do curso)
  const moduleDisplayNo = new Map<string, number>();
  const vocabByTopic = new Map<string, VocabCard[]>();
  for (const card of vocab) {
    const list = vocabByTopic.get(card.topicId) ?? [];
    list.push({ ...card });
    vocabByTopic.set(card.topicId, list);
  }

  const catalog = buildLanguageCatalog(languageCode, topics, vocab);
  const phonicsCtx = createScriptPhonicsContext();
  const levelCounts: Record<CEFRLevel, number> = {
    A1: 0,
    A2: 0,
    B1: 0,
    B2: 0,
    C1: 0,
  };
  const enrichedVocab: VocabCard[] = [];
  const enrichedTopics: Topic[] = [];

  topics.forEach((topic, idx) => {
    const unitVocab = [...(vocabByTopic.get(topic.id) ?? [])];
    const existingWords = new Set(unitVocab.map((v) => normalizeWordKey(v.word)));

    // 1. Collect all unit texts and sentences for in-lesson word extraction
    const rawTexts: string[] = [];
    const readingGlossaryMap = new Map<
      string,
      { word: string; ipa?: string; translation: string; note?: string }
    >();

    for (const step of topic.steps) {
      if (step.type === 'listening') {
        rawTexts.push(step.audioText);
      } else if (step.type === 'reading') {
        rawTexts.push(step.text);
        for (const g of step.glossary) {
          readingGlossaryMap.set(normalizeWordKey(g.word), g);
        }
      } else if (step.type === 'story') {
        for (const l of step.lines) {
          rawTexts.push(l.text);
        }
      } else if (step.type === 'dictation') {
        rawTexts.push(step.audioText);
      } else if (step.type === 'speaking') {
        rawTexts.push(step.targetSentence);
      }
    }

    const combinedUnitText = rawTexts.join('\n');
    const unitSentences = splitSentences(combinedUnitText);

    // 2. Promote in-lesson words from Reading glossary or language catalog
    let promotedCount = 0;
    const maxPromoted = 5;

    for (const g of readingGlossaryMap.values()) {
      if (promotedCount >= maxPromoted) break;
      const key = normalizeWordKey(g.word);
      if (existingWords.has(key)) continue;

      const catMatch = catalog.find((c) => normalizeWordKey(c.word) === key);
      const matchingSentence =
        extractMatchingSentence(unitSentences, g.word, languageCode) ??
        (catMatch && exampleMatchesWord(catMatch.exampleEn, g.word, languageCode)
          ? catMatch.exampleEn
          : null);

      if (!matchingSentence) continue;

      existingWords.add(key);
      unitVocab.push({
        id: `voc-inlesson-${topic.id}-${promotedCount + 1}`,
        topicId: topic.id,
        languageCode,
        word: g.word,
        translation: g.translation,
        ipa: g.ipa || catMatch?.ipa || '',
        exampleEn: matchingSentence,
        examplePt: catMatch?.examplePt ?? g.note ?? `Uso em contexto: ${g.translation}`,
        category: topic.titlePt.split(':')[0].trim(),
        strength: 'weak',
        reviewCount: 0,
      });
      promotedCount++;
    }

    if (promotedCount < maxPromoted) {
      for (const cand of catalog) {
        if (promotedCount >= maxPromoted) break;
        const key = normalizeWordKey(cand.word);
        if (existingWords.has(key)) continue;
        if (!containsWordInText(combinedUnitText, cand.word, languageCode)) continue;

        const matchingSentence =
          extractMatchingSentence(unitSentences, cand.word, languageCode) ??
          cand.exampleEn;
        if (!exampleMatchesWord(matchingSentence, cand.word, languageCode)) continue;

        existingWords.add(key);
        unitVocab.push({
          id: `voc-inlesson-${topic.id}-${promotedCount + 1}`,
          topicId: topic.id,
          languageCode,
          word: cand.word,
          translation: cand.translation,
          ipa: cand.ipa,
          exampleEn: matchingSentence,
          examplePt:
            matchingSentence === cand.exampleEn
              ? cand.examplePt
              : `Contexto da unidade (${cand.translation})`,
          category: cand.category || topic.titlePt.split(':')[0].trim(),
          strength: 'weak',
          reviewCount: 0,
        });
        promotedCount++;
      }
    }

    // 3. Spiral review: add up to 2 cards from earlier units when idx > 0
    const recycledLinksMap = new Map<
      string,
      { topicId: string; titlePt: string; words: string[] }
    >();
    if (idx > 0) {
      const lookbackStart = Math.max(0, idx - 3);
      let addedRecycled = 0;
      for (let prevIdx = lookbackStart; prevIdx < idx && addedRecycled < 2; prevIdx++) {
        const prevTopic = topics[prevIdx];
        const prevCards = vocabByTopic.get(prevTopic.id) ?? [];
        const candidate = prevCards.find(
          (c) =>
            !existingWords.has(normalizeWordKey(c.word)) &&
            exampleMatchesWord(c.exampleEn, c.word, languageCode),
        );
        if (candidate) {
          existingWords.add(normalizeWordKey(candidate.word));
          const prevTitle = prevTopic.titlePt.split(':')[0].trim();
          unitVocab.push({
            ...candidate,
            id: `voc-recycled-${topic.id}-${candidate.id}`,
            topicId: topic.id,
            isRecycled: true,
            recycledFromTitle: prevTitle,
          });
          const linkEntry = recycledLinksMap.get(prevTopic.id) ?? {
            topicId: prevTopic.id,
            titlePt: prevTopic.titlePt,
            words: [],
          };
          if (!linkEntry.words.includes(candidate.word)) {
            linkEntry.words.push(candidate.word);
          }
          recycledLinksMap.set(prevTopic.id, linkEntry);
          addedRecycled++;
        }
      }
    }

    // 4. Guarantee unitVocab.length >= 10 on EVERY unit (including Unit 0)
    let topUpCounter = 1;
    // Prefer same-level catalog cards first, then any catalog/lexicon card
    const prioritizedCatalog = [
      ...catalog.filter((c) => c.level === topic.level),
      ...catalog.filter((c) => c.level !== topic.level),
    ];

    for (const cand of prioritizedCatalog) {
      if (unitVocab.length >= 10) break;
      const key = normalizeWordKey(cand.word);
      if (existingWords.has(key)) continue;
      if (!exampleMatchesWord(cand.exampleEn, cand.word, languageCode)) continue;

      existingWords.add(key);
      unitVocab.push({
        id: `voc-lex-${topic.id}-${topUpCounter++}`,
        topicId: topic.id,
        languageCode,
        word: cand.word,
        translation: cand.translation,
        ipa: cand.ipa,
        exampleEn: cand.exampleEn,
        examplePt: cand.examplePt,
        category: cand.category || topic.titlePt.split(':')[0].trim(),
        strength: 'weak',
        reviewCount: 0,
      });
    }

    // 5. Enrich Reading glossaries, Matching pairs, and Writing checklists
    const hasCohesiveClozeAlready = topic.steps.some(
      (s) => s.id === `${topic.id}-cohesive-vocab-cloze`,
    );

    const updatedSteps: LessonStep[] = topic.steps.map((step) => {
      if (step.type === 'reading') {
        const rStep = step as ReadingStep;
        const glossWords = new Set(rStep.glossary.map((g) => normalizeWordKey(g.word)));
        const extraGlossary = [...rStep.glossary];

        const exImm = getExerciseImmersionStrings(languageCode, topic.level);
        for (const card of unitVocab) {
          if (extraGlossary.length >= 12) break;
          const key = normalizeWordKey(card.word);
          if (glossWords.has(key)) continue;
          if (containsWordInText(rStep.text, card.word, languageCode)) {
            glossWords.add(key);
            extraGlossary.push({
              word: card.word,
              ipa: card.ipa,
              translation: card.translation,
              note: card.isRecycled
                ? exImm.readingRecycledNote(card.recycledFromTitle ?? '')
                : exImm.readingGlossaryNote(card.category),
            });
          }
        }
        return balanceMultipleChoiceStep(
          { ...rStep, glossary: extraGlossary },
          topic.level,
          languageCode,
        );
      }

      if (step.type === 'matching') {
        const mStep = step as MatchingStep;
        const pairTargets = new Set(mStep.pairs.map((p) => normalizeWordKey(p.target)));
        const extraPairs = [...mStep.pairs];

        for (const card of unitVocab) {
          if (extraPairs.length >= 5) break;
          const key = normalizeWordKey(card.word);
          if (pairTargets.has(key)) continue;
          if (card.word.length <= 34 && card.translation.length <= 44) {
            pairTargets.add(key);
            extraPairs.push({
              id: `m-${topic.id}-${extraPairs.length + 1}`,
              target: card.word,
              pt: card.translation,
            });
          }
        }
        return { ...mStep, pairs: extraPairs };
      }

      if (step.type === 'writing_free') {
        const wStep = step as WritingFreeStep;
        const exImm = getExerciseImmersionStrings(languageCode, topic.level);
        const currentChecklist = wStep.checklist ?? [];
        const sampleCards = unitVocab.slice(0, 3);
        const sampleWords = sampleCards.map((c) => `"${c.word}"`).join(', ');
        const vocabCheck = {
          label: exImm.writingVocabChecklistLabel(sampleWords),
          keywords: sampleCards.map((c) => c.word.toLowerCase()),
        };
        if (!currentChecklist.some((c) => c.label.includes('palavra da unidade') || c.label === vocabCheck.label)) {
          return {
            ...wStep,
            checklist: [...currentChecklist, vocabCheck],
          };
        }
      }

      if (step.type === 'listening') {
        return balanceMultipleChoiceStep(
          step as ListeningStep,
          topic.level,
          languageCode,
        );
      }
      if (step.type === 'story') {
        return balanceMultipleChoiceStep(
          step as StoryStep,
          topic.level,
          languageCode,
        );
      }

      return step;
    });

    // 6. Insert cohesive unit-vocab FillBlankStep ... (only when exerciseMix=false; replaced by conditional policy when true)
    if (!isExerciseMixEnabled(languageCode, topic.level)) {
      if (!hasCohesiveClozeAlready) {
        const cohesiveCloze = buildCohesiveFillBlankStep(topic, unitVocab, languageCode);
        if (cohesiveCloze) {
          const fillIdx = updatedSteps.findIndex((s) => s.type === 'fill_blank');
          const matchingIdx = updatedSteps.findIndex((s) => s.type === 'matching');
          const readingIdx = updatedSteps.findIndex((s) => s.type === 'reading');
          const insertAt =
            fillIdx >= 0
              ? fillIdx + 1
              : matchingIdx >= 0
                ? matchingIdx + 1
                : readingIdx >= 0
                  ? readingIdx + 1
                  : updatedSteps.length;
          updatedSteps.splice(insertAt, 0, cohesiveCloze);
        }
      }
    }

    // 7. Insert Script & Phonics step for non-Latin scripts (ru, ar, ja, zh)
    const phonicsStep = buildUnitScriptPhonicsStep(
      languageCode,
      { ...topic, steps: updatedSteps },
      unitVocab,
      idx,
      phonicsCtx,
    );
    const hasPhonics = updatedSteps.some((s) => s.type === 'script_phonics');
    const finalSteps =
      phonicsStep && !hasPhonics ? [phonicsStep, ...updatedSteps] : updatedSteps;

    const lvlIdx = levelCounts[topic.level] ?? 0;
    levelCounts[topic.level] = lvlIdx + 1;
    const modGroupIdx = Math.floor(lvlIdx / 5);
    const moduleIndex = LEVEL_BASE[topic.level] + modGroupIdx + 1;
    const modThemes = MODULE_THEMES_BY_LEVEL[topic.level];
    const modKey = `${topic.level}:${modGroupIdx}`;
    let displayNo = moduleDisplayNo.get(modKey);
    if (displayNo === undefined) {
      displayNo = moduleDisplayNo.size + 1;
      moduleDisplayNo.set(modKey, displayNo);
    }
    const isPtEnglishBase =
      languageCode === 'pt' && topic.level !== 'B2' && topic.level !== 'C1';
    const moduleTitlePt =
      topic.moduleTitlePt ||
      `${isPtEnglishBase ? 'Module' : 'Módulo'} ${displayNo} · ${
        modThemes[modGroupIdx] ??
        `${modThemes[modThemes.length - 1]} ${modGroupIdx - modThemes.length + 2}`
      }`;

    // Wave 2: Enrich every vocab card with visualConceptId
    const visualEnrichedVocab: VocabCard[] = unitVocab.map((card) => ({
      ...card,
      visualConceptId:
        card.visualConceptId ||
        resolveVisualConceptId(card.word, card.translation, card.category),
    }));

    // Wave 3: Inject 1 PictureChoiceStep for A1/A2 topics with >= 4 distinct visualConceptIds
    const stepsWithPictureChoice = [...finalSteps];
    const hasPictureChoice = stepsWithPictureChoice.some(
      (s) => s.type === 'picture_choice',
    );
    if (!isExerciseMixEnabled(languageCode, topic.level) && (topic.level === 'A1' || topic.level === 'A2') && !hasPictureChoice) {
      const distinctCards: Array<VocabCard & { visualConceptId: string }> = [];
      const seenConcepts = new Set<string>();
      for (const card of visualEnrichedVocab) {
        if (!card.visualConceptId || seenConcepts.has(card.visualConceptId)) continue;
        seenConcepts.add(card.visualConceptId);
        distinctCards.push(card as VocabCard & { visualConceptId: string });
        if (distinctCards.length >= 4) break;
      }
      if (distinctCards.length === 4) {
        const target = distinctCards[0];
        const pictureStep: PictureChoiceStep = {
          id: `${topic.id}-picture-choice`,
          type: 'picture_choice',
          stageLabelPt: 'Associação Visual · Escolha a Imagem',
          promptPt: `Qual imagem representa "${target.word}"?`,
          audioText: target.word,
          targetWord: target.word,
          options: distinctCards.map((c) => ({
            conceptId: c.visualConceptId,
            label: c.word,
            translationPt: c.translation,
            imageUrl: c.imageUrl,
          })),
          correctIndex: 0,
          explanationPt: `"${target.word}" significa "${target.translation}".`,
        };
        const vocabIntroIdx = stepsWithPictureChoice.findIndex(
          (s) => s.type === 'vocab_intro',
        );
        if (vocabIntroIdx >= 0) {
          stepsWithPictureChoice.splice(vocabIntroIdx + 1, 0, pictureStep);
        } else {
          const phonicsIdx = stepsWithPictureChoice.findIndex(
            (s) => s.type === 'script_phonics',
          );
          stepsWithPictureChoice.splice(phonicsIdx >= 0 ? phonicsIdx + 1 : 0, 0, pictureStep);
        }
      }
    }

    // Wave 3b: Inject 1 WordBankStep for A2/B1 topics and 1 SpotErrorStep for B1/B2/C1 topics
    if (!isExerciseMixEnabled(languageCode, topic.level) && (topic.level === 'A2' || topic.level === 'B1') && !stepsWithPictureChoice.some((s) => s.type === 'word_bank')) {
       const wbStep = buildWordBankStep(topic, visualEnrichedVocab, stepsWithPictureChoice, languageCode);
      if (wbStep) {
        const matchingIdx = stepsWithPictureChoice.findIndex((s) => s.type === 'matching');
        const insertAt = matchingIdx >= 0 ? matchingIdx + 1 : stepsWithPictureChoice.length;
        stepsWithPictureChoice.splice(insertAt, 0, wbStep);
      }
    }

    if (!isExerciseMixEnabled(languageCode, topic.level) && (topic.level === 'B1' || topic.level === 'B2' || topic.level === 'C1') && !stepsWithPictureChoice.some((s) => s.type === 'spot_error')) {
      const seStep = buildSpotErrorStep(
        topic,
        visualEnrichedVocab,
        stepsWithPictureChoice,
        languageCode,
      );
      if (seStep) {
        const readingIdx = stepsWithPictureChoice.findIndex((s) => s.type === 'reading');
        const insertAt = readingIdx >= 0 ? readingIdx + 1 : stepsWithPictureChoice.length;
        stepsWithPictureChoice.splice(insertAt, 0, seStep);
      }
    }

    const coverConceptId =
      topic.coverConceptId ||
      resolveVisualConceptId(topic.titleEn, topic.titlePt) ||
      visualEnrichedVocab.find((c) => c.visualConceptId)?.visualConceptId;
    const trackTags =
      topic.trackTags ??
      inferTrackTagsFromTopic(topic.titlePt, topic.titleEn, topic.level);

    enrichedVocab.push(...visualEnrichedVocab);
    enrichedTopics.push({
      ...topic,
      coverConceptId,
      trackTags,
      moduleIndex,
      moduleTitlePt,
      recycledLinks: Array.from(recycledLinksMap.values()).slice(0, 3),
      steps: stepsWithPictureChoice,
    });
  });

  return { topics: enrichedTopics, vocab: enrichedVocab };
}

export function buildPictureChoiceStep(
  topic: Topic,
  steps: LessonStep[],
  visualEnrichedVocab: VocabCard[],
  languageCode: LanguageCode = 'en',
  fallbackVocab: VocabCard[] = [],
): PictureChoiceStep | null {
  const hasPictureChoice = steps.some((s) => s.type === 'picture_choice');
  if (hasPictureChoice) return null;
  if (topic.level !== 'A1' && topic.level !== 'A2') return null;

  const distinctCards: Array<VocabCard & { visualConceptId: string }> = [];
  const seenConcepts = new Set<string>();
  const seenWords = new Set<string>();
  for (const card of visualEnrichedVocab) {
    const wk = card.word.trim().toLowerCase();
    if (!card.visualConceptId || seenConcepts.has(card.visualConceptId) || seenWords.has(wk)) continue;
    seenConcepts.add(card.visualConceptId);
    seenWords.add(wk);
    distinctCards.push(card as VocabCard & { visualConceptId: string });
    if (distinctCards.length >= 4) break;
  }
  if (distinctCards.length > 0 && distinctCards.length < 4 && fallbackVocab.length > 0) {
    for (const raw of fallbackVocab) {
      if (distinctCards.length >= 4) break;
      const wk = raw.word.trim().toLowerCase();
      if (seenWords.has(wk)) continue;
      const conceptId =
        raw.visualConceptId ||
        resolveVisualConceptId(raw.word, raw.translation, raw.category);
      if (!conceptId || seenConcepts.has(conceptId)) continue;
      seenConcepts.add(conceptId);
      seenWords.add(wk);
      distinctCards.push({ ...raw, visualConceptId: conceptId });
    }
  }
  if (distinctCards.length !== 4) return null;

  const target = distinctCards[0];
  const ui = getStepUiStrings(languageCode, topic.level);
  return {
    id: `${topic.id}-picture-choice`,
    type: 'picture_choice',
    stageLabelPt: ui.pictureChoiceStageLabel,
    promptPt: ui.pictureChoicePrompt(target.word),
    audioText: target.word,
    targetWord: target.word,
    options: distinctCards.map((c) => ({
      conceptId: c.visualConceptId,
      label: c.word,
      translationPt: c.translation,
      imageUrl: c.imageUrl,
    })),
    correctIndex: 0,
    explanationPt: ui.pictureChoiceExplanation(target.word, target.translation),
  };
}

export function buildMatchingStep(
  topic: Topic,
  unitVocab: VocabCard[],
  languageCode: LanguageCode = 'en',
): MatchingStep | null {
  const imm = getImmersionStrings(languageCode, topic.level);
  const pairs: Array<{ id: string; target: string; pt: string }> = [];
  const seen = new Set<string>();
  for (const card of unitVocab) {
    if (pairs.length >= 5) break;
    const key = normalizeWordKey(card.word);
    if (!key || seen.has(key)) continue;
    if (card.word.length <= 34 && card.translation.length <= 44) {
      seen.add(key);
      pairs.push({
        id: `m-${topic.id}-${pairs.length + 1}`,
        target: card.word,
        pt: card.translation,
      });
    }
  }
  if (pairs.length < 3) return null;
  return {
    id: `${topic.id}-matching`,
    type: 'matching',
    promptPt: imm.matchingPrompt,
    pairs,
    hintTip: imm.matchingHint,
  };
}

const PARAPHRASE_SWAPS_BY_LANG: Partial<Record<LanguageCode, Array<[RegExp, string]>>> = {
  en: [
    [/\bI'm\b/g, 'I am'], [/\bI am\b/g, "I'm"], [/\bdon't\b/gi, 'do not'],
    [/\bcan't\b/gi, 'cannot'], [/\bHowever,\b/g, 'Nevertheless,'], [/\bAlthough\b/g, 'Even though'],
    [/\bbecause\b/g, 'since'], [/\bimportant\b/g, 'essential'], [/\busually\b/g, 'normally'],
  ],
  es: [
    [/\bSin embargo,\b/g, 'No obstante,'], [/\bAunque\b/g, 'A pesar de que'],
    [/\bimportante\b/g, 'fundamental'], [/\bnecesario\b/g, 'indispensable'], [/\bpero\b/g, 'aunque'],
  ],
  fr: [
    [/\bCependant,\b/g, 'Toutefois,'], [/\bBien que\b/g, 'Quoique'],
    [/\bimportant\b/g, 'essentiel'], [/\bparce que\b/g, 'puisque'],
  ],
  it: [
    [/\bTuttavia,\b/g, 'Nondimeno,'], [/\bSebbene\b/g, 'Nonostante'],
    [/\bimportante\b/g, 'fondamentale'], [/\bperché\b/g, 'poiché'],
  ],
  de: [
    [/\bAllerdings\b/g, 'Jedoch'], [/\bObwohl\b/g, 'Obgleich'],
    [/\bwichtig\b/g, 'wesentlich'], [/\bweil\b/g, 'da'],
  ],
  pt: [
    [/\bNo entanto,\b/g, 'Contudo,'], [/\bEmbora\b/g, 'Ainda que'],
    [/\bimportante\b/g, 'essencial'], [/\bporque\b/g, 'já que'],
  ],
};

const PARAPHRASE_FRAMES_BY_LANG: Record<LanguageCode, (s: string) => string> = {
  en: (s) => `In other words, ${s[0].toLowerCase() + s.slice(1)}`,
  es: (s) => `En otras palabras, ${s[0].toLowerCase() + s.slice(1)}`,
  fr: (s) => `Autrement dit, ${s[0].toLowerCase() + s.slice(1)}`,
  it: (s) => `In altre parole, ${s[0].toLowerCase() + s.slice(1)}`,
  de: (s) => `Mit anderen Worten: ${s}`,
  ru: (s) => `Другими словами, ${s[0].toLowerCase() + s.slice(1)}`,
  ja: (s) => `言い換えると、${s}`,
  zh: (s) => `换句话说，${s}`,
  ar: (s) => `بعبارة أخرى، ${s}`,
  nl: (s) => `Met andere woorden: ${s[0].toLowerCase() + s.slice(1)}`,
  af: (s) => `Met ander woorde: ${s[0].toLowerCase() + s.slice(1)}`,
  sv: (s) => `Med andra ord: ${s[0].toLowerCase() + s.slice(1)}`,
  tr: (s) => `Başka bir deyişle, ${s[0].toLowerCase() + s.slice(1)}`,
  he: (s) => `במילים אחרות, ${s}`,
  nb: (s) => `Med andre ord: ${s[0].toLowerCase() + s.slice(1)}`,
  da: (s) => `Med andre ord: ${s[0].toLowerCase() + s.slice(1)}`,
  pt: (s) => `Em outras palavras, ${s[0].toLowerCase() + s.slice(1)}`,
};

const PARAPHRASE_STOPWORDS = new Set([
  'the','and','for','are','but','not','you','all','can','had','her','was','one','our','out','has','his','how','its','may','new','now','old','see','way','who','did','get','let','put','say','she','too','use','that','this','with','have','from','they','will','what','when','make','like','time','just','know','take','into','year','your','some','could','them','than','then','look','only','come','over','also','back','after','work','well','even','want','because','these','most','que','para','com','uma','por','mais','mas','como','las','los','una','con','del','les','des','une','est','pour','dans','qui','pas','sur','par','avec','der','die','das','und','ist','ein','eine','nicht','mit','auf','für','von','che','per','con','una','non','sono','het','een','van','dat','met','och','att','det','som','inte','bir','ile','için','для','что','как','это','или',
]);

const CJK_PARTICLES = new Set(Array.from('的了在是我有和就不人都一个上也很到说要去你会着没有看好自己这のにはをたがでてとしれさあるいるもするからなこと'));

function stripCombiningMarks(s: string): string {
  return s.replace(/[\u0591-\u05C7\u064B-\u065F\u0670]/g, '');
}

export function buildParaphraseStep(
  topic: Topic,
  unitVocab: VocabCard[],
  steps: LessonStep[],
  languageCode: LanguageCode = 'en',
): ParaphraseStep | null {
  const immersion = isImmersionEnabled(languageCode, topic.level);
  const exImm = getExerciseImmersionStrings(languageCode, topic.level);
  const isCjk = languageCode === 'ja' || languageCode === 'zh';

  const candidateSentences: Array<{ text: string; meaningPt?: string }> = [];
  for (const step of steps) {
    if (step.type === 'speaking') {
      const s = (step as SpeakingStep).targetSentence.trim();
      if (s.length >= 8) candidateSentences.push({ text: s, meaningPt: (step as SpeakingStep).translationPt });
    } else if (step.type === 'story') {
      for (const l of (step as StoryStep).lines) {
        if (l.text.trim().length >= 8) candidateSentences.push({ text: l.text.trim(), meaningPt: l.translationPt });
      }
    } else if (step.type === 'reading') {
      for (const s of splitSentences((step as ReadingStep).text)) {
        if (s.length >= 8 && s.length <= 160) candidateSentences.push({ text: s });
      }
    } else if (step.type === 'tip') {
      for (const ex of (step as TipStep).tip.examples ?? []) {
        if (ex.en.trim().length >= 8) candidateSentences.push({ text: ex.en.trim(), meaningPt: ex.pt });
      }
    } else if (step.type === 'writing_free') {
      for (const s of splitSentences((step as WritingFreeStep).modelAnswer)) {
        if (s.length >= 8 && s.length <= 160) candidateSentences.push({ text: s });
      }
    }
  }
  for (const card of unitVocab) {
    if (card.exampleEn.trim().length >= 8) {
      candidateSentences.push({ text: card.exampleEn.trim(), meaningPt: card.examplePt });
    }
  }

  if (candidateSentences.length === 0) return null;
  const source = candidateSentences[0];

  // Gera modelAnswer semanticamente equivalente à MESMA sourceSentence
  let modelAnswer = source.text;
  for (const [re, rep] of PARAPHRASE_SWAPS_BY_LANG[languageCode] ?? []) {
    if (re.test(modelAnswer)) {
      modelAnswer = modelAnswer.replace(re, rep);
      break;
    }
  }
  if (modelAnswer === source.text) {
    const frame = PARAPHRASE_FRAMES_BY_LANG[languageCode] ?? PARAPHRASE_FRAMES_BY_LANG.en;
    modelAnswer = frame(source.text);
  }

  // Extrai palavras-chave reais da PRÓPRIA sourceSentence (sem misturar outra frase nem quebrar \p{M})
  const cleanSource = stripCombiningMarks(source.text).replace(/[〜~]/g, '');
  const rawTokens = isCjk
    ? tokenizeWordBankSentence(cleanSource, languageCode) ?? []
    : cleanSource
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .filter(Boolean);

  const keywordSet = new Set<string>();
  for (const tok of rawTokens) {
    const clean = tok.trim();
    if (!clean) continue;
    if (isCjk) {
      if (CJK_PARTICLES.has(clean)) continue;
      if (languageCode === 'ja' && /^[\u3040-\u309F]$/.test(clean)) continue;
      if (clean.length >= 2 || /[\u4E00-\u9FFF]/.test(clean)) keywordSet.add(clean);
    } else {
      const low = clean.toLowerCase();
      if (clean.length >= 4 && !PARAPHRASE_STOPWORDS.has(low)) {
        keywordSet.add(clean);
      }
    }
    if (keywordSet.size >= 4) break;
  }
  if (keywordSet.size === 0) {
    for (const tok of [...rawTokens].sort((a, b) => b.length - a.length)) {
      const clean = tok.trim();
      if (clean.length >= (isCjk ? 1 : 3)) {
        keywordSet.add(clean);
        if (keywordSet.size >= 3) break;
      }
    }
  }

  const targetMeaning = immersion
    ? topic.titleEn
    : source.meaningPt || topic.titlePt;

  return {
    id: `${topic.id}-paraphrase`,
    type: 'paraphrase',
    promptPt: exImm.paraphrasePrompt,
    sourceSentence: source.text,
    targetMeaning,
    acceptedKeywords: Array.from(keywordSet).slice(0, 5),
    modelAnswer,
    explanation: exImm.paraphraseExplanation(modelAnswer),
    hintTip: exImm.paraphraseHint,
  };
}

export function buildSecondarySpeakingStep(
  topic: Topic,
  unitVocab: VocabCard[],
  steps: LessonStep[],
  languageCode: LanguageCode = 'en',
): SpeakingStep | null {
  const immersion = isImmersionEnabled(languageCode, topic.level);
  const exImm = getExerciseImmersionStrings(languageCode, topic.level);
  const isCjk = languageCode === 'ja' || languageCode === 'zh';
  const existingTargets = new Set(
    steps
      .filter((s) => s.type === 'speaking')
      .map((s) => (s as SpeakingStep).targetSentence.trim().toLowerCase()),
  );

  const candidates: Array<{ sentence: string; translationPt: string; ipa?: string }> = [];
  const addCombinedSentences = (sents: string[]) => {
    for (let i = 0; i < sents.length; i++) {
      const s1 = sents[i].trim();
      if (s1) candidates.push({ sentence: s1, translationPt: '' });
      if (i + 1 < sents.length) {
        const combo = `${s1} ${sents[i + 1].trim()}`.trim();
        candidates.push({ sentence: combo, translationPt: '' });
      }
    }
  };

  for (const step of steps) {
    if (step.type === 'extensive_reading') {
      const paras = (step as { paragraphs?: string[] }).paragraphs ?? [];
      for (const p of paras) addCombinedSentences(splitSentences(p));
    } else if (step.type === 'reading') {
      addCombinedSentences(splitSentences((step as ReadingStep).text));
    } else if (step.type === 'writing_free') {
      addCombinedSentences(splitSentences((step as WritingFreeStep).modelAnswer));
    } else if (step.type === 'story') {
      for (const l of (step as StoryStep).lines) {
        candidates.push({ sentence: l.text.trim(), translationPt: immersion ? '' : (l.translationPt || topic.titlePt) });
      }
    } else if (step.type === 'tip') {
      for (const ex of (step as TipStep).tip.examples ?? []) {
        candidates.push({ sentence: ex.en.trim(), translationPt: immersion ? '' : (ex.pt || topic.titlePt) });
      }
    }
  }
  for (const card of unitVocab) {
    candidates.push({
      sentence: card.exampleEn.trim(),
      translationPt: immersion ? '' : (card.examplePt || card.translation),
      ipa: card.ipa,
    });
  }

  const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
  const picked =
    (topic.level === 'C1'
      ? candidates.find((c) => {
          const s = c.sentence;
          if (!s || existingTargets.has(s.toLowerCase())) return false;
          if (isCjk) return s.length >= 22 && s.length <= 48;
          const wc = wordCount(s);
          return wc >= 22 && wc <= 35;
        })
      : undefined) ??
    candidates.find((c) => {
      const s = c.sentence;
      if (!s || existingTargets.has(s.toLowerCase())) return false;
      return isCjk ? s.length >= 6 : wordCount(s) >= 4;
    });
  if (!picked) return null;

  return {
    id: `${topic.id}-speaking-2`,
    type: 'speaking',
    promptPt: exImm.speaking2Prompt,
    targetSentence: picked.sentence,
    translationPt: immersion ? '' : picked.translationPt,
    ipa: picked.ipa ?? '',
    brPhoneticHint: '',
    focusTip: exImm.speaking2FocusTip,
  };
}

export function applyExerciseMixInjections(
  languageCode: LanguageCode,
  topics: Topic[],
  courseVocab: VocabCard[] = [],
): Topic[] {
  const SAFE_TYPES = new Set([
    'fill_blank',
    'matching',
    'picture_choice',
    'word_bank',
    'spot_error',
    'speaking',
    'paraphrase',
  ]);
  const vocabByTopic = new Map<string, VocabCard[]>();
  for (const card of courseVocab) {
    const list = vocabByTopic.get(card.topicId) ?? [];
    list.push(card);
    vocabByTopic.set(card.topicId, list);
  }

  return topics.map((topic) => {
    if (!isExerciseMixEnabled(languageCode, topic.level as CEFRLevel)) {
      return { ...topic, steps: topic.steps.map((step) => ({ ...step })) };
    }

    const cfg = getExerciseMixConfig(topic.level as CEFRLevel);
    let workingSteps = topic.steps.map((step) => ({ ...step }));

    // 1. Enforça tetos da Matriz §12.1 preservando variedade pedagógica:
    //    - Em A2/B1 com ambos (dictation + story), alterna deterministicamente (1/3 mantém dictation, 2/3 mantém story)
    //      para preservar ditados reais nos 17 idiomas sem exceder max=1; em A1/B2/C1, preserva story.
    let dictCount = workingSteps.filter((s) => s.type === 'dictation').length;
    const storyCount = workingSteps.filter((s) => s.type === 'story').length;
    if (dictCount + storyCount > cfg.dictation_story.max && storyCount > 0) {
      let idHash = 0;
      for (let i = 0; i < topic.id.length; i++) idHash = (idHash * 31 + topic.id.charCodeAt(i)) >>> 0;
      const preferDictation = (topic.level === 'A2' || topic.level === 'B1') && dictCount > 0 && idHash % 3 === 0;
      let toDrop = dictCount + storyCount - cfg.dictation_story.max;
      workingSteps = workingSteps.filter((s) => {
        if (preferDictation && s.type === 'story' && toDrop > 0) {
          toDrop -= 1;
          return false;
        }
        if (!preferDictation && s.type === 'dictation' && toDrop > 0) {
          toDrop -= 1;
          dictCount -= 1;
          return false;
        }
        return true;
      });
    }
    //    - matching: max = 0 em B2/C1
    if (cfg.matching.max === 0) {
      workingSteps = workingSteps.filter((s) => s.type !== 'matching');
    }
    //    - word_bank: max = 0 em C1
    if (cfg.word_bank.max === 0) {
      workingSteps = workingSteps.filter((s) => s.type !== 'word_bank');
    }

    const clonedTopic: Topic = {
      ...topic,
      steps: workingSteps,
    };
    const steps = clonedTopic.steps;
    const counts = new Map<string, number>();
    for (const step of steps) counts.set(step.type, (counts.get(step.type) ?? 0) + 1);

    const unitVocab: VocabCard[] = [];
    const seenCardIds = new Set<string>();
    const vocabIntro = steps.find((s) => s.type === 'vocab_intro') as VocabIntroStep | undefined;
    if (vocabIntro?.cards) {
      for (const c of vocabIntro.cards) {
        if (!seenCardIds.has(c.id)) {
          seenCardIds.add(c.id);
          unitVocab.push({ ...c });
        }
      }
    }
    for (const c of vocabByTopic.get(topic.id) ?? []) {
      if (!seenCardIds.has(c.id)) {
        seenCardIds.add(c.id);
        unitVocab.push({ ...c });
      }
    }

    const visualEnrichedVocab: VocabCard[] = unitVocab.map((card) => ({
      ...card,
      visualConceptId:
        card.visualConceptId ||
        resolveVisualConceptId(card.word, card.translation, card.category),
    }));

    const candidates = injectionCandidates(
      topic.level as CEFRLevel,
      Object.fromEntries([...counts.entries()]) as Record<ExerciseType, number>,
    ).filter((c) => SAFE_TYPES.has(c.type));

    for (const candidate of candidates) {
      if (candidate.deficit <= 0) continue;

      if (candidate.type === 'fill_blank') {
        const excludedWords = new Set<string>();
        for (let k = 0; k < candidate.deficit; k++) {
          const suffix = k === 0 ? '-cohesive-vocab-cloze' : `-cohesive-vocab-cloze-${k + 1}`;
          if (steps.some((s) => s.id === `${topic.id}${suffix}`)) continue;
          const built = buildCohesiveFillBlankStep(clonedTopic, unitVocab, languageCode, excludedWords, suffix);
          if (!built) break;
          const correctWord = built.options[built.correctIndex];
          if (correctWord) excludedWords.add(normalizeWordKey(correctWord));
          const fillIdx = steps.findIndex((s) => s.type === 'fill_blank');
          const matchingIdx = steps.findIndex((s) => s.type === 'matching');
          const readingIdx = steps.findIndex((s) => s.type === 'reading');
          const insertAt =
            fillIdx >= 0 ? fillIdx + 1 :
            matchingIdx >= 0 ? matchingIdx + 1 :
            readingIdx >= 0 ? readingIdx + 1 :
            steps.length;
          steps.splice(insertAt, 0, built);
        }
      } else if (candidate.type === 'matching') {
        if (steps.some((s) => s.type === 'matching')) continue;
        const built = buildMatchingStep(clonedTopic, unitVocab, languageCode);
        if (!built) continue;
        const readingIdx = steps.findIndex((s) => s.type === 'reading');
        const insertAt = readingIdx >= 0 ? readingIdx + 1 : steps.length;
        steps.splice(insertAt, 0, built);
      } else if (candidate.type === 'word_bank') {
        if (steps.some((s) => s.type === 'word_bank')) continue;
        const built = buildWordBankStep(clonedTopic, visualEnrichedVocab, steps, languageCode);
        if (!built) continue;
        const matchingIdx = steps.findIndex((s) => s.type === 'matching');
        const insertAt = matchingIdx >= 0 ? matchingIdx + 1 : steps.length;
        steps.splice(insertAt, 0, built);
      } else if (candidate.type === 'spot_error') {
        if (steps.some((s) => s.type === 'spot_error')) continue;
        const built = buildSpotErrorStep(clonedTopic, visualEnrichedVocab, steps, languageCode);
        if (!built) continue;
        const readingIdx = steps.findIndex((s) => s.type === 'reading');
        const insertAt = readingIdx >= 0 ? readingIdx + 1 : steps.length;
        steps.splice(insertAt, 0, built);
      } else if (candidate.type === 'picture_choice') {
        if (steps.some((s) => s.type === 'picture_choice')) continue;
        const built = buildPictureChoiceStep(
          clonedTopic,
          steps,
          visualEnrichedVocab,
          languageCode,
          courseVocab,
        );
        if (!built) continue;
        const vocabIntroIdx = steps.findIndex((s) => s.type === 'vocab_intro');
        if (vocabIntroIdx >= 0) {
          steps.splice(vocabIntroIdx + 1, 0, built);
        } else {
          const phonicsIdx = steps.findIndex((s) => s.type === 'script_phonics');
          steps.splice(phonicsIdx >= 0 ? phonicsIdx + 1 : 0, 0, built);
        }
      } else if (candidate.type === 'speaking') {
        if (steps.some((s) => s.id === `${topic.id}-speaking-2`)) continue;
        const built = buildSecondarySpeakingStep(clonedTopic, unitVocab, steps, languageCode);
        if (!built) continue;
        const speakIdx = steps.findIndex((s) => s.type === 'speaking');
        const insertAt = speakIdx >= 0 ? speakIdx + 1 : steps.length;
        steps.splice(insertAt, 0, built);
      } else if (candidate.type === 'paraphrase') {
        if (steps.some((s) => s.type === 'paraphrase')) continue;
        const built = buildParaphraseStep(clonedTopic, unitVocab, steps, languageCode);
        if (!built) continue;
        const writeIdx = steps.findIndex((s) => s.type === 'writing_free');
        const insertAt = writeIdx >= 0 ? writeIdx : steps.length;
        steps.splice(insertAt, 0, built);
      }
    }

    return clonedTopic;
  });
}
