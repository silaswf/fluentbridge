/**
 * @file src/utils/cloudAudioStorage.ts
 * @description Upload, resolução de URL e remoção em lote de áudios de speaking no Supabase Storage com fallback para Data URL.
 * @exports uploadSpeakingAudioToCloud, resolveSubmissionAudioUrl, deleteSpeakingAudiosFromCloud
 */
import { getEffectiveSupabaseConfig } from '../config/appConfig';
import type { CloudConfig, StudentSubmission } from '../types/learning';
import { blobToDataUrl } from './audioDb';
import { getSupabaseClient } from './supabaseAuth';

export async function uploadSpeakingAudioToCloud(
  blob: Blob,
  submissionId: string,
  cloudConfig?: CloudConfig,
): Promise<{ audioPath?: string; audioDataUrl?: string }> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  const ext = blob.type.includes('mp4')
    ? 'm4a'
    : blob.type.includes('ogg')
      ? 'ogg'
      : 'webm';
  const objectPath = `speaking/${submissionId}.${ext}`;

  if (cfg.url && cfg.anonKey) {
    try {
      const client = getSupabaseClient(cfg.url, cfg.anonKey);
      const { error } = await client.storage
        .from('fb-audio')
        .upload(objectPath, blob, {
          upsert: true,
          contentType: blob.type || 'audio/webm',
        });
      if (!error) {
        return { audioPath: objectPath };
      }
    } catch {
      // Fallback below to compact Data URL
    }
  }

  // Fallback sem configuração adicional: embute áudio compacto (< 600 KB) para tocar no PC do professor
  if (blob.size <= 600_000) {
    try {
      const dataUrl = await blobToDataUrl(blob);
      return { audioDataUrl: dataUrl };
    } catch {
      // Ignore conversion error
    }
  }

  return {};
}

export function resolveSubmissionAudioUrl(
  submission: StudentSubmission,
  cloudConfig?: CloudConfig,
): string | null {
  if (submission.audioPath) {
    const cfg = getEffectiveSupabaseConfig(cloudConfig);
    if (cfg.url && cfg.anonKey) {
      try {
        const client = getSupabaseClient(cfg.url, cfg.anonKey);
        const { data } = client.storage
          .from('fb-audio')
          .getPublicUrl(submission.audioPath);
        if (data?.publicUrl) return data.publicUrl;
      } catch {
        // Fallback to inline Data URL
      }
    }
  }
  if (submission.audioDataUrl) {
    return submission.audioDataUrl;
  }
  return null;
}

export async function deleteSpeakingAudiosFromCloud(
  paths: string[],
  cloudConfig?: CloudConfig,
): Promise<{ ok: boolean; deleted: number; error?: string }> {
  const cleanPaths = Array.from(
    new Set(paths.map((p) => p.trim()).filter(Boolean)),
  );
  if (cleanPaths.length === 0) return { ok: true, deleted: 0 };

  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, deleted: 0, error: 'Supabase não configurado.' };
  }

  try {
    const client = getSupabaseClient(cfg.url, cfg.anonKey);
    let deleted = 0;
    const chunkSize = 50;
    for (let i = 0; i < cleanPaths.length; i += chunkSize) {
      const batch = cleanPaths.slice(i, i + chunkSize);
      const { error } = await client.storage.from('fb-audio').remove(batch);
      if (error) {
        return { ok: false, deleted, error: error.message };
      }
      deleted += batch.length;
    }
    return { ok: true, deleted };
  } catch (err) {
    return {
      ok: false,
      deleted: 0,
      error: err instanceof Error ? err.message : 'Erro ao remover áudios expirados.',
    };
  }
}
