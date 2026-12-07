/**
 * @file src/utils/aiModerationEngine.ts
 * @description Motor híbrido de moderação do fórum: pré-filtro determinístico local (PII e toxicidade PT/EN/ES) com classificação opcional via Worker /api/moderate.
 * @exports moderateForumContentLocal, moderateForumContent, ForumModerationResult, ModerationSeverity
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { getSupabaseAccessToken } from './supabaseAuth';

export type ModerationSeverity = 'safe' | 'warn' | 'block';

export interface ForumModerationResult {
  allowed: boolean;
  severity: ModerationSeverity;
  categories: string[];
  reasonPt: string;
  engine: 'local' | 'worker' | 'gemini-2.5-flash';
}

const CPF_REGEX = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/;
const CARD_REGEX = /\b(?:\d[ -]*?){13,16}\b/;
const PHONE_REGEX = /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,3}\)?[\s.-]?)\d{4,5}[\s.-]?\d{4}\b/;
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;

const SEVERE_PROFANITY_REGEX =
  /\b(filho da puta|fdp|desgraçado|arrombado|vagabundo|otário|idiota|imbecil|seu lixo|morra|se mate|retardado|macaco|viado|bicha|puta|caralho|porra|fuck you|motherfucker|bitch|asshole|kill yourself|kys|nigger|faggot|retard|slut|whore|hijueputa|hijo de puta|maricon|cabron|gilipollas|imbecil|muérete)\b/i;

const MILD_WARN_REGEX =
  /\b(burro|calado|cala a boca|chato|inútil|stupid|shut up|loser|tonto|estúpido)\b/i;

const EXTERNAL_SPAM_LINK_REGEX =
  /\bhttps?:\/\/(?!fluentbridge\.pages\.dev|github\.com\/silaswf|youtube\.com|youtu\.be)[^\s]+/i;

export function moderateForumContentLocal(text: string): ForumModerationResult {
  const normalized = text.trim();
  if (!normalized) {
    return {
      allowed: true,
      severity: 'safe',
      categories: [],
      reasonPt: '',
      engine: 'local',
    };
  }

  const piiCategories: string[] = [];
  if (CPF_REGEX.test(normalized)) piiCategories.push('pii_cpf');
  if (CARD_REGEX.test(normalized)) piiCategories.push('pii_card');
  if (PHONE_REGEX.test(normalized)) piiCategories.push('pii_phone');
  if (EMAIL_REGEX.test(normalized)) piiCategories.push('pii_email');

  if (piiCategories.length > 0) {
    return {
      allowed: false,
      severity: 'block',
      categories: piiCategories,
      reasonPt:
        'Por segurança, não compartilhe dados pessoais (CPF, cartão, telefone ou e-mail) no fórum.',
      engine: 'local',
    };
  }

  if (SEVERE_PROFANITY_REGEX.test(normalized)) {
    return {
      allowed: false,
      severity: 'block',
      categories: ['harassment_profanity'],
      reasonPt:
        'Conteúdo bloqueado pela moderação: evite ofensas, assédio ou linguagem imprópria.',
      engine: 'local',
    };
  }

  if (EXTERNAL_SPAM_LINK_REGEX.test(normalized)) {
    return {
      allowed: false,
      severity: 'block',
      categories: ['external_spam_link'],
      reasonPt:
        'Por segurança, links externos suspeitos ou promocionais não são permitidos no fórum.',
      engine: 'local',
    };
  }

  if (MILD_WARN_REGEX.test(normalized)) {
    return {
      allowed: true,
      severity: 'warn',
      categories: ['mild_hostility'],
      reasonPt: 'Mantenha um tom respeitoso e colaborativo com os colegas.',
      engine: 'local',
    };
  }

  return {
    allowed: true,
    severity: 'safe',
    categories: [],
    reasonPt: '',
    engine: 'local',
  };
}

export async function moderateForumContent(
  text: string,
  options: { useWorker?: boolean; language?: string; context?: string } = {},
): Promise<ForumModerationResult> {
  const local = moderateForumContentLocal(text);
  if (local.severity === 'block') {
    return local;
  }

  const useWorker = options.useWorker ?? true;
  if (!useWorker || typeof fetch === 'undefined' || !DEFAULT_BACKEND_API_URL) {
    return local;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);

  try {
    let token: string | null = null;
    try {
      token = await getSupabaseAccessToken();
    } catch {
      token = null;
    }
    const res = await fetch(`${DEFAULT_BACKEND_API_URL}/api/moderate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: controller.signal,
      body: JSON.stringify({
        text,
        language: options.language ?? 'pt-BR',
        context: options.context ?? 'forum',
      }),
    });
    clearTimeout(timer);

    if (!res.ok) return local;
    const data = await res.json();
    if (!data || typeof data.severity !== 'string') return local;

    const severity: ModerationSeverity =
      data.severity === 'block' || data.severity === 'warn' ? data.severity : 'safe';

    return {
      allowed: severity !== 'block',
      severity,
      categories: Array.isArray(data.categories) ? data.categories.map(String) : local.categories,
      reasonPt: typeof data.reasonPt === 'string' && data.reasonPt ? data.reasonPt : local.reasonPt,
      engine: data.engine === 'gemini-2.5-flash' ? 'gemini-2.5-flash' : 'worker',
    };
  } catch {
    clearTimeout(timer);
    return local;
  }
}
