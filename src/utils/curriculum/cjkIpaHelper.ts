/**
 * @file src/utils/curriculum/cjkIpaHelper.ts
 * @description Conversor determinístico de Romaji Hepburn (ja) e Pinyin com tons (zh) para transcrição IPA autêntica (AUD-P1-21).
 * @exports hasIpaSymbols, romajiToIpa, pinyinToIpa, ensureAuthenticCjkIpa
 */
import type { LanguageCode } from '../../types/learning';

const IPA_DETECT_RE = /[ɾɯɕtɕɲɴːɑʊəɪɛɔŋ˥˧˨˦˩ʔʃʒθðʁçχħʕ]/;

export function hasIpaSymbols(raw: string): boolean {
  return IPA_DETECT_RE.test(raw);
}

const ROMAJI_RULES: Array<[RegExp, string]> = [
  [/sh(?=[aou])/g, 'ɕ'],
  [/shi/g, 'ɕi'],
  [/ch(?=[aou])/g, 'tɕ'],
  [/chi/g, 'tɕi'],
  [/tsu/g, 'tsɯ'],
  [/fu/g, 'ɸɯ'],
  [/j(?=[aou])/g, 'dʑ'],
  [/ji/g, 'dʑi'],
  [/ny(?=[aou])/g, 'ɲ'],
  [/hy(?=[aou])/g, 'ç'],
  [/ry(?=[aou])/g, 'ɾʲ'],
  [/ky(?=[aou])/g, 'kʲ'],
  [/gy(?=[aou])/g, 'ɡʲ'],
  [/my(?=[aou])/g, 'mʲ'],
  [/by(?=[aou])/g, 'bʲ'],
  [/py(?=[aou])/g, 'pʲ'],
  [/ā/g, 'aː'],
  [/ī/g, 'iː'],
  [/ū/g, 'ɯː'],
  [/ē/g, 'eː'],
  [/ō/g, 'oː'],
  [/aa/g, 'aː'],
  [/ii/g, 'iː'],
  [/uu/g, 'ɯː'],
  [/ou/g, 'oː'],
  [/ei/g, 'eː'],
  [/oo/g, 'oː'],
  [/u/g, 'ɯ'],
  [/r/g, 'ɾ'],
  [/n(?=[bmp])/g, 'm'],
  [/n(?=[kg])/g, 'ŋ'],
  [/n(?=\s|$|[.,!?])/g, 'ɴ'],
  [/y/g, 'j'],
];

export function romajiToIpa(raw: string): string {
  const cleaned = raw.trim().replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!cleaned) return raw;
  let out = cleaned;
  for (const [pattern, replacement] of ROMAJI_RULES) {
    out = out.replace(pattern, replacement);
  }
  return `/${out}/`;
}

const PINYIN_TONE_MAP: Record<string, [string, number]> = {
  ā: ['a', 1], á: ['a', 2], ǎ: ['a', 3], à: ['a', 4],
  ē: ['e', 1], é: ['e', 2], ě: ['e', 3], è: ['e', 4],
  ī: ['i', 1], í: ['i', 2], ǐ: ['i', 3], ì: ['i', 4],
  ō: ['o', 1], ó: ['o', 2], ǒ: ['o', 3], ò: ['o', 4],
  ū: ['u', 1], ú: ['u', 2], ǔ: ['u', 3], ù: ['u', 4],
  ǖ: ['ü', 1], ǘ: ['ü', 2], ǚ: ['ü', 3], ǜ: ['ü', 4],
};

const TONE_MARKS: Record<number, string> = {
  1: '˥˥',
  2: '˧˥',
  3: '˨˩˦',
  4: '˥˩',
  0: '',
};

const PINYIN_INITIALS: Array<[string, string]> = [
  ['zh', 'tʂ'],
  ['ch', 'tʂʰ'],
  ['sh', 'ʂ'],
  ['b', 'p'],
  ['p', 'pʰ'],
  ['m', 'm'],
  ['f', 'f'],
  ['d', 't'],
  ['t', 'tʰ'],
  ['n', 'n'],
  ['l', 'l'],
  ['g', 'k'],
  ['k', 'kʰ'],
  ['h', 'x'],
  ['j', 'tɕ'],
  ['q', 'tɕʰ'],
  ['x', 'ɕ'],
  ['r', 'ʐ'],
  ['z', 'ts'],
  ['c', 'tsʰ'],
  ['s', 's'],
  ['y', 'j'],
  ['w', 'w'],
];

const PINYIN_FINALS: Record<string, string> = {
  iang: 'jɑŋ', iong: 'jʊŋ', uang: 'wɑŋ', ueng: 'wəŋ',
  iao: 'jɑʊ', iou: 'joʊ', uai: 'waɪ', uei: 'weɪ',
  ang: 'ɑŋ', eng: 'əŋ', ing: 'iŋ', ong: 'ʊŋ',
  ian: 'jɛn', uan: 'wan', üan: 'ɥɛn',
  ia: 'jɑ', ie: 'jɛ', iu: 'joʊ', ua: 'wɑ', uo: 'wo', ui: 'weɪ', üe: 'ɥɛ', ue: 'ɥɛ',
  ai: 'aɪ', ei: 'eɪ', ao: 'ɑʊ', ou: 'oʊ', an: 'an', en: 'ən', in: 'in', un: 'wən', ün: 'yn',
  er: 'ɑɻ', a: 'ɑ', o: 'o', e: 'ɤ', i: 'i', u: 'u', ü: 'y',
};

function convertPinyinSyllable(syllable: string): string {
  const lower = syllable.toLowerCase();
  let tone = 0;
  let plain = '';
  for (const ch of lower) {
    const mapped = PINYIN_TONE_MAP[ch];
    if (mapped) {
      plain += mapped[0];
      tone = mapped[1];
    } else {
      plain += ch;
    }
  }
  plain = plain.replace(/[^a-zü]/g, '');
  if (!plain) return syllable;

  let initIpa = '';
  let finalPart = plain;
  for (const [py, ipa] of PINYIN_INITIALS) {
    if (plain.startsWith(py)) {
      initIpa = ipa;
      finalPart = plain.slice(py.length);
      break;
    }
  }

  let finalIpa = PINYIN_FINALS[finalPart];
  if (!finalIpa) {
    // Handle apical vowel after zh/ch/sh/r/z/c/s + i
    if (finalPart === 'i' && ['tʂ', 'tʂʰ', 'ʂ', 'ʐ'].includes(initIpa)) finalIpa = 'ʐ̩';
    else if (finalPart === 'i' && ['ts', 'tsʰ', 's'].includes(initIpa)) finalIpa = 'z̩';
    else finalIpa = finalPart;
  }

  return `${initIpa}${finalIpa}${TONE_MARKS[tone] ?? ''}`;
}

export function pinyinToIpa(raw: string): string {
  const cleaned = raw.trim().replace(/^\/+|\/+$/g, '');
  if (!cleaned) return raw;
  const converted = cleaned
    .split(/\s+/)
    .map(convertPinyinSyllable)
    .join(' ');
  return `/${converted}/`;
}

export function ensureAuthenticCjkIpa(lang: LanguageCode, rawIpa: string): string {
  const trimmed = rawIpa.trim();
  if (!trimmed || hasIpaSymbols(trimmed)) return rawIpa;
  if (lang === 'ja') return romajiToIpa(trimmed);
  if (lang === 'zh') return pinyinToIpa(trimmed);
  return rawIpa;
}
