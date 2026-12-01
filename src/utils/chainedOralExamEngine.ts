/**
 * @file src/utils/chainedOralExamEngine.ts
 * @description Motor determinístico de exame oral encadeado (Partes 1, 2 e 3) com extração de conceitos-chave e avaliação CEFR.
 * @exports ChainedOralTurn, ChainedOralSession, createChainedOralSession, extractKeyConcepts, generateNextOralTurn, evaluateChainedOralSession
 */
import type { CEFRLevel, LanguageCode } from '../types/learning';

export interface ChainedOralTurn {
  part: 1 | 2 | 3;
  examinerPrompt: string;
  studentResponse?: string;
  detectedKeywords?: string[];
}

export interface ChainedOralSession {
  id: string;
  languageCode: LanguageCode;
  targetLevel: CEFRLevel;
  turns: ChainedOralTurn[];
  completed: boolean;
  finalScore?: number;
  cefrEstimate?: CEFRLevel;
  feedbackPt?: string;
}

const STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'have', 'was', 'are', 'were', 'been',
  'but', 'not', 'you', 'your', 'they', 'their', 'about', 'would', 'could', 'there', 'which',
  'when', 'what', 'where', 'will', 'just', 'like', 'very', 'really', 'also', 'some', 'more',
  'usually', 'always', 'never', 'often', 'sometimes', 'every', 'today', 'yesterday', 'tomorrow',
  'actually', 'basically', 'maybe', 'probably', 'things', 'something', 'anything',
  'que', 'para', 'com', 'uma', 'uns', 'umas', 'por', 'mais', 'como', 'mas', 'não', 'nao',
  'isso', 'isto', 'aqui', 'muito', 'muita', 'sobre', 'entre', 'depois', 'antes', 'porque',
  'los', 'las', 'una', 'unos', 'con', 'por', 'para', 'pero', 'como', 'muy', 'todo', 'esta',
  'les', 'des', 'une', 'avec', 'pour', 'dans', 'mais', 'plus', 'très', 'tres', 'tout', 'cette',
  'der', 'die', 'das', 'und', 'mit', 'für', 'fur', 'ein', 'eine', 'nicht', 'auch', 'sehr',
  'gli', 'con', 'per', 'una', 'sono', 'molto', 'anche', 'questo', 'questa', 'come',
]);

const PART1_PROMPTS: Partial<Record<LanguageCode, string>> = {
  en: 'Let us start Part 1. Tell me about your daily routine or a hobby you enjoy in your free time.',
  es: 'Empecemos la Parte 1. Háblame de tu rutina diaria o de un pasatiempo que disfrutes en tu tiempo libre.',
  fr: 'Commençons la Partie 1. Parlez-moi de votre routine quotidienne ou d’un loisir que vous aimez.',
  de: 'Beginnen wir mit Teil 1. Erzählen Sie mir von Ihrem Alltag oder einem Hobby in Ihrer Freizeit.',
  it: 'Iniziamo la Parte 1. Parlami della tua routine quotidiana o di un hobby che ti piace.',
  pt: 'Vamos começar a Parte 1. Conte-me sobre a sua rotina diária ou um hobby que você gosta de fazer.',
};

function buildPart2Prompt(languageCode: LanguageCode, keyword: string): string {
  const templates: Partial<Record<LanguageCode, string>> = {
    en: `Interesting! You mentioned "${keyword}". Can you describe a memorable experience related to ${keyword} and explain why it mattered to you?`,
    es: `¡Qué interesante! Mencionaste "${keyword}". ¿Puedes describir una experiencia memorable relacionada con ${keyword} y explicar por qué fue importante?`,
    fr: `Très intéressant ! Vous avez mentionné « ${keyword} ». Pouvez-vous décrire une expérience marquante liée à ${keyword} ?`,
    de: `Interessant! Sie haben „${keyword}“ erwähnt. Können Sie ein besonderes Erlebnis im Zusammenhang mit ${keyword} beschreiben?`,
    it: `Interessante! Hai menzionato "${keyword}". Puoi descrivere un’esperienza memorabile legata a ${keyword}?`,
    pt: `Interessante! Você mencionou "${keyword}". Pode descrever uma experiência marcante ligada a ${keyword} e explicar por que foi importante?`,
  };
  return (
    templates[languageCode] ??
    `(${languageCode.toUpperCase()}) Part 2 — Follow-up on "${keyword}": please describe a specific situation or experience involving ${keyword}.`
  );
}

function buildPart3Prompt(languageCode: LanguageCode, keyword: string): string {
  const templates: Partial<Record<LanguageCode, string>> = {
    en: `Moving to Part 3: thinking more broadly about "${keyword}", how do you think ${keyword} impacts society or people’s future choices?`,
    es: `Pasemos a la Parte 3: pensando de forma más amplia sobre "${keyword}", ¿cómo crees que ${keyword} influye en la sociedad actual?`,
    fr: `Passons à la Partie 3 : d’un point de vue plus général sur « ${keyword} », quel impact ${keyword} a-t-il sur la société ?`,
    de: `Kommen wir zu Teil 3: Wenn man allgemeiner über „${keyword}“ nachdenkt, welchen Einfluss hat ${keyword} auf unsere Gesellschaft?`,
    it: `Passiamo alla Parte 3: riflettendo in modo più ampio su "${keyword}", quale impatto ha ${keyword} sulla società di oggi?`,
    pt: `Passando para a Parte 3: pensando de forma mais ampla sobre "${keyword}", qual impacto ${keyword} tem na sociedade e no futuro das pessoas?`,
  };
  return (
    templates[languageCode] ??
    `(${languageCode.toUpperCase()}) Part 3 — Deeper discussion on "${keyword}": what are the long-term benefits or challenges of ${keyword}?`
  );
}

export function extractKeyConcepts(text: string): string[] {
  const cleaned = text
    .replace(/[.,!?;:"'()[\]{}«»„“”]/g, ' ')
    .trim();
  if (!cleaned) return [];

  const tokens = cleaned.split(/\s+/).filter(Boolean);
  const concepts: string[] = [];
  const seen = new Set<string>();

  for (const raw of tokens) {
    const lower = raw.toLowerCase();
    const isCjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(raw);
    if (!isCjk && raw.length < 4) continue;
    if (STOPWORDS.has(lower)) continue;
    if (seen.has(lower)) continue;
    seen.add(lower);
    concepts.push(raw);
    if (concepts.length >= 8) break;
  }

  return concepts;
}

export function createChainedOralSession(
  languageCode: LanguageCode,
  targetLevel: CEFRLevel
): ChainedOralSession {
  const firstPrompt =
    PART1_PROMPTS[languageCode] ??
    `(${languageCode.toUpperCase()} - ${targetLevel}) Part 1: Please introduce yourself and talk about your daily routine or favorite activity.`;

  return {
    id: `oral-${languageCode}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    languageCode,
    targetLevel,
    turns: [
      {
        part: 1,
        examinerPrompt: firstPrompt,
      },
    ],
    completed: false,
  };
}

export function evaluateChainedOralSession(session: ChainedOralSession): {
  score: number;
  cefrEstimate: CEFRLevel;
  feedbackPt: string;
  strengthsPt: string[];
  improvementsPt: string[];
} {
  const answeredTurns = session.turns.filter(
    (t) => (t.studentResponse ?? '').trim().length > 0
  );
  const allResponses = answeredTurns.map((t) => t.studentResponse ?? '').join(' ');
  const totalWords = allResponses.trim() ? allResponses.trim().split(/\s+/).length : 0;

  const uniqueKeywords = new Set<string>();
  for (const t of answeredTurns) {
    for (const kw of t.detectedKeywords ?? extractKeyConcepts(t.studentResponse ?? '')) {
      uniqueKeywords.add(kw.toLowerCase());
    }
  }

  const completionScore = Math.min(30, answeredTurns.length * 10);
  const fluencyScore = Math.min(40, Math.round((totalWords / 60) * 40));
  const lexicalScore = Math.min(30, uniqueKeywords.size * 3);
  const score = Math.max(0, Math.min(100, completionScore + fluencyScore + lexicalScore));

  let cefrEstimate: CEFRLevel = 'A1';
  if (score >= 85) cefrEstimate = 'C1';
  else if (score >= 70) cefrEstimate = 'B2';
  else if (score >= 52) cefrEstimate = 'B1';
  else if (score >= 35) cefrEstimate = 'A2';

  const strengthsPt: string[] = [];
  const improvementsPt: string[] = [];

  if (answeredTurns.length >= 3) {
    strengthsPt.push('Completou todas as 3 etapas do exame oral encadeado.');
  } else {
    improvementsPt.push('Conclua as 3 partes do exame para uma avaliação completa.');
  }

  if (totalWords >= 45) {
    strengthsPt.push('Boa extensão e desenvolvimento das respostas ao longo dos turnos.');
  } else {
    improvementsPt.push('Desenvolva respostas mais longas com exemplos e justificativas.');
  }

  if (uniqueKeywords.size >= 6) {
    strengthsPt.push('Bom repertório lexical com conceitos variados.');
  } else {
    improvementsPt.push('Amplie o vocabulário específico ao responder às perguntas de acompanhamento.');
  }

  const feedbackPt = `Desempenho estimado no nível ${cefrEstimate} (${score}/100) com ${answeredTurns.length} turno(s) respondido(s) e ${uniqueKeywords.size} conceito(s)-chave identificado(s).`;

  return {
    score,
    cefrEstimate,
    feedbackPt,
    strengthsPt,
    improvementsPt,
  };
}

export function generateNextOralTurn(
  session: ChainedOralSession,
  studentAnswer: string
): ChainedOralSession {
  if (session.completed || session.turns.length === 0) {
    return session;
  }

  const keywords = extractKeyConcepts(studentAnswer);
  const updatedTurns = session.turns.map((turn, idx) =>
    idx === session.turns.length - 1
      ? {
          ...turn,
          studentResponse: studentAnswer,
          detectedKeywords: keywords,
        }
      : turn
  );

  const lastPart = updatedTurns[updatedTurns.length - 1].part;
  const anchorKeyword = keywords[0] ?? 'your experience';

  if (lastPart === 1) {
    return {
      ...session,
      turns: [
        ...updatedTurns,
        {
          part: 2,
          examinerPrompt: buildPart2Prompt(session.languageCode, anchorKeyword),
        },
      ],
    };
  }

  if (lastPart === 2) {
    return {
      ...session,
      turns: [
        ...updatedTurns,
        {
          part: 3,
          examinerPrompt: buildPart3Prompt(session.languageCode, anchorKeyword),
        },
      ],
    };
  }

  const completedSession: ChainedOralSession = {
    ...session,
    turns: updatedTurns,
    completed: true,
  };
  const evaluation = evaluateChainedOralSession(completedSession);

  return {
    ...completedSession,
    finalScore: evaluation.score,
    cefrEstimate: evaluation.cefrEstimate,
    feedbackPt: evaluation.feedbackPt,
  };
}
