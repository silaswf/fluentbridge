/**
 * @file src/utils/tutorMemory.ts
 * @description Utilitário tutorMemory da camada de lógica do FluentBridge com memória pedagógica e perfil episódico (7/30/90 dias).
 * @exports PedagogicalMemorySummary, buildPedagogicalMemoryContext, EpisodicErrorPattern, EpisodicMemoryProfile, buildEpisodicMemoryProfile
 */
import type {
  LanguageCode,
  MistakeEntry,
  PronunciationHistoryEntry,
  VocabCard,
} from '../types/learning';

export interface PedagogicalMemorySummary {
  weakWords: string[];
  recentMistakes: string[];
  promptInstruction: string;
}

export interface EpisodicErrorPattern {
  pattern: string;
  category: 'grammar' | 'vocab' | 'pronunciation';
  count7d: number;
  count30d: number;
  count90d: number;
  lastSeenAt: string;
}

export interface EpisodicMemoryProfile {
  languageCode: LanguageCode;
  weakWords: string[];
  patterns7d: EpisodicErrorPattern[];
  patterns30d: EpisodicErrorPattern[];
  patterns90d: EpisodicErrorPattern[];
  allPatterns: EpisodicErrorPattern[];
  promptInjection: string;
  summaryCounts: {
    d7: number;
    d30: number;
    d90: number;
  };
}

export function buildPedagogicalMemoryContext(
  languageCode: LanguageCode,
  vocab: VocabCard[],
  mistakeBank: MistakeEntry[] | undefined,
): PedagogicalMemorySummary {
  const langVocab = vocab.filter((c) => (c.languageCode ?? 'en') === languageCode);
  const weakCards = [...langVocab]
    .filter((c) => c.strength === 'weak' || (c.lapses ?? 0) > 0 || c.reviewCount > 0)
    .sort((a, b) => {
      const scoreA = (a.strength === 'weak' ? -2 : a.strength === 'medium' ? 0 : 2) - (a.lapses ?? 0);
      const scoreB = (b.strength === 'weak' ? -2 : b.strength === 'medium' ? 0 : 2) - (b.lapses ?? 0);
      return scoreA - scoreB;
    })
    .slice(0, 5);

  const weakWords = weakCards.map((c) => c.word);
  const recentMistakes = (mistakeBank ?? [])
    .filter((m) => (m.languageCode ?? 'en') === languageCode && !m.resolved)
    .slice(0, 5)
    .map((m) => `${m.expectedAnswer} (erro: "${m.studentAnswer}")`);

  const parts: string[] = [];
  if (weakWords.length > 0) {
    parts.push(
      `Vocabulário prioritário do aluno no SRS para reforçar naturalmente na conversa: ${weakWords.join(', ')}.`,
    );
  }
  if (recentMistakes.length > 0) {
    parts.push(
      `Erros recentes do aluno no Caderno de Erros para corrigir com delicadeza se surgirem: ${recentMistakes.join('; ')}.`,
    );
  }

  return {
    weakWords,
    recentMistakes,
    promptInstruction: parts.join(' '),
  };
}

const MAX_EPISODIC_PROMPT_CHARS = 420;
const MS_PER_DAY = 86_400_000;

function resolveAgeDays(isoDate: string | undefined, nowMs: number): number | null {
  if (!isoDate) return null;
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return null;
  return Math.max(0, (nowMs - parsed) / MS_PER_DAY);
}

export function buildEpisodicMemoryProfile(
  languageCode: LanguageCode,
  vocab: VocabCard[] = [],
  mistakeBank: MistakeEntry[] = [],
  pronunciationHistory: PronunciationHistoryEntry[] = [],
  now: Date = new Date(),
): EpisodicMemoryProfile {
  const nowMs = now.getTime();
  const langVocab = vocab.filter((c) => (c.languageCode ?? 'en') === languageCode);
  const weakWords = [...langVocab]
    .filter((c) => c.strength === 'weak' || (c.lapses ?? 0) > 0)
    .sort((a, b) => {
      const scoreA = (a.strength === 'weak' ? -2 : a.strength === 'medium' ? 0 : 2) - (a.lapses ?? 0);
      const scoreB = (b.strength === 'weak' ? -2 : b.strength === 'medium' ? 0 : 2) - (b.lapses ?? 0);
      return scoreA - scoreB;
    })
    .slice(0, 6)
    .map((c) => c.word);

  const patternMap = new Map<string, EpisodicErrorPattern>();

  const recordHit = (
    key: string,
    label: string,
    category: 'grammar' | 'vocab' | 'pronunciation',
    createdAt: string,
  ) => {
    const ageDays = resolveAgeDays(createdAt, nowMs);
    if (ageDays !== null && ageDays > 90) return;

    const existing = patternMap.get(key) ?? {
      pattern: label,
      category,
      count7d: 0,
      count30d: 0,
      count90d: 0,
      lastSeenAt: createdAt,
    };

    if (ageDays === null || ageDays <= 7) existing.count7d += 1;
    if (ageDays === null || ageDays <= 30) existing.count30d += 1;
    existing.count90d += 1;

    if (createdAt && (!existing.lastSeenAt || createdAt > existing.lastSeenAt)) {
      existing.lastSeenAt = createdAt;
    }

    patternMap.set(key, existing);
  };

  for (const m of mistakeBank) {
    if ((m.languageCode ?? 'en') !== languageCode || m.resolved) continue;
    const category: 'grammar' | 'vocab' =
      m.skill === 'vocab' ? 'vocab' : 'grammar';
    const label = m.expectedAnswer?.trim() || m.prompt?.trim() || 'Erro recorrente';
    const key = `${category}:${label.toLowerCase()}`;
    recordHit(key, label, category, m.createdAt);
  }

  for (const p of pronunciationHistory) {
    if (p.languageCode !== languageCode) continue;
    for (const word of p.weakWords ?? []) {
      const clean = word.trim();
      if (!clean) continue;
      recordHit(`pronunciation:${clean.toLowerCase()}`, clean, 'pronunciation', p.createdAt);
    }
  }

  const allPatterns = Array.from(patternMap.values()).sort((a, b) => {
    const weightA = a.count7d * 4 + a.count30d * 2 + a.count90d;
    const weightB = b.count7d * 4 + b.count30d * 2 + b.count90d;
    return weightB - weightA;
  });

  const patterns7d = allPatterns.filter((p) => p.count7d > 0);
  const patterns30d = allPatterns.filter((p) => p.count30d > 0);
  const patterns90d = allPatterns.filter((p) => p.count90d > 0);

  const segments: string[] = [];
  if (weakWords.length > 0) {
    segments.push(`SRS: ${weakWords.slice(0, 4).join(', ')}`);
  }
  if (patterns7d.length > 0) {
    segments.push(
      `7d: ${patterns7d
        .slice(0, 3)
        .map((p) => `${p.pattern}(${p.count7d}x)`)
        .join(', ')}`,
    );
  }
  if (patterns30d.length > 0) {
    const extra30 = patterns30d
      .filter((p) => p.count7d === 0)
      .slice(0, 2)
      .map((p) => `${p.pattern}(${p.count30d}x)`);
    if (extra30.length > 0) {
      segments.push(`30d: ${extra30.join(', ')}`);
    }
  }
  if (patterns90d.length > 0 && segments.length < 3) {
    const extra90 = patterns90d
      .filter((p) => p.count30d === 0)
      .slice(0, 2)
      .map((p) => `${p.pattern}(${p.count90d}x)`);
    if (extra90.length > 0) {
      segments.push(`90d: ${extra90.join(', ')}`);
    }
  }

  let promptInjection =
    segments.length > 0 ? `Episodic memory (${languageCode}): ${segments.join(' | ')}.` : '';
  if (promptInjection.length > MAX_EPISODIC_PROMPT_CHARS) {
    promptInjection = `${promptInjection.slice(0, MAX_EPISODIC_PROMPT_CHARS - 3).trimEnd()}...`;
  }

  return {
    languageCode,
    weakWords,
    patterns7d,
    patterns30d,
    patterns90d,
    allPatterns,
    promptInjection,
    summaryCounts: {
      d7: patterns7d.length,
      d30: patterns30d.length,
      d90: patterns90d.length,
    },
  };
}
