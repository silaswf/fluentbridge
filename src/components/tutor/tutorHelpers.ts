/**
 * @file src/components/tutor/tutorHelpers.ts
 * @description Funções auxiliares puras do Tutor IA: parser de memória pedagógica e avaliador de missões de roleplay (legado isolado quando `tutorPedagogy=false`, rubrica híbrida F8 quando `true`).
 * @exports ParsedPedagogicalMemory, parsePedagogicalMemory, evaluateScenarioMissions, evaluateScenarioMissionsDetailed
 */
import { isTutorPedagogyActive } from '../../config/curriculumFlags';
import type { LanguageCode } from '../../types/learning';
import {
  evaluateMission,
  legacyGoalToRubric,
  type MissionEvaluationResult,
  type SemanticEvaluatorSignal,
} from '../../utils/tutor/tutorMissionRubric';

export interface ParsedPedagogicalMemory {
  weakWords: string[];
  recentMistakes: string[];
}

/**
 * Extrai palavras fracas do SRS e erros recentes do Caderno de Erros a partir da string de memória pedagógica.
 */
export function parsePedagogicalMemory(memory?: string): ParsedPedagogicalMemory {
  const text = memory?.trim() ?? '';
  if (!text) return { weakWords: [], recentMistakes: [] };

  const weakWords: string[] = [];
  const recentMistakes: string[] = [];

  const vocabMatch = text.match(
    /Vocabulário prioritário do aluno no SRS para reforçar naturalmente na conversa:\s*([^.]+)\.?/i,
  );
  if (vocabMatch?.[1]) {
    for (const item of vocabMatch[1].split(',')) {
      const clean = item.trim();
      if (clean) weakWords.push(clean);
    }
  }

  const mistakesMatch = text.match(
    /Erros recentes do aluno no Caderno de Erros para corrigir com delicadeza se surgirem:\s*([^.]+(?:\.[^.]+)*?)\.?$/i,
  );
  if (mistakesMatch?.[1]) {
    for (const item of mistakesMatch[1].split(';')) {
      const clean = item.trim().replace(/\.$/, '');
      if (clean) recentMistakes.push(clean);
    }
  }

  if (weakWords.length === 0 && recentMistakes.length === 0) {
    for (const item of text.split(/[;\n]/)) {
      const clean = item.trim();
      if (clean) recentMistakes.push(clean);
    }
  }

  return { weakWords, recentMistakes };
}

const PT_STOPWORDS = new Set([
  'para', 'com', 'por', 'uma', 'uns', 'umas', 'das', 'dos', 'que', 'seu', 'sua',
  'seus', 'suas', 'sobre', 'como', 'entre', 'apos', 'antes', 'durante', 'sem',
  'mais', 'menos', 'muito', 'fazer', 'dizer', 'falar', 'usar', 'forma',
]);

const PT_TO_EN_HINTS: Record<string, string[]> = {
  pedir: ['order', 'would like', 'can i', 'could i', 'please', 'want', 'ask'],
  solicitar: ['request', 'need', 'would like', 'could you', 'please'],
  cafe: ['coffee', 'latte', 'espresso', 'cappuccino', 'tea', 'cup'],
  bebida: ['drink', 'coffee', 'tea', 'water', 'juice'],
  comida: ['food', 'meal', 'dish', 'eat', 'menu'],
  preco: ['price', 'cost', 'how much', 'dollar', 'euro'],
  pagar: ['pay', 'card', 'cash', 'bill', 'check'],
  conta: ['bill', 'check', 'pay', 'total'],
  ajuda: ['help', 'assist', 'support', 'problem'],
  nome: ['name', 'called', 'i am', "i'm"],
  horario: ['time', 'when', 'schedule', 'hour', 'open', 'close'],
  hotel: ['hotel', 'room', 'reservation', 'check-in', 'booking'],
  quarto: ['room', 'bed', 'key', 'stay', 'night'],
  voo: ['flight', 'gate', 'boarding', 'airport', 'ticket'],
  passagem: ['ticket', 'seat', 'boarding', 'train', 'bus', 'flight'],
  entrevista: ['experience', 'work', 'job', 'role', 'skills', 'team'],
  experiencia: ['experience', 'worked', 'years', 'project', 'background'],
  medico: ['doctor', 'pain', 'feel', 'fever', 'symptom', 'medicine'],
  agradecer: ['thank', 'thanks', 'appreciate'],
  cumprimentar: ['hello', 'hi', 'good morning', 'good afternoon', 'nice to meet'],
  apresentar: ['name', 'from', 'work', 'nice to meet', 'hello'],
  confirmar: ['confirm', 'sure', 'yes', 'correct', 'right'],
};

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function evaluateScenarioMissionsDetailed(
  goalsPt: string[],
  studentMessages: string[],
  opts?: {
    languageCode?: LanguageCode;
    semanticSignals?: Array<SemanticEvaluatorSignal | null | undefined>;
  },
): MissionEvaluationResult[] {
  return goalsPt.map((goal, idx) => {
    const rubric = legacyGoalToRubric(goal, idx);
    return evaluateMission(rubric, studentMessages, {
      languageCode: opts?.languageCode,
      semanticSignal: opts?.semanticSignals?.[idx] ?? null,
    });
  });
}

export function evaluateScenarioMissions(
  goalsPt: string[],
  studentMessages: string[],
  opts?: {
    languageCode?: LanguageCode;
    semanticSignals?: Array<SemanticEvaluatorSignal | null | undefined>;
  },
): boolean[] {
  if (isTutorPedagogyActive()) {
    return evaluateScenarioMissionsDetailed(goalsPt, studentMessages, opts).map(
      (r) => r.completed,
    );
  }

  const normalizedMsgs = studentMessages.map(normalizeForMatch);
  const combined = normalizedMsgs.join(' ');

  return goalsPt.map((goal) => {
    if (!combined.trim()) return false;
    const normGoal = normalizeForMatch(goal);
    const tokens = normGoal
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length >= 3 && !PT_STOPWORDS.has(t));

    for (const token of tokens) {
      if (combined.includes(token)) return true;
      const hints = PT_TO_EN_HINTS[token];
      if (hints && hints.some((h) => combined.includes(h))) return true;
    }
    return false;
  });
}
