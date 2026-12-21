/**
 * @file src/data/exams/lazyExamsLoader.ts
 * @description Loader assíncrono e cacheado por idioma para simulados oficiais (PERF-NEW-02), evitando carregar os 100 exames de todos os 17 idiomas ao abrir MockExamHub.
 * @exports loadExamsByLanguage, clearLazyExamsCache
 */
import type { MockExam } from '../../types/exams';
import type { LanguageCode } from '../../types/learning';

const cache = new Map<LanguageCode, MockExam[]>();
const inFlight = new Map<LanguageCode, Promise<MockExam[]>>();

async function loadGroupForLanguage(lang: LanguageCode): Promise<MockExam[]> {
  const { enrichMockExams, rebalanceMockExamAnswers } = await import('./examEnrichment');
  if (lang === 'en') {
    const [en, celpip, det] = await Promise.all([
      import('./examsEnglish'),
      import('./examsCelpip'),
      import('./examsDet'),
    ]);
    return [
      ...enrichMockExams(en.ENGLISH_MOCK_EXAMS),
      ...rebalanceMockExamAnswers(celpip.CELPIP_MOCK_EXAMS),
      ...enrichMockExams(det.DET_MOCK_EXAMS),
    ];
  }
  if (lang === 'es' || lang === 'fr' || lang === 'it') {
    const mod = await import('./examsRomance');
    return enrichMockExams(mod.ROMANCE_MOCK_EXAMS).filter((e) => e.languageCode === lang);
  }
  if (lang === 'de' || lang === 'nl' || lang === 'af' || lang === 'sv') {
    const mod = await import('./examsGermanic');
    return enrichMockExams(mod.GERMANIC_MOCK_EXAMS).filter((e) => e.languageCode === lang);
  }
  if (lang === 'ru' || lang === 'ja' || lang === 'zh' || lang === 'ar') {
    const mod = await import('./examsScripts');
    return enrichMockExams(mod.SCRIPTS_MOCK_EXAMS).filter((e) => e.languageCode === lang);
  }
  if (lang === 'tr' || lang === 'he' || lang === 'nb' || lang === 'da') {
    const mod = await import('./examsNordicSemitic');
    return enrichMockExams(mod.EXAMS_NORDIC_SEMITIC).filter((e) => e.languageCode === lang);
  }
  if (lang === 'pt') {
    const mod = await import('./examsPortuguese');
    return enrichMockExams(mod.EXAMS_PORTUGUESE).filter((e) => e.languageCode === lang);
  }
  return [];
}

export async function loadExamsByLanguage(lang: LanguageCode): Promise<MockExam[]> {
  const hit = cache.get(lang);
  if (hit) return hit;
  const pending = inFlight.get(lang);
  if (pending) return pending;

  const promise = loadGroupForLanguage(lang)
    .then((list) => {
      cache.set(lang, list);
      inFlight.delete(lang);
      return list;
    })
    .catch((err) => {
      inFlight.delete(lang);
      throw err;
    });
  inFlight.set(lang, promise);
  return promise;
}

export function clearLazyExamsCache(): void {
  cache.clear();
  inFlight.clear();
}
