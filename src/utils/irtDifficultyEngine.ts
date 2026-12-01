/**
 * @file src/utils/irtDifficultyEngine.ts
 * @description Motor adaptativo IRT/CAT (1PL/Rasch) para calibração contínua de dificuldade por usuário e idioma, com persistência segura em localStorage.
 * @exports IrtDifficultyTier, IrtProfileState, IrtTierMeta, cefrLevelToDifficulty, estimateNextTheta, resolveAdaptiveDifficultyTier, getIrtTierMeta, loadIrtProfile, saveIrtProfile, recordIrtOutcome
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';

export type IrtDifficultyTier = 'supportive' | 'standard' | 'challenging';

export interface IrtProfileState {
  theta: number;
  attempts: number;
  streakCorrect: number;
  lastUpdated: string;
}

export interface IrtTierMeta {
  tier: IrtDifficultyTier;
  labelPt: string;
  labelEn: string;
  labelEs: string;
  descriptionPt: string;
  badgeClass: string;
}

const THETA_MIN = -2.0;
const THETA_MAX = 2.0;
const LEARNING_RATE = 0.45;
const STORAGE_PREFIX = 'fb_irt_profile_v1';

const CEFR_DIFFICULTY_MAP: Record<CEFRLevel, number> = {
  A1: -1.2,
  A2: -0.5,
  B1: 0.0,
  B2: 0.6,
  C1: 1.2,
};

function clampTheta(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const clamped = Math.max(THETA_MIN, Math.min(THETA_MAX, value));
  return Math.round(clamped * 10000) / 10000;
}

function buildStorageKey(userId: string, languageCode: LanguageCode): string {
  const safeUser = (userId || 'anon').trim() || 'anon';
  return `${STORAGE_PREFIX}:${safeUser}:${languageCode}`;
}

function createDefaultProfile(): IrtProfileState {
  return {
    theta: 0,
    attempts: 0,
    streakCorrect: 0,
    lastUpdated: new Date(0).toISOString(),
  };
}

/**
 * Converte um nível CEFR em parâmetro de dificuldade `b` na escala logística [-1.2, 1.2].
 */
export function cefrLevelToDifficulty(level: CEFRLevel): number {
  return CEFR_DIFFICULTY_MAP[level] ?? 0;
}

/**
 * Atualiza a habilidade estimada `theta` usando o modelo logístico 1PL (Rasch),
 * limitada ao intervalo `[-2.0, 2.0]`.
 */
export function estimateNextTheta(
  currentTheta: number,
  itemDifficulty: number,
  correct: boolean,
): number {
  const safeTheta = Number.isFinite(currentTheta) ? currentTheta : 0;
  const safeDifficulty = Number.isFinite(itemDifficulty) ? itemDifficulty : 0;
  const expectedProb = 1 / (1 + Math.exp(-(safeTheta - safeDifficulty)));
  const outcome = correct ? 1 : 0;
  const nextTheta = safeTheta + LEARNING_RATE * (outcome - expectedProb);
  return clampTheta(nextTheta);
}

/**
 * Resolve o nível de suporte adaptativo com base em `theta`.
 */
export function resolveAdaptiveDifficultyTier(theta: number): IrtDifficultyTier {
  const safeTheta = Number.isFinite(theta) ? theta : 0;
  if (safeTheta < -0.5) return 'supportive';
  if (safeTheta > 0.6) return 'challenging';
  return 'standard';
}

/**
 * Retorna metadados multilíngues e classes Tailwind WCAG AA (claro/escuro) para o tier.
 */
export function getIrtTierMeta(tier: IrtDifficultyTier): IrtTierMeta {
  switch (tier) {
    case 'supportive':
      return {
        tier: 'supportive',
        labelPt: 'Apoio Guiado',
        labelEn: 'Supportive',
        labelEs: 'Apoyo Guiado',
        descriptionPt:
          'Dicas extras e ritmo gradual para consolidar a base antes de avançar.',
        badgeClass:
          'bg-sky-100 text-sky-900 border border-sky-300 dark:bg-sky-950/70 dark:text-sky-200 dark:border-sky-700',
      };
    case 'challenging':
      return {
        tier: 'challenging',
        labelPt: 'Desafio Avançado',
        labelEn: 'Challenging',
        labelEs: 'Desafío Avanzado',
        descriptionPt:
          'Distratores mais próximos e menos pistas para acelerar a fluência.',
        badgeClass:
          'bg-amber-100 text-amber-950 border border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700',
      };
    case 'standard':
    default:
      return {
        tier: 'standard',
        labelPt: 'Ritmo Padrão',
        labelEn: 'Standard',
        labelEs: 'Ritmo Estándar',
        descriptionPt:
          'Equilíbrio ideal entre desafio e consolidação para o seu nível atual.',
        badgeClass:
          'bg-emerald-100 text-emerald-900 border border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-700',
      };
  }
}

/**
 * Carrega o perfil IRT do `localStorage` com fallback seguro para ambientes sem storage.
 */
export function loadIrtProfile(
  userId: string,
  languageCode: LanguageCode,
): IrtProfileState {
  const fallback = createDefaultProfile();
  if (typeof localStorage === 'undefined') return fallback;

  try {
    const raw = localStorage.getItem(buildStorageKey(userId, languageCode));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<IrtProfileState>;
    return {
      theta: clampTheta(typeof parsed.theta === 'number' ? parsed.theta : 0),
      attempts:
        typeof parsed.attempts === 'number' && parsed.attempts >= 0
          ? Math.floor(parsed.attempts)
          : 0,
      streakCorrect:
        typeof parsed.streakCorrect === 'number' && parsed.streakCorrect >= 0
          ? Math.floor(parsed.streakCorrect)
          : 0,
      lastUpdated:
        typeof parsed.lastUpdated === 'string' && parsed.lastUpdated.trim()
          ? parsed.lastUpdated
          : fallback.lastUpdated,
    };
  } catch {
    return fallback;
  }
}

/**
 * Persiste o perfil IRT no `localStorage` ignorando falhas de cota ou sandbox.
 */
export function saveIrtProfile(
  userId: string,
  languageCode: LanguageCode,
  next: IrtProfileState,
): void {
  if (typeof localStorage === 'undefined') return;
  try {
    const sanitized: IrtProfileState = {
      theta: clampTheta(next.theta),
      attempts: Math.max(0, Math.floor(next.attempts || 0)),
      streakCorrect: Math.max(0, Math.floor(next.streakCorrect || 0)),
      lastUpdated: next.lastUpdated || new Date().toISOString(),
    };
    localStorage.setItem(
      buildStorageKey(userId, languageCode),
      JSON.stringify(sanitized),
    );
  } catch {
    // Ignore storage quota or private-mode errors safely.
  }
}

/**
 * Registra o resultado de uma questão, recalcula `theta` pelo nível CEFR e persiste o perfil.
 */
export function recordIrtOutcome(
  userId: string,
  languageCode: LanguageCode,
  level: CEFRLevel,
  correct: boolean,
): IrtProfileState {
  const current = loadIrtProfile(userId, languageCode);
  const itemDifficulty = cefrLevelToDifficulty(level);
  const nextTheta = estimateNextTheta(current.theta, itemDifficulty, correct);
  const nextState: IrtProfileState = {
    theta: nextTheta,
    attempts: current.attempts + 1,
    streakCorrect: correct ? current.streakCorrect + 1 : 0,
    lastUpdated: new Date().toISOString(),
  };
  saveIrtProfile(userId, languageCode, nextState);
  return nextState;
}
