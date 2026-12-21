/**
 * @file src/utils/cloudAudioStorage.ts
 * @description Upload com escopo por auth.uid(), resolução via Signed URL para bucket privado fb-audio e remoção em lote de áudios de speaking no Supabase Storage (DATA-NEW-05).
 * @exports uploadSpeakingAudioToCloud, resolveSubmissionAudioUrl, resolveSubmissionAudioUrlAsync, deleteSpeakingAudiosFromCloud
 */
import { getEffectiveSupabaseConfig } from '../config/appConfig';
import type { CloudConfig, StudentSubmission } from '../types/learning';
import { blobToDataUrl } from './audioDb';
import { getSupabaseClient } from './supabaseAuth';

export async function uploadSpeakingAudioToCloud(
  blob: Blob,
  submissionId: string,
  cloudConfig?: CloudConfig,
  ownerUid?: string,
): Promise<{ audioPath?: string; audioDataUrl?: string }> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  const ext = blob.type.includes('mp4')
    ? 'm4a'
    : blob.type.includes('ogg')
      ? 'ogg'
      : 'webm';
  let resolvedUid = ownerUid?.trim() || '';

  if (cfg.url && cfg.anonKey) {
    try {
      const client = getSupabaseClient(cfg.url, cfg.anonKey);
      if (!resolvedUid && typeof client.auth?.getUser === 'function') {
        const { data } = await client.auth.getUser().catch(() => ({ data: { user: null } }));
        resolvedUid = data?.user?.id || '';
      }
      const objectPath = resolvedUid
        ? `${resolvedUid}/speaking/${submissionId}.${ext}`
        : `speaking/${submissionId}.${ext}`;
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

export async function resolveSubmissionAudioUrlAsync(
  submission: StudentSubmission,
  cloudConfig?: CloudConfig,
  expiresInSec = 3600,
): Promise<string | null> {
  if (submission.audioPath) {
    const cfg = getEffectiveSupabaseConfig(cloudConfig);
    if (cfg.url && cfg.anonKey) {
      try {
        const client = getSupabaseClient(cfg.url, cfg.anonKey);
        const bucket = client.storage.from('fb-audio');
        if (typeof bucket.createSignedUrl === 'function') {
          const { data, error } = await bucket.createSignedUrl(
            submission.audioPath,
            expiresInSec,
          );
          if (!error && data?.signedUrl) return data.signedUrl;
        }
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
