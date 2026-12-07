/**
 * @file src/data/gradedReaders.ts
 * @description Catálogo de Leitores Graduados (85 capítulos CEFR A1–C1 com perguntas de compreensão) para todos os 17 idiomas.
 * @exports ReaderSentence, ReaderGlossaryWord, ReaderComprehensionQuestion, GradedChapter, GradedReaderBook, GRADED_READERS, getGradedReaderByLanguage
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';
import { GRADED_READERS_GROUP_1 } from './gradedReaders/readersGroup1';
import { GRADED_READERS_GROUP_2 } from './gradedReaders/readersGroup2';
import { GRADED_READERS_GROUP_3 } from './gradedReaders/readersGroup3';

export interface ReaderSentence {
  target: string;
  pt: string;
}

export interface ReaderGlossaryWord {
  word: string;
  translation: string;
  ipa: string;
}

export interface ReaderComprehensionQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GradedChapter {
  id: string;
  chapterNumber: number;
  level: CEFRLevel;
  titleTarget: string;
  titlePt: string;
  sentences: ReaderSentence[];
  glossary: ReaderGlossaryWord[];
  questions?: ReaderComprehensionQuestion[];
}

export interface GradedReaderBook {
  id: string;
  languageCode: LanguageCode;
  seriesTitle: string;
  subtitlePt: string;
  chapters: GradedChapter[];
}

export const GRADED_READERS: GradedReaderBook[] = [
  ...GRADED_READERS_GROUP_1,
  ...GRADED_READERS_GROUP_2,
  ...GRADED_READERS_GROUP_3,
];

export function getGradedReaderByLanguage(
  languageCode: LanguageCode,
): GradedReaderBook | undefined {
  return (
    GRADED_READERS.find((b) => b.languageCode === languageCode) ??
    GRADED_READERS[0]
  );
}
