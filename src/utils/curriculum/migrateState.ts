/**
 * @file src/utils/curriculum/migrateState.ts
 * @description F10 — Migrações puras, idempotentes e versionadas de estado curricular (`v0 → v1 → v2`) preservando integralmente dados legados, progresso, certificados, checkpoints e masteryByConcept.
 * @exports CURRENT_CURRICULUM_SCHEMA_VERSION, migrateUserCurriculumState, migratePlatformCurriculumState
 */
import type {
  CheckpointResult,
  PlatformState,
  UserProfile,
} from '../../types/learning';

type LessonAttemptRecord = NonNullable<UserProfile['lessonAttemptLog']>[number];

export const CURRENT_CURRICULUM_SCHEMA_VERSION = 2;
const MAX_LESSON_ATTEMPT_LOG = 200;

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
 * Executa a migração pura e idempotente de um `UserProfile` (`v0 → v1 → v2`),
 * preservando todos os campos legados e sem mutar o objeto de entrada.
 */
export function migrateUserCurriculumState(user: UserProfile): UserProfile {
  const completedTopicIds = dedupeStrings(user.completedTopicIds);
  const completedCheckpoints = dedupeStrings(user.completedCheckpoints);
  const placementSkippedTopicIds = Array.isArray(user.placementSkippedTopicIds)
    ? dedupeStrings(user.placementSkippedTopicIds)
    : undefined;
  const fallbackDate =
    (typeof user.createdAt === 'string' && user.createdAt.trim().slice(0, 10)) ||
    '1970-01-01';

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

  // v1 → v2: consolida versão do schema sem rebaixar versões futuras.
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
