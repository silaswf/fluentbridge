/**
 * @file src/utils/curriculum/moduleEcosystem.ts
 * @description Ciclo 7 (M5) — Engine unificado que conecta cada módulo da trilha principal aos recursos complementares (Guia de Gramática, Script Trainer Pré-A1, Podcast, Vídeo Interativo, Tutor IA e Trilha Especializada) por `languageCode`, `level` e `conceptKey`/tema.
 * @exports ModuleEcosystemLinks, SCRIPT_PRIORITY_LANGS, SCRIPT_AVAILABLE_LANGS, resolveModuleEcosystem
 */
import { getGrammarGuideByLanguage } from '../../data/grammarGuide';
import {
  getInteractiveVideosByLanguage,
  type InteractiveVideoClip,
} from '../../data/interactiveVideos';
import { PODCAST_EPISODES, type PodcastEpisode } from '../../data/podcastEpisodes';
import type { SpecializedTrackId } from '../../data/specializedTracks/builder';
import { AI_TUTOR_SCENARIOS } from '../../data/tutorScenarios';
import type {
  AITutorScenario,
  CEFRLevel,
  LanguageCode,
  Topic,
} from '../../types/learning';

export const SCRIPT_PRIORITY_LANGS: ReadonlySet<LanguageCode> = new Set<LanguageCode>([
  'ja',
  'zh',
  'ar',
  'he',
  'ru',
]);

export const SCRIPT_AVAILABLE_LANGS: ReadonlySet<LanguageCode> = new Set<LanguageCode>([
  'ja',
  'zh',
  'ar',
  'he',
  'ru',
  'tr',
  'nb',
  'da',
]);

export interface ModuleEcosystemLinks {
  languageCode: LanguageCode;
  level: CEFRLevel;
  grammarMatchCount: number;
  grammarSearchHint: string;
  scriptAvailable: boolean;
  scriptPriority: boolean;
  podcastEpisode: PodcastEpisode | null;
  videoClip: InteractiveVideoClip | null;
  tutorScenario: AITutorScenario | null;
  specializedTrackId: SpecializedTrackId;
}

const LEVEL_RANK: Record<CEFRLevel, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
};

function levelDistance(a: CEFRLevel, b: CEFRLevel): number {
  return Math.abs(LEVEL_RANK[a] - LEVEL_RANK[b]);
}

function tokenizeTheme(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4);
}

function countOverlap(haystack: string, needles: string[]): number {
  if (needles.length === 0) return 0;
  const norm = haystack
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  let hits = 0;
  for (const n of needles) {
    if (norm.includes(n)) hits += 1;
  }
  return hits;
}

function suggestSpecializedTrack(
  level: CEFRLevel,
  combinedText: string,
): SpecializedTrackId {
  if (level === 'A1' || level === 'A2') return 'survival';
  const norm = combinedText
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
  if (/\b(tech|code|api|software|data|ia|ai|cloud|cyber|seguranca|engenharia|algoritmo|algoritmos)\b/.test(norm)) {
    return 'tech';
  }
  if (/\b(saude|health|medic|medicina|clinica|clinico|farmacia|hospital|terapia)\b/.test(norm)) {
    return 'health';
  }
  if (/\b(viagem|travel|aeroporto|flight|hotel|mobilidade|transit|passaporte)\b/.test(norm)) {
    return 'travel';
  }
  return 'business';
}

export function resolveModuleEcosystem(
  languageCode: LanguageCode,
  level: CEFRLevel,
  moduleTitle: string,
  topics: Topic[],
): ModuleEcosystemLinks {
  const combinedText = [
    moduleTitle,
    ...topics.map((t) => `${t.titlePt} ${t.titleEn} ${t.conceptKey ?? ''}`),
  ].join(' ');
  const tokens = tokenizeTheme(combinedText);

  // 1. Gramática
  const grammarEntries = getGrammarGuideByLanguage(languageCode);
  const matchingGrammar = grammarEntries.filter((g) => g.level === level);
  const bestGrammarHit = matchingGrammar
    .map((g) => ({
      entry: g,
      score: countOverlap(`${g.title} ${g.section}`, tokens),
    }))
    .sort((a, b) => b.score - a.score)[0];
  const grammarSearchHint =
    bestGrammarHit && bestGrammarHit.score > 0
      ? bestGrammarHit.entry.title.split(/[:&—]/)[0].trim().slice(0, 28)
      : '';

  // 2. Script Trainer (Pré-A1 prioritário para ja/zh/ar/he/ru)
  const scriptAvailable = SCRIPT_AVAILABLE_LANGS.has(languageCode);
  const scriptPriority = SCRIPT_PRIORITY_LANGS.has(languageCode) && level === 'A1';

  // 3. Podcast
  const podcasts = PODCAST_EPISODES.filter((p) => p.languageCode === languageCode);
  const podcastEpisode =
    [...podcasts].sort((a, b) => {
      const conceptScoreA =
        countOverlap(`${a.titlePt} ${a.themePt} ${a.conceptKey ?? ''}`, tokens) * 2;
      const conceptScoreB =
        countOverlap(`${b.titlePt} ${b.themePt} ${b.conceptKey ?? ''}`, tokens) * 2;
      return (
        conceptScoreB - conceptScoreA ||
        levelDistance(a.level, level) - levelDistance(b.level, level)
      );
    })[0] ?? null;

  // 4. Vídeo Interativo (agora 5 por idioma = 85 totais)
  const videos = getInteractiveVideosByLanguage(languageCode);
  const videoClip =
    [...videos].sort((a, b) => {
      const scoreA =
        countOverlap(`${a.titlePt} ${a.categoryPt} ${a.conceptKey ?? ''}`, tokens) * 2;
      const scoreB =
        countOverlap(`${b.titlePt} ${b.categoryPt} ${b.conceptKey ?? ''}`, tokens) * 2;
      return (
        scoreB - scoreA ||
        levelDistance(a.level, level) - levelDistance(b.level, level)
      );
    })[0] ?? null;

  // 5. Cenário Tutor IA (agora com V9 em todos os 17 idiomas)
  const scenarios = AI_TUTOR_SCENARIOS.filter((s) => s.languageCode === languageCode);
  const tutorScenario =
    [...scenarios].sort((a, b) => {
      const scoreA =
        countOverlap(`${a.titlePt} ${a.titleEn} ${a.settingPt}`, tokens) * 2;
      const scoreB =
        countOverlap(`${b.titlePt} ${b.titleEn} ${b.settingPt}`, tokens) * 2;
      return (
        scoreB - scoreA ||
        levelDistance(a.level, level) - levelDistance(b.level, level)
      );
    })[0] ?? null;

  // 6. Trilha Especializada sugerida (survival A1–A2; 4 trilhas B1–C1)
  const specializedTrackId = suggestSpecializedTrack(level, combinedText);

  return {
    languageCode,
    level,
    grammarMatchCount: matchingGrammar.length,
    grammarSearchHint,
    scriptAvailable,
    scriptPriority,
    podcastEpisode,
    videoClip,
    tutorScenario,
    specializedTrackId,
  };
}
