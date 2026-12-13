/**
 * @file src/utils/curriculum/migrateState.ts
 * @description F10/Ciclo 7 (M0) — Migrações puras, idempotentes e versionadas de estado curricular (`v0 → v1 → v2 → v3`) preservando integralmente dados legados, progresso, certificados, checkpoints, masteryByConcept e aliases de unidades consolidadas.
 * @exports CURRENT_CURRICULUM_SCHEMA_VERSION, LEGACY_TOPIC_ID_ALIASES, resolveCanonicalTopicId, migrateUserCurriculumState, migratePlatformCurriculumState
 */
import type {
  CheckpointResult,
  PlatformState,
  UserProfile,
} from '../../types/learning';

type LessonAttemptRecord = NonNullable<UserProfile['lessonAttemptLog']>[number];

export const CURRENT_CURRICULUM_SCHEMA_VERSION = 3;
const MAX_LESSON_ATTEMPT_LOG = 200;

/**
 * Ciclo 7 (M1) — Mapa de unidades consolidadas/deduplicadas para seus IDs canônicos,
 * garantindo que nenhum aluno perca progresso ao remover duplicatas temáticas.
 */
export const LEGACY_TOPIC_ID_ALIASES: Record<string, string> = {
  'en-v4-a1-2': 'en-v9-a1-4', // Farmácia & Sintomas
  'en-v4-a1-3': 'en-v9-a1-5', // Transporte Público & Bilhetes
  'en-v4-a1-6': 'en-v9-a1-3', // Roupas, Tamanhos & Trocas
  'en-v9-a1-7': 'family-home-a1', // Casa, Cômodos & Família
};

export function resolveCanonicalTopicId(topicId: string): string {
  return LEGACY_TOPIC_ID_ALIASES[topicId] ?? topicId;
}

function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Number(Math.max(0, Math.min(1, value)).toFixed(3));
}

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function dedupeStrings(items: string[] | undefined): string[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of items) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

function normalizeAttemptLog(
  rawLog: LessonAttemptRecord[] | undefined,
): LessonAttemptRecord[] {
  if (!Array.isArray(rawLog)) return [];
  const seenIds = new Set<string>();
  const normalized: LessonAttemptRecord[] = [];
  for (const entry of rawLog) {
    if (!entry || typeof entry !== 'object') continue;
    const key = entry.id || `${entry.topicId}::${entry.at}`;
    if (seenIds.has(key)) continue;
    seenIds.add(key);
    normalized.push(entry);
  }
  return normalized.slice(-MAX_LESSON_ATTEMPT_LOG);
}

function normalizeCheckpointResults(
  rawResults: Record<string, CheckpointResult> | undefined,
  completedCheckpoints: string[],
  fallbackDate: string,
): Record<string, CheckpointResult> {
  const next: Record<string, CheckpointResult> = {};
  if (rawResults && typeof rawResults === 'object') {
    for (const [id, result] of Object.entries(rawResults)) {
      if (!result || typeof result !== 'object') continue;
      next[id] = {
        scorePercent: clampPercent(result.scorePercent),
        passed: Boolean(result.passed),
        attempts:
          typeof result.attempts === 'number' && Number.isFinite(result.attempts)
            ? Math.max(1, Math.round(result.attempts))
            : 1,
        completedAt:
          typeof result.completedAt === 'string' && result.completedAt.trim()
            ? result.completedAt
            : fallbackDate,
        ...(typeof result.checkpointVersion === 'number' &&
        Number.isFinite(result.checkpointVersion)
          ? { checkpointVersion: Math.max(1, Math.round(result.checkpointVersion)) }
          : {}),
      };
    }
  }

  // v0 → v1: garante registro conservador para IDs legados em `completedCheckpoints`
  // sem jamais fabricar `scorePercent = 100`.
  for (const id of completedCheckpoints) {
    if (!next[id]) {
      next[id] = {
        scorePercent: 70,
        passed: true,
        attempts: 1,
        completedAt: fallbackDate,
        checkpointVersion: 1,
      };
    }
  }

  return next;
}

/**
 * Executa a migração pura e idempotente de um `UserProfile` (`v0 → v1 → v2 → v3`),
 * preservando todos os campos legados e mapeando IDs de unidades consolidadas.
 */
export function migrateUserCurriculumState(user: UserProfile): UserProfile {
  const completedTopicIds = dedupeStrings(
    (user.completedTopicIds ?? []).map(resolveCanonicalTopicId),
  );
  const completedCheckpoints = dedupeStrings(user.completedCheckpoints);
  const placementSkippedTopicIds = Array.isArray(user.placementSkippedTopicIds)
    ? dedupeStrings(user.placementSkippedTopicIds.map(resolveCanonicalTopicId))
    : undefined;
  const fallbackDate =
    (typeof user.createdAt === 'string' && user.createdAt.trim().slice(0, 10)) ||
    '1970-01-01';

  // v2 → v3: migra chaves de `topicStepProgress` para IDs canônicos sem descartar dados.
  let topicStepProgress = user.topicStepProgress;
  if (user.topicStepProgress && typeof user.topicStepProgress === 'object') {
    const remapped: NonNullable<UserProfile['topicStepProgress']> = {};
    for (const [rawTopicId, record] of Object.entries(user.topicStepProgress)) {
      const canonicalId = resolveCanonicalTopicId(rawTopicId);
      const prev = remapped[canonicalId];
      if (!prev || (record.updatedAt ?? 0) >= (prev.updatedAt ?? 0)) {
        remapped[canonicalId] = record;
      }
    }
    topicStepProgress = remapped;
  }

  // v0 → v1: inicializa estruturas curriculares ausentes com clamping seguro.
  const masteryByConcept: Record<string, number> = {};
  if (user.masteryByConcept && typeof user.masteryByConcept === 'object') {
    for (const [key, value] of Object.entries(user.masteryByConcept)) {
      if (typeof value === 'number') {
        masteryByConcept[key] = clampUnit(value);
      }
    }
  }

  const checkpointResults = normalizeCheckpointResults(
    user.checkpointResults,
    completedCheckpoints,
    fallbackDate,
  );
  const lessonAttemptLog = normalizeAttemptLog(user.lessonAttemptLog);

  // v1 → v2 → v3: consolida versão do schema sem rebaixar versões futuras.
  const nextVersion = Math.max(
    typeof user.curriculumSchemaVersion === 'number' &&
      Number.isFinite(user.curriculumSchemaVersion)
      ? Math.floor(user.curriculumSchemaVersion)
      : 0,
    CURRENT_CURRICULUM_SCHEMA_VERSION,
  );

  return {
    ...user,
    completedTopicIds,
    completedCheckpoints,
    ...(placementSkippedTopicIds !== undefined
      ? { placementSkippedTopicIds }
      : {}),
    ...(topicStepProgress !== undefined ? { topicStepProgress } : {}),
    masteryByConcept,
    checkpointResults,
    lessonAttemptLog,
    curriculumSchemaVersion: nextVersion,
  };
}

/**
 * Aplica `migrateUserCurriculumState` de forma pura a todos os usuários do `PlatformState`.
 */
export function migratePlatformCurriculumState(
  state: PlatformState,
): PlatformState {
  return {
    ...state,
    users: (state.users ?? []).map(migrateUserCurriculumState),
  };
}
