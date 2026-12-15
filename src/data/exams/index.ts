/**
 * @file src/data/exams/index.ts
 * @description Registro central agregando todos os 100 simulados oficiais enriquecidos nos 17 idiomas.
 * @exports ALL_MOCK_EXAMS, getExamsByLanguage
 */
import type { MockExam } from '../../types/exams';
import type { LanguageCode } from '../../types/learning';
import { CELPIP_MOCK_EXAMS } from './examsCelpip';
import { DET_MOCK_EXAMS } from './examsDet';
import { ENGLISH_MOCK_EXAMS } from './examsEnglish';
import { enrichMockExams, rebalanceMockExamAnswers } from './examEnrichment';
import { GERMANIC_MOCK_EXAMS } from './examsGermanic';
import { EXAMS_NORDIC_SEMITIC } from './examsNordicSemitic';
import { ROMANCE_MOCK_EXAMS } from './examsRomance';
import { SCRIPTS_MOCK_EXAMS } from './examsScripts';
import { EXAMS_PORTUGUESE } from './examsPortuguese';

export const ALL_MOCK_EXAMS: MockExam[] = [
  ...enrichMockExams(ENGLISH_MOCK_EXAMS),
  // C8.1 (CUR-03): CELPIP não tem enriquecimento por sementes, mas recebe o mesmo rebalanceamento de gabarito.
  ...rebalanceMockExamAnswers(CELPIP_MOCK_EXAMS),
  ...enrichMockExams(DET_MOCK_EXAMS),
  ...enrichMockExams(ROMANCE_MOCK_EXAMS),
  ...enrichMockExams(GERMANIC_MOCK_EXAMS),
  ...enrichMockExams(SCRIPTS_MOCK_EXAMS),
  ...enrichMockExams(EXAMS_NORDIC_SEMITIC),
  ...enrichMockExams(EXAMS_PORTUGUESE),
];

export function getExamsByLanguage(languageCode: LanguageCode): MockExam[] {
  return ALL_MOCK_EXAMS.filter((e) => e.languageCode === languageCode);
}
