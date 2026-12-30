/**
 * @file src/utils/offlineOutbox.ts
 * @description Fila offline persistente (outbox) para lições, revisões SM-2 e checkpoints, com compactação de redundâncias e resolução de conflitos.
 * @exports OutboxKind, OutboxItem, OfflineOutboxItem, listOutboxItems, getPendingOutboxCount, enqueueOfflineMutation, clearOfflineOutbox, flushOfflineOutbox, flushProgressOutbox, compactOfflineOutbox, OfflineSyncConflict, detectOfflineSyncConflicts, resolveOfflineConflict
 */
import type { LanguageCode, UserProfile, VocabCard } from '../types/learning';
import { mergeCheckpointResults } from './curriculum/checkpointEngine';

export type OutboxKind =
  | 'lesson_complete'
  | 'srs_review'
  | 'checkpoint'
  | 'telemetry';

export interface OutboxItem {
  id: string;
  kind: OutboxKind;
  userId?: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export type OfflineOutboxItem = OutboxItem;

const OUTBOX_STORAGE_KEY = 'fb_offline_outbox_v1';
const DB_NAME = 'fluentbridge_outbox_db';
const STORE_NAME = 'outbox';
let memoryFallback: OutboxItem[] = [];

function readFallbackList(): OutboxItem[] {
  if (typeof localStorage === 'undefined') return [...memoryFallback];
  try {
    const raw = localStorage.getItem(OUTBOX_STORAGE_KEY);
    if (!raw) return [...memoryFallback];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as OutboxItem[]) : [];
  } catch {
    return [...memoryFallback];
  }
}

function writeFallbackList(items: OutboxItem[]): void {
  memoryFallback = [...items];
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(OUTBOX_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

function openOutboxDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function listOutboxItems(): Promise<OutboxItem[]> {
  const db = await openOutboxDb();
  if (!db) return readFallbackList();
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? (req.result as OutboxItem[]) : [];
        resolve(rows);
      };
      req.onerror = () => resolve(readFallbackList());
    } catch {
      resolve(readFallbackList());
    }
  });
}

export async function getPendingOutboxCount(): Promise<number> {
  const items = await listOutboxItems();
  return items.length;
}

export async function enqueueOfflineMutation(
  kind: OutboxKind,
  payload: Record<string, unknown>,
  userId?: string,
): Promise<OutboxItem> {
  const item: OutboxItem = {
    id: `ob-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind,
    ...(userId ? { userId } : {}),
    payload,
    createdAt: new Date().toISOString(),
  };

  const current = readFallbackList();
  writeFallbackList([...current, item].slice(-200));

  const db = await openOutboxDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(item);
        // AUD-P1-23: limita IndexedDB aos 200 itens mais recentes (evita crescimento ilimitado)
        const getAllReq = store.getAll();
        getAllReq.onsuccess = () => {
          const all = Array.isArray(getAllReq.result) ? (getAllReq.result as OutboxItem[]) : [];
          if (all.length > 200) {
            all.sort((a, b) => toTimestampMs(a.createdAt) - toTimestampMs(b.createdAt));
            const toDrop = all.slice(0, all.length - 200);
            for (const old of toDrop) {
              store.delete(old.id);
            }
          }
        };
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  return item;
}

export async function clearOfflineOutbox(): Promise<void> {
  writeFallbackList([]);
  const db = await openOutboxDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
}

export async function flushOfflineOutbox(
  handler: (item: OutboxItem) => Promise<boolean>,
  options?: { userId?: string },
): Promise<{ flushed: number; remaining: number }> {
  const allItems = await listOutboxItems();
  const targetUserId = options?.userId;
  const eligible = allItems.filter(
    (item) => !targetUserId || !item.userId || item.userId === targetUserId,
  );
  if (eligible.length === 0) return { flushed: 0, remaining: allItems.length };

  const succeededIds = new Set<string>();
  let flushed = 0;

  for (const item of eligible) {
    try {
      const ok = await handler(item);
      if (ok) {
        succeededIds.add(item.id);
        flushed++;
      }
    } catch {
      // Keep failed item in outbox for retry
    }
  }

  // DATA-NEW-07: Remove somente os IDs concluídos — nunca chama store.clear(), preservando mutações em voo!
  const latestFallback = readFallbackList();
  const remainingFallback = latestFallback.filter((item) => !succeededIds.has(item.id));
  writeFallbackList(remainingFallback);

  const db = await openOutboxDb();
  if (db && succeededIds.size > 0) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        for (const id of succeededIds) {
          store.delete(id);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  const remainingItems = await listOutboxItems();
  return { flushed, remaining: remainingItems.length };
}

export async function flushProgressOutbox(handlers: {
  onTelemetry: (item: OutboxItem) => Promise<boolean>;
  onSyncProgressBatch: (items: OutboxItem[]) => Promise<boolean>;
}): Promise<{ flushed: number; remaining: number }> {
  const items = await listOutboxItems();
  if (items.length === 0) return { flushed: 0, remaining: 0 };

  const progressItems = items.filter((i) => i.kind !== 'telemetry');
  let progressBatchOk = true;
  if (progressItems.length > 0) {
    try {
      progressBatchOk = await handlers.onSyncProgressBatch(progressItems);
    } catch {
      progressBatchOk = false;
    }
  }

  return flushOfflineOutbox(async (item) => {
    if (item.kind === 'telemetry') {
      return handlers.onTelemetry(item);
    }
    return progressBatchOk;
  });
}

function getCompactionKey(item: OfflineOutboxItem): string | null {
  if (item.kind === 'srs_review') {
    const cardId = item.payload?.cardId;
    if (typeof cardId === 'string' && cardId.trim()) {
      return `srs_review:${cardId.trim()}`;
    }
  }
  if (item.kind === 'lesson_complete') {
    const topicId = item.payload?.topicId;
    if (typeof topicId === 'string' && topicId.trim()) {
      return `lesson_complete:${topicId.trim()}`;
    }
  }
  return null;
}

function toTimestampMs(iso: string): number {
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function compactOfflineOutbox(
  items?: OfflineOutboxItem[],
): OfflineOutboxItem[] {
  const source = items ?? readFallbackList();
  if (source.length <= 1) return [...source];

  const latestIndexByKey = new Map<string, number>();

  for (let i = 0; i < source.length; i++) {
    const item = source[i];
    const key = getCompactionKey(item);
    if (!key) continue;

    const prevIdx = latestIndexByKey.get(key);
    if (prevIdx === undefined) {
      latestIndexByKey.set(key, i);
      continue;
    }

    const prevTs = toTimestampMs(source[prevIdx].createdAt);
    const currTs = toTimestampMs(item.createdAt);
    if (currTs >= prevTs) {
      latestIndexByKey.set(key, i);
    }
  }

  const compacted = source.filter((item, idx) => {
    const key = getCompactionKey(item);
    if (!key) return true;
    return latestIndexByKey.get(key) === idx;
  });

  // DATA-NEW-07 & AUD-P1-23: Persiste compactação tanto no localStorage quanto no IndexedDB
  if (!items && compacted.length !== source.length) {
    writeFallbackList(compacted);
  }
  if (!items) {
    void openOutboxDb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const getAllReq = store.getAll();
        getAllReq.onsuccess = () => {
          const idbRows = Array.isArray(getAllReq.result) ? (getAllReq.result as OutboxItem[]) : [];
          if (idbRows.length <= 1) return;
          const idbCompacted = compactOfflineOutbox(idbRows);
          if (idbCompacted.length >= idbRows.length) return;
          const keepIds = new Set(idbCompacted.map((r) => r.id));
          for (const row of idbRows) {
            if (!keepIds.has(row.id)) store.delete(row.id);
          }
        };
      } catch {
        // Ignore IDB compaction failures
      }
    });
  }
  return compacted;
}

export interface OfflineSyncConflict {
  field: string;
  labelPt: string;
  localValue: string | number;
  cloudValue: string | number;
}

export function detectOfflineSyncConflicts(
  localUser: UserProfile,
  cloudUser: UserProfile,
): OfflineSyncConflict[] {
  const conflicts: OfflineSyncConflict[] = [];

  if (localUser.xp !== cloudUser.xp) {
    conflicts.push({
      field: 'xp',
      labelPt: 'XP Total',
      localValue: localUser.xp,
      cloudValue: cloudUser.xp,
    });
  }

  if (localUser.streakDays !== cloudUser.streakDays) {
    conflicts.push({
      field: 'streakDays',
      labelPt: 'Sequência (dias)',
      localValue: localUser.streakDays,
      cloudValue: cloudUser.streakDays,
    });
  }

  const localTopics = localUser.completedTopicIds ?? [];
  const cloudTopics = cloudUser.completedTopicIds ?? [];
  const topicsDiffer =
    localTopics.length !== cloudTopics.length ||
    localTopics.some((id) => !cloudTopics.includes(id));
  if (topicsDiffer) {
    conflicts.push({
      field: 'completedTopicIds',
      labelPt: 'Unidades Concluídas',
      localValue: localTopics.length,
      cloudValue: cloudTopics.length,
    });
  }

  const localVocabCount = localUser.vocab?.length ?? 0;
  const cloudVocabCount = cloudUser.vocab?.length ?? 0;
  if (localVocabCount !== cloudVocabCount) {
    conflicts.push({
      field: 'vocab',
      labelPt: 'Cartões de Vocabulário',
      localValue: localVocabCount,
      cloudValue: cloudVocabCount,
    });
  }

  if (
    localUser.lastStudyDate &&
    cloudUser.lastStudyDate &&
    localUser.lastStudyDate !== cloudUser.lastStudyDate
  ) {
    conflicts.push({
      field: 'lastStudyDate',
      labelPt: 'Último Dia de Estudo',
      localValue: localUser.lastStudyDate,
      cloudValue: cloudUser.lastStudyDate,
    });
  }

  return conflicts;
}

function mergeUniqueStrings(a: string[] = [], b: string[] = []): string[] {
  return Array.from(new Set([...a, ...b]));
}

function mergeLanguageNumberMaps(
  a?: Partial<Record<LanguageCode, number>>,
  b?: Partial<Record<LanguageCode, number>>,
): Partial<Record<LanguageCode, number>> | undefined {
  if (!a && !b) return undefined;
  const merged: Partial<Record<LanguageCode, number>> = { ...(a ?? {}) };
  for (const [lang, val] of Object.entries(b ?? {}) as Array<[LanguageCode, number | undefined]>) {
    if (typeof val !== 'number') continue;
    merged[lang] = Math.max(merged[lang] ?? 0, val);
  }
  return merged;
}

function mergeVocabCards(localCards: VocabCard[] = [], cloudCards: VocabCard[] = []): VocabCard[] {
  const byId = new Map<string, VocabCard>();
  for (const card of cloudCards) {
    byId.set(card.id, card);
  }
  for (const card of localCards) {
    const existing = byId.get(card.id);
    if (!existing || card.reviewCount >= existing.reviewCount) {
      byId.set(card.id, card);
    }
  }
  return Array.from(byId.values());
}

export function resolveOfflineConflict(
  localUser: UserProfile,
  cloudUser: UserProfile,
  strategy: 'local' | 'cloud' | 'merge',
): UserProfile {
  if (strategy === 'local') return { ...localUser };
  if (strategy === 'cloud') return { ...cloudUser };

  const lastStudyDate =
    [localUser.lastStudyDate, cloudUser.lastStudyDate]
      .filter((d): d is string => Boolean(d))
      .sort()
      .pop() ?? undefined;

  return {
    ...cloudUser,
    ...localUser,
    xp: Math.max(localUser.xp ?? 0, cloudUser.xp ?? 0),
    streakDays: Math.max(localUser.streakDays ?? 0, cloudUser.streakDays ?? 0),
    todayMinutes: Math.max(localUser.todayMinutes ?? 0, cloudUser.todayMinutes ?? 0),
    completedTopicIds: mergeUniqueStrings(
      localUser.completedTopicIds,
      cloudUser.completedTopicIds,
    ),
    completedCheckpoints: mergeUniqueStrings(
      localUser.completedCheckpoints,
      cloudUser.completedCheckpoints,
    ),
    // F4 — `checkpointResults` merge não-destrutivo; checkpoint aprovado vence; score maior vence.
    checkpointResults: mergeCheckpointResults(
      localUser.checkpointResults,
      cloudUser.checkpointResults,
    ),
    learnedVocabIds: mergeUniqueStrings(
      localUser.learnedVocabIds,
      cloudUser.learnedVocabIds,
    ),
    newsArticlesReadIds: mergeUniqueStrings(
      localUser.newsArticlesReadIds,
      cloudUser.newsArticlesReadIds,
    ),
    xpByLanguage: mergeLanguageNumberMaps(
      localUser.xpByLanguage,
      cloudUser.xpByLanguage,
    ),
    weeklyXpByLanguage:
      localUser.weeklyXpWeekKey === cloudUser.weeklyXpWeekKey
        ? mergeLanguageNumberMaps(
            localUser.weeklyXpByLanguage,
            cloudUser.weeklyXpByLanguage,
          )
        : (localUser.weeklyXpWeekKey ?? '') >= (cloudUser.weeklyXpWeekKey ?? '')
          ? localUser.weeklyXpByLanguage
          : cloudUser.weeklyXpByLanguage,
    vocab: mergeVocabCards(localUser.vocab, cloudUser.vocab),
    lastStudyDate,
  };
}
