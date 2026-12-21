/**
 * @file src/data/grammar/lazyGrammarLoader.ts
 * @description Loader assíncrono com cache e deduplicação in-flight para guias gramaticais por idioma (PERF-NEW-02).
 * @exports loadGrammarGuideByLanguage
 */
import type { LanguageCode } from '../../types/learning';
import type { GrammarReferenceEntry } from '../grammarGuide';

const cache = new Map<LanguageCode, GrammarReferenceEntry[]>();
const inFlight = new Map<LanguageCode, Promise<GrammarReferenceEntry[]>>();

export async function loadGrammarGuideByLanguage(
  lang: LanguageCode,
): Promise<GrammarReferenceEntry[]> {
  const hit = cache.get(lang);
  if (hit) return hit;
  const pending = inFlight.get(lang);
  if (pending) return pending;

  const promise = import('../grammarGuide')
    .then((mod) => {
      const entries = mod.getGrammarGuideByLanguage(lang);
      cache.set(lang, entries);
      inFlight.delete(lang);
      return entries;
    })
    .catch((err) => {
      inFlight.delete(lang);
      throw err;
    });
  inFlight.set(lang, promise);
  return promise;
}
