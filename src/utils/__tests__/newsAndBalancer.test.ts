/**
 * @file src/utils/__tests__/newsAndBalancer.test.ts
 * @description Testes unitários para o Jornal FluentBridge (fallback multi-idioma estilo Breaking News English sem vazamento de português) e modularização de vozes TTS no Worker.
 * @exports none
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { LanguageCode } from '../../types/learning';
import {
  buildLocalFallback,
  FALLBACK_BY_LANG,
  type NewsCefrLevelKey,
} from '../newsClient';
// @ts-expect-error Worker route JS module without .d.ts
import { resolveTtsConfig } from '../../../cloudflare-worker/routes/tts.js';
// @ts-expect-error Worker route JS module without .d.ts
import { EXTRA_REGIONAL_TTS } from '../../../cloudflare-worker/routes/ttsVoices.js';

const TESTED_LANGS: LanguageCode[] = ['en', 'es', 'fr', 'de', 'ja', 'ar', 'pt'];
const LEVELS: NewsCefrLevelKey[] = ['A1_A2', 'B1_B2', 'C1'];
const FORBIDDEN_PT_TOKENS = ['Qual é', 'submarino', 'astronomia'];

describe('Jornal FluentBridge — Fallback Articles (Breaking News English Model)', () => {
  it('provides 3 CEFR levels with >=3 paragraphs, >=8 glossary items, and >=6 questions for en, es, fr, de, ja, ar, pt', () => {
    for (const lang of TESTED_LANGS) {
      const article = FALLBACK_BY_LANG[lang];
      expect(article, `Missing FALLBACK_BY_LANG for ${lang}`).toBeDefined();

      const localPayload = buildLocalFallback(lang);
      expect(localPayload.articles.length).toBeGreaterThanOrEqual(1);

      for (const level of LEVELS) {
        const variant = article.levels[level];
        expect(variant, `Missing level ${level} for ${lang}`).toBeDefined();

        const paragraphs = variant.body
          .split(/\n+/)
          .map((p) => p.trim())
          .filter((p) => p.length > 0);
        expect(
          paragraphs.length,
          `${lang} ${level} should have >= 3 paragraphs`,
        ).toBeGreaterThanOrEqual(3);

        expect(
          variant.glossary.length,
          `${lang} ${level} should have >= 8 glossary items`,
        ).toBeGreaterThanOrEqual(8);

        expect(
          variant.questions.length,
          `${lang} ${level} should have >= 6 questions`,
        ).toBeGreaterThanOrEqual(6);
      }
    }
  });

  it('has ZERO Portuguese leakage in non-pt questions and options', () => {
    const nonPtLatinLangs: LanguageCode[] = ['en', 'es', 'fr', 'de'];
    for (const lang of nonPtLatinLangs) {
      const article = FALLBACK_BY_LANG[lang];
      for (const level of LEVELS) {
        const variant = article.levels[level];
        for (const q of variant.questions) {
          const combined = [q.question, ...q.options].join(' ');
          for (const token of FORBIDDEN_PT_TOKENS) {
            expect(
              combined.toLowerCase(),
              `Portuguese token "${token}" leaked into ${lang} ${level}`,
            ).not.toContain(token.toLowerCase());
          }
        }
      }
    }
  });
});

describe('Worker TTS Modularization (tts.js + ttsVoices.js)', () => {
  it('tts.js imports voice configuration from ./ttsVoices.js', () => {
    const ttsPath = path.resolve(
      process.cwd(),
      'cloudflare-worker/routes/tts.js',
    );
    const ttsSource = fs.readFileSync(ttsPath, 'utf-8');
    expect(ttsSource).toMatch(/from\s+['"]\.\/ttsVoices\.js['"]/);
  });

  it('resolves regional and standard TTS configs via modularized ttsVoices.js', () => {
    expect(EXTRA_REGIONAL_TTS['pt-br-sp']?.loc).toBe('pt-BR-SP');
    const gbCfg = resolveTtsConfig('en-GB', 'female');
    expect(gbCfg.locale).toBe('en-GB');
    expect(gbCfg.speaker).toBe('Aoede');

    const spCfg = resolveTtsConfig('pt-br-sp', 'male');
    expect(spCfg.locale).toBe('pt-BR-SP');
    expect(spCfg.speaker).toBe('Orus');
  });
});
