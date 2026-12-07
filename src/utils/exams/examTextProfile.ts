/**
 * @file src/utils/exams/examTextProfile.ts
 * @description E2 — Perfil de texto dos Simulados: mede cada passagem de leitura contra o `TEXT_PROFILE` do CEFR do exame (B1 150–250, B2 280–400, C1 450–650 palavras), sinaliza exames com conteúdo abaixo do perfil (`pending`) e fornece o rótulo honesto "conteúdo em expansão" exibido na UI. Nenhum texto é simulado ou concatenado para atingir a contagem.
 * @exports ExamPassageProfile, ExamTextProfile, getExamTextProfile, getExamTextProfileLabel
 */
import type { MockExam } from '../../types/exams';
import type { CEFRLevel } from '../../types/learning';
import { countWords } from '../curriculum/text';
import { TEXT_PROFILE } from '../curriculum/textProfile';
import type { UiLocale } from '../i18n';

export interface ExamPassageProfile {
  title: string;
  words: number;
  ok: boolean;
  belowMin: boolean;
  aboveMax: boolean;
}

export interface ExamTextProfile {
  level: CEFRLevel;
  range: { min: number; max: number };
  passages: ExamPassageProfile[];
  pending: boolean;
  pendingPassages: number;
  totalWords: number;
  /** Palavras autorais que ainda faltam para a menor passagem atingir o perfil. */
  wordsNeeded: number;
}

const PROFILE_LABELS: Record<UiLocale, string> = {
  pt: 'Conteúdo em expansão',
  en: 'Content in expansion',
  es: 'Contenido en expansión',
};

const PROFILE_HINTS: Record<UiLocale, string> = {
  pt: 'A passagem de leitura ainda está abaixo do perfil de palavras do nível e será ampliada por ondas autorais.',
  en: 'The reading passage is still below the word profile for this level and will be expanded in authored waves.',
  es: 'El texto de lectura aún está por debajo del perfil de palabras del nivel y se ampliará en oleadas de autoría.',
};

/** Deduplica passagens repetidas entre questões do mesmo exame. */
function uniquePassages(exam: MockExam): Array<{ title: string; text: string }> {
  const seen = new Map<string, { title: string; text: string }>();
  for (const question of exam.questions) {
    if (!question.passageText) continue;
    const key = `${question.passageTitle ?? ''}::${question.passageText}`;
    if (!seen.has(key)) {
      seen.set(key, { title: question.passageTitle ?? '', text: question.passageText });
    }
  }
  return [...seen.values()];
}

export function getExamTextProfile(exam: MockExam): ExamTextProfile {
  const level = exam.targetCefr;
  const range = (TEXT_PROFILE[level] ?? TEXT_PROFILE.B1).reading;
  const passages = uniquePassages(exam).map((passage) => {
    const words = countWords(passage.text);
    return {
      title: passage.title,
      words,
      ok: words >= range.min && words <= range.max,
      belowMin: words < range.min,
      aboveMax: words > range.max,
    };
  });
  const pendingPassages = passages.filter((passage) => passage.belowMin).length;
  return {
    level,
    range,
    passages,
    pending: passages.length === 0 || pendingPassages > 0,
    pendingPassages,
    totalWords: passages.reduce((total, passage) => total + passage.words, 0),
    wordsNeeded: passages.reduce(
      (total, passage) => total + (passage.belowMin ? range.min - passage.words : 0),
      0,
    ),
  };
}

export function getExamTextProfileLabel(locale: UiLocale): string {
  return PROFILE_LABELS[locale] ?? PROFILE_LABELS.pt;
}

export function getExamTextProfileHint(locale: UiLocale): string {
  return PROFILE_HINTS[locale] ?? PROFILE_HINTS.pt;
}
