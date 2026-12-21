/**
 * @file src/data/specializedTracks/lazyTracksLoader.ts
 * @description Loader assíncrono com cache e deduplicação por idioma para Trilhas Especializadas (PERF-NEW-02).
 * @exports loadSpecializedTrackTopics, loadSpecializedTrackVocab
 */
import type { LanguageCode, Topic, VocabCard } from '../../types/learning';

const topicsCache = new Map<LanguageCode, Topic[]>();
const vocabCache = new Map<LanguageCode, VocabCard[]>();

export async function loadSpecializedTrackTopics(lang: LanguageCode): Promise<Topic[]> {
  const hit = topicsCache.get(lang);
  if (hit) return hit;
  const mod = await import('../specializedTracks');
  const list = mod.getSpecializedTrackTopics(lang);
  topicsCache.set(lang, list);
  return list;
}

export async function loadSpecializedTrackVocab(lang: LanguageCode): Promise<VocabCard[]> {
  const hit = vocabCache.get(lang);
  if (hit) return hit;
  const mod = await import('../specializedTracks');
  const list = mod.getSpecializedTrackVocab(lang);
  vocabCache.set(lang, list);
  return list;
}
