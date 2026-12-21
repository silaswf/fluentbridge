/**
 * @file src/utils/__tests__/onda3CurriculumAndStage.test.ts
 * @description Testes de regressão da Onda 3: módulos Pré-A1 (ja, zh, ar, he, ru), diagnóstico ADP-08, courseBuilder 3–4 opções autorais sem padding, metas lexicais CEFR e contrato do staging-smoke-suite.mjs.
 * @exports N/A (suíte Vitest)
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  PRE_A1_FOUNDATION_META,
  getPreA1FoundationMeta,
  isPreA1FoundationLanguage,
} from '../../data/curriculum/preA1Foundations';
import { buildRichLanguageTopic, type RichLanguageBlueprint } from '../../data/curriculum/courseBuilder';
import { getLanguageBlueprint } from '../../data/curriculum/blueprints';
import { assignCanDoAndModules, planCurriculum } from '../curriculum/curriculumPlanner';
import { APP_VERSION } from '../../config/appConfig';
import type { Topic } from '../../types/learning';

function makeTopic(id: string, level: Topic['level'], languageCode: Topic['languageCode'] = 'ja'): Topic {
  return {
    id,
    languageCode,
    titlePt: `Unidade ${id}`,
    titleEn: `Unit ${id}`,
    subtitle: 'Subtítulo',
    level,
    estimatedMinutes: 8,
    icon: 'Sparkles',
    color: '#2563eb',
    topicTipsSummary: [],
    steps: [],
  };
}

describe('Onda 3 — Curriculum Foundations, Versioning & Stage Tooling', () => {
  it('CUR-NEW-09: defines Pre-A1 foundations for all 5 non-Latin scripts without altering CEFRLevel', () => {
    const required = ['ja', 'zh', 'ar', 'he', 'ru'] as const;
    for (const code of required) {
      expect(isPreA1FoundationLanguage(code)).toBe(true);
      const meta = getPreA1FoundationMeta(code);
      expect(meta?.moduleTitlePt).toContain('Pré-A1');
      expect((meta?.focusAreasPt ?? []).length).toBeGreaterThanOrEqual(4);
    }
    expect(isPreA1FoundationLanguage('en')).toBe(false);
    expect(Object.keys(PRE_A1_FOUNDATION_META).sort()).toEqual(['ar', 'he', 'ja', 'ru', 'zh']);
  });

  it('CUR-NEW-09 & ADP-08: marks Module 1 of A1 as isPreA1 and classifies level-entry units cleanly', () => {
    const topics = [
      ...Array.from({ length: 6 }, (_, i) => makeTopic(`ja-a1-${i + 1}`, 'A1', 'ja')),
      ...Array.from({ length: 5 }, (_, i) => makeTopic(`ja-a2-${i + 1}`, 'A2', 'ja')),
    ];
    const planned = planCurriculum('ja', topics);
    expect(planned.diagnostics.intentionalLevelEntryTopics).toBe(2);
    expect(planned.diagnostics.unexplainedWithoutPrerequisites).toBe(0);

    const assigned = assignCanDoAndModules('ja', planned.topics, planned.resolved);
    expect(assigned.modules[0]?.isPreA1).toBe(true);
    expect(assigned.modules[0]?.titlePt).toContain('Pré-A1');
    expect(assigned.modules[1]?.isPreA1).toBeUndefined();
    expect(assigned.topics[0]?.preA1Foundation).toBe(true);
  });

  it('CUR-NEW-06: expands listening/reading/story MC options up to 4 distinct authored choices without duplicates', () => {
    const bp: RichLanguageBlueprint = {
      id: 'en-a1-t1',
      level: 'A1',
      titlePt: 'Teste MC',
      titleTarget: 'MC Test',
      subtitle: 'Sub',
      icon: 'Sparkles',
      color: '#2563eb',
      minutes: 8,
      tipTitle: 'Tip',
      tipSummary: 'Sum',
      tipDetails: 'Det',
      aff: 'I am here.',
      neg: 'I am not here.',
      int: 'Am I here?',
      exampleTarget: 'I am here.',
      examplePt: 'Eu estou aqui.',
      audioText: 'Good morning, welcome to the hotel.',
      listenQ: 'What did the speaker say?',
      listenRight: 'Good morning',
      listenWrong: 'Good night',
      listenDistractors: ['See you later', 'Goodbye', 'good morning'],
      readTitle: 'Notice',
      readText: 'The breakfast opens at seven.',
      readQ: 'When does breakfast open?',
      readRight: 'At seven',
      readWrong: 'At noon',
      readDistractors: ['At midnight'],
      fillBefore: 'I',
      fillAfter: 'ready.',
      fillHint: 'be',
      fillOptions: ['am', 'is', 'are', 'be'],
      storyTitle: 'Check-in',
      storyLine1: 'Hello!',
      storyLine1Pt: 'Olá!',
      storyLine2: 'Here is your room key.',
      storyLine2Pt: 'Aqui está a chave do seu quarto.',
      storyQ: 'What does she give?',
      storyRight: 'Room key',
      storyWrong: 'Taxi ticket',
      storyDistractors: ['Map', 'Passport'],
      speakTarget: 'Good morning.',
      speakPt: 'Bom dia.',
      speakIpa: '/ɡʊd ˈmɔːrnɪŋ/',
      speakBr: 'gúd mórnin',
      speakFocus: 'Vogal longa',
      writePrompt: 'Write a greeting.',
      writeModel: 'Good morning, nice to meet you.',
      vocab: [
        { word: 'morning', ipa: '/ˈmɔːrnɪŋ/', pt: 'manhã', cat: 'time' },
        { word: 'hotel', ipa: '/hoʊˈtɛl/', pt: 'hotel', cat: 'travel' },
        { word: 'key', ipa: '/kiː/', pt: 'chave', cat: 'travel' },
      ],
    };

    const topic = buildRichLanguageTopic(bp, 1, {
      languageCode: 'en',
      languageNamePt: 'Inglês',
      speaker1: 'Alex',
      dialect1: 'en-US',
      speaker2: 'Sam',
      dialect2: 'en-GB',
      settingPt: 'Hotel',
    });

    const listen = topic.steps.find((s) => s.type === 'listening');
    const read = topic.steps.find((s) => s.type === 'reading');
    const story = topic.steps.find((s) => s.type === 'story');

    expect(listen && listen.type === 'listening' ? listen.options.length : 0).toBe(4);
    expect(listen && listen.type === 'listening' ? listen.options[listen.correctIndex] : '').toBe('Good morning');
    expect(read && read.type === 'reading' ? read.options.length : 0).toBe(3);
    expect(read && read.type === 'reading' ? read.options[read.correctIndex] : '').toBe('At seven');
    expect(story && story.type === 'story' ? story.options.length : 0).toBe(4);
    expect(story && story.type === 'story' ? story.options[story.correctIndex] : '').toBe('Room key');
  });

  it('CUR-NEW-07 & Version Bump: exposes flagship lexical targets and aligns v26.0.0 / Worker v23.0.0', () => {
    expect(getLanguageBlueprint('en').courseTier).toBe('flagship');
    expect(getLanguageBlueprint('en').cefrLexicalTargets?.B2).toBe(1700);
    expect(getLanguageBlueprint('da').courseTier).toBe('expanding');

    expect(APP_VERSION).toBe('26.0.1');
    const workerVerSrc = fs.readFileSync(path.resolve(process.cwd(), 'cloudflare-worker/lib/version.js'), 'utf8');
    expect(workerVerSrc).toContain("WORKER_VERSION = '23.0.0'");

    const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8'));
    expect(pkg.version).toBe('26.0.1');

    const smokeScript = fs.readFileSync(path.resolve(process.cwd(), 'scripts/staging-smoke-suite.mjs'), 'utf8');
    expect(smokeScript).toContain('SEG-08-MEDIA');
    expect(smokeScript).toContain('SEG-08-BILLING');
    expect(smokeScript).toContain('SEG-08-TUTOR');
  });
});
