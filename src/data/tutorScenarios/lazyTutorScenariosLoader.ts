/**
 * @file src/data/tutorScenarios/lazyTutorScenariosLoader.ts
 * @description Loader assíncrono com cache por idioma para cenários do Tutor IA (PERF-NEW-02).
 * @exports loadTutorScenariosByLanguage
 */
import type { AITutorScenario, LanguageCode } from '../../types/learning';

const cache = new Map<LanguageCode, AITutorScenario[]>();
const inFlight = new Map<LanguageCode, Promise<AITutorScenario[]>>();

export async function loadTutorScenariosByLanguage(lang: LanguageCode): Promise<AITutorScenario[]> {
  const hit = cache.get(lang);
  if (hit) return hit;
  const pending = inFlight.get(lang);
  if (pending) return pending;

  const promise = import('../tutorScenarios')
    .then((mod) => {
      const list = mod.AI_TUTOR_SCENARIOS.filter((s) => s.languageCode === lang);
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
