/**
 * @file src/utils/curriculum/syllabus.ts
 * @description F2 — Contrato de syllabus por idioma: entradas curadas (overrides) e resolvedor determinístico por categoria/geração/título, sem depender da ordem de import.
 * @exports SyllabusEntry, Syllabus, ResolvedSyllabusEntry, getFirstTip, firstTipCategory, resolveSyllabus, buildDerivedSyllabusEntry
 */
import type { CEFRLevel, LanguageCode, LessonStep, TipCategory, Topic } from '../../types/learning';
import { SYLLABUS_EN } from '../../data/curriculum/syllabus/syllabus.en';
import { SYLLABUS_ES } from '../../data/curriculum/syllabus/syllabus.es';
import { SYLLABUS_FR } from '../../data/curriculum/syllabus/syllabus.fr';
import { SYLLABUS_IT } from '../../data/curriculum/syllabus/syllabus.it';
import { SYLLABUS_DE } from '../../data/curriculum/syllabus/syllabus.de';
import { SYLLABUS_RU } from '../../data/curriculum/syllabus/syllabus.ru';
import { SYLLABUS_JA } from '../../data/curriculum/syllabus/syllabus.ja';
import { SYLLABUS_ZH } from '../../data/curriculum/syllabus/syllabus.zh';
import { SYLLABUS_AR } from '../../data/curriculum/syllabus/syllabus.ar';
import { SYLLABUS_NL } from '../../data/curriculum/syllabus/syllabus.nl';
import { SYLLABUS_AF } from '../../data/curriculum/syllabus/syllabus.af';
import { SYLLABUS_SV } from '../../data/curriculum/syllabus/syllabus.sv';
import { SYLLABUS_TR } from '../../data/curriculum/syllabus/syllabus.tr';
import { SYLLABUS_HE } from '../../data/curriculum/syllabus/syllabus.he';
import { SYLLABUS_NB } from '../../data/curriculum/syllabus/syllabus.nb';
import { SYLLABUS_DA } from '../../data/curriculum/syllabus/syllabus.da';
import { SYLLABUS_PT } from '../../data/curriculum/syllabus/syllabus.pt';

export interface SyllabusMatch {
  conceptKeys?: string[];
  topicIds?: string[];
  titleIncludes?: string[];
  tipTitles?: string[];
  stepTypes?: LessonStep['type'][];
}

export interface SyllabusEntry {
  conceptKey: string;
  labelPt: string;
  level: CEFRLevel;
  /** Ordem dentro do nível (menor = mais cedo). */
  rank: number;
  prerequisites: string[];
  canDoPt?: string;
  match: SyllabusMatch;
}

export interface Syllabus {
  languageCode: LanguageCode;
  entries: SyllabusEntry[];
}

export interface ResolvedSyllabusEntry {
  conceptKey: string;
  labelPt: string;
  level: CEFRLevel;
  rank: number;
  prerequisites: string[];
  canDoPt: string;
  source: 'curated' | 'derived';
}

const CURATED_BY_LANGUAGE: Record<LanguageCode, Syllabus> = {
  en: SYLLABUS_EN,
  es: SYLLABUS_ES,
  fr: SYLLABUS_FR,
  it: SYLLABUS_IT,
  de: SYLLABUS_DE,
  ru: SYLLABUS_RU,
  ja: SYLLABUS_JA,
  zh: SYLLABUS_ZH,
  ar: SYLLABUS_AR,
  nl: SYLLABUS_NL,
  af: SYLLABUS_AF,
  sv: SYLLABUS_SV,
  tr: SYLLABUS_TR,
  he: SYLLABUS_HE,
  nb: SYLLABUS_NB,
  da: SYLLABUS_DA,
  pt: SYLLABUS_PT,
};

const CATEGORY_PENALTY: Record<TipCategory | 'none', number> = {
  grammar: 0,
  pronunciation: 10,
  false_friend: 15,
  culture: 20,
  none: 30,
};

const FOUNDATION_RE =
  /(cumpriment|apresenta|introdu|primeir|sobreviv|hello|saudaç|saudac|despedid|básic|basic|números|numeros)/i;

export function getFirstTip(topic: Topic): LessonStep | undefined {
  return topic.steps.find((step) => step.type === 'tip');
}

export function firstTipCategory(topic: Topic): TipCategory | 'none' {
  const step = getFirstTip(topic);
  if (step && step.type === 'tip') return step.tip.category;
  return 'none';
}

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48);
}

function generationPenalty(topic: Topic): number {
  const id = topic.id;
  if (/idiom|slang|taboo/i.test(id)) return 5000;
  if (/-v9-/i.test(id)) return 3000;
  if (/-v4-/i.test(id)) return 2000;
  if (/-v5-|-v6-/i.test(id)) return 1500;
  if (/-exp-|-sp-/i.test(id)) return 1000;
  return 0;
}

function sourceNumber(topic: Topic): number {
  const match = topic.id.match(/-(\d+)$/);
  if (!match) return 0;
  const parsed = Number.parseInt(match[1], 10);
  return Number.isFinite(parsed) ? Math.min(parsed, 99) : 0;
}

function entryMatchesTopic(entry: SyllabusEntry, topic: Topic, firstTip?: LessonStep): boolean {
  const match = entry.match;
  if (match.topicIds?.includes(topic.id)) return true;
  if (match.conceptKeys?.length && topic.conceptKey && match.conceptKeys.includes(topic.conceptKey)) {
    return true;
  }
  if (match.titleIncludes?.length) {
    const haystack = `${topic.titlePt} ${topic.titleEn}`.toLowerCase();
    if (match.titleIncludes.some((value) => haystack.includes(value.toLowerCase()))) return true;
  }
  if (match.tipTitles?.length && firstTip && firstTip.type === 'tip') {
    if (match.tipTitles.some((value) => firstTip.tip.title.toLowerCase().includes(value.toLowerCase()))) {
      return true;
    }
  }
  if (match.stepTypes?.length) {
    const types = new Set(topic.steps.map((step) => step.type));
    if (match.stepTypes.every((type) => types.has(type))) return true;
  }
  return false;
}

export function buildDerivedSyllabusEntry(topic: Topic): SyllabusEntry {
  const category = firstTipCategory(topic);
  const rank =
    generationPenalty(topic) +
    (FOUNDATION_RE.test(`${topic.titlePt} ${topic.titleEn}`) ? -400 : 0) +
    CATEGORY_PENALTY[category] +
    sourceNumber(topic);
  return {
    conceptKey: slugify(`${topic.languageCode ?? 'xx'}_${topic.level}_${topic.titlePt}_${topic.id}`),
    labelPt: topic.titlePt,
    level: topic.level,
    rank,
    prerequisites: [],
    match: { topicIds: [topic.id] },
  };
}

function ensureUniqueKey(key: string, used: Set<string>): string {
  if (!used.has(key)) {
    used.add(key);
    return key;
  }
  let suffix = 2;
  while (used.has(`${key}_${suffix}`)) suffix += 1;
  const unique = `${key}_${suffix}`;
  used.add(unique);
  return unique;
}

/**
 * Resolve a entrada de syllabus de cada unidade: curadoria (quando existe) antes da heurística.
 * A chave de conceito da própria unidade tem prioridade (contrato V9), evitando renomear pré-requisitos existentes.
 */
export function resolveSyllabus(
  languageCode: LanguageCode,
  topics: Topic[],
): Map<string, ResolvedSyllabusEntry> {
  const curated = CURATED_BY_LANGUAGE[languageCode];
  const usedKeys = new Set<string>();
  const resolved = new Map<string, ResolvedSyllabusEntry>();

  for (const topic of topics) {
    const firstTip = getFirstTip(topic);
    const curatedEntry = curated?.entries.find((entry) => entryMatchesTopic(entry, topic, firstTip));
    const base = curatedEntry ?? buildDerivedSyllabusEntry(topic);
    const conceptKey = ensureUniqueKey(topic.conceptKey ?? base.conceptKey, usedKeys);
    const canDo = base.canDoPt?.trim();
    resolved.set(topic.id, {
      conceptKey,
      labelPt: base.labelPt,
      level: topic.level,
      rank: base.rank,
      prerequisites: base.prerequisites,
      canDoPt: canDo || `Ao final, você consegue: ${topic.titlePt.toLowerCase()}`,
      source: curatedEntry ? 'curated' : 'derived',
    });
  }

  return resolved;
}
