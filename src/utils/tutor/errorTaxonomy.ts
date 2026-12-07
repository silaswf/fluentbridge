/**
 * @file src/utils/tutor/errorTaxonomy.ts
 * @description F8.1 — Taxonomia conservadora de erros do Tutor IA: preserva as 10 regras `KNOWN_PITFALLS`, retorna `unknown` na dúvida (sem falsos erros em paráfrases) e proíbe `pronunciation` sem evidência acústica/fonética estruturada.
 * @exports ErrorTag, AcousticEvidence, KnownPitfallRule, KNOWN_PITFALLS, classifyError, getRecurringErrorTags
 */
import type { LanguageCode, MistakeEntry } from '../../types/learning';

export type ErrorTag =
  | 'tense'
  | 'article'
  | 'preposition'
  | 'word_order'
  | 'agreement'
  | 'register'
  | 'vocabulary'
  | 'spelling'
  | 'pronunciation'
  | 'unknown';

export interface AcousticEvidence {
  /** Origem acústica/prosódica validada; transcrição STT isolada não basta para 'pronunciation'. */
  source?: 'acoustic' | 'prosody' | 'stt_only';
  /** Pontuação fonética/acústica normalizada [0..1]. */
  phoneticScore?: number;
  /** Confiança do detector acústico [0..1]. */
  confidence?: number;
  sttTranscript?: string;
}

export interface KnownPitfallRule {
  id: string;
  languages: LanguageCode[];
  errorTag: Exclude<ErrorTag, 'unknown' | 'pronunciation'>;
  pattern: RegExp;
  feedbackPt: string;
  fix: (text: string) => string;
}

/** As 10 regras históricas PT→EN/ES/FR/DE preservadas integralmente como `KNOWN_PITFALLS`. */
export const KNOWN_PITFALLS: KnownPitfallRule[] = [
  {
    id: 'pitfall-en-age',
    languages: ['en'],
    errorTag: 'vocabulary',
    pattern: /\bi have \d+ years\b/i,
    feedbackPt:
      'Dica: Em inglês, idade usa o verbo TO BE ("I am ... years old"), nunca "I have ... years".',
    fix: (t) => t.replace(/\bi have (\d+) years(\s+old)?\b/i, "I'm $1 years old"),
  },
  {
    id: 'pitfall-en-register-want',
    languages: ['en'],
    errorTag: 'register',
    pattern: /\bi want\b/i,
    feedbackPt:
      'Dica de cortesia: em pedidos e atendimentos, troque "I want" por "I\'d like" para soar mais educado.',
    fix: (t) => t.replace(/\bi want\b/i, "I'd like"),
  },
  {
    id: 'pitfall-en-luggages',
    languages: ['en'],
    errorTag: 'agreement',
    pattern: /\bluggages\b/i,
    feedbackPt: 'Atenção: "luggage" é incontável em inglês! Nunca coloque "-s".',
    fix: (t) => t.replace(/\bluggages\b/gi, 'luggage'),
  },
  {
    id: 'pitfall-en-informations',
    languages: ['en'],
    errorTag: 'agreement',
    pattern: /\binformations\b/i,
    feedbackPt: 'Atenção: "information" nunca recebe "-s" em inglês.',
    fix: (t) => t.replace(/\binformations\b/gi, 'information'),
  },
  {
    id: 'pitfall-en-pretend',
    languages: ['en'],
    errorTag: 'vocabulary',
    pattern: /\bpretend to\b/i,
    feedbackPt:
      'Falso cognato! "Pretend" significa fingir. Para "pretender", use "intend to".',
    fix: (t) => t.replace(/\bpretend to\b/gi, 'intend to'),
  },
  {
    id: 'pitfall-en-depends-of',
    languages: ['en'],
    errorTag: 'preposition',
    pattern: /\bdepends of\b/i,
    feedbackPt: 'Preposição: em inglês dizemos "depend ON", não "depend of".',
    fix: (t) => t.replace(/\bdepends of\b/gi, 'depends on'),
  },
  {
    id: 'pitfall-en-agree',
    languages: ['en'],
    errorTag: 'agreement',
    pattern: /\bi'm agree\b|\bi am agree\b/i,
    feedbackPt: '"Agree" é verbo, não adjetivo! Diga apenas "I agree".',
    fix: (t) => t.replace(/\b(i'm|i am) agree\b/gi, 'I agree'),
  },
  {
    id: 'pitfall-es-embarazada',
    languages: ['es'],
    errorTag: 'vocabulary',
    pattern: /\bembarazada\b/i,
    feedbackPt:
      'Falso amigo em espanhol! "Embarazada" significa grávida; para vergonha use "me da vergüenza".',
    fix: (t) => t.replace(/\bestoy embarazada\b/gi, 'me da vergüenza'),
  },
  {
    id: 'pitfall-fr-je-veux',
    languages: ['fr'],
    errorTag: 'register',
    pattern: /\bje veux\b/i,
    feedbackPt:
      'Em francês, "Je veux" soa seco em atendimentos; prefira "Je voudrais..."!',
    fix: (t) => t.replace(/\bje veux\b/gi, 'Je voudrais'),
  },
  {
    id: 'pitfall-de-ich-will',
    languages: ['de'],
    errorTag: 'register',
    pattern: /\bich will\b/i,
    feedbackPt:
      'Em alemão, "Ich will" em pedidos soa abrupto; prefira "Ich möchte..."!',
    fix: (t) => t.replace(/\bich will\b/gi, 'Ich möchte'),
  },
];

const ARTICLE_WORDS_BY_LANG: Partial<Record<LanguageCode, Set<string>>> = {
  en: new Set(['a', 'an', 'the']),
  es: new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas']),
  fr: new Set(['le', 'la', 'les', 'un', 'une', 'des', "l'"]),
  it: new Set(['il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'uno', 'una']),
  de: new Set(['der', 'die', 'das', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines']),
  pt: new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'uns', 'umas']),
  nl: new Set(['de', 'het', 'een']),
  af: new Set(['die', "'n", 'n']),
  sv: new Set(['en', 'ett', 'den', 'det', 'de']),
  nb: new Set(['en', 'ei', 'et', 'den', 'det', 'de']),
  da: new Set(['en', 'et', 'den', 'det', 'de']),
  tr: new Set(['bir']),
  ar: new Set(['ال']),
  he: new Set(['ה']),
};

const PREPOSITION_WORDS_BY_LANG: Partial<Record<LanguageCode, Set<string>>> = {
  en: new Set(['in', 'on', 'at', 'to', 'for', 'from', 'of', 'with', 'by', 'about', 'into', 'onto']),
  es: new Set(['en', 'a', 'de', 'por', 'para', 'con', 'sin', 'sobre', 'entre', 'hacia', 'desde']),
  fr: new Set(['à', 'dans', 'sur', 'avec', 'pour', 'par', 'de', 'en', 'sans', 'chez', 'vers']),
  it: new Set(['in', 'a', 'da', 'di', 'su', 'con', 'per', 'tra', 'fra']),
  de: new Set(['in', 'an', 'auf', 'mit', 'zu', 'bei', 'nach', 'aus', 'von', 'für', 'über', 'unter']),
  pt: new Set(['em', 'de', 'para', 'por', 'com', 'sem', 'sobre', 'entre', 'até', 'desde']),
  nl: new Set(['in', 'op', 'aan', 'bij', 'met', 'voor', 'van', 'naar', 'uit', 'over', 'onder']),
  af: new Set(['in', 'op', 'aan', 'by', 'met', 'vir', 'van', 'na', 'uit', 'oor', 'onder']),
  sv: new Set(['i', 'på', 'till', 'från', 'med', 'för', 'av', 'om', 'vid', 'under']),
  nb: new Set(['i', 'på', 'til', 'fra', 'med', 'for', 'av', 'om', 'ved', 'under']),
  da: new Set(['i', 'på', 'til', 'fra', 'med', 'for', 'af', 'om', 'ved', 'under']),
  tr: new Set(['için', 'ile', 'kadar', 'göre', 'karşı', 'doğru', 'sonra', 'önce']),
  ru: new Set(['в', 'на', 'к', 'с', 'по', 'из', 'от', 'для', 'о', 'об', 'у', 'за', 'под', 'над']),
  ar: new Set(['في', 'على', 'إلى', 'من', 'عن', 'مع', 'بين', 'حتى']),
  he: new Set(['ב', 'ל', 'מ', 'על', 'אל', 'עם', 'בין', 'עד']),
};

function tokenizeForComparison(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[.,!?;:"'()[\]{}]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const tmp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return dp[b.length];
}

function hasValidAcousticPronunciationIssue(evidence?: AcousticEvidence): boolean {
  if (!evidence) return false;
  if (evidence.source !== 'acoustic' && evidence.source !== 'prosody') return false;
  if (typeof evidence.confidence !== 'number' || evidence.confidence < 0.7) return false;
  if (typeof evidence.phoneticScore !== 'number') return false;
  return evidence.phoneticScore < 0.65;
}

/**
 * Classifica erros linguísticos de forma estritamente conservadora.
 * - Paráfrases válidas ou casos ambíguos retornam `['unknown']`.
 * - `'pronunciation'` só é emitido com `AcousticEvidence` estruturada (nunca por texto ou STT isolado).
 */
export function classifyError(
  studentText: string,
  expectedText: string,
  languageCode: LanguageCode,
  acousticEvidence?: AcousticEvidence,
): ErrorTag[] {
  const tags = new Set<ErrorTag>();
  const trimmedStudent = (studentText ?? '').trim();
  const trimmedExpected = (expectedText ?? '').trim();

  if (hasValidAcousticPronunciationIssue(acousticEvidence)) {
    tags.add('pronunciation');
  }

  if (!trimmedStudent) {
    return tags.size > 0 ? Array.from(tags) : ['unknown'];
  }

  for (const rule of KNOWN_PITFALLS) {
    if (rule.languages.includes(languageCode) && rule.pattern.test(trimmedStudent)) {
      tags.add(rule.errorTag);
    }
  }

  // Comparação estrutural conservadora somente quando há frase esperada próxima (evita falsos erros em paráfrases).
  if (trimmedExpected) {
    const sTokens = tokenizeForComparison(trimmedStudent);
    const eTokens = tokenizeForComparison(trimmedExpected);

    if (sTokens.length === eTokens.length && sTokens.length >= 2) {
      const diffs: Array<{ s: string; e: string }> = [];
      for (let i = 0; i < sTokens.length; i += 1) {
        if (sTokens[i] !== eTokens[i]) {
          diffs.push({ s: sTokens[i], e: eTokens[i] });
        }
      }

      // Somente quando a sentença diverge em exatamente 1 palavra (estrutura idêntica no resto)
      const langArticles = ARTICLE_WORDS_BY_LANG[languageCode];
      const langPrepositions = PREPOSITION_WORDS_BY_LANG[languageCode];
      if (diffs.length === 1) {
        const { s, e } = diffs[0];
        if (langArticles?.has(s) && langArticles?.has(e)) {
          tags.add('article');
        } else if (langPrepositions?.has(s) && langPrepositions?.has(e)) {
          tags.add('preposition');
        } else if (s.length >= 4 && e.length >= 4 && levenshtein(s, e) === 1) {
          tags.add('spelling');
        }
      } else if (
        diffs.length === 2 &&
        diffs[0].s === diffs[1].e &&
        diffs[0].e === diffs[1].s
      ) {
        // Troca exata de posição entre duas palavras adjacentes/próximas
        tags.add('word_order');
      }
    }
  }

  return tags.size > 0 ? Array.from(tags) : ['unknown'];
}

/**
 * Agrega reincidência de erros confirmados (ignorando `unknown`) para alimentar o modelo do aluno no prompt.
 * Tolera `mistakeBank` vazio/indefinido sem lançar erro.
 */
export function getRecurringErrorTags(
  mistakeBank: MistakeEntry[] | undefined | null,
  languageCode: LanguageCode,
  minCount = 2,
): Array<{ tag: Exclude<ErrorTag, 'unknown'>; count: number }> {
  if (!Array.isArray(mistakeBank) || mistakeBank.length === 0) return [];
  const counts = new Map<Exclude<ErrorTag, 'unknown'>, number>();

  for (const entry of mistakeBank) {
    if (!entry || entry.languageCode !== languageCode || entry.resolved) continue;
    const tag = entry.errorTag;
    if (!tag || tag === 'unknown') continue;
    counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .filter(([, count]) => count >= minCount)
    .sort((a, b) => b[1] - a[1])
    .map(([tag, count]) => ({ tag, count }));
}
