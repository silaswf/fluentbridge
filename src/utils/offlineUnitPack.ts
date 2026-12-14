/**
 * @file src/utils/offlineUnitPack.ts
 * @description Download e cache local das próximas unidades e níveis CEFR completos (áudios TTS + ilustrações de conceitos em Cache API, com suporte a Background Fetch e preferência Wi-Fi-only).
 * @exports OFFLINE_PACK_CACHE_NAME, getConceptImageUrl, getCachedOfflineUnits, markUnitsOffline, downloadNextUnitsOffline, downloadCefrLevelOfflinePack, getOfflinePackStats, clearOfflinePackCache, detectNetworkMeteredState, isBackgroundFetchSupported, getWifiOnlyOfflinePref, setWifiOnlyOfflinePref, downloadCefrPackInBackground
 */
import type { CEFRLevel, LanguageCode, Topic, VocabCard } from '../types/learning';
import { getRegionalAccents } from '../data/regionalAccents';
import { fetchNeuralTtsBlob } from './speech';

const OFFLINE_UNITS_KEY = 'fb_offline_units_v1';
const WIFI_ONLY_OFFLINE_KEY = 'fluentbridge_wifi_only_offline_v1';
export const OFFLINE_PACK_CACHE_NAME = 'fb-offline-packs-v1';

export function getConceptImageUrl(
  conceptId?: string,
  explicitUrl?: string,
): string | null {
  if (typeof explicitUrl === 'string' && explicitUrl.trim()) {
    return explicitUrl.trim();
  }
  if (typeof conceptId === 'string' && conceptId.trim()) {
    const clean = conceptId.trim();
    if (
      clean.startsWith('http://') ||
      clean.startsWith('https://') ||
      clean.startsWith('/')
    ) {
      return clean;
    }
    return `/concepts/${encodeURIComponent(clean)}.svg`;
  }
  return null;
}

export function getCachedOfflineUnits(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(OFFLINE_UNITS_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function markUnitsOffline(topicIds: string[]): string[] {
  const merged = Array.from(new Set([...getCachedOfflineUnits(), ...topicIds]));
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(OFFLINE_UNITS_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota errors
    }
  }
  return merged;
}

async function downloadUnitsBatchOffline(
  units: Topic[],
  vocab: VocabCard[],
  dialectCode: string,
  onProgress?: (done: number, total: number, currentTitle: string) => void,
): Promise<{ cachedTopicIds: string[]; audioCount: number; imageCount: number }> {
  const audioItems: Array<{ text: string; topicTitle: string }> = [];
  const seenTexts = new Set<string>();
  const imageItems: Array<{ url: string; topicTitle: string }> = [];
  const seenImages = new Set<string>();

  const pushAudio = (text: string | undefined, topicTitle: string) => {
    const clean = text?.trim();
    if (!clean || seenTexts.has(clean)) return;
    seenTexts.add(clean);
    audioItems.push({ text: clean, topicTitle });
  };

  const pushImage = (url: string | null, topicTitle: string) => {
    if (!url || seenImages.has(url)) return;
    seenImages.add(url);
    imageItems.push({ url, topicTitle });
  };

  for (const unit of units) {
    pushImage(getConceptImageUrl(unit.coverConceptId, unit.coverImageUrl), unit.titlePt);

    const unitVocab = vocab.filter((v) => v.topicId === unit.id).slice(0, 6);
    for (const card of unitVocab) {
      pushAudio(card.word, unit.titlePt);
      pushAudio(card.exampleEn, unit.titlePt);
      pushImage(getConceptImageUrl(card.visualConceptId, card.imageUrl), unit.titlePt);
    }
    for (const step of unit.steps) {
      if (step.type === 'listening') {
        pushAudio(step.audioText, unit.titlePt);
      } else if (step.type === 'speaking') {
        pushAudio(step.targetSentence, unit.titlePt);
      } else if (step.type === 'picture_choice') {
        pushAudio(step.audioText, unit.titlePt);
        for (const opt of step.options) {
          pushImage(getConceptImageUrl(opt.conceptId, opt.imageUrl), unit.titlePt);
        }
      }
    }
  }

  let done = 0;
  let audioCount = 0;
  let imageCount = 0;
  const total = audioItems.length + imageItems.length;
  const concurrency = 2;

  for (let i = 0; i < audioItems.length; i += concurrency) {
    const slice = audioItems.slice(i, i + concurrency);
    await Promise.all(
      slice.map(async (item) => {
        try {
          const blob = await fetchNeuralTtsBlob(item.text, dialectCode);
          if (blob) audioCount += 1;
        } catch {
          // Best-effort offline prefetch
        } finally {
          done += 1;
          onProgress?.(done, total, item.topicTitle);
        }
      }),
    );
  }

  const cacheApi = typeof caches !== 'undefined' ? await caches.open(OFFLINE_PACK_CACHE_NAME).catch(() => null) : null;
  for (let i = 0; i < imageItems.length; i += concurrency) {
    const slice = imageItems.slice(i, i + concurrency);
    await Promise.all(
      slice.map(async (item) => {
        try {
          if (cacheApi && typeof fetch !== 'undefined') {
            const res = await fetch(item.url);
            if (res.ok) {
              await cacheApi.put(item.url, res);
              imageCount += 1;
            }
          }
        } catch {
          // Best-effort concept illustration prefetch
        } finally {
          done += 1;
          onProgress?.(done, total, item.topicTitle);
        }
      }),
    );
  }

  const cachedIds = units.map((u) => u.id);
  markUnitsOffline(cachedIds);
  return { cachedTopicIds: cachedIds, audioCount, imageCount };
}

export async function downloadNextUnitsOffline(
  topics: Topic[],
  vocab: VocabCard[],
  completedTopicIds: string[],
  dialectCode: string,
  count = 3,
  onProgress?: (done: number, total: number, currentTitle: string) => void,
): Promise<{ cachedTopicIds: string[]; audioCount: number; imageCount: number }> {
  const completedSet = new Set(completedTopicIds);
  const nextUnits = topics.filter((t) => !completedSet.has(t.id)).slice(0, count);
  return downloadUnitsBatchOffline(nextUnits, vocab, dialectCode, onProgress);
}

export async function downloadCefrLevelOfflinePack(
  topics: Topic[],
  vocab: VocabCard[],
  level: CEFRLevel,
  dialectCode: string,
  onProgress?: (done: number, total: number, currentTitle: string) => void,
): Promise<{ cachedTopicIds: string[]; audioCount: number; imageCount: number }> {
  const levelUnits = topics.filter((t) => t.level === level);
  return downloadUnitsBatchOffline(levelUnits, vocab, dialectCode, onProgress);
}

export async function getOfflinePackStats(): Promise<{
  cachedUnits: number;
  estimatedKb: number;
}> {
  const cachedUnits = getCachedOfflineUnits().length;
  let cacheBytes = 0;

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(OFFLINE_PACK_CACHE_NAME);
      const keys = await cache.keys();
      for (const req of keys) {
        const res = await cache.match(req);
        if (!res) continue;
        const cl = Number(res.headers.get('Content-Length') || 0);
        if (cl > 0) {
          cacheBytes += cl;
        } else {
          const buf = await res.clone().arrayBuffer().catch(() => null);
          cacheBytes += buf ? buf.byteLength : 8192;
        }
      }
    } catch {
      // Ignore Cache API read errors
    }
  }

  const estimatedKb = Math.round(cacheBytes / 1024) + cachedUnits * 24;
  return { cachedUnits, estimatedKb };
}

export async function clearOfflinePackCache(): Promise<void> {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(OFFLINE_UNITS_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  if (typeof caches !== 'undefined') {
    try {
      await caches.delete(OFFLINE_PACK_CACHE_NAME);
    } catch {
      // Ignore Cache API errors
    }
  }
}

interface NetworkConnectionLike {
  type?: string;
  effectiveType?: string;
  saveData?: boolean;
}

export function detectNetworkMeteredState(): {
  isWifiLikely: boolean;
  effectiveType: string;
  saveData: boolean;
} {
  if (typeof navigator === 'undefined') {
    return { isWifiLikely: true, effectiveType: 'unknown', saveData: false };
  }
  const nav = navigator as Navigator & {
    connection?: NetworkConnectionLike;
    mozConnection?: NetworkConnectionLike;
    webkitConnection?: NetworkConnectionLike;
  };
  const conn = nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
  if (!conn) {
    return { isWifiLikely: true, effectiveType: 'unknown', saveData: false };
  }

  const saveData = Boolean(conn.saveData);
  const effectiveType =
    typeof conn.effectiveType === 'string' && conn.effectiveType.trim()
      ? conn.effectiveType.trim()
      : 'unknown';
  const connType = typeof conn.type === 'string' ? conn.type.toLowerCase() : '';

  let isWifiLikely = true;
  if (saveData) {
    isWifiLikely = false;
  } else if (connType === 'cellular' || connType === 'wimax' || connType === 'none') {
    isWifiLikely = false;
  } else if (connType === 'wifi' || connType === 'ethernet') {
    isWifiLikely = true;
  } else if (
    effectiveType === 'slow-2g' ||
    effectiveType === '2g' ||
    effectiveType === '3g'
  ) {
    isWifiLikely = false;
  }

  return { isWifiLikely, effectiveType, saveData };
}

export function isBackgroundFetchSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'BackgroundFetchManager' in window &&
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator
  );
}

export function getWifiOnlyOfflinePref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(WIFI_ONLY_OFFLINE_KEY);
    if (raw === 'false') return false;
    if (raw === 'true') return true;
    return true;
  } catch {
    return true;
  }
}

export function setWifiOnlyOfflinePref(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WIFI_ONLY_OFFLINE_KEY, String(Boolean(enabled)));
  } catch {
    // Ignore storage quota errors
  }
}

interface BackgroundFetchRegistrationLike {
  id?: string;
}

interface ServiceWorkerRegistrationWithBgFetch extends ServiceWorkerRegistration {
  backgroundFetch?: {
    fetch: (
      id: string,
      requests: string[],
      options?: { title?: string; downloadTotal?: number },
    ) => Promise<BackgroundFetchRegistrationLike>;
  };
}

export async function downloadCefrPackInBackground(options: {
  languageCode: LanguageCode;
  level: CEFRLevel;
  topics: Topic[];
  wifiOnly: boolean;
  dialectCode?: string;
  onProgress?: (p: {
    completed: number;
    total: number;
    mode: 'background-fetch' | 'chunked-queue';
    pausedForCellular?: boolean;
  }) => void;
}): Promise<{
  ok: boolean;
  reason?: 'wifi-required' | 'no-units' | 'error';
  mode?: 'background-fetch' | 'chunked-queue';
  count?: number;
}> {
  const { languageCode, level, topics, wifiOnly, dialectCode, onProgress } = options;
  // AUD-08: preserva o sotaque regional ativo em vez de colapsar para o código base do idioma
  const effectiveDialect =
    dialectCode?.trim() || getRegionalAccents(languageCode)[0]?.code || languageCode;
  const matchingLang = topics.filter(
    (t) => t.level === level && (t.languageCode ?? languageCode) === languageCode,
  );
  const levelTopics =
    matchingLang.length > 0 ? matchingLang : topics.filter((t) => t.level === level);

  if (wifiOnly && !detectNetworkMeteredState().isWifiLikely) {
    onProgress?.({
      completed: 0,
      total: levelTopics.length,
      mode: 'chunked-queue',
      pausedForCellular: true,
    });
    return { ok: false, reason: 'wifi-required' };
  }

  if (isBackgroundFetchSupported()) {
    try {
      const reg = (await navigator.serviceWorker.ready) as ServiceWorkerRegistrationWithBgFetch;
      if (reg?.backgroundFetch && typeof reg.backgroundFetch.fetch === 'function') {
        const assetUrls = Array.from(
          new Set(
            levelTopics
              .map((t) => getConceptImageUrl(t.coverConceptId, t.coverImageUrl))
              .filter((url): url is string => Boolean(url)),
          ),
        );
        const requests = assetUrls.length > 0 ? assetUrls : ['/manifest.webmanifest'];
        const fetchId = `cefr-${languageCode}-${level}-${Date.now()}`;
        await reg.backgroundFetch.fetch(fetchId, requests, {
          title: `FluentBridge ${languageCode.toUpperCase()} ${level}`,
        });
        // AUD-08: pré-aquece os áudios essenciais no sotaque ativo além das ilustrações SVG
        await downloadUnitsBatchOffline(levelTopics.slice(0, 6), [], effectiveDialect);
        markUnitsOffline(levelTopics.map((t) => t.id));
        onProgress?.({
          completed: levelTopics.length,
          total: levelTopics.length,
          mode: 'background-fetch',
        });
        return { ok: true, mode: 'background-fetch', count: levelTopics.length };
      }
    } catch {
      // Fall back to chunked-queue when Background Fetch API rejects or is unavailable
    }
  }

  const batchSize = 3;
  let completed = 0;
  const total = levelTopics.length;

  try {
    for (let i = 0; i < levelTopics.length; i += batchSize) {
      const batch = levelTopics.slice(i, i + batchSize);
      await downloadUnitsBatchOffline(batch, [], effectiveDialect);
      completed += batch.length;
      onProgress?.({
        completed,
        total,
        mode: 'chunked-queue',
      });
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    if (total === 0) {
      onProgress?.({ completed: 0, total: 0, mode: 'chunked-queue' });
    }
    return { ok: true, mode: 'chunked-queue', count: levelTopics.length };
  } catch {
    return { ok: false, reason: 'error' };
  }
}
