/**
 * @file src/utils/tutor/tutorMissionRubric.ts
 * @description F8.2 — Arquitetura híbrida multilíngue de avaliação de missão do Tutor IA: Camada 1 determinística (17 idiomas + negação + anti-spoofing) + Camada 2 semântica IA, 4 estados rastreáveis e sinal de confiança declarado não-calibrado.
 * @exports MissionEvalStatus, ConfidenceBand, ConfidenceSource, MissionGoal, SemanticEvaluatorSignal, MissionEvaluationResult, evaluateMissionDeterministic, evaluateMission, legacyGoalToRubric
 */
import type { LanguageCode } from '../../types/learning';

export type MissionEvalStatus =
  | 'completed'
  | 'partial'
  | 'uncertain'
  | 'contradicted';

export type ConfidenceBand = 'high' | 'medium' | 'low';

export type ConfidenceSource =
  | 'deterministic'
  | 'hybrid_ai'
  | 'deterministic_fallback';

export type MissionSpeechAct =
  | 'request'
  | 'confirm'
  | 'negotiate'
  | 'apologize'
  | 'describe'
  | 'compare'
  | 'persuade'
  | 'narrate'
  | 'ask';

export interface MissionGoal {
  id: string;
  speechAct: MissionSpeechAct;
  requiredSlots: string[][];
  minWords?: number;
  mustAskQuestion?: boolean;
  targetWords?: string[];
  labelPt?: string;
  ambiguous?: boolean;
}

export interface SemanticEvaluatorSignal {
  status: MissionEvalStatus;
  evidence?: string[];
  reason?: string;
  matchedSlots?: string[];
  sourceModel?: string;
}

export interface MissionEvaluationResult {
  status: MissionEvalStatus;
  completed: boolean;
  progress: number;
  /** Sinal heurístico [0..1] — NÃO representa probabilidade estatística calibrada. */
  confidence: number;
  confidenceBand: ConfidenceBand;
  confidenceSource: ConfidenceSource;
  isCalibratedProbability: false;
  evidence: string[];
  reason: string;
  matchedSlots: string[];
  missingSlots: string[];
}

/**
 * Detectores multilíngues de negação de intenção / recusa / contradição nos 17 idiomas suportados.
 */
const CONTRADICTION_PATTERNS: RegExp[] = [
  // EN
  /\b(i\s+(?:do\s+not|don't|don’t|won't|will\s+not|refuse|never)\s+(?:want|need|ask|order|pay|book|agree|like))\b/i,
  /\b(no\s+thanks|forget\s+it|cancel\s+(?:the|my|this)|never\s+mind)\b/i,
  // PT
  /\b(n[aã]o\s+(?:quero|preciso|vou|aceito|pe[çc]o|concordo|gostaria)|esquece|cancela)\b/i,
  // ES
  /\b(no\s+(?:quiero|necesito|voy|acepto|pido|estoy\s+de\s+acuerdo)|olv[ií]dalo|cancela)\b/i,
  // FR
  /\b(je\s+ne\s+(?:veux|souhaite|demande|accepte)\s+pas|annulez|laissez\s+tomber)\b/i,
  // IT
  /\b(non\s+(?:voglio|vorrei|accetto|chiedo|ho\s+bisogno)|lascia\s+stare|annulla)\b/i,
  // DE
  /\b(ich\s+(?:will|m[öo]chte|brauche)\s+(?:nicht|kein\w*)|nein\s+danke|vergiss\s+es|stornieren)\b/i,
  // NL / AF
  /\b(ik\s+wil\s+(?:niet|geen)|ek\s+wil\s+nie|nee\s+dankie|annuleer)\b/i,
  // SV / NB / DA
  /\b(jag\s+vill\s+inte|jeg\s+vil\s+ikke|ikke\s+bestille|avbryt|nej\s+tack|nei\s+takk)\b/i,
  // TR
  /\b(istemiyorum|gerek\s+yok|iptal\s+et|hayır\s+teşekkürler)\b/i,
  // RU
  /(?:я\s+не\s+(?:хочу|буду|согласен|прошу)|отмените|не\s+надо)/i,
  // JA
  /(?:したくない|欲しくない|いらない|注文しない|キャンセル)/,
  // ZH
  /(?:不想|不要|不需要|取消|算了)/,
  // AR
  /(?:لا\s+أريد|لا\s+أحتاج|إلغاء|لا\s+شكرًا)/,
  // HE
  /(?:לא\s+רוצה|לא\s+צריך|לבטל|תודה\s+אבל\s+לא)/,
];

const QUESTION_STARTER_RE =
  /^(who|what|where|when|why|how|can|could|would|do|does|did|is|are|may|qu[eé]|cu[aá]l|d[oó]nde|cu[aá]ndo|c[oó]mo|qui|quel|comment|pourquoi|dove|come|perch[eé]|wer|was|wo|wann|wie|warum|onde|quando|como|por que|qual|кто|что|где|когда|почему|как|هل|ماذا|أين|מת[יי]|איפה|מה|למה|נכון)\b/i;

function normalizeText(text: string): string {
  return text.toLowerCase().trim();
}

function countTurnWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const cjk = trimmed.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/g);
  if (cjk && cjk.length >= 6 && cjk.length / Math.max(1, tokens.length) > 5) {
    return Math.max(tokens.length, Math.round(cjk.length / 2));
  }
  return tokens.length;
}

function hasContradiction(text: string): boolean {
  return CONTRADICTION_PATTERNS.some((re) => re.test(text));
}

function isKeywordSpoofing(text: string, matchedSlotCount: number): boolean {
  const tokens = text
    .toLowerCase()
    .replace(/[.,!?;:"'()[\]{}]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return false;

  // Repetição mecânica excessiva da mesma palavra no turno
  const freq = new Map<string, number>();
  for (const tok of tokens) {
    freq.set(tok, (freq.get(tok) ?? 0) + 1);
  }
  const maxFreq = Math.max(...freq.values());
  if (tokens.length >= 4 && maxFreq / tokens.length >= 0.5) {
    return true;
  }

  // Lista telegráfica de palavras-chave sem conectivos/verbos (ex: "bill check pay please")
  if (tokens.length <= 3 && matchedSlotCount >= 1 && !/[?？؟]/.test(text)) {
    const hasSentenceStructure =
      /\b(i|we|you|can|could|would|please|want|like|need|have|is|are|eu|queria|gostaria|posso|quero|yo|quiero|je|voudrais|ich|möchte)\b/i.test(
        text,
      ) || /[\u3040-\u30ff\u4e00-\u9fff\u0400-\u04ff\u0600-\u06ff\u0590-\u05ff]/.test(text);
    if (!hasSentenceStructure) return true;
  }

  return false;
}

function isQuestionTurn(text: string): boolean {
  return /[?？؟]/.test(text) || QUESTION_STARTER_RE.test(text.trim());
}

function toConfidenceBand(confidence: number): ConfidenceBand {
  if (confidence >= 0.75) return 'high';
  if (confidence >= 0.45) return 'medium';
  return 'low';
}

/**
 * Camada 1 (Determinística, síncrona, offline-safe, 17 idiomas):
 * verifica negação/contradição, keyword-spoofing, restrições estruturais e slots lexicais.
 */
export function evaluateMissionDeterministic(
  goal: MissionGoal,
  turns: string[],
  _languageCode: LanguageCode = 'en',
): MissionEvaluationResult {
  const cleanTurns = (turns ?? []).map((t) => t.trim()).filter(Boolean);
  if (cleanTurns.length === 0) {
    return {
      status: 'uncertain',
      completed: false,
      progress: 0,
      confidence: 0.2,
      confidenceBand: 'low',
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: [],
      reason: 'Nenhuma resposta do aluno recebida para esta missão.',
      matchedSlots: [],
      missingSlots: goal.requiredSlots.map((g) => g[0] ?? 'slot'),
    };
  }

  const combined = cleanTurns.join(' ');
  const combinedNorm = normalizeText(combined);

  // 1. Negação ou intenção contrária prevalece sobre qualquer palavra-chave isolada.
  const contradictingTurn = cleanTurns.find((t) => hasContradiction(t));
  if (contradictingTurn) {
    return {
      status: 'contradicted',
      completed: false,
      progress: 0,
      confidence: 0.85,
      confidenceBand: 'high',
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: [contradictingTurn],
      reason:
        'A resposta expressa recusa ou intenção contrária ao objetivo da missão.',
      matchedSlots: [],
      missingSlots: goal.requiredSlots.map((g) => g[0] ?? 'slot'),
    };
  }

  // 2. Correspondência de slots semânticos
  const matchedSlots: string[] = [];
  const missingSlots: string[] = [];
  for (const slotGroup of goal.requiredSlots) {
    const hit = slotGroup.find((kw) => combinedNorm.includes(kw.toLowerCase()));
    if (hit) {
      matchedSlots.push(hit);
    } else if (slotGroup[0]) {
      missingSlots.push(slotGroup[0]);
    }
  }

  const totalSlots = Math.max(1, goal.requiredSlots.length);
  const slotRatio = goal.requiredSlots.length === 0 ? 1 : matchedSlots.length / totalSlots;
  const wordCount = countTurnWords(combined);
  const minWordsOk = !goal.minWords || wordCount >= goal.minWords;
  const questionOk = !goal.mustAskQuestion || cleanTurns.some((t) => isQuestionTurn(t));
  const spoofed = cleanTurns.some((t) => isKeywordSpoofing(t, matchedSlots.length));

  if (spoofed) {
    return {
      status: 'uncertain',
      completed: false,
      progress: Math.min(0.4, slotRatio * 0.4),
      confidence: 0.35,
      confidenceBand: 'low',
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: cleanTurns.slice(-2),
      reason:
        'Palavras-chave detectadas sem estrutura comunicativa suficiente (repetição mecânica ou termo isolado).',
      matchedSlots,
      missingSlots,
    };
  }

  // Metas marcadas como ambíguas na auditoria F8.0 não podem concluir apenas por heurística rasa.
  if (goal.ambiguous && wordCount < 6) {
    return {
      status: 'uncertain',
      completed: false,
      progress: Math.min(0.5, slotRatio * 0.5),
      confidence: 0.4,
      confidenceBand: 'low',
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: cleanTurns.slice(-2),
      reason:
        'Objetivo amplo/ambíguo requer resposta mais elaborada ou confirmação semântica.',
      matchedSlots,
      missingSlots,
    };
  }

  if (matchedSlots.length === goal.requiredSlots.length && minWordsOk && questionOk) {
    const conf = goal.ambiguous ? 0.68 : 0.78;
    return {
      status: 'completed',
      completed: true,
      progress: 1,
      confidence: conf,
      confidenceBand: toConfidenceBand(conf),
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: cleanTurns.slice(-2),
      reason: 'Requisitos comunicativos e estruturais da missão atendidos.',
      matchedSlots,
      missingSlots: [],
    };
  }

  const hasNoSlotsNeeded = goal.requiredSlots.length === 0;
  if (matchedSlots.length > 0 || (hasNoSlotsNeeded && minWordsOk && wordCount >= 4 && questionOk)) {
    const prog = Math.max(0.25, Math.min(0.85, slotRatio * 0.8 + (minWordsOk ? 0.1 : 0)));
    return {
      status: 'partial',
      completed: false,
      progress: Number(prog.toFixed(2)),
      confidence: 0.55,
      confidenceBand: 'medium',
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: cleanTurns.slice(-2),
      reason: !minWordsOk
        ? `Progresso parcial: amplie um pouco a resposta (mín. ${goal.minWords} palavras).`
        : !questionOk
          ? 'Progresso parcial: faça uma pergunta direta para concluir a missão.'
          : 'Progresso parcial: parte dos elementos comunicativos já foi atendida.',
      matchedSlots,
      missingSlots,
    };
  }

  return {
    status: 'uncertain',
    completed: false,
    progress: 0.15,
    confidence: 0.3,
    confidenceBand: 'low',
    confidenceSource: 'deterministic',
    isCalibratedProbability: false,
    evidence: cleanTurns.slice(-1),
    reason: 'Intenção comunicativa ainda incerta em relação ao objetivo proposto.',
    matchedSlots,
    missingSlots,
  };
}

/**
 * Arquitetura híbrida oficial F8.2:
 * combina Camada 1 determinística (guardrails multilíngues) com Camada 2 semântica IA (`semanticSignal`).
 * - Negação ou spoofing na Camada 1 bloqueia conclusão mesmo se a IA sugerir `completed`.
 * - Sem `semanticSignal` válido, degrada com segurança (`deterministic_fallback`).
 */
export function evaluateMission(
  goal: MissionGoal,
  turns: string[],
  opts?: {
    languageCode?: LanguageCode;
    semanticSignal?: SemanticEvaluatorSignal | null;
  },
): MissionEvaluationResult {
  const layer1 = evaluateMissionDeterministic(goal, turns, opts?.languageCode ?? 'en');
  const signal = opts?.semanticSignal;

  if (!signal) {
    return {
      ...layer1,
      confidenceSource: 'deterministic_fallback',
    };
  }

  // Guardrails da Camada 1 têm prioridade absoluta sobre falso positivo da IA.
  if (layer1.status === 'contradicted') {
    return {
      ...layer1,
      confidenceSource: 'hybrid_ai',
    };
  }

  const cleanTurns = (turns ?? []).map((t) => t.trim()).filter(Boolean);
  const combined = cleanTurns.join(' ');

  if (
    layer1.reason.includes('repetição mecânica') ||
    layer1.reason.includes('termo isolado') ||
    countTurnWords(combined) <= 2
  ) {
    return {
      ...layer1,
      status: 'uncertain',
      completed: false,
      confidenceSource: 'hybrid_ai',
    };
  }

  const minWordsOk = !goal.minWords || countTurnWords(combined) >= goal.minWords;
  const questionOk = !goal.mustAskQuestion || cleanTurns.some((t) => isQuestionTurn(t));

  if (signal.status === 'contradicted') {
    return {
      status: 'contradicted',
      completed: false,
      progress: 0,
      confidence: 0.85,
      confidenceBand: 'high',
      confidenceSource: 'hybrid_ai',
      isCalibratedProbability: false,
      evidence: signal.evidence?.length ? signal.evidence : layer1.evidence,
      reason: signal.reason || 'A avaliação semântica identificou intenção contrária à missão.',
      matchedSlots: layer1.matchedSlots,
      missingSlots: layer1.missingSlots,
    };
  }

  if (signal.status === 'completed' && minWordsOk && questionOk) {
    const conf = 0.86;
    return {
      status: 'completed',
      completed: true,
      progress: 1,
      confidence: conf,
      confidenceBand: toConfidenceBand(conf),
      confidenceSource: 'hybrid_ai',
      isCalibratedProbability: false,
      evidence: signal.evidence?.length ? signal.evidence : layer1.evidence,
      reason: signal.reason || 'Missão concluída com validação semântica e estrutural.',
      matchedSlots: signal.matchedSlots?.length ? signal.matchedSlots : layer1.matchedSlots,
      missingSlots: [],
    };
  }

  if (signal.status === 'partial' || (signal.status === 'completed' && (!minWordsOk || !questionOk))) {
    const conf = 0.62;
    return {
      status: 'partial',
      completed: false,
      progress: Math.max(layer1.progress, 0.55),
      confidence: conf,
      confidenceBand: toConfidenceBand(conf),
      confidenceSource: 'hybrid_ai',
      isCalibratedProbability: false,
      evidence: signal.evidence?.length ? signal.evidence : layer1.evidence,
      reason:
        !minWordsOk || !questionOk
          ? layer1.reason
          : signal.reason || 'Progresso parcial validado semanticamente.',
      matchedSlots: signal.matchedSlots?.length ? signal.matchedSlots : layer1.matchedSlots,
      missingSlots: layer1.missingSlots,
    };
  }

  return {
    status: 'uncertain',
    completed: false,
    progress: Math.min(layer1.progress, 0.35),
    confidence: 0.38,
    confidenceBand: 'low',
    confidenceSource: 'hybrid_ai',
    isCalibratedProbability: false,
    evidence: signal.evidence?.length ? signal.evidence : layer1.evidence,
    reason: signal.reason || 'Resposta ambígua; peça esclarecimento ao aluno antes de concluir.',
    matchedSlots: layer1.matchedSlots,
    missingSlots: layer1.missingSlots,
  };
}

/**
 * Converte metas legadas (`goalsPt`) para `MissionGoal` usando apenas regras auditadas
 * com fallback conservador (`ambiguous: true`) quando a meta não tem mapeamento inequívoco.
 */
export function legacyGoalToRubric(
  goalText: string,
  index = 0,
): MissionGoal {
  const lower = (goalText ?? '').toLowerCase();
  const id = `goal-${index + 1}`;

  if (/(pedir|conta|pagar|bill|check|cuenta|addition|conto|rechnung|сч[её]т|お会計|结账|الحساب|חשבון|hesap)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'request',
      requiredSlots: [
        ['bill', 'check', 'pay', 'card', 'cash', 'conta', 'pagar', 'cuenta', 'addition', 'conto', 'rechnung', 'счёт', 'счет', 'お会計', '结账', 'الحساب', 'חשבון', 'hesap', 'regning'],
      ],
      minWords: 4,
      mustAskQuestion: false,
      ambiguous: false,
    };
  }

  if (/(cumpriment|saudar|apresent|greet|hello|introduc)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'confirm',
      requiredSlots: [
        ['hello', 'hi', 'good', 'name', 'olá', 'oi', 'hola', 'bonjour', 'salut', 'ciao', 'hallo', 'привет', 'здравствуйте', 'こんにちは', '你好', 'مرحبا', 'שלום', 'merhaba', 'hei'],
      ],
      minWords: 3,
      ambiguous: false,
    };
  }

  if (/(pergunt|pre[çc]o|hor[aá]rio|dire[çc][aã]o|onde|how much|where|when|price|ask|question)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'ask',
      requiredSlots: [],
      minWords: 4,
      mustAskQuestion: true,
      ambiguous: false,
    };
  }

  if (/(pedir|solicit|encomend|order|reserv|book|hotel|quarto|mesa|caf[eé]|comida|menu|ticket|passagem)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'request',
      requiredSlots: [],
      minWords: 5,
      ambiguous: false,
    };
  }

  if (/(agradec|desculp|thank|apolog|sorry|excuse)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'apologize',
      requiredSlots: [
        ['thank', 'thanks', 'sorry', 'excuse', 'apologize', 'obrigad', 'desculp', 'gracias', 'perdón', 'merci', 'désolé', 'grazie', 'scusa', 'danke', 'entschuldigung', 'спасибо', 'извините', 'ありがとう', 'すみません', '谢谢', '对不起', 'شكرا', 'آسف', 'תודה', 'סליחה', 'teşekkür', 'özür', 'takk', 'unnskyld'],
      ],
      minWords: 3,
      ambiguous: false,
    };
  }

  if (/(compar|negoci|argument|opini|concord|discord|prefer|escolh)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'negotiate',
      requiredSlots: [],
      minWords: 6,
      ambiguous: false,
    };
  }

  // Fallback conservador auditado: nunca conclui por 1 palavra solta.
  return {
    id,
    labelPt: goalText,
    speechAct: 'describe',
    requiredSlots: [],
    minWords: 5,
    ambiguous: true,
  };
}
