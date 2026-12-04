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
  /** F3 — scoring por evidência (ainda não implementado nesta entrega). */
  masteryScoring: boolean;
  /** F4 — checkpoints cumulativos reais (ainda não implementado nesta entrega). */
  cumulativeCheckpoints: boolean;
  /** F5 — perfis de texto por CEFR (ainda não implementado nesta entrega). */
  textProfiles: boolean;
  /** F7 — mix de exercícios por nível (ainda não implementado nesta entrega). */
  exerciseMix: boolean;
  /** F8 — tutor pedagógico com contexto curricular (ainda não implementado nesta entrega). */
  tutorPedagogy: boolean;
  /** Modo padrão do gate de pré-requisitos: soft (selo + confirmação) ou strict (bloqueia). */
  gateMode: 'soft' | 'strict';
}

export const CURRICULUM_FLAGS: CurriculumFlags = {
  vocabLedger: true,
  plannedOrder: true,
  masteryScoring: false,
  cumulativeCheckpoints: false,
  textProfiles: false,
  exerciseMix: false,
  tutorPedagogy: false,
  gateMode: 'soft',
};

export function isCurriculumFlagEnabled(flag: keyof Omit<CurriculumFlags, 'gateMode'>): boolean {
  return CURRICULUM_FLAGS[flag] === true;
}
