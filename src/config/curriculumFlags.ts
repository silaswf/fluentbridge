/**
 * @file src/config/curriculumFlags.ts
 * @description Feature flags do Ciclo 6 (reestruturação curricular). Cada fase pode ser desligada sem reverter código, preservando o comportamento anterior.
 * @exports CURRICULUM_FLAGS, CurriculumFlags, isCurriculumFlagEnabled
 */

import type { CEFRLevel, LanguageCode } from '../types/learning';

export interface CurriculumFlags {
  /** F1/F2 — ledger de vocabulário com dono único, teto e reciclagem marcada. */
  vocabLedger: boolean;
  /** F2 — ordenação determinística por syllabus + pré-requisitos e módulos semânticos. */
  plannedOrder: boolean;
  /** F3 — scoring por evidência. */
  masteryScoring: boolean;
  /** F4 — checkpoints cumulativos reais. */
  cumulativeCheckpoints: boolean;
  /** F5 — perfis de texto por CEFR (`TEXT_PROFILE`, `textProfilePending`, `extensive_reading`). */
  textProfiles: boolean;
  /** F7 — mix de exercícios por nível (infra + ativação seletiva via EXERCISE_MIX_ENABLED). */
  exerciseMix: boolean;
  /** F8 — tutor pedagógico com contexto curricular (ainda não implementado nesta entrega). */
  tutorPedagogy: boolean;
  /** F6 — validação de imersão (observacional por padrão). */
  immersion: boolean;
  /** Modo padrão do gate de pré-requisitos: soft (selo + confirmação) ou strict (bloqueia). */
  gateMode: 'soft' | 'strict';
  /** F4 — `soft` recomenda checkpoint + confirmação; `strict` bloqueia até `passed`. Escolas podem forçar strict. */
  checkpointGateMode: 'soft' | 'strict';
}

export const CURRICULUM_FLAGS: CurriculumFlags = {
  vocabLedger: true,
  plannedOrder: true,
  masteryScoring: true,
  cumulativeCheckpoints: true,
  textProfiles: true,
  exerciseMix: true,
  tutorPedagogy: false,
  immersion: false,
  gateMode: 'soft',
  checkpointGateMode: 'soft',
};

export function isCurriculumFlagEnabled(flag: keyof Omit<CurriculumFlags, 'gateMode' | 'checkpointGateMode'>): boolean {
  return CURRICULUM_FLAGS[flag] === true;
}

/** Allowlist independente de ativação seletiva do Exercise Mix (F7). */
export const EXERCISE_MIX_ENABLED = new Set<string>([
  'en::A1', 'es::A1', 'fr::A1', 'it::A1', 'de::A1', 'ru::A1', 'ja::A1', 'zh::A1',
  'ar::A1', 'nl::A1', 'af::A1', 'sv::A1', 'tr::A1', 'he::A1', 'nb::A1', 'da::A1', 'pt::A1',
]);

/** Allowlist independente de ativação seletiva de Immersion (F6). */
export const IMMERSION_ENABLED = new Set<string>();

function activationKey(lang: LanguageCode, level: CEFRLevel): string {
  return `${lang}::${level}`;
}

export function isExerciseMixEnabled(lang: LanguageCode, level: CEFRLevel): boolean {
  if (!CURRICULUM_FLAGS.exerciseMix) return false;
  return EXERCISE_MIX_ENABLED.has(activationKey(lang, level));
}

export function isImmersionEnabled(lang: LanguageCode, level: CEFRLevel): boolean {
  if (!CURRICULUM_FLAGS.immersion) return false;
  if (level !== 'B2' && level !== 'C1') return false;
  return IMMERSION_ENABLED.has(activationKey(lang, level));
}
export function getImmersionPolicyVersion(): string {
  return `f6-v1:${CURRICULUM_FLAGS.immersion ? 'on' : 'off'}:${[...IMMERSION_ENABLED].sort().join(',')}`;
}

export function getExerciseMixPolicyVersion(): string {
  return `f7-v1:${CURRICULUM_FLAGS.exerciseMix ? 'on' : 'off'}:${[...EXERCISE_MIX_ENABLED].sort().join(',')}`;
}
