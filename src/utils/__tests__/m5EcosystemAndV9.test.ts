/**
 * @file src/utils/__tests__/m5EcosystemAndV9.test.ts
 * @description Ciclo 7 (M5) — Valida vídeos interativos (5/idioma = 85), cenários Tutor IA V9 nos 17 idiomas e `resolveModuleEcosystem`.
 * @exports m5EcosystemAndV9Tests
 */
import { describe, expect, it } from 'vitest';
import { getInteractiveVideosByLanguage } from '../../data/interactiveVideos';
import { AI_TUTOR_SCENARIOS } from '../../data/tutorScenarios';
import type { LanguageCode, Topic } from '../../types/learning';
import {
  resolveModuleEcosystem,
  SCRIPT_PRIORITY_LANGS,
} from '../curriculum/moduleEcosystem';

const ALL_17_LANGS: LanguageCode[] = [
  'en', 'es', 'fr', 'de', 'it', 'pt',
  'ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da',
];

function makeSampleTopic(lang: LanguageCode, level: 'A1' | 'B2'): Topic {
  return {
    id: `${lang}-sample-${level}`,
    languageCode: lang,
    level,
    titlePt: level === 'A1' ? 'Aeroporto e Passagem' : 'Negociação e Estratégia',
    titleEn: level === 'A1' ? 'Airport and Tickets' : 'Negotiation and Strategy',
    subtitle: 'Sample topic for ecosystem check',
    icon: 'Compass',
    color: '#2563EB',
    estimatedMinutes: 10,
    steps: [],
    topicTipsSummary: [],
    conceptKey: level === 'A1' ? 'travel' : 'negotiation',
  };
}

describe('M5 — Interactive videos expansion (5 per language = 85)', () => {
  it('exposes exactly 5 interactive videos for every one of the 17 languages', () => {
    let total = 0;
    for (const lang of ALL_17_LANGS) {
      const clips = getInteractiveVideosByLanguage(lang);
      expect(clips.length, `videos for ${lang}`).toBe(5);
      for (const clip of clips) {
        expect(clip.lines.length, `lines for ${clip.id}`).toBeGreaterThanOrEqual(8);
        expect(clip.checkpoints?.length ?? 0, `checkpoints for ${clip.id}`).toBeGreaterThanOrEqual(2);
      }
      total += clips.length;
    }
    expect(total).toBe(85);
  });
});

describe('M5 — Tutor IA V9 coverage across all 17 languages', () => {
  it('provides 10 V9 scenarios each for tr, he, nb, da and pt (total 17/17 languages)', () => {
    for (const lang of ['tr', 'he', 'nb', 'da', 'pt'] as const) {
      const v9 = AI_TUTOR_SCENARIOS.filter((s) =>
        s.id.startsWith(`tut-${lang}-v9-`),
      );
      expect(v9.length, `V9 scenarios for ${lang}`).toBe(10);
      for (const s of v9) {
        expect(s.languageCode).toBe(lang);
        expect(s.openingEn.trim().length).toBeGreaterThan(5);
        expect(s.initialSuggestions.length).toBeGreaterThanOrEqual(3);
      }
    }
  });
});

describe('M5 — resolveModuleEcosystem unified links', () => {
  it('links grammar, podcast, video, tutor scenario, specialized track and script trainer across all 17 languages', () => {
    for (const lang of ALL_17_LANGS) {
      const ecoA1 = resolveModuleEcosystem(lang, 'A1', 'Viagem & Aeroporto', [
        makeSampleTopic(lang, 'A1'),
      ]);
      expect(ecoA1.grammarMatchCount, `A1 grammar for ${lang}`).toBeGreaterThan(0);
      expect(ecoA1.podcastEpisode, `A1 podcast for ${lang}`).not.toBeNull();
      expect(ecoA1.videoClip, `A1 video for ${lang}`).not.toBeNull();
      expect(ecoA1.tutorScenario, `A1 tutor for ${lang}`).not.toBeNull();
      expect(ecoA1.specializedTrackId).toBe('survival');
      expect(ecoA1.scriptPriority).toBe(SCRIPT_PRIORITY_LANGS.has(lang));

      const ecoB2 = resolveModuleEcosystem(lang, 'B2', 'Negociação Executiva', [
        makeSampleTopic(lang, 'B2'),
      ]);
      expect(ecoB2.specializedTrackId).toBe('business');
      expect(ecoB2.scriptPriority).toBe(false);
    }
  });
});
