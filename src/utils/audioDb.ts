/**
 * @file src/utils/audioDb.ts
 * @description Wrapper IndexedDB com controle de tamanho, compressão gzip/Opus transparente e LRU particionado (100 MB TTS / 50 MB Speaking protegidos, total 150 MB).
 * @exports AUDIO_CACHE_MAX_BYTES, TTS_CACHE_MAX_BYTES, SPEAKING_CACHE_MAX_BYTES, AudioCachePartition, isTtsClipId, AudioClipRecord, AudioCacheEntryMeta, AudioCacheStats, AudioCompressionStats, getPreferredAudioRecordingMimeType, compressBlobGzip, decompressBlobGzip, saveAudioClip, getAudioClip, deleteAudioClip, enforceAudioCacheLru, getAudioCacheStats, getAudioCompressionStats, getTtsCacheStats, clearTtsAudioCache, clearAudioCache, blobToDataUrl
 */
export const AUDIO_CACHE_MAX_BYTES = 150 * 1024 * 1024;
export const TTS_CACHE_MAX_BYTES = 100 * 1024 * 1024;
export const SPEAKING_CACHE_MAX_BYTES = 50 * 1024 * 1024;

export type AudioCachePartition = 'all' | 'tts' | 'speaking';

export function isTtsClipId(id: string): boolean {
  return id.startsWith('tts-');
}

const DB_NAME = 'fluentbridge_audio_v1';
const DB_VERSION = 2;
const STORE_NAME = 'clips';
const META_STORE_NAME = 'clip_meta';

export interface AudioClipRecord {
  blob: Blob;
  mimeType: string;
  compressed?: boolean;
  compressionAlgo?: 'gzip' | 'none';
  originalBytes?: number;
  compressedBytes?: number;
}

export interface AudioCacheEntryMeta {
  id: string;
  byteSize: number;
  lastAccessedAt: number;
  compressed?: boolean;
  compressionAlgo?: 'gzip' | 'none';
  originalBytes?: number;
  compressedBytes?: number;
}

export interface AudioCacheStats {
  clipCount: number;
  totalBytes: number;
  maxBytes: number;
}

export interface AudioCompressionStats {
  count: number;
  originalBytes: number;
  compressedBytes: number;
  savedPercent: number;
}

const memoryFallback = new Map<string, AudioClipRecord>();
const memoryMeta = new Map<string, AudioCacheEntryMeta>();
let lastAccessTimestamp = 0;

export function getPreferredAudioRecordingMimeType(): string {
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/ogg;codecs=opus',
    'audio/webm',
    'audio/mp4',
  ];
  if (
    typeof MediaRecorder === 'undefined' ||
    typeof MediaRecorder.isTypeSupported !== 'function'
  ) {
    return 'audio/webm';
  }
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    } catch {
      // Ignore unsupported mime check errors
    }
  }
  return 'audio/webm';
}

export async function compressBlobGzip(blob: Blob): Promise<{
  blob: Blob;
  compressed: boolean;
  compressionAlgo: 'gzip' | 'none';
  originalBytes: number;
  compressedBytes: number;
}> {
  const originalBytes = blob.size;
  if (typeof CompressionStream === 'undefined' || typeof Response === 'undefined') {
    return {
      blob,
      compressed: false,
      compressionAlgo: 'none',
      originalBytes,
      compressedBytes: originalBytes,
    };
  }
  try {
    const stream = blob.stream().pipeThrough(new CompressionStream('gzip'));
    const compressedBlob = await new Response(stream).blob();
    if (compressedBlob.size > 0 && compressedBlob.size < originalBytes) {
      return {
        blob: compressedBlob,
        compressed: true,
        compressionAlgo: 'gzip',
        originalBytes,
        compressedBytes: compressedBlob.size,
      };
    }
  } catch {
    // Fallback to uncompressed blob if CompressionStream fails
  }
  return {
    blob,
    compressed: false,
    compressionAlgo: 'none',
    originalBytes,
    compressedBytes: originalBytes,
  };
}

export async function decompressBlobGzip(blob: Blob, mimeType: string): Promise<Blob> {
  const targetType = mimeType || 'audio/webm';
  if (typeof DecompressionStream === 'undefined' || typeof Response === 'undefined') {
    return blob.type === targetType ? blob : new Blob([blob], { type: targetType });
  }
  try {
    const stream = blob.stream().pipeThrough(new DecompressionStream('gzip'));
    const buf = await new Response(stream).arrayBuffer();
    return new Blob([buf], { type: targetType });
  } catch {
    return blob.type === targetType ? blob : new Blob([blob], { type: targetType });
  }
}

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

export async function getAudioCompressionStats(): Promise<AudioCompressionStats> {
  await getAudioCacheStats();
  let originalBytes = 0;
  let compressedBytes = 0;
  for (const meta of memoryMeta.values()) {
    const orig = Math.max(0, meta.originalBytes ?? meta.byteSize ?? 0);
    const comp = Math.max(0, meta.compressedBytes ?? meta.byteSize ?? 0);
    originalBytes += orig;
    compressedBytes += comp;
  }
  const savedPercent =
    originalBytes > 0
      ? Math.max(0, Math.round(((originalBytes - compressedBytes) / originalBytes) * 100))
      : 0;
  return {
    count: memoryMeta.size,
    originalBytes,
    compressedBytes,
    savedPercent,
  };
}

export async function enforceAudioCacheLru(
  maxBytes: number = AUDIO_CACHE_MAX_BYTES,
  partition: AudioCachePartition = 'all',
): Promise<{ evictedIds: string[]; totalBytes: number; clipCount: number }> {
  await getAudioCacheStats();
  const allEntries = Array.from(memoryMeta.values());
  const scopedEntries =
    partition === 'tts'
      ? allEntries.filter((e) => isTtsClipId(e.id))
      : partition === 'speaking'
        ? allEntries.filter((e) => !isTtsClipId(e.id))
        : allEntries;

  // AUD-12: em 'all', evicta cache TTS antes de tocar em gravações locais de Speaking
  const entries = [...scopedEntries].sort((a, b) => {
    if (partition === 'all') {
      const aTts = isTtsClipId(a.id) ? 0 : 1;
      const bTts = isTtsClipId(b.id) ? 0 : 1;
      if (aTts !== bTts) return aTts - bTts;
    }
    return a.lastAccessedAt - b.lastAccessedAt;
  });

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
  const mimeType = blob.type || 'audio/webm';
  const compressedResult =
    blob.size > 1024
      ? await compressBlobGzip(blob)
      : {
          blob,
          compressed: false,
          compressionAlgo: 'none' as const,
          originalBytes: blob.size,
          compressedBytes: blob.size,
        };

  const record: AudioClipRecord = {
    blob: compressedResult.blob,
    mimeType,
    compressed: compressedResult.compressed,
    compressionAlgo: compressedResult.compressionAlgo,
    originalBytes: compressedResult.originalBytes,
    compressedBytes: compressedResult.compressedBytes,
  };

  const meta: AudioCacheEntryMeta = {
    id,
    byteSize: compressedResult.compressedBytes,
    lastAccessedAt: nextAccessTimestamp(),
    compressed: compressedResult.compressed,
    compressionAlgo: compressedResult.compressionAlgo,
    originalBytes: compressedResult.originalBytes,
    compressedBytes: compressedResult.compressedBytes,
  };
  // AUD-P2-03: limita cache em RAM a 20 registros mais recentes para evitar retenção de até 150 MB
  memoryFallback.set(id, record);
  memoryMeta.set(id, meta);
  if (memoryFallback.size > 20) {
    const oldestKey = memoryFallback.keys().next().value;
    if (oldestKey !== undefined) {
      memoryFallback.delete(oldestKey);
      memoryMeta.delete(oldestKey);
    }
  }

  try {
    const db = await openAudioDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_NAME, META_STORE_NAME], 'readwrite');
      tx.objectStore(STORE_NAME).put(record, id);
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
    // Memory fallback already saved the record and metadata for this session
  }

  if (isTtsClipId(id)) {
    await enforceAudioCacheLru(TTS_CACHE_MAX_BYTES, 'tts');
  } else {
    await enforceAudioCacheLru(SPEAKING_CACHE_MAX_BYTES, 'speaking');
  }
}

function normalizeStoredRecord(raw: unknown): AudioClipRecord | null {
  if (!raw) return null;
  if (raw instanceof Blob) {
    return {
      blob: raw,
      mimeType: raw.type || 'audio/webm',
      compressed: false,
      compressionAlgo: 'none',
      originalBytes: raw.size,
      compressedBytes: raw.size,
    };
  }
  if (typeof raw === 'object' && 'blob' in raw && (raw as AudioClipRecord).blob instanceof Blob) {
    const rec = raw as AudioClipRecord;
    return {
      blob: rec.blob,
      mimeType: rec.mimeType || rec.blob.type || 'audio/webm',
      compressed: Boolean(rec.compressed),
      compressionAlgo: rec.compressionAlgo ?? (rec.compressed ? 'gzip' : 'none'),
      originalBytes: rec.originalBytes ?? rec.blob.size,
      compressedBytes: rec.compressedBytes ?? rec.blob.size,
    };
  }
  return null;
}

export async function getAudioClip(id: string): Promise<Blob | null> {
  const mem = memoryFallback.get(id);
  if (mem) {
    const updatedMeta: AudioCacheEntryMeta = {
      id,
      byteSize: mem.compressedBytes ?? mem.blob.size,
      lastAccessedAt: nextAccessTimestamp(),
      compressed: mem.compressed,
      compressionAlgo: mem.compressionAlgo,
      originalBytes: mem.originalBytes,
      compressedBytes: mem.compressedBytes,
    };
    memoryMeta.set(id, updatedMeta);
    void putDbMeta(updatedMeta);
    return mem.compressed ? decompressBlobGzip(mem.blob, mem.mimeType) : mem.blob;
  }

  try {
    const db = await openAudioDb();
    const record = await new Promise<AudioClipRecord | null>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => {
        db.close();
        resolve(normalizeStoredRecord(req.result));
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
    if (record) {
      const updatedMeta: AudioCacheEntryMeta = {
        id,
        byteSize: record.compressedBytes ?? record.blob.size,
        lastAccessedAt: nextAccessTimestamp(),
        compressed: record.compressed,
        compressionAlgo: record.compressionAlgo,
        originalBytes: record.originalBytes,
        compressedBytes: record.compressedBytes,
      };
      memoryFallback.set(id, record);
      memoryMeta.set(id, updatedMeta);
      void putDbMeta(updatedMeta);
      return record.compressed
        ? decompressBlobGzip(record.blob, record.mimeType)
        : record.blob;
    }
    return null;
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

export async function getTtsCacheStats(): Promise<{
  clipCount: number;
  totalBytes: number;
}> {
  await getAudioCacheStats();
  let clipCount = 0;
  let totalBytes = 0;
  for (const meta of memoryMeta.values()) {
    if (meta.id.startsWith('tts-')) {
      clipCount += 1;
      totalBytes += Math.max(0, meta.byteSize || 0);
    }
  }
  return { clipCount, totalBytes };
}

export async function clearTtsAudioCache(): Promise<number> {
  await getAudioCacheStats();
  const ttsIds = Array.from(memoryMeta.keys()).filter((id) => id.startsWith('tts-'));
  for (const id of ttsIds) {
    await deleteAudioClip(id);
  }
  return ttsIds.length;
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
