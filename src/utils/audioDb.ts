/**
 * @file src/utils/audioDb.ts
 * @description Wrapper IndexedDB com controle de tamanho e remoção LRU (cap de 150 MB) para armazenar gravações de áudio localmente.
 * @exports AUDIO_CACHE_MAX_BYTES, AudioCacheEntryMeta, AudioCacheStats, saveAudioClip, getAudioClip, deleteAudioClip, enforceAudioCacheLru, getAudioCacheStats, clearAudioCache, blobToDataUrl
 */
export const AUDIO_CACHE_MAX_BYTES = 150 * 1024 * 1024;

const DB_NAME = 'fluentbridge_audio_v1';
const DB_VERSION = 2;
const STORE_NAME = 'clips';
const META_STORE_NAME = 'clip_meta';

export interface AudioCacheEntryMeta {
  id: string;
  byteSize: number;
  lastAccessedAt: number;
}

export interface AudioCacheStats {
  clipCount: number;
  totalBytes: number;
  maxBytes: number;
}

const memoryFallback = new Map<string, Blob>();
const memoryMeta = new Map<string, AudioCacheEntryMeta>();
let lastAccessTimestamp = 0;

function nextAccessTimestamp(): number {
  const now = Date.now();
  lastAccessTimestamp = now > lastAccessTimestamp ? now : lastAccessTimestamp + 1;
  return lastAccessTimestamp;
}

function openAudioDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
      if (!db.objectStoreNames.contains(META_STORE_NAME)) {
        db.createObjectStore(META_STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('IndexedDB open error'));
  });
}

async function readAllDbMeta(): Promise<AudioCacheEntryMeta[] | null> {
  try {
    const db = await openAudioDb();
    return await new Promise<AudioCacheEntryMeta[]>((resolve) => {
      const tx = db.transaction(META_STORE_NAME, 'readonly');
      const req = tx.objectStore(META_STORE_NAME).getAll();
      req.onsuccess = () => {
        db.close();
        resolve(Array.isArray(req.result) ? (req.result as AudioCacheEntryMeta[]) : []);
      };
      req.onerror = () => {
        db.close();
        resolve([]);
      };
    });
  } catch {
    return null;
  }
}

async function putDbMeta(meta: AudioCacheEntryMeta): Promise<void> {
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(META_STORE_NAME, 'readwrite');
      tx.objectStore(META_STORE_NAME).put(meta);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Ignore IDB metadata write errors
  }
}

export async function getAudioCacheStats(): Promise<AudioCacheStats> {
  const dbMeta = await readAllDbMeta();
  if (dbMeta !== null && dbMeta.length > 0) {
    for (const item of dbMeta) {
      if (!memoryMeta.has(item.id)) {
        memoryMeta.set(item.id, item);
      }
    }
  }

  let totalBytes = 0;
  for (const meta of memoryMeta.values()) {
    totalBytes += Math.max(0, meta.byteSize || 0);
  }

  return {
    clipCount: memoryMeta.size,
    totalBytes,
    maxBytes: AUDIO_CACHE_MAX_BYTES,
  };
}

export async function enforceAudioCacheLru(
  maxBytes: number = AUDIO_CACHE_MAX_BYTES,
): Promise<{ evictedIds: string[]; totalBytes: number; clipCount: number }> {
  await getAudioCacheStats();
  const entries = Array.from(memoryMeta.values()).sort(
    (a, b) => a.lastAccessedAt - b.lastAccessedAt,
  );

  let totalBytes = entries.reduce((sum, e) => sum + Math.max(0, e.byteSize || 0), 0);
  const evictedIds: string[] = [];

  for (const entry of entries) {
    if (totalBytes <= maxBytes) break;
    await deleteAudioClip(entry.id);
    totalBytes -= Math.max(0, entry.byteSize || 0);
    evictedIds.push(entry.id);
  }

  return {
    evictedIds,
    totalBytes: Math.max(0, totalBytes),
    clipCount: memoryMeta.size,
  };
}

export async function saveAudioClip(id: string, blob: Blob): Promise<void> {
  const meta: AudioCacheEntryMeta = {
    id,
    byteSize: blob.size,
    lastAccessedAt: nextAccessTimestamp(),
  };
  memoryFallback.set(id, blob);
  memoryMeta.set(id, meta);

  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_NAME, META_STORE_NAME], 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, id);
      tx.objectStore(META_STORE_NAME).put(meta);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Memory fallback already saved the blob and metadata for this session
  }

  await enforceAudioCacheLru(AUDIO_CACHE_MAX_BYTES);
}

export async function getAudioClip(id: string): Promise<Blob | null> {
  const mem = memoryFallback.get(id);
  if (mem) {
    const updatedMeta: AudioCacheEntryMeta = {
      id,
      byteSize: mem.size,
      lastAccessedAt: nextAccessTimestamp(),
    };
    memoryMeta.set(id, updatedMeta);
    void putDbMeta(updatedMeta);
    return mem;
  }

  try {
    const db = await openAudioDb();
    const blob = await new Promise<Blob | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => {
        db.close();
        const result = req.result;
        resolve(result instanceof Blob ? result : null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
    if (blob) {
      const updatedMeta: AudioCacheEntryMeta = {
        id,
        byteSize: blob.size,
        lastAccessedAt: nextAccessTimestamp(),
      };
      memoryFallback.set(id, blob);
      memoryMeta.set(id, updatedMeta);
      void putDbMeta(updatedMeta);
    }
    return blob;
  } catch {
    return null;
  }
}

export async function deleteAudioClip(id: string): Promise<void> {
  memoryFallback.delete(id);
  memoryMeta.delete(id);
  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction([STORE_NAME, META_STORE_NAME], 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.objectStore(META_STORE_NAME).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Ignore errors
  }
}

export async function clearAudioCache(): Promise<void> {
  const ids = Array.from(memoryMeta.keys());
  for (const id of ids) {
    await deleteAudioClip(id);
  }
  memoryFallback.clear();
  memoryMeta.clear();
}

export async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Falha ao converter áudio para Data URL'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('Erro de leitura do áudio'));
    reader.readAsDataURL(blob);
  });
}
