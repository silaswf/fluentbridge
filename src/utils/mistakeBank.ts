/**
 * @file src/utils/mistakeBank.ts
 * @description Gerenciador do Caderno de Erros: registra, deduplica e marca como superados os erros do aluno.
 * @exports MAX_MISTAKE_BANK_ITEMS, sanitizeLgpdPiiSnippet, addMistakeEntry, addConfirmedTutorMistake, addConfirmedSecondaryMistake, markMistakeResolved, getActiveMistakesByLanguage
 */
import type { LanguageCode, MistakeEntry, SkillType } from '../types/learning';

export const MAX_MISTAKE_BANK_ITEMS = 150;

export function addMistakeEntry(
  existing: MistakeEntry[] | undefined,
  payload: {
    languageCode: LanguageCode;
    topicId: string;
    topicTitle: string;
    skill: SkillType | 'grammar' | 'vocab';
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
    /** F3/F8 — categoria taxonômica. */
    errorTag?: MistakeEntry['errorTag'];
    /** F8 — chave conceitual e confirmação LGPD. */
    conceptKey?: string;
    confirmed?: boolean;
  },
): MistakeEntry[] {
  const list = existing ?? [];
  const normExpected = payload.expectedAnswer.trim().toLowerCase();
  const idx = list.findIndex(
    (m) =>
      m.languageCode === payload.languageCode &&
      m.topicId === payload.topicId &&
      m.expectedAnswer.trim().toLowerCase() === normExpected,
  );

  // AUD-P2-09: sanitiza PII/segredos em toda entrada do mistakeBank (não só via Tutor)
  const safePrompt = sanitizeLgpdPiiSnippet(payload.prompt);
  const safeStudentAnswer = sanitizeLgpdPiiSnippet(payload.studentAnswer);
  const safeExpectedAnswer = sanitizeLgpdPiiSnippet(payload.expectedAnswer);
  const safeExplanation = sanitizeLgpdPiiSnippet(payload.explanation);

  const nowIso = new Date().toISOString();
  if (idx >= 0) {
    const updated = [...list];
    const current = updated[idx];
    updated[idx] = {
      ...current,
      studentAnswer: safeStudentAnswer || current.studentAnswer,
      explanation: safeExplanation || current.explanation,
      createdAt: nowIso,
      resolved: false,
      reviewCount: current.reviewCount,
      errorTag: payload.errorTag ?? current.errorTag,
      conceptKey: payload.conceptKey ?? current.conceptKey,
      confirmed: payload.confirmed ?? current.confirmed,
    };
    return updated;
  }

  const entry: MistakeEntry = {
    id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    languageCode: payload.languageCode,
    topicId: payload.topicId,
    topicTitle: payload.topicTitle,
    skill: payload.skill,
    prompt: safePrompt,
    studentAnswer: safeStudentAnswer,
    expectedAnswer: safeExpectedAnswer,
    explanation: safeExplanation,
    createdAt: nowIso,
    reviewCount: 0,
    resolved: false,
    errorTag: payload.errorTag,
    conceptKey: payload.conceptKey,
    confirmed: payload.confirmed,
  };

  return [entry, ...list].slice(0, MAX_MISTAKE_BANK_ITEMS);
}

/**
 * IA-04 / LGPD — Remove PII e segredos acidentais de snippets pedagógicos curtos
 * antes de persistir no `mistakeBank`.
 */
export function sanitizeLgpdPiiSnippet(value: string): string {
  return (value ?? '')
    .replace(/Bearer\s+[A-Za-z0-9\-._~+/]+=*/gi, 'Bearer [redacted]')
    .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[jwt]')
    .replace(/\bsb_secret_[A-Za-z0-9_-]+/g, '[secret]')
    .replace(/\bAIza[0-9A-Za-z_-]{20,}/g, '[api-key]')
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, '[cpf]')
    .replace(/\b(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2,3}\)?[\s-]?)?\d{4,5}[\s-]?\d{4}\b/g, '[phone]');
}

function clipLgpdSnippet(value: string, maxLen = 180): string {
  const clean = sanitizeLgpdPiiSnippet(value).trim().replace(/\s+/g, ' ');
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean;
}

/**
 * F8.4 — Registra erro confirmado do Tutor IA respeitando minimização LGPD:
 * - Nunca persiste `unknown` nem diagnósticos não confirmados (`confirmed === false`).
 * - Nunca armazena conversa completa (recorta apenas trecho mínimo do erro).
 * - Deduplica erros idênticos na mesma sessão/tópico.
 */
export function addConfirmedTutorMistake(
  existing: MistakeEntry[] | undefined,
  payload: {
    languageCode: LanguageCode;
    topicId: string;
    topicTitle: string;
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
    errorTag: MistakeEntry['errorTag'];
    conceptKey?: string;
    confirmed?: boolean;
  },
): MistakeEntry[] {
  if (payload.confirmed === false) return existing ?? [];
  if (!payload.errorTag || payload.errorTag === 'unknown') return existing ?? [];
  if (!payload.expectedAnswer.trim() || !payload.studentAnswer.trim()) {
    return existing ?? [];
  }
  return addMistakeEntry(existing, {
    ...payload,
    skill: 'writing',
    prompt: clipLgpdSnippet(payload.prompt, 140),
    studentAnswer: clipLgpdSnippet(payload.studentAnswer, 180),
    expectedAnswer: clipLgpdSnippet(payload.expectedAnswer, 180),
    explanation: clipLgpdSnippet(payload.explanation, 200),
    confirmed: true,
  });
}

/**
 * C8.2 (CUR-04) — Registra erro confirmado dos módulos secundários
 * (simulados/leitores/podcasts) com a mesma minimização LGPD do F8.4:
 * recorta prompt/resposta/esperado/explicação, exige resposta esperada e
 * resposta do aluno não vazias e marca `confirmed: true`. Diferente do
 * caminho do Tutor, `errorTag: 'unknown'` é aceito porque a confirmação aqui
 * é determinística (correção de MCQ/checkpoint), não diagnóstico de IA;
 * `skill` é preservada do chamador (reading/listening/grammar…).
 */
export function addConfirmedSecondaryMistake(
  existing: MistakeEntry[] | undefined,
  payload: {
    languageCode: LanguageCode;
    topicId: string;
    topicTitle: string;
    skill: MistakeEntry['skill'];
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
    errorTag?: MistakeEntry['errorTag'];
    conceptKey?: string;
    confirmed?: boolean;
  },
): MistakeEntry[] {
  if (payload.confirmed === false) return existing ?? [];
  if (!payload.expectedAnswer.trim() || !payload.studentAnswer.trim()) {
    return existing ?? [];
  }
  return addMistakeEntry(existing, {
    ...payload,
    prompt: clipLgpdSnippet(payload.prompt, 140),
    studentAnswer: clipLgpdSnippet(payload.studentAnswer, 180),
    expectedAnswer: clipLgpdSnippet(payload.expectedAnswer, 180),
    explanation: clipLgpdSnippet(payload.explanation, 200),
    confirmed: true,
  });
}

export function markMistakeResolved(
  existing: MistakeEntry[] | undefined,
  mistakeId: string,
  resolved = true,
): MistakeEntry[] {
  return (existing ?? []).map((m) =>
    m.id === mistakeId
      ? {
          ...m,
          resolved,
          reviewCount: m.reviewCount + 1,
        }
      : m,
  );
}

export function getActiveMistakesByLanguage(
  existing: MistakeEntry[] | undefined,
  languageCode: LanguageCode,
): MistakeEntry[] {
  return (existing ?? []).filter(
    (m) => m.languageCode === languageCode && !m.resolved,
  );
}

