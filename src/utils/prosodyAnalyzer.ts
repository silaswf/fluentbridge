/**
 * @file src/utils/prosodyAnalyzer.ts
 * @description Analisador prosódico de fala: calcula WPM real, ritmo (Lento/Natural/Rápido), hesitações/preenchimentos, scores de entonação e fluência e dica prática em PT-BR.
 * @exports analyzeSpeechProsody, AnalyzeSpeechProsodyParams
 */
import type { LanguageCode, ProsodyAnalysis } from '../types/learning';

export interface AnalyzeSpeechProsodyParams {
  transcript: string;
  targetSentence?: string;
  durationSec: number;
  languageCode?: LanguageCode;
}

const LATIN_FILLER_WORDS = [
  'um',
  'uh',
  'er',
  'erm',
  'ah',
  'eh',
  'hmm',
  'like',
  'you know',
  'tipo',
  'assim',
  'né',
  'então',
  'euh',
  'ben',
  'genre',
  'este',
  'pues',
  'o sea',
  'äh',
  'ähm',
  'cioè',
  'allora',
  'ээ',
  'ну',
];

const CJK_FILLER_WORDS = ['えーと', 'ええと', 'あの', 'その', '那个', '就是'];

function countSpokenWords(transcript: string, languageCode?: LanguageCode): number {
  const clean = transcript.trim();
  if (!clean) return 0;

  const spaceTokens = clean.split(/\s+/).filter(Boolean);
  if (
    (languageCode === 'ja' || languageCode === 'zh') &&
    spaceTokens.length <= 2
  ) {
    const compactChars = clean.replace(/[\s.,!?。、！？]/g, '');
    if (compactChars.length > 3) {
      return Math.max(spaceTokens.length, Math.round(compactChars.length / 2.2));
    }
  }
  return spaceTokens.length;
}

function detectFillerWords(transcript: string): string[] {
  const lower = transcript.toLowerCase();
  const found: string[] = [];

  for (const filler of LATIN_FILLER_WORDS) {
    const escaped = filler.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[\\s.,!?;:"'()])${escaped}($|[\\s.,!?;:"'()])`, 'iu');
    if (regex.test(lower)) {
      found.push(filler);
    }
  }

  for (const cjkFiller of CJK_FILLER_WORDS) {
    if (transcript.includes(cjkFiller)) {
      found.push(cjkFiller);
    }
  }

  return Array.from(new Set(found));
}

function computeTargetOverlapRatio(
  transcript: string,
  targetSentence?: string,
): number | null {
  if (!targetSentence || !targetSentence.trim()) return null;
  const normalize = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, '')
      .split(/\s+/)
      .filter(Boolean);

  const targetTokens = normalize(targetSentence);
  const spokenSet = new Set(normalize(transcript));
  if (targetTokens.length === 0) return null;

  const hits = targetTokens.filter((t) => spokenSet.has(t)).length;
  return hits / targetTokens.length;
}

export function analyzeSpeechProsody(
  params: AnalyzeSpeechProsodyParams,
): ProsodyAnalysis {
  const { transcript, targetSentence, durationSec, languageCode } = params;
  const clean = transcript.trim();
  const safeDuration = Math.max(0, Math.round(durationSec * 10) / 10);

  if (!clean) {
    return {
      wpm: 0,
      paceLabel: 'Lento',
      intonationScore: 0,
      fluencyScore: 0,
      speechDurationSec: safeDuration,
      fillerWords: [],
      tipPt:
        'Nenhuma fala foi captada. Aproxime o microfone e fale a frase completa com voz firme.',
    };
  }

  const wordCount = countSpokenWords(clean, languageCode);
  const effectiveSec = Math.max(1, durationSec);
  const wpm = Math.round((wordCount / effectiveSec) * 60);

  const paceLabel: ProsodyAnalysis['paceLabel'] =
    wpm < 95 ? 'Lento' : wpm > 165 ? 'Rápido' : 'Natural';

  const fillerWords = detectFillerWords(clean);
  const overlapRatio = computeTargetOverlapRatio(clean, targetSentence);

  // Pace score (ideal ~115-150 WPM)
  const idealCenter = 132;
  const paceDistance = Math.abs(wpm - idealCenter);
  const paceScore = Math.max(35, Math.min(100, 100 - Math.round(paceDistance * 0.55)));

  // Fluency score
  const fillerPenalty = fillerWords.length * 8;
  const lengthBonus = wordCount >= 6 ? 8 : 0;
  const fluencyScore = Math.max(
    15,
    Math.min(100, paceScore - fillerPenalty + lengthBonus),
  );

  // Intonation score
  const hasExpressivePunctuation = /[?!,]/.test(clean);
  const punctuationBonus = hasExpressivePunctuation ? 6 : 0;
  const overlapAdjustment =
    overlapRatio !== null ? Math.round((overlapRatio - 0.5) * 24) : 0;
  const intonationScore = Math.max(
    20,
    Math.min(
      100,
      Math.round(paceScore * 0.85 + 10 + punctuationBonus + overlapAdjustment - fillerWords.length * 4),
    ),
  );

  let tipPt: string;
  if (fillerWords.length >= 2) {
    tipPt = `Reduza hesitações (${fillerWords.slice(0, 3).join(', ')}): faça pausas silenciosas breves de 0,5s antes de continuar.`;
  } else if (paceLabel === 'Lento') {
    tipPt = `Ritmo pausado (${wpm} WPM). Tente conectar as palavras em blocos (chunking) para atingir 110–150 WPM.`;
  } else if (paceLabel === 'Rápido') {
    tipPt = `Ritmo acelerado (${wpm} WPM). Respire nas vírgulas e articule as sílabas tônicas com mais clareza.`;
  } else if (overlapRatio !== null && overlapRatio < 0.65) {
    tipPt =
      'Bom ritmo! Foque em pronunciar todas as palavras-chave da frase modelo sem omitir preposições.';
  } else if (fillerWords.length === 1) {
    tipPt = `Ritmo natural (${wpm} WPM)! Apenas evite o preenchimento "${fillerWords[0]}" para soar ainda mais fluido.`;
  } else {
    tipPt = `Excelente cadência (${wpm} WPM)! Mantenha a ênfase nas palavras de conteúdo para soar natural.`;
  }

  return {
    wpm,
    paceLabel,
    intonationScore,
    fluencyScore,
    speechDurationSec: Math.max(1, safeDuration),
    fillerWords,
    tipPt,
  };
}
