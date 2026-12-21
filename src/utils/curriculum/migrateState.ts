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
  // C8.3 (CUR-07) — consolidação v4×v9 nos idiomas não-EN: a unidade legada (curated/v4/v5)
  // é filtrada do loader e seu progresso/vocabulário migra para a unidade canônica v9/expansão
  // de mesmo tema (auditoria de duplicatas tematicas por nível; 0 dependentes de pré-requisito
  // do lado legado em todos os pares).
  'fr-a1-8': 'fr-v9-a1-2', // Clima, Estações & Previsão do Tempo
  'fr-v4-a1-6': 'fr-v9-a1-3', // Roupas, Tamanhos, Cores & Provador
  'it-v4-a1-6': 'it-v9-a1-3', // Roupas, Tamanhos, Cores & Provador
  'nl-v5-a2-5': 'nl-v9-a2-6', // Trânsito, Aluguel de Carro & Estacionamento
  'zh-a1-8': 'zh-v9-a1-2', // Clima, Estações do Ano & Previsão Simples
  'zh-a1-9': 'zh-v9-a1-6', // Hobbies, Esportes & Frequência Semanal
  'pt-a1-9': 'pt-exp-a1-5', // Family & Possessives
  'af-b2-4': 'af-v9-b2-3', // Volhoubaarheid, energie-oorgang en stadsbeleid
  'ru-v4-a1-6': 'ru-v9-a1-3', // Roupas, Tamanhos, Cores & Provador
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
        ...(result.legacyInferred === true ? { legacyInferred: true } : {}),
      };
    }
  }

  // v0 → v1: preserva IDs legados de `completedCheckpoints` com registro estritamente
  // conservador e não-aprovador (`legacyInferred: true`, `scorePercent: 0`, `passed: false`),
  // sem fabricar nota nem liberar novo certificado sem evidência real verificada.
  for (const id of completedCheckpoints) {
    if (!next[id]) {
      next[id] = {
        scorePercent: 0,
        passed: false,
        legacyInferred: true,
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
  // DATA-NEW-08: Nunca faz downgrade de versão de schema futura desconhecida
  if (
    typeof user.curriculumSchemaVersion === 'number' &&
    user.curriculumSchemaVersion > CURRENT_CURRICULUM_SCHEMA_VERSION
  ) {
    return user;
  }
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
    const parseTs = (value: unknown): number => {
      if (typeof value === 'number' && Number.isFinite(value)) return value;
      if (typeof value === 'string' && value.trim()) {
        const parsed = Date.parse(value);
        return Number.isFinite(parsed) ? parsed : 0;
      }
      return 0;
    };
    const remapped: NonNullable<UserProfile['topicStepProgress']> = {};
    for (const [rawTopicId, record] of Object.entries(user.topicStepProgress)) {
      if (!record || typeof record !== 'object') continue;
      const canonicalId = resolveCanonicalTopicId(rawTopicId);
      const prev = remapped[canonicalId];
      if (!prev) {
        remapped[canonicalId] = record;
        continue;
      }
      const nextTs = parseTs(record.updatedAt);
      const prevTs = parseTs(prev.updatedAt);
      const nextCompleted = Array.isArray(record.completedSteps) ? record.completedSteps.length : 0;
      const prevCompleted = Array.isArray(prev.completedSteps) ? prev.completedSteps.length : 0;
      const nextIdx = typeof record.stepIdx === 'number' && Number.isFinite(record.stepIdx) ? record.stepIdx : 0;
      const prevIdx = typeof prev.stepIdx === 'number' && Number.isFinite(prev.stepIdx) ? prev.stepIdx : 0;
      if (
        nextTs > prevTs ||
        (nextTs === prevTs && nextCompleted > prevCompleted) ||
        (nextTs === prevTs && nextCompleted === prevCompleted && nextIdx >= prevIdx)
      ) {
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
