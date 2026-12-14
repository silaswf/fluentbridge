/**
 * @file src/utils/curriculum/certificateCriteria.ts
 * @description F10 — Fonte única da verdade para elegibilidade de certificado CEFR: conclusão de todas as unidades do nível, domínio médio `masteryByConcept ≥ 0.70` e aprovação no checkpoint final do nível.
 * @exports CERTIFICATE_MIN_MASTERY, CertificateEligibility, evaluateCertificateEligibility
 */
import { CURRICULUM_FLAGS } from '../../config/curriculumFlags';
import type { CEFRLevel, LanguageCode, UserProfile } from '../../types/learning';
import { checkpointPassed } from './checkpointEngine';

export const CERTIFICATE_MIN_MASTERY = 0.7;

export interface CertificateTopicLike {
  id: string;
  level: CEFRLevel;
  languageCode?: LanguageCode;
  conceptKey?: string;
  moduleId?: string;
  isCustom?: boolean;
}

export interface CertificateEligibility {
  eligible: boolean;
  level: CEFRLevel;
  languageCode: LanguageCode;
  completedCount: number;
  totalCount: number;
  allUnitsCompleted: boolean;
  masteryAverage: number;
  masteryOk: boolean;
  checkpointId: string | null;
  checkpointRequired: boolean;
  checkpointOk: boolean;
  missingReasonsPt: string[];
}

export function evaluateCertificateEligibility(params: {
  user: UserProfile;
  level: CEFRLevel;
  languageCode: LanguageCode;
  topics: CertificateTopicLike[];
}): CertificateEligibility {
  const { user, level, languageCode, topics } = params;
  const levelTopics = topics.filter(
    (t) => !t.isCustom && (t.languageCode ?? 'en') === languageCode && t.level === level,
  );
  const completedSet = new Set(user.completedTopicIds ?? []);
  const totalCount = levelTopics.length;
  const completedCount = levelTopics.filter((t) => completedSet.has(t.id)).length;
  const allUnitsCompleted = totalCount > 0 && completedCount >= totalCount;

  const levelConcepts = levelTopics
    .map((t) => t.conceptKey)
    .filter((k): k is string => Boolean(k));
  const masteryAverage =
    levelConcepts.length > 0
      ? Number(
          (
            levelConcepts.reduce(
              (acc, key) => acc + (user.masteryByConcept?.[key] ?? 0),
              0,
            ) / levelConcepts.length
          ).toFixed(3),
        )
      : Number(
          (
            (user.skillScores.listening +
              user.skillScores.reading +
              user.skillScores.speaking +
              user.skillScores.writing) /
            400
          ).toFixed(3),
        );
  const masteryOk = masteryAverage >= CERTIFICATE_MIN_MASTERY;

  // Preserva a ordem planejada do currículo para identificar o último módulo do nível
  // (em vez de `.sort()` lexicográfico, que pode inverter módulos com prefixos distintos).
  const moduleIds: string[] = [];
  const seenModules = new Set<string>();
  for (const t of levelTopics) {
    if (!t.moduleId || seenModules.has(t.moduleId)) continue;
    seenModules.add(t.moduleId);
    moduleIds.push(t.moduleId);
  }
  const checkpointRequired =
    CURRICULUM_FLAGS.cumulativeCheckpoints && moduleIds.length > 0;
  const checkpointId =
    moduleIds.length > 0
      ? `chk-${languageCode}-${moduleIds[moduleIds.length - 1]}`
      : null;

  let checkpointOk = true;
  if (checkpointRequired && checkpointId) {
    const result = user.checkpointResults?.[checkpointId];
    checkpointOk = Boolean(
      result &&
        !result.legacyInferred &&
        result.passed === true &&
        checkpointPassed(result.scorePercent, level),
    );
  }

  const missingReasonsPt: string[] = [];
  if (totalCount === 0) {
    missingReasonsPt.push(`Sem unidades carregadas para ${level}.`);
  } else if (!allUnitsCompleted) {
    const remaining = totalCount - completedCount;
    missingReasonsPt.push(
      `Complete as ${remaining} unidade${remaining === 1 ? '' : 's'} restante${remaining === 1 ? '' : 's'} de ${level}.`,
    );
  }
  if (totalCount > 0 && !masteryOk) {
    missingReasonsPt.push(
      `Domínio médio atual ${Math.round(masteryAverage * 100)}% (mínimo ${Math.round(CERTIFICATE_MIN_MASTERY * 100)}%).`,
    );
  }
  if (checkpointRequired && !checkpointOk) {
    missingReasonsPt.push(
      `Aprove o checkpoint final do nível ${level} para liberar o certificado.`,
    );
  }

  return {
    eligible: totalCount > 0 && allUnitsCompleted && masteryOk && checkpointOk,
    level,
    languageCode,
    completedCount,
    totalCount,
    allUnitsCompleted,
    masteryAverage,
    masteryOk,
    checkpointId,
    checkpointRequired,
    checkpointOk,
    missingReasonsPt,
  };
}
