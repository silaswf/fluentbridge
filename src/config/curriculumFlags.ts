/**
 * @file src/config/curriculumFlags.ts
 * @description Feature flags do Ciclo 6 (reestruturação curricular). Cada fase pode ser desligada sem reverter código, preservando o comportamento anterior.
 * @exports CURRICULUM_FLAGS, CurriculumFlags, isCurriculumFlagEnabled
 */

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
  /** F7 — mix de exercícios por nível (ainda não implementado nesta entrega). */
  exerciseMix: boolean;
  /** F8 — tutor pedagógico com contexto curricular (ainda não implementado nesta entrega). */
  tutorPedagogy: boolean;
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
  exerciseMix: false,
  tutorPedagogy: false,
  gateMode: 'soft',
  checkpointGateMode: 'soft',
};

export function isCurriculumFlagEnabled(flag: keyof Omit<CurriculumFlags, 'gateMode' | 'checkpointGateMode'>): boolean {
  return CURRICULUM_FLAGS[flag] === true;
}
