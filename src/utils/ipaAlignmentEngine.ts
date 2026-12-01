/**
 * @file src/utils/ipaAlignmentEngine.ts
 * @description Motor de alinhamento fonético IPA por palavra/segmento comparando frase-alvo e transcrição falada.
 * @exports PhonemeAlignmentStatus, AlignedPhonemeToken, IpaAlignmentResult, alignIpaPhonemes
 */
import type { LanguageCode } from '../types/learning';

export type PhonemeAlignmentStatus = 'match' | 'near' | 'miss';

export interface AlignedPhonemeToken {
  word: string;
  ipa: string;
  status: PhonemeAlignmentStatus;
  tipPt?: string;
}

export interface IpaAlignmentResult {
  score: number;
  tokens: AlignedPhonemeToken[];
}

function normalizeToken(raw: string): string {
  return raw
    .normalize('NFKC')
    .toLowerCase()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[b.length];
}

function approximateIpa(word: string, languageCode: LanguageCode): string {
  const clean = normalizeToken(word);
  if (!clean) return '/ /';

  let phonetic = clean;
  if (languageCode === 'en') {
    phonetic = phonetic
      .replace(/tion\b/g, 'ʃən')
      .replace(/th/g, 'θ')
      .replace(/sh/g, 'ʃ')
      .replace(/ch/g, 'tʃ')
      .replace(/ng/g, 'ŋ')
      .replace(/ee|ea/g, 'iː')
      .replace(/oo/g, 'uː')
      .replace(/r/g, 'ɹ');
  } else if (languageCode === 'fr') {
    phonetic = phonetic
      .replace(/eau|au/g, 'o')
      .replace(/ou/g, 'u')
      .replace(/ch/g, 'ʃ')
      .replace(/gn/g, 'ɲ')
      .replace(/r/g, 'ʁ');
  } else if (languageCode === 'es') {
    phonetic = phonetic
      .replace(/ll/g, 'ʎ')
      .replace(/ñ/g, 'ɲ')
      .replace(/ch/g, 'tʃ')
      .replace(/rr/g, 'r')
      .replace(/j/g, 'x');
  } else if (languageCode === 'de') {
    phonetic = phonetic
      .replace(/sch/g, 'ʃ')
      .replace(/ch/g, 'ç')
      .replace(/ü/g, 'y')
      .replace(/ö/g, 'ø')
      .replace(/ä/g, 'ɛ');
  } else if (languageCode === 'pt') {
    phonetic = phonetic
      .replace(/lh/g, 'ʎ')
      .replace(/nh/g, 'ɲ')
      .replace(/ch/g, 'ʃ')
      .replace(/ão/g, 'ɐ̃w̃');
  }

  return `/${phonetic}/`;
}

export function alignIpaPhonemes(
  targetText: string,
  spokenText: string,
  languageCode: LanguageCode,
): IpaAlignmentResult {
  const targetWords = targetText.trim().split(/\s+/).filter(Boolean);
  const spokenNorms = spokenText
    .trim()
    .split(/\s+/)
    .map(normalizeToken)
    .filter(Boolean);

  if (targetWords.length === 0) {
    return { score: 0, tokens: [] };
  }

  let totalPoints = 0;
  const tokens: AlignedPhonemeToken[] = targetWords.map((rawWord) => {
    const norm = normalizeToken(rawWord);
    const ipa = approximateIpa(rawWord, languageCode);

    if (!norm || spokenNorms.length === 0) {
      return {
        word: rawWord,
        ipa,
        status: 'miss',
        tipPt: 'Tente articular esta palavra com mais clareza.',
      };
    }

    if (spokenNorms.includes(norm)) {
      totalPoints += 1;
      return { word: rawWord, ipa, status: 'match' };
    }

    let bestDist = Infinity;
    for (const s of spokenNorms) {
      const d = levenshtein(norm, s);
      if (d < bestDist) bestDist = d;
    }

    const threshold = Math.max(1, Math.floor(norm.length * 0.4));
    if (bestDist <= threshold) {
      totalPoints += 0.6;
      return {
        word: rawWord,
        ipa,
        status: 'near',
        tipPt: `Quase lá! Observe o som ${ipa}.`,
      };
    }

    return {
      word: rawWord,
      ipa,
      status: 'miss',
      tipPt: `Foque na pronúncia de ${ipa}.`,
    };
  });

  const score = Math.round((totalPoints / targetWords.length) * 100);
  return { score, tokens };
}
