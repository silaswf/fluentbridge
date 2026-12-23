/**
 * @file src/utils/cloudAudioStorage.ts
 * @description Upload com escopo por auth.uid(), resolução via Signed URL para bucket privado fb-audio e remoção em lote de áudios de speaking no Supabase Storage (DATA-NEW-05). O upload também devolve `audioUrl` (Signed URL gerada pelo dono) para quem precisa persistir uma URL tocável por terceiros — ex.: voz do professor ouvida pelo aluno — sem nunca persistir `blob:` local.
 * @exports uploadSpeakingAudioToCloud, isPersistableAudioUrl, pickPersistableAudioUrl, resolveSubmissionAudioUrl, resolveSubmissionAudioUrlAsync, deleteSpeakingAudiosFromCloud
 */
import { getEffectiveSupabaseConfig } from '../config/appConfig';
import type { CloudConfig, StudentSubmission } from '../types/learning';
import { blobToDataUrl } from './audioDb';
import { getSupabaseClient } from './supabaseAuth';

/**
 * TTL da Signed URL persistida (ex.: `teacherAudioNoteUrl`).
 * O bucket `fb-audio` é PRIVADO (`public = false` em supabase_schema.sql) e a
 * policy de leitura é "dono da pasta ou professor": o aluno NÃO consegue ler
 * nem assinar o objeto na pasta do professor, e uma URL pública
 * (`getPublicUrl`) retornaria erro para bucket privado. Por isso quem faz o
 * upload (dono) gera a Signed URL e é ela que se persiste — tocável pelo
 * aluno sem sessão do professor. Trade-off: é um link-bearer até expirar;
 * o TTL acompanha a retenção de 60 dias dos áudios de speaking, após a qual
 * o objeto é removido de qualquer forma. Evolução ideal (fora deste escopo):
 * persistir `teacherAudioNotePath` + policy/resolver no lado do aluno.
 */
export const PERSISTED_AUDIO_SIGNED_URL_TTL_SEC = 60 * 24 * 60 * 60;

export interface UploadedAudio {
  audioPath?: string;
  /** Signed URL (bucket privado) gerada pelo dono; persistível e tocável por terceiros até o TTL. */
  audioUrl?: string;
  audioDataUrl?: string;
}

/** URL que pode ser persistida/sincronizada: nunca `blob:` (morre com a sessão local). */
export function isPersistableAudioUrl(
  url: string | null | undefined,
): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('blob:')) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:audio/')
  );
}

/**
 * Escolhe a referência persistível de um upload: Signed URL preferencial,
 * data URL como fallback. `audioPath` sozinho NÃO é tocável pelo aluno
 * (bucket privado + policy dono/professor), então retorna null nesse caso —
 * o chamador deve tratar como falha, sem salvar referência quebrada.
 */
export function pickPersistableAudioUrl(
  uploaded: UploadedAudio,
): string | null {
  if (isPersistableAudioUrl(uploaded.audioUrl)) return uploaded.audioUrl;
  if (isPersistableAudioUrl(uploaded.audioDataUrl)) return uploaded.audioDataUrl;
  return null;
}

export async function uploadSpeakingAudioToCloud(
  blob: Blob,
  submissionId: string,
  cloudConfig?: CloudConfig,
  ownerUid?: string,
): Promise<UploadedAudio> {
  const cfg = getEffectiveSupabaseConfig(cloudConfig);
  const ext = blob.type.includes('mp4')
    ? 'm4a'
    : blob.type.includes('ogg')
      ? 'ogg'
      : 'webm';
  let resolvedUid = ownerUid?.trim() || '';
  let uploadedPath: string | undefined;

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
      const bucket = client.storage.from('fb-audio');
      const { error } = await bucket.upload(objectPath, blob, {
        upsert: true,
        contentType: blob.type || 'audio/webm',
      });
      if (!error) {
        uploadedPath = objectPath;
        // Bucket privado: devolve também a Signed URL gerada pelo dono para
        // quem precisa persistir uma URL tocável por terceiros (aluno).
        if (typeof bucket.createSignedUrl === 'function') {
          const { data, error: signError } = await bucket.createSignedUrl(
            objectPath,
            PERSISTED_AUDIO_SIGNED_URL_TTL_SEC,
          );
          if (!signError && data?.signedUrl) {
            return { audioPath: objectPath, audioUrl: data.signedUrl };
          }
        }
        // Sem Signed URL: cai para a data URL abaixo preservando o audioPath.
      }
    } catch {
      // Fallback below to compact Data URL
    }
  }

  // Fallback: embute áudio compacto (< 600 KB) como data URL persistível
  if (blob.size <= 600_000) {
    try {
      const dataUrl = await blobToDataUrl(blob);
      return { audioPath: uploadedPath, audioDataUrl: dataUrl };
    } catch {
      // Ignore conversion error
    }
  }

  // Upload na nuvem sem URL persistível: só o caminho (resolvível pelo dono/professor).
  return uploadedPath ? { audioPath: uploadedPath } : {};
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

/**
 * @deprecated O bucket `fb-audio` é privado: `getPublicUrl` não toca para
 * quem não é dono/professor. Prefira `resolveSubmissionAudioUrlAsync`
 * (Signed URL). Mantido só por compatibilidade de re-export.
 */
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
