/**
 * @file src/utils/tutor/tutorOfflineDrill.ts
 * @description F9 — Fallback offline honesto do Tutor IA: gera um drill determinístico de 3 tarefas (ordenar frase, completar lacuna e dizer em voz alta) com o vocabulário real da unidade, sem simular diálogo e sem banco de falas canned. Inclui avaliador local, XP proporcional aos acertos e textos de interface nos 17 idiomas.
 * @exports TutorOfflineDrill, TutorOfflineTask, TutorOfflineTaskResult, TutorOfflineEvaluation, OfflineDrillInput, buildOfflineDrill, evaluateOfflineDrillTask, evaluateOfflineDrill, calculateOfflineDrillXp, getOfflineNotice, getOfflineDrillLabels, OFFLINE_DRILL_TASK_COUNT
 */
import type { CEFRLevel, LanguageCode } from '../../types/learning';
import { evaluateSpeaking } from '../curriculum/masteryEngine';

export const OFFLINE_DRILL_TASK_COUNT = 3;

export type TutorOfflineTask =
  | {
      id: string;
      type: 'word_bank';
      instruction: string;
      tokens: string[];
      answer: string;
      targetWord?: string;
    }
  | {
      id: string;
      type: 'gap_fill';
      instruction: string;
      sentence: string;
      blank: string;
      options: string[];
      answer: string;
      explanation: string;
      targetWord?: string;
    }
  | {
      id: string;
      type: 'speak_aloud';
      instruction: string;
      target: string;
      targetWord?: string;
    };

export interface TutorOfflineDrill {
  kind: 'offline';
  languageCode: LanguageCode;
  level: CEFRLevel;
  tasks: TutorOfflineTask[];
  targetWords: string[];
  targetWordsUsed: string[];
  source: 'unit' | 'scenario';
  seed: number;
}

export interface TutorOfflineTaskResult {
  taskId: string;
  correct: boolean;
  score: number;
  threshold?: number;
  expected: string;
}

export interface TutorOfflineEvaluation {
  results: TutorOfflineTaskResult[];
  correct: number;
  total: number;
  percent: number;
  xp: number;
}

export interface OfflineDrillInput {
  languageCode: LanguageCode;
  level: CEFRLevel;
  /** Palavras-alvo da unidade (cards donos). */
  targetWords?: string[];
  /** Frases no idioma-alvo: exemplos de vocabulário da unidade e/ou falas do cenário. */
  sentences?: string[];
  /** Semente determinística (normalmente derivada do id do cenário/unidade). */
  seed?: number;
}

const NOTICE: Record<LanguageCode, { target: string; pt: string }> = {
  en: {
    target: 'I am offline right now. Let us practise with a drill from this unit.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  es: {
    target: 'Ahora estoy sin conexión. Vamos a practicar con un ejercicio de esta unidad.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  fr: {
    target: 'Je suis hors ligne pour le moment. Pratiquons avec un exercice de cette unité.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  it: {
    target: 'Ora sono offline. Facciamo un esercizio di questa unità.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  de: {
    target: 'Ich bin gerade offline. Üben wir mit einer Aufgabe aus dieser Einheit.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  ru: {
    target: 'Сейчас я работаю без подключения. Давайте потренируемся на упражнении из этого урока.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  ja: {
    target: '今はオフラインです。このユニットのドリルで練習しましょう。',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  zh: {
    target: '我现在处于离线状态。我们用本单元的练习来训练吧。',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  ar: {
    target: 'أنا غير متصل الآن. لنتدرّب على تمرين من هذه الوحدة.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  nl: {
    target: 'Ik ben nu offline. Laten we oefenen met een opdracht uit deze unit.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  af: {
    target: 'Ek is tans vanlyn. Kom ons oefen met ’n oefening uit hierdie eenheid.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  sv: {
    target: 'Jag är offline just nu. Vi övar med en övning från den här enheten.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  tr: {
    target: 'Şu anda çevrimdışıyım. Bu ünitenin alıştırmasıyla pratik yapalım.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  he: {
    target: 'אני לא מחובר כרגע. נתרגל עם תרגיל מהיחידה הזו.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  nb: {
    target: 'Jeg er offline akkurat nå. La oss øve med en oppgave fra denne enheten.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  da: {
    target: 'Jeg er offline lige nu. Lad os øve med en opgave fra denne enhed.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
  pt: {
    target: 'Estou em modo offline. Vamos praticar com um drill desta unidade.',
    pt: 'Estou em modo offline. Vamos praticar com um drill da unidade.',
  },
};

const LABELS: Record<
  LanguageCode,
  { wordBank: string; gapFill: string; speakAloud: string; blank: string }
> = {
  en: { wordBank: 'Put the sentence in the correct order.', gapFill: 'Complete the sentence.', speakAloud: 'Say the sentence out loud.', blank: 'the missing word' },
  es: { wordBank: 'Ordena la frase correctamente.', gapFill: 'Completa la frase.', speakAloud: 'Di la frase en voz alta.', blank: 'la palabra que falta' },
  fr: { wordBank: 'Remets la phrase dans le bon ordre.', gapFill: 'Complète la phrase.', speakAloud: 'Dis la phrase à voix haute.', blank: 'le mot manquant' },
  it: { wordBank: 'Metti la frase nell’ordine corretto.', gapFill: 'Completa la frase.', speakAloud: 'Pronuncia la frase ad alta voce.', blank: 'la parola mancante' },
  de: { wordBank: 'Bringe den Satz in die richtige Reihenfolge.', gapFill: 'Ergänze den Satz.', speakAloud: 'Sprich den Satz laut aus.', blank: 'das fehlende Wort' },
  ru: { wordBank: 'Поставьте слова в правильном порядке.', gapFill: 'Дополните предложение.', speakAloud: 'Произнесите предложение вслух.', blank: 'пропущенное слово' },
  ja: { wordBank: '語を正しい順番に並べましょう。', gapFill: '文を完成させましょう。', speakAloud: '文を声に出して言いましょう。', blank: '抜けている語' },
  zh: { wordBank: '把词语排成正确的顺序。', gapFill: '完成句子。', speakAloud: '大声说出这个句子。', blank: '缺少的词' },
  ar: { wordBank: 'رتّب الكلمات بالترتيب الصحيح.', gapFill: 'أكمل الجملة.', speakAloud: 'قل الجملة بصوت عالٍ.', blank: 'الكلمة الناقصة' },
  nl: { wordBank: 'Zet de zin in de juiste volgorde.', gapFill: 'Maak de zin af.', speakAloud: 'Spreek de zin hardop uit.', blank: 'het ontbrekende woord' },
  af: { wordBank: 'Sit die sin in die regte volgorde.', gapFill: 'Voltooi die sin.', speakAloud: 'Sê die sin hardop.', blank: 'die ontbrekende woord' },
  sv: { wordBank: 'Sätt meningen i rätt ordning.', gapFill: 'Fyll i meningen.', speakAloud: 'Säg meningen högt.', blank: 'det saknade ordet' },
  tr: { wordBank: 'Cümleyi doğru sıraya koy.', gapFill: 'Cümleyi tamamla.', speakAloud: 'Cümleyi yüksek sesle söyle.', blank: 'eksik kelime' },
  he: { wordBank: 'סדרו את המילים בסדר הנכון.', gapFill: 'השלימו את המשפט.', speakAloud: 'אמרו את המשפט בקול רם.', blank: 'המילה החסרה' },
  nb: { wordBank: 'Sett setningen i riktig rekkefølge.', gapFill: 'Fullfør setningen.', speakAloud: 'Si setningen høyt.', blank: 'det manglende ordet' },
  da: { wordBank: 'Sæt sætningen i den rigtige rækkefølge.', gapFill: 'Fuldfør sætningen.', speakAloud: 'Sig sætningen højt.', blank: 'det manglende ord' },
  pt: { wordBank: 'Coloque a frase na ordem correta.', gapFill: 'Complete a frase.', speakAloud: 'Diga a frase em voz alta.', blank: 'a palavra que falta' },
};

export function getOfflineNotice(languageCode: LanguageCode): { target: string; pt: string } {
  return NOTICE[languageCode] ?? NOTICE.en;
}

export function getOfflineDrillLabels(languageCode: LanguageCode) {
  return LABELS[languageCode] ?? LABELS.en;
}

/** LCG determinístico (sem `Math.random`) para garantir o mesmo drill por sessão. */
function createRandom(seed: number): () => number {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0591-\u05c7\u064b-\u065f\u0670\u0640]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function isCjk(languageCode: LanguageCode): boolean {
  return languageCode === 'ja' || languageCode === 'zh';
}

/** Tokeniza para o word bank; CJK usa `Intl.Segmenter` quando disponível. */
export function tokenizeDrillSentence(text: string, languageCode: LanguageCode): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (!isCjk(languageCode)) return trimmed.split(/\s+/).filter(Boolean);
  const Segmenter = (Intl as unknown as { Segmenter?: new (locale?: string, options?: { granularity: string }) => { segment: (input: string) => Iterable<{ segment: string }> } }).Segmenter;
  if (typeof Segmenter === 'function') {
    try {
      const locale = languageCode === 'ja' ? 'ja' : 'zh';
      const segmenter = new Segmenter(locale, { granularity: 'word' });
      const parts = [...segmenter.segment(trimmed)]
        .map((part) => part.segment)
        .filter((part) => part.trim().length > 0);
      if (parts.length > 1) return parts;
    } catch {
      // fallback abaixo
    }
  }
  return [...trimmed].filter((char) => !/\s/.test(char));
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Verifica se a palavra ocorre na frase respeitando word boundaries fora de CJK (IA-NEW-05). */
export function containsWord(
  sentence: string,
  word: string,
  languageCode: LanguageCode = 'en',
): boolean {
  const normSentence = normalize(sentence);
  const normWord = normalize(word);
  if (!normWord) return false;
  if (isCjk(languageCode)) return sentence.includes(word);
  return ` ${normSentence} `.includes(` ${normWord} `);
}

interface ScoredSentence {
  sentence: string;
  covered: string[];
  score: number;
}

function rankSentences(
  sentences: string[],
  targetWords: string[],
  languageCode: LanguageCode,
): ScoredSentence[] {
  return sentences
    .map((sentence) => {
      const covered = targetWords.filter((word) =>
        containsWord(sentence, word, languageCode),
      );
      return { sentence, covered, score: covered.length };
    })
    .filter((item) => tokenizeDrillSentence(item.sentence, languageCode).length >= 3)
    .sort((a, b) => b.score - a.score || a.sentence.localeCompare(b.sentence));
}

/** Seleciona frases que maximizam a cobertura das palavras-alvo, sem repetir frase. */
function selectSentences(
  sentences: string[],
  targetWords: string[],
  random: () => number,
  languageCode: LanguageCode,
): string[] {
  const ranked = rankSentences(sentences, targetWords, languageCode);
  const chosen: string[] = [];
  const covered = new Set<string>();
  for (const item of ranked) {
    if (chosen.length >= OFFLINE_DRILL_TASK_COUNT) break;
    const addsNew = item.covered.some((word) => !covered.has(normalize(word)));
    if (addsNew || chosen.length === 0) {
      chosen.push(item.sentence);
      item.covered.forEach((word) => covered.add(normalize(word)));
    }
  }
  if (chosen.length < OFFLINE_DRILL_TASK_COUNT) {
    const remaining = shuffle(
      ranked.filter((item) => !chosen.includes(item.sentence)).map((item) => item.sentence),
      random,
    );
    while (chosen.length < OFFLINE_DRILL_TASK_COUNT && remaining.length > 0) {
      chosen.push(remaining.shift() as string);
    }
  }
  return chosen;
}

function pickTargetWord(
  sentence: string,
  targetWords: string[],
  languageCode: LanguageCode,
): string | undefined {
  const hit = targetWords.find((word) => containsWord(sentence, word, languageCode));
  if (hit) return hit;
  const tokens = tokenizeDrillSentence(sentence, languageCode);
  const longest = [...tokens].sort((a, b) => b.length - a.length)[0];
  return longest;
}

function buildGapFillOptions(
  answer: string,
  sentence: string,
  targetWords: string[],
  random: () => number,
  languageCode: LanguageCode,
): string[] {
  const tokens = tokenizeDrillSentence(sentence, languageCode);
  const pool = [...targetWords, ...tokens]
    .map((word) => word.replace(/[.,!?;:]+$/g, ''))
    .filter((word) => normalize(word) !== normalize(answer) && word.length > 1);
  const unique = [...new Set(pool.map((word) => word.trim()))];
  const distractors = shuffle(unique, random).slice(0, 3);
  return shuffle([answer, ...distractors], random);
}

export function buildOfflineDrill(input: OfflineDrillInput): TutorOfflineDrill {
  const { languageCode, level } = input;
  const labels = getOfflineDrillLabels(languageCode);
  const seed = Math.abs(Math.trunc(input.seed ?? hashSeed(`${languageCode}:${level}:${(input.targetWords ?? []).join('|')}`)));
  const random = createRandom(seed);
  const targetWords = [...new Set((input.targetWords ?? []).map((word) => word.trim()).filter(Boolean))];
  const rawSentences = [...new Set((input.sentences ?? []).map((sentence) => sentence.trim()).filter(Boolean))];
  const chosen = selectSentences(rawSentences, targetWords, random, languageCode);

  const sentences = chosen.length > 0 ? chosen : [labels.speakAloud];
  const tasks: TutorOfflineTask[] = sentences.slice(0, OFFLINE_DRILL_TASK_COUNT).map((sentence, index) => {
    const tokens = tokenizeDrillSentence(sentence, languageCode);
    const targetWord = pickTargetWord(sentence, targetWords, languageCode);
    if (index === 0) {
      return {
        id: 'offline-word-bank',
        type: 'word_bank',
        instruction: labels.wordBank,
        tokens: shuffle(tokens, random),
        answer: tokens.join(isCjk(languageCode) ? '' : ' '),
        targetWord,
      };
    }
    if (index === 1) {
      const answer = targetWord && containsWord(sentence, targetWord, languageCode)
        ? targetWord
        : tokens[Math.max(0, tokens.length - 2)] ?? tokens[0] ?? '';
      const escapedAnswer = escapeRegExp(answer);
      const pattern = isCjk(languageCode)
        ? new RegExp(escapedAnswer, 'iu')
        : new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${escapedAnswer}(?![\\p{L}\\p{M}\\p{N}])`, 'iu');
      const replaced = pattern.test(sentence)
        ? sentence.replace(pattern, '____')
        : sentence.replace(answer, '____');
      return {
        id: 'offline-gap-fill',
        type: 'gap_fill',
        instruction: labels.gapFill,
        sentence: replaced,
        blank: labels.blank,
        options: buildGapFillOptions(answer, sentence, targetWords, random, languageCode),
        answer,
        explanation: sentence,
        targetWord,
      };
    }
    return {
      id: 'offline-speak-aloud',
      type: 'speak_aloud',
      instruction: labels.speakAloud,
      target: sentence,
      targetWord,
    };
  });

  while (tasks.length < OFFLINE_DRILL_TASK_COUNT) {
    tasks.push({
      id: `offline-speak-aloud-${tasks.length}`,
      type: 'speak_aloud',
      instruction: labels.speakAloud,
      target: sentences[0] ?? labels.speakAloud,
      targetWord: targetWords[0],
    });
  }

  const joined = sentences.join(' ');
  const targetWordsUsed = targetWords.filter((word) => containsWord(joined, word));

  return {
    kind: 'offline',
    languageCode,
    level,
    tasks,
    targetWords,
    targetWordsUsed,
    source: input.sentences && input.sentences.length > 0 ? 'unit' : 'scenario',
    seed,
  };
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hashSeed(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0 || 1;
}

export function evaluateOfflineDrillTask(
  task: TutorOfflineTask,
  response: string,
  level: CEFRLevel,
): TutorOfflineTaskResult {
  const clean = (response ?? '').trim();
  if (task.type === 'word_bank') {
    const expected = normalize(task.answer);
    const actual = normalize(clean);
    const correct = expected.length > 0 && expected === actual;
    return { taskId: task.id, correct, score: correct ? 1 : 0, expected: task.answer };
  }
  if (task.type === 'gap_fill') {
    const correct = normalize(clean) === normalize(task.answer);
    return { taskId: task.id, correct, score: correct ? 1 : 0, expected: task.answer };
  }
  const evaluation = evaluateSpeaking(clean, task.target, level, true);
  return {
    taskId: task.id,
    correct: evaluation.correct,
    score: evaluation.score,
    threshold: evaluation.threshold,
    expected: task.target,
  };
}

export function calculateOfflineDrillXp(correct: number, total: number): number {
  if (total <= 0 || correct <= 0) return 0;
  const ratio = Math.min(1, correct / total);
  return Math.max(5, Math.round(25 * ratio));
}

export function evaluateOfflineDrill(
  drill: TutorOfflineDrill,
  responses: Record<string, string>,
): TutorOfflineEvaluation {
  const results = drill.tasks.map((task) =>
    evaluateOfflineDrillTask(task, responses[task.id] ?? '', drill.level),
  );
  const correct = results.filter((result) => result.correct).length;
  const total = results.length;
  return {
    results,
    correct,
    total,
    percent: total > 0 ? Math.round((correct / total) * 100) : 0,
    xp: calculateOfflineDrillXp(correct, total),
  };
}
