/**
 * @file src/utils/tutor/tutorPromptBuilder.ts
 * @description F8.3 — Construtor de prompt pedagógico e resiliente do Tutor IA: contexto da unidade, modelo do aluno, uso natural de vocabulário ao longo da missão (sem cota rígida por turno), imersão por CEFR e schema JSON retrocompatível.
 * @exports TutorPromptContext, buildTutorPrompt, buildTutorSystemInstruction
 */
import type {
  AITutorScenario,
  CEFRLevel,
  LanguageCode,
} from '../../types/learning';
import type { ErrorTag } from './errorTaxonomy';

export interface TutorPromptContext {
  languageCode: LanguageCode;
  level: CEFRLevel;
  scenario: AITutorScenario;
  persona?: { name: string; role: string; stancePt: string };
  unit?: {
    id: string;
    titlePt: string;
    canDoPt?: string;
    targetWords: string[];
    grammarFocus?: string[];
  };
  learner: {
    weakWords: string[];
    recentMistakes: Array<{
      errorTag: ErrorTag;
      expected: string;
      actual: string;
    }>;
    recurringTags?: Array<{ tag: Exclude<ErrorTag, 'unknown'>; count: number }>;
    mastery: Record<string, number>;
  };
  turn: number;
  immersion: boolean;
  /** Últimas mensagens resumidas para continuidade sem inflar tokens. */
  recentTurnsText?: string;
  /** IA-NEW-02: Memória episódica (7/30/90d) reconectada ao Tutor V2. */
  episodicSummary?: string;
  /** IA-NEW-02: Resumo pedagógico de revisão (SRS/palavras fracas). */
  pedagogicalMemory?: string;
}

const LANG_LABEL: Record<LanguageCode, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  it: 'Italian',
  de: 'German',
  ru: 'Russian',
  ja: 'Japanese',
  zh: 'Mandarin Chinese',
  ar: 'Arabic',
  nl: 'Dutch',
  af: 'Afrikaans',
  sv: 'Swedish',
  tr: 'Turkish',
  he: 'Hebrew',
  nb: 'Norwegian Bokmal',
  da: 'Danish',
  pt: 'Portuguese',
};

function getCefrComplexityInstruction(level: CEFRLevel): string {
  switch (level) {
    case 'A1':
      return 'Use short, high-frequency everyday sentences (5–10 words) and clear, supportive phrasing.';
    case 'A2':
      return 'Use simple connected sentences, basic past/future forms, and practical daily vocabulary.';
    case 'B1':
      return 'Use natural conversational paragraphs, connectors (because, although, when), and polite nuance.';
    case 'B2':
      return 'Use natural, idiomatic target-language discourse with subordinate clauses and register awareness.';
    case 'C1':
      return 'Use nuanced, sophisticated discourse, subtle pragmatics, and complex argumentation appropriate to C1.';
  }
}

export function buildTutorSystemInstruction(ctx: TutorPromptContext): string {
  const targetLang = LANG_LABEL[ctx.languageCode] ?? ctx.languageCode;
  const scaffoldLang = ctx.languageCode === 'pt' ? 'English' : 'Portuguese';

  return [
    `You are an expert, empathetic ${targetLang} conversation tutor inside FluentBridge Academy.`,
    `CEFR level: ${ctx.level}. ${getCefrComplexityInstruction(ctx.level)}`,
    ctx.immersion
      ? `IMMERSION RULE (STRICT): Reply, give feedback, and write suggestions 100% in ${targetLang}. Do NOT use ${scaffoldLang} anywhere in replyEn, feedbackPt, or suggestions.`
      : `SCAFFOLD RULE: Conduct the roleplay in ${targetLang} ("replyEn"), and provide concise pedagogical feedback in ${scaffoldLang} ("feedbackPt") plus translation ("replyPt").`,
    'NATURAL VOCABULARY RULE: Encourage the learner to use target vocabulary naturally across the mission (~3 target words over the whole conversation when contextually natural). NEVER force awkward vocabulary or turn the dialogue into a mechanical drill.',
    'CONSERVATIVE ERROR CORRECTION: Correct at most ONE confirmed error per turn. Never mark valid paraphrases or alternative natural phrasings as errors. Do NOT diagnose pronunciation from written text or raw STT alone.',
    'Do NOT invent curriculum facts, grammar rules, or unit data not present in the context.',
    'Always return valid JSON matching the requested schema.',
  ].join('\n');
}

export function buildTutorPrompt(ctx: TutorPromptContext): string {
  const targetLang = LANG_LABEL[ctx.languageCode] ?? ctx.languageCode;
  const blocks: string[] = [];

  const personaLine = ctx.persona
    ? `Persona: ${ctx.persona.name} (${ctx.persona.role}) — ${ctx.persona.stancePt}`
    : `Persona: ${ctx.scenario.personaName} (${ctx.scenario.personaRole})`;

  blocks.push(
    `[SCENARIO]\nTitle: ${ctx.scenario.titlePt}\nContext: ${ctx.scenario.settingPt}\n${personaLine}\nTurn: ${ctx.turn}`,
  );

  if (ctx.unit) {
    const unitLines: string[] = [
      `Unit: ${ctx.unit.titlePt} (${ctx.unit.id})`,
      `Mission Objective: ${ctx.unit.canDoPt?.trim() || ctx.unit.titlePt}`,
    ];
    const cleanWords = (ctx.unit.targetWords ?? []).filter((w) => w.trim()).slice(0, 8);
    if (cleanWords.length > 0) {
      unitLines.push(`Target Vocabulary (encourage naturally across mission): ${cleanWords.join(', ')}`);
    }
    const cleanGrammar = (ctx.unit.grammarFocus ?? []).filter((g) => g.trim()).slice(0, 4);
    if (cleanGrammar.length > 0) {
      unitLines.push(`Grammar Focus: ${cleanGrammar.join(' | ')}`);
    }
    blocks.push(`[UNIT CONTEXT]\n${unitLines.join('\n')}`);
  } else if (ctx.scenario.goalsPt?.length) {
    blocks.push(`[MISSION GOALS]\n${ctx.scenario.goalsPt.slice(0, 3).map((g, i) => `${i + 1}. ${g}`).join('\n')}`);
  }

  const learnerLines: string[] = [];
  const weakWords = (ctx.learner?.weakWords ?? []).filter(Boolean).slice(0, 6);
  if (weakWords.length > 0) {
    learnerLines.push(`Words needing gentle recycling: ${weakWords.join(', ')}`);
  }
  const episodic = ctx.episodicSummary?.trim().slice(0, 420);
  if (episodic) {
    learnerLines.push(`Episodic Error Profile (7/30/90d): ${episodic}`);
  }
  const pedMem = ctx.pedagogicalMemory?.trim().slice(0, 260);
  if (pedMem) {
    learnerLines.push(`Pedagogical Memory: ${pedMem}`);
  }
  const weakConcepts = Object.entries(ctx.learner?.mastery ?? {})
    .filter(([, score]) => typeof score === 'number' && Number.isFinite(score) && score < 0.65)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 4);
  if (weakConcepts.length > 0) {
    learnerLines.push(
      `Low-mastery concepts to reinforce subtly: ${weakConcepts
        .map(([k, v]) => `${k} (${Math.round(v * 100)}%)`)
        .join(', ')}`,
    );
  }
  const recentMistakes = (ctx.learner?.recentMistakes ?? [])
    .filter((m) => m.expected?.trim() && m.actual?.trim() && m.expected.trim() !== m.actual.trim())
    .slice(0, 4);
  if (recentMistakes.length > 0) {
    learnerLines.push(
      `Recent mistakes from lessons/placement: ${recentMistakes
        .map((m) => `[${m.errorTag}] "${m.actual}" -> "${m.expected}"`)
        .join('; ')}`,
    );
  }
  const recurring = (ctx.learner?.recurringTags ?? []).slice(0, 3);
  if (recurring.length > 0) {
    learnerLines.push(
      `Recurring error patterns: ${recurring.map((r) => `${r.tag} (${r.count}x)`).join(', ')}`,
    );
  }
  if (learnerLines.length > 0) {
    blocks.push(`[LEARNER MODEL]\n${learnerLines.join('\n')}`);
  }

  if (ctx.recentTurnsText?.trim()) {
    blocks.push(`[RECENT DIALOGUE]\n${ctx.recentTurnsText.trim()}`);
  }

  blocks.push(
    `[OUTPUT JSON SCHEMA]\nReturn ONLY a JSON object with:\n` +
      `{\n` +
      `  "replyEn": "natural reply in ${targetLang}",\n` +
      `  "replyPt": "translation or concise gloss",\n` +
      `  "feedbackPt": "at most 1 confirmed correction or positive reinforcement (empty string if none needed)",\n` +
      `  "correctedEn": "natural rewrite if there was a confirmed error, else empty string",\n` +
      `  "errorTags": ["one confirmed tag from tense|article|preposition|word_order|agreement|register|vocabulary|spelling, or empty array"],\n` +
      `  "targetWordsUsed": ["target words naturally used by the learner so far"],\n` +
      `  "targetWordsMissed": ["target words not yet used"],\n` +
      `  "missionProgress": 0.0,\n` +
      `  "missionEvaluations": [{ "goalIndex": 0, "status": "completed|partial|uncertain|contradicted", "evidence": ["brief quote"], "reason": "short justification" }],\n` +
      `  "suggestions": ["2 short natural reply options in ${targetLang}"]\n` +
      `}`,
  );

  return blocks.join('\n\n');
}
