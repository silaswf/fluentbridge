/**
 * @file src/utils/searchWorkerClient.ts
 * @description Motor de busca e indexação com normalização NFD e cliente Web Worker lazy com fallback síncrono automático para ambientes sem Worker.
 * @exports SearchableTopicItem, SearchVocabFilter, SearchVocabSort, SearchVocabOptions, SearchWorkerRequest, SearchWorkerResponse, normalizeSearchText, searchTopicsSync, searchVocabCardsSync, searchTopicsAsync, searchVocabCardsAsync
 */
import type { CEFRLevel, VocabCard } from '../types/learning';

export interface SearchableTopicItem {
  id: string;
  titlePt: string;
  titleEn?: string;
  subtitle?: string;
  level?: CEFRLevel;
  vocabWords?: string[];
}

export type SearchVocabFilter = 'all' | 'due' | 'mastered' | 'weak';
export type SearchVocabSort = 'due' | 'alpha' | 'strength';

export interface SearchVocabOptions {
  query?: string;
  filter?: SearchVocabFilter;
  sortBy?: SearchVocabSort;
}

export type SearchWorkerRequest =
  | {
      requestId: string;
      type: 'search_topics';
      payload: {
        items: SearchableTopicItem[];
        query: string;
        limit?: number;
      };
    }
  | {
      requestId: string;
      type: 'search_vocab';
      payload: {
        cards: VocabCard[];
        options: SearchVocabOptions;
        nowMs?: number;
      };
    };

export interface SearchWorkerResponse {
  requestId: string;
  ids: string[];
}

/**
 * Normaliza texto para busca insensível a acentos e caixa (NFD + remoção de diacríticos + lowercase).
 */
export function normalizeSearchText(input: string): string {
  return (input || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Busca e ranqueia tópicos de forma síncrona por correspondência exata, prefixo, título, subtítulo e vocabulário.
 */
export function searchTopicsSync(
  items: SearchableTopicItem[],
  query: string,
  limit?: number,
): string[] {
  const normQuery = normalizeSearchText(query);
  const maxItems =
    typeof limit === 'number' && limit > 0 ? Math.floor(limit) : items.length;

  if (!normQuery) {
    return items.slice(0, maxItems).map((item) => item.id);
  }

  const tokens = normQuery.split(/\s+/).filter(Boolean);
  const scored: Array<{ id: string; score: number; index: number }> = [];

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    const titlePt = normalizeSearchText(item.titlePt);
    const titleEn = normalizeSearchText(item.titleEn || '');
    const subtitle = normalizeSearchText(item.subtitle || '');
    const vocabText = normalizeSearchText((item.vocabWords || []).join(' '));
    const combined = `${titlePt} ${titleEn} ${subtitle} ${vocabText}`;

    let score = 0;
    if (titlePt === normQuery || titleEn === normQuery) {
      score += 120;
    } else if (titlePt.startsWith(normQuery) || titleEn.startsWith(normQuery)) {
      score += 85;
    } else if (titlePt.includes(normQuery) || titleEn.includes(normQuery)) {
      score += 60;
    }

    if (subtitle.includes(normQuery)) {
      score += 35;
    }
    if (vocabText.includes(normQuery)) {
      score += 25;
    }

    if (
      score === 0 &&
      tokens.length > 1 &&
      tokens.every((token) => combined.includes(token))
    ) {
      score += 20;
    }

    if (score > 0) {
      scored.push({ id: item.id, score, index: i });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, maxItems).map((entry) => entry.id);
}

const STRENGTH_ORDER: Record<VocabCard['strength'], number> = {
  weak: 0,
  medium: 1,
  mastered: 2,
};

/**
 * Filtra, busca e ordena cartões de vocabulário de forma síncrona.
 */
export function searchVocabCardsSync(
  cards: VocabCard[],
  options: SearchVocabOptions = {},
  nowMs = Date.now(),
): string[] {
  const filter = options.filter ?? 'all';
  const sortBy = options.sortBy ?? 'due';
  const normQuery = normalizeSearchText(options.query || '');

  const filtered = cards.filter((card) => {
    if (filter === 'mastered' && card.strength !== 'mastered') return false;
    if (filter === 'weak' && card.strength !== 'weak') return false;
    if (filter === 'due') {
      if (card.nextReviewAt) {
        const dueMs = Date.parse(card.nextReviewAt);
        if (Number.isFinite(dueMs) && dueMs > nowMs) return false;
      }
    }

    if (!normQuery) return true;

    const haystack = normalizeSearchText(
      `${card.word} ${card.translation} ${card.exampleEn} ${card.examplePt} ${card.category}`,
    );
    return haystack.includes(normQuery);
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'alpha') {
      return a.word.localeCompare(b.word);
    }
    if (sortBy === 'strength') {
      return (
        (STRENGTH_ORDER[a.strength] ?? 1) - (STRENGTH_ORDER[b.strength] ?? 1)
      );
    }
    const aDue = a.nextReviewAt ? Date.parse(a.nextReviewAt) : 0;
    const bDue = b.nextReviewAt ? Date.parse(b.nextReviewAt) : 0;
    const safeA = Number.isFinite(aDue) ? aDue : 0;
    const safeB = Number.isFinite(bDue) ? bDue : 0;
    return safeA - safeB;
  });

  return sorted.map((c) => c.id);
}

let workerInstance: Worker | null = null;
let workerFailed = false;
let requestSeq = 0;
const pendingRequests = new Map<string, (ids: string[]) => void>();

function getOrCreateWorker(): Worker | null {
  if (workerFailed || typeof Worker === 'undefined') return null;
  if (workerInstance) return workerInstance;

  try {
    const worker = new Worker(
      new URL('../workers/searchIndex.worker.ts', import.meta.url),
      { type: 'module' },
    );
    worker.onmessage = (event: MessageEvent<SearchWorkerResponse>) => {
      const data = event.data;
      if (!data?.requestId) return;
      const resolver = pendingRequests.get(data.requestId);
      if (resolver) {
        pendingRequests.delete(data.requestId);
        resolver(Array.isArray(data.ids) ? data.ids : []);
      }
    };
    worker.onerror = () => {
      workerFailed = true;
      workerInstance = null;
      for (const [, resolver] of pendingRequests) {
        resolver([]);
      }
      pendingRequests.clear();
    };
    workerInstance = worker;
    return workerInstance;
  } catch {
    workerFailed = true;
    return null;
  }
}

function nextRequestId(): string {
  requestSeq += 1;
  return `search-${requestSeq}`;
}

/**
 * Executa busca de tópicos no Web Worker quando disponível, com fallback síncrono transparente.
 */
export async function searchTopicsAsync(
  items: SearchableTopicItem[],
  query: string,
  limit?: number,
): Promise<string[]> {
  const worker = getOrCreateWorker();
  if (!worker) {
    return searchTopicsSync(items, query, limit);
  }

  const requestId = nextRequestId();
  return new Promise<string[]>((resolve) => {
    pendingRequests.set(requestId, resolve);
    try {
      const req: SearchWorkerRequest = {
        requestId,
        type: 'search_topics',
        payload: { items, query, limit },
      };
      worker.postMessage(req);
    } catch {
      pendingRequests.delete(requestId);
      resolve(searchTopicsSync(items, query, limit));
    }
  });
}

/**
 * Executa busca e ordenação de vocabulário no Web Worker quando disponível, com fallback síncrono transparente.
 */
export async function searchVocabCardsAsync(
  cards: VocabCard[],
  options: SearchVocabOptions = {},
  nowMs = Date.now(),
): Promise<string[]> {
  const worker = getOrCreateWorker();
  if (!worker) {
    return searchVocabCardsSync(cards, options, nowMs);
  }

  const requestId = nextRequestId();
  return new Promise<string[]>((resolve) => {
    pendingRequests.set(requestId, resolve);
    try {
      const req: SearchWorkerRequest = {
        requestId,
        type: 'search_vocab',
        payload: { cards, options, nowMs },
      };
      worker.postMessage(req);
    } catch {
      pendingRequests.delete(requestId);
      resolve(searchVocabCardsSync(cards, options, nowMs));
    }
  });
}
