/**
 * @file src/utils/curriculum/writingValidation.ts
 * @description Validação real de escrita livre (`writing_free`) calibrada por nível CEFR, com suporte CJK, proteção anti-repetição/gibberish e checagem de checklist sem critérios degenerados (CUR-NEW-04).
 * @exports CEFR_WRITING_MIN_WORDS, countWritingUnits, getEffectiveWritingMinWords, evaluateFreeWritingSubmission, FreeWritingEvaluation
 */
import type { CEFRLevel, LanguageCode, WritingFreeStep } from '../../types/learning';

export const CEFR_WRITING_MIN_WORDS: Record<CEFRLevel, number> = {
  A1: 6,
  A2: 10,
  B1: 18,
  B2: 28,
  C1: 40,
};

export interface FreeWritingEvaluation {
  valid: boolean;
  wordCount: number;
  minWords: number;
  matchedCriteria: string[];
  missingCriteria: string[];
  feedbackPt: string;
}

function isCjkLanguage(lang?: LanguageCode): boolean {
  return lang === 'ja' || lang === 'zh';
}

export function countWritingUnits(text: string, languageCode?: LanguageCode): number {
  const clean = text.trim();
  if (!clean) return 0;
  if (isCjkLanguage(languageCode)) {
    const chars = clean.replace(/[\s\p{P}\p{S}]/gu, '');
    return chars.length;
  }
  const tokens = clean
    .split(/\s+/)
    .map((tok) => tok.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, ''))
    .filter((tok) => /[\p{L}\p{N}]/u.test(tok));
  return tokens.length;
}

export function getEffectiveWritingMinWords(
  step: Pick<WritingFreeStep, 'minWords'>,
  level: CEFRLevel,
  languageCode?: LanguageCode,
): number {
  const floor = CEFR_WRITING_MIN_WORDS[level] ?? 6;
  const baseMin = Math.max(Number(step.minWords) || 0, floor);
  if (isCjkLanguage(languageCode)) {
    return Math.max(10, Math.round(baseMin * 1.2));
  }
  return baseMin;
}

export function evaluateFreeWritingSubmission(params: {
  text: string;
  step: Pick<WritingFreeStep, 'minWords' | 'checklist'>;
  level: CEFRLevel;
  languageCode?: LanguageCode;
}): FreeWritingEvaluation {
  const { text, step, level, languageCode } = params;
  const trimmed = text.trim();
  const minWords = getEffectiveWritingMinWords(step, level, languageCode);
  const wordCount = countWritingUnits(trimmed, languageCode);

  if (wordCount < minWords) {
    return {
      valid: false,
      wordCount,
      minWords,
      matchedCriteria: [],
      missingCriteria: [`Mínimo de ${minWords} ${isCjkLanguage(languageCode) ? 'caracteres' : 'palavras'} para o nível ${level}`],
      feedbackPt: `Escreva pelo menos ${minWords} ${isCjkLanguage(languageCode) ? 'caracteres' : 'palavras'} para concluir esta prática de nível ${level} (atual: ${wordCount}).`,
    };
  }

  // Proteção anti-repetição / anti-gibberish
  if (!isCjkLanguage(languageCode)) {
    const tokens = trimmed
      .toLowerCase()
      .split(/\s+/)
      .map((tok) => tok.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, ''))
      .filter((tok) => /[\p{L}\p{N}]/u.test(tok));
    const uniqueCount = new Set(tokens).size;
    if (tokens.length >= 6 && uniqueCount / tokens.length < 0.45) {
      return {
        valid: false,
        wordCount,
        minWords,
        matchedCriteria: [],
        missingCriteria: ['Variedade lexical insuficiente (evite repetir as mesmas palavras)'],
        feedbackPt:
          'Seu texto repetiu muitas palavras idênticas. Reescreva com frases variadas e conteúdo real do tema.',
      };
    }
    const singleCharRatio = tokens.filter((t) => t.length === 1).length / Math.max(1, tokens.length);
    if (tokens.length >= 5 && singleCharRatio > 0.65) {
      return {
        valid: false,
        wordCount,
        minWords,
        matchedCriteria: [],
        missingCriteria: ['Construa palavras e frases completas'],
        feedbackPt:
          'Use palavras completas e coerentes em vez de caracteres isolados para concluir esta etapa.',
      };
    }
  } else {
    const chars = Array.from(trimmed.replace(/[\s\p{P}\p{S}]/gu, ''));
    const uniqueChars = new Set(chars).size;
    if (chars.length >= 10 && uniqueChars < 4) {
      return {
        valid: false,
        wordCount,
        minWords,
        matchedCriteria: [],
        missingCriteria: ['Variedade de caracteres insuficiente'],
        feedbackPt:
          'Reescreva usando uma frase completa e variada antes de concluir.',
      };
    }
  }

  // AUD-P1-20: rejeita texto exclusivamente em alfabeto latino para idiomas de script não-latino
  const requiredScriptRe: Partial<Record<LanguageCode, RegExp>> = {
    ja: /[\u3040-\u30ff\u4e00-\u9fff]/,
    zh: /[\u4e00-\u9fff]/,
    ar: /[\u0600-\u06ff]/,
    he: /[\u0590-\u05ff]/,
    ru: /[\u0400-\u04ff]/,
  };
  const scriptRe = languageCode ? requiredScriptRe[languageCode] : undefined;
  if (scriptRe && !scriptRe.test(trimmed)) {
    return {
      valid: false,
      wordCount,
      minWords,
      matchedCriteria: [],
      missingCriteria: ['Escreva no sistema de escrita do idioma estudado'],
      feedbackPt: 'Sua resposta precisa ser escrita no alfabeto/sistema de escrita do idioma desta lição.',
    };
  }

  // Ignora critérios degenerados (ex.: keywords contendo apenas espaços ' ')
  const lowered = trimmed.toLowerCase();
  const realChecklist = (step.checklist ?? []).filter((item) =>
    (item.keywords ?? []).some((kw) => kw.trim().length > 0),
  );
  const matchedCriteria: string[] = [];
  const missingCriteria: string[] = [];

  for (const item of realChecklist) {
    const validKeywords = (item.keywords ?? [])
      .map((kw) => kw.trim().toLowerCase())
      .filter(Boolean);
    if (validKeywords.some((kw) => lowered.includes(kw))) {
      matchedCriteria.push(item.label);
    } else {
      missingCriteria.push(item.label);
    }
  }

  return {
    valid: true,
    wordCount,
    minWords,
    matchedCriteria,
    missingCriteria,
    feedbackPt:
      missingCriteria.length > 0
        ? `Bom rascunho (${wordCount} ${isCjkLanguage(languageCode) ? 'caracteres' : 'palavras'})! Tente incluir também: ${missingCriteria.join(', ')}.`
        : `Excelente produção escrita (${wordCount} ${isCjkLanguage(languageCode) ? 'caracteres' : 'palavras'}) para o nível ${level}!`,
  };
}
