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
 * Normaliza texto preservando scripts não-latinos e tratando o `İ` maiúsculo turco (U+0130)
 * antes de `.toLowerCase()` para evitar `i\u0307` e falhas com `\b` / `/i`.
 */
function normalizeForPatterns(text: string): string {
  return String(text ?? '')
    .replace(/\u0130/g, 'i')
    .normalize('NFC')
    .toLowerCase()
    .replace(/i\u0307/g, 'i')
    .trim();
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
  // DE (inclui Satzklammer no mesmo período, ex.: "Ich möchte die Rechnung noch nicht bezahlen")
  /\b(ich\s+(?:will|m[öo]chte|brauche|h[äa]tte)\b[^.!?,;]{0,60}\b(?:noch\s+)?(?:nicht|kein\w*)|nein\s+danke|vergiss\s+es|stornieren)\b/i,
  // NL / AF (inclui negação pós-objeto no campo médio)
  /\b(ik\s+wil\b[^.!?,;]{0,50}\b(?:nog\s+)?(?:niet|geen)|ek\s+wil\b[^.!?,;]{0,50}\bnie\b|nee\s+dankie|annuleer)\b/i,
  // SV / NB / DA
  /\b(jag\s+vill\b[^.!?,;]{0,50}\binte\b|jeg\s+vil\b[^.!?,;]{0,50}\bikke\b|ikke\s+bestille|avbryt|nej\s+tack|nei\s+takk|nej\s+tak)\b/i,
  // TR (fronteiras Unicode-safe para İ/ı/ş/ğ/ü/ö/ç)
  /(?:^|[^\p{L}\p{N}])(istemiyorum|gerek\s+yok|iptal\s+et|hay[ıi]r\s+te[şs]ekk[üu]rler|getirmeyin|istemem)(?=$|[^\p{L}\p{N}])/iu,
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
  /^(who|what|where|when|why|how|can|could|would|do|does|did|is|are|may|qu[eé]|cu[aá]l|d[oó]nde|cu[aá]ndo|c[oó]mo|cu[aá]nto|qui|quel|quelle|comment|pourquoi|combien|dove|come|perch[eé]|quanto|wer|was|wo|wann|wie|warum|wie\s+viel|onde|quando|como|por\s+que|qual|quanto|wie|wat|waar|wanneer|waarom|hoe|hoeveel|hoekom|mag|kunt|vem|vad|var|n[äa]r|varf[öo]r|hur|f[åa]r|hvem|hva|hvad|hvor|hvorn[åa]r|hvorfor|hvordan|m[åa]|kim|ne|nerede|ne\s+zaman|neden|nas[ıi]l|ka[çc]|hangi|кто|что|где|когда|почему|как|сколько|هل|ماذا|أين|كم|متى|كيف|מת[יי]|איפה|מה|למה|איך|כמה|האם|נכון)(?=$|[\s,?!.])/iu;

const CJK_QUESTION_RE = /(?:か|ですか|ますか|[吗嗎呢])[。.]?$/;
const TURKISH_QUESTION_CLITIC_RE =
  /(?:^|\s)m[ıiuü](?:y[ıiuü]m|s[ıiuü]n|s[ıiuü]n[ıiuü]z|y[ıiuü]z)?(?=$|[\s?!.,])/iu;

function normalizeText(text: string): string {
  return normalizeForPatterns(text);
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
  const norm = normalizeForPatterns(text);
  return CONTRADICTION_PATTERNS.some((re) => re.test(norm));
}

function isKeywordSpoofing(text: string, matchedSlotCount: number): boolean {
  const norm = normalizeForPatterns(text);
  const tokens = norm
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

  // Lista telegráfica de palavras-chave sem conectivos/verbos (ex: "bill check pay please" ou "お会計")
  if (tokens.length <= 3 && matchedSlotCount >= 1 && !/[?？؟]/.test(text)) {
    const hasLatinSentenceStructure =
      /(?:^|[^\p{L}\p{N}])(i|we|you|can|could|would|please|want|like|need|have|is|are|eu|queria|gostaria|posso|quero|yo|quiero|quisiera|por\s+favor|je|voudrais|ich|m[öo]chte|vorrei|posso|pu[òo]|scusi|per\s+favore|voglio|grazie|ik|mag|kan|wil|graag|alstublieft|alsjeblieft|ek|asseblief|ons|jag|vill|skulle|tack|f[åa]|jeg|m[åa]|bede|takk|tak|v[æa]r|ben|l[üu]tfen|alabilir|istiyorum|miyim|m[ıi]s[ıi]n[ıi]z|affedersiniz|te[şs]ekk[üu]r)(?=$|[^\p{L}\p{N}])/iu.test(
        norm,
      );
    const cjkChars = (norm.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/g) ?? []).length;
    const hasNonLatinSentenceStructure =
      cjkChars >= 4 ||
      (tokens.length >= 2 && /[\u0400-\u04ff\u0600-\u06ff\u0590-\u05ff]/.test(norm));

    if (!hasLatinSentenceStructure && !hasNonLatinSentenceStructure) {
      return true;
    }
  }

  return false;
}

function isQuestionTurn(text: string): boolean {
  const norm = normalizeForPatterns(text);
  return (
    /[?？؟]/.test(text) ||
    QUESTION_STARTER_RE.test(norm) ||
    CJK_QUESTION_RE.test(norm) ||
    TURKISH_QUESTION_CLITIC_RE.test(norm)
  );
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

  // 1. AUD-P2-07: Negação/recusa prevalece quando ocorre no turno que trata dos slots desta meta
  //    (ou em sessão curta de 1 turno), evitando que recusa educada em outra meta envenene todas.
  const goalSlotKeywords = goal.requiredSlots.flat().map((kw) => normalizeForPatterns(kw)).filter(Boolean);
  const relevantContradictingTurn = cleanTurns.find((t) => {
    if (!hasContradiction(t)) return false;
    if (cleanTurns.length <= 1 || goalSlotKeywords.length === 0) return true;
    const tNorm = normalizeText(t);
    return goalSlotKeywords.some((kw) => tNorm.includes(kw));
  });
  if (relevantContradictingTurn) {
    return {
      status: 'contradicted',
      completed: false,
      progress: 0,
      confidence: 0.85,
      confidenceBand: 'high',
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: [relevantContradictingTurn],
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
    const hit = slotGroup.find((kw) => combinedNorm.includes(normalizeForPatterns(kw)));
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

  // Metas marcadas como ambíguas na auditoria F8.0 sem slots nem pergunta explícita nunca auto-concluem apenas na Camada 1.
  if (goal.ambiguous && goal.requiredSlots.length === 0 && !goal.mustAskQuestion) {
    if (wordCount < 6) {
      return {
        status: 'uncertain',
        completed: false,
        progress: Math.min(0.45, slotRatio * 0.45),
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
    return {
      status: 'partial',
      completed: false,
      progress: 0.55,
      confidence: 0.52,
      confidenceBand: 'medium',
      confidenceSource: 'deterministic',
      isCalibratedProbability: false,
      evidence: cleanTurns.slice(-2),
      reason:
        'Objetivo amplo em progresso: aguardando confirmação semântica da intenção completa.',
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
  const lower = normalizeForPatterns(goalText ?? '');
  const id = `goal-${index + 1}`;

  if (/(conta|pagar|bill|check|pay|cuenta|abonar|addition|payer|conto|saldare|rechnung|bezahlen|сч[её]т|расплат|お会計|会計|结账|账单|الحساب|الفاتورة|חשבון|hesap|hesab|fatura|rekening|afrekenen|notan|räkning|regning|betale|betala)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'request',
      requiredSlots: [
        [
          'bill', 'check', 'pay', 'card', 'cash', 'conta', 'pagar', 'cuenta', 'abonar',
          'addition', 'payer', 'conto', 'saldare', 'rechnung', 'bezahlen',
          'счёт', 'счет', 'расплатиться', 'お会計', '会計', '结账', '账单',
          'الحساب', 'الفاتورة', 'חשבון', 'hesap', 'hesabı', 'hesabi', 'fatura',
          'rekening', 'afrekenen', 'notan', 'nota', 'räkningen', 'räkning',
          'regning', 'regningen', 'betale', 'betala',
        ],
      ],
      minWords: 4,
      mustAskQuestion: false,
      ambiguous: false,
    };
  }

  if (/(cumpriment|saudar|apresent|greet|hello|introduc|salut|saluda|begrüß|groet|hälsa|hils|selam|привет|挨拶|打招呼|تحية|ברכה)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'confirm',
      requiredSlots: [
        [
          'hello', 'hi', 'good', 'name', 'olá', 'oi', 'hola', 'bonjour', 'salut',
          'ciao', 'buongiorno', 'hallo', 'guten', 'привет', 'здравствуйте',
          'こんにちは', 'はじめまして', '你好', '您好', 'مرحبا', 'أهلا', 'שלום',
          'merhaba', 'selam', 'hei', 'hej', 'god dag', 'goedendag', 'goeie',
        ],
      ],
      minWords: 3,
      ambiguous: false,
    };
  }

  if (/(pergunt|pre[çc]o|hor[aá]rio|dire[çc][aã]o|onde|how much|where|when|price|ask|question|koster|kostar|kost|fiyat|cu[aá]nto|combien|quanto|wie viel|сколько|كم|כמה|いくら|多少钱)/i.test(lower)) {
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

  if (
    !/(desculp|apolog)/i.test(lower) &&
    /(pedir|solicit|encomend|order|reserv|book|hotel|quarto|mesa|caf[eé]|comida|bebida|menu|ticket|passagem|latte|coffee|caffè|koffie|kaffe|kahve|bestell|bestäl|sipari[şs]|заказ|注文|点餐|اطلب|להזמין)/i.test(lower)
  ) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'request',
      requiredSlots: [
        [
          'coffee', 'latte', 'espresso', 'tea', 'water', 'food', 'meal', 'menu',
          'order', 'table', 'room', 'reservation', 'book', 'ticket', 'would like',
          'can i', 'could i', 'please', 'café', 'cafe', 'quarto', 'mesa', 'passagem',
          'caffè', 'vorrei', 'koffie', 'mag ik', 'alstublieft', 'asseblief',
          'kaffe', 'tack', 'kahve', 'lütfen', 'takk', 'tak', 'bitte', 'merci',
          'quiero', 'quisiera', 'кофе', 'билет', 'номер', 'コーヒー', '注文',
          '咖啡', '点', 'قهوة', 'حجز', 'קפה', 'חדר',
        ],
      ],
      minWords: 4,
      ambiguous: false,
    };
  }

  if (/(agradec|desculp|thank|apolog|sorry|excuse|merci|grazie|danke|bedank|dankie|tack|teşekkür|takk|tak|спасибо|ありがとう|谢谢|شكرا|תודה)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'apologize',
      requiredSlots: [
        [
          'thank', 'thanks', 'sorry', 'excuse', 'apologize', 'obrigad', 'desculp',
          'gracias', 'perdón', 'merci', 'désolé', 'grazie', 'scusa', 'danke',
          'entschuldigung', 'dank', 'bedankt', 'dankie', 'jammer', 'спасибо',
          'извините', 'ありがとう', 'すみません', '谢谢', '对不起', 'شكرا', 'آسف',
          'תודה', 'סליחה', 'teşekkür', 'özür', 'tack', 'ursäkta', 'takk',
          'unnskyld', 'tak', 'undskyld',
        ],
      ],
      minWords: 3,
      ambiguous: false,
    };
  }

  if (/(compar|negoci|argument|opini|concord|discord|prefer|escolh|negotiat|compromis|propos)/i.test(lower)) {
    return {
      id,
      labelPt: goalText,
      speechAct: 'negotiate',
      requiredSlots: [],
      minWords: 6,
      ambiguous: false,
    };
  }

  // Fallback conservador auditado: nunca auto-conclui na Camada 1 sem evidência semântica.
  return {
    id,
    labelPt: goalText,
    speechAct: 'describe',
    requiredSlots: [],
    minWords: 5,
    ambiguous: true,
  };
}
