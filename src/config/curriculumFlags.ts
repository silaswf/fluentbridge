/**
 * @file src/config/curriculumFlags.ts
 * @description Feature flags do Ciclo 6 (reestruturação curricular). Cada fase pode ser desligada sem reverter código, preservando o comportamento anterior.
 * @exports CURRICULUM_FLAGS, CurriculumFlags, isCurriculumFlagEnabled, isTutorOfflineDrillEnabled, isSecondaryMasteryFeedEnabled, CHECKPOINT_POLICY_VERSION, LANGUAGE_KILL_SWITCHES, isLanguageEnabled, getEffectiveLanguageFlags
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
  /** F7 — mix de exercícios por nível (infra + ativação global A1–C1 nos 17 idiomas via EXERCISE_MIX_ENABLED). */
  exerciseMix: boolean;
  /** F8 — tutor pedagógico com contexto curricular, taxonomia de erros e rubrica híbrida. */
  tutorPedagogy: boolean;
  /** F6 — imersão 100% no idioma-alvo em B2/C1 nos 17 idiomas (ativação granular via IMMERSION_ENABLED). */
  immersion: boolean;
  /** F9 — fallback offline honesto (`tutorOfflineDrill.ts` + `TutorOfflineBanner`), sem banco de falas canned. */
  tutorOfflineDrill: boolean;
  /** C8.2 (CUR-04) — evidência adaptativa dos módulos secundários (simulados/leitores/podcasts) em `mistakeBank`/`masteryByConcept`, sem XP; desligar desacopla novas escritas sem apagar histórico. */
  secondaryMasteryFeed: boolean;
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
  tutorPedagogy: true,
  tutorOfflineDrill: true,
  secondaryMasteryFeed: true,
  immersion: true,
  gateMode: 'soft',
  checkpointGateMode: 'soft',
};

export function isCurriculumFlagEnabled(flag: keyof Omit<CurriculumFlags, 'gateMode' | 'checkpointGateMode'>): boolean {
  return CURRICULUM_FLAGS[flag] === true;
}

/**
 * F8 — Retorna true quando `CURRICULUM_FLAGS.tutorPedagogy` estiver ativo (`true` em produção desde v22.0.2)
 * ou quando um override explícito de homologação (`window.__FB_TUTOR_PEDAGOGY_OVERRIDE__` ou `?tutorPedagogy=1`) estiver presente.
 */
export function isTutorPedagogyActive(): boolean {
  if (CURRICULUM_FLAGS.tutorPedagogy) return true;
  if (typeof window !== 'undefined') {
    const win = window as unknown as { __FB_TUTOR_PEDAGOGY_OVERRIDE__?: boolean };
    if (win.__FB_TUTOR_PEDAGOGY_OVERRIDE__ === true) return true;
    try {
      if (new URLSearchParams(window.location.search).get('tutorPedagogy') === '1') {
        return true;
      }
    } catch {
      // ignore invalid URLSearchParams in non-standard environments
    }
  }
  return false;
}

/**
 * F9 — Retorna true quando o fallback offline honesto está ativo (padrão desde a `v22.1.0`).
 * Com `false`, o Tutor volta ao banco canned legado (`legacyTutorFallback.ts`) para rollback controlado.
 */
export function isTutorOfflineDrillEnabled(): boolean {
  return CURRICULUM_FLAGS.tutorOfflineDrill === true;
}

/**
 * C8.2 (CUR-04) — Liga/desliga a alimentação adaptativa dos módulos
 * secundários (simulados/leitores/podcasts) ao `mistakeBank`/`masteryByConcept`.
 * Com `false`, nenhuma escrita secundária nova ocorre (rollback), preservando
 * integralmente o histórico já gravado.
 */
export function isSecondaryMasteryFeedEnabled(): boolean {
  return CURRICULUM_FLAGS.secondaryMasteryFeed === true;
}

const ALL_LANGUAGES: LanguageCode[] = [
  'en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh',
  'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt',
];
const ALL_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const IMMERSION_LEVELS: CEFRLevel[] = ['B2', 'C1'];

/** Allowlist independente de ativação do Exercise Mix (F7): 17 idiomas × 5 níveis = 85 combinações. */
export const EXERCISE_MIX_ENABLED = new Set<string>(
  ALL_LANGUAGES.flatMap((lang) => ALL_LEVELS.map((level) => `${lang}::${level}`)),
);

/** Allowlist independente de ativação de Immersion (F6): 17 idiomas × B2/C1 = 34 combinações. */
export const IMMERSION_ENABLED = new Set<string>(
  ALL_LANGUAGES.flatMap((lang) => IMMERSION_LEVELS.map((level) => `${lang}::${level}`)),
);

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
export const CHECKPOINT_POLICY_VERSION = 1;

export function getImmersionPolicyVersion(): string {
  return `f6-v1:${CURRICULUM_FLAGS.immersion ? 'on' : 'off'}:${[...IMMERSION_ENABLED].sort().join(',')}`;
}

export function getExerciseMixPolicyVersion(): string {
  return `f7-v1:${CURRICULUM_FLAGS.exerciseMix ? 'on' : 'off'}:${[...EXERCISE_MIX_ENABLED].sort().join(',')}`;
}

/**
 * ARQ-08 / ADP-02 (v25.0.0) — Kill-switch granular por idioma.
 * Permite pausar ou degradar um idioma específico (ex.: manutenção de conteúdo ou incidente de IA)
 * sem afetar os outros 16 cursos. Por padrão, todos permanecem habilitados.
 */
export interface LanguageKillSwitch {
  enabled?: boolean;
  masteryScoring?: boolean;
  cumulativeCheckpoints?: boolean;
  tutorPedagogy?: boolean;
}

export const LANGUAGE_KILL_SWITCHES: Partial<Record<LanguageCode, LanguageKillSwitch>> = {};

export function isLanguageEnabled(
  lang: LanguageCode,
  overrides: Partial<Record<LanguageCode, LanguageKillSwitch>> = LANGUAGE_KILL_SWITCHES,
): boolean {
  return overrides[lang]?.enabled !== false;
}

export function getEffectiveLanguageFlags(
  lang: LanguageCode,
  overrides: Partial<Record<LanguageCode, LanguageKillSwitch>> = LANGUAGE_KILL_SWITCHES,
): Pick<CurriculumFlags, 'masteryScoring' | 'cumulativeCheckpoints' | 'tutorPedagogy'> {
  const sw = overrides[lang];
  return {
    masteryScoring: CURRICULUM_FLAGS.masteryScoring && sw?.masteryScoring !== false,
    cumulativeCheckpoints:
      CURRICULUM_FLAGS.cumulativeCheckpoints && sw?.cumulativeCheckpoints !== false,
    tutorPedagogy: CURRICULUM_FLAGS.tutorPedagogy && sw?.tutorPedagogy !== false,
  };
}

/**
 * Ciclo 12 (DATA-12): Flag opt-in para migração gradual de `fb_school_state` (blob único)
 * para leitura/escrita primária nas tabelas relacionais do Supabase.
 */
export function isRelationalPrimarySyncEnabled(): boolean {
  try {
    const meta = import.meta as unknown as { env?: Record<string, string | undefined> };
    return meta?.env?.VITE_RELATIONAL_PRIMARY_SYNC === 'true';
  } catch {
    return false;
  }
}
