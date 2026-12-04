/**
 * @file src/utils/__tests__/textProfile.test.ts
 * @description F5 `TEXT_PROFILE`, `validateTextProfile`, `applyTextProfiles`, `countWords`, `textProfilePending`, `TEXT_PROFILE`. `@file`.
 */
import { describe, expect, it } from 'vitest';
import { applyTextProfiles, countWords, measureTextProfile, TEXT_PROFILE, validateTextProfile } from '../curriculum/textProfile';
import type { CEFRLevel, Topic } from '../../types/learning';

function topic(level: CEFRLevel, readingText: string): Topic {
  return {
    id: 't1',
    level,
    languageCode: 'en',
    titlePt: 'x',
    titleEn: 'x',
    subtitle: '',
    estimatedMinutes: 5,
    topicTipsSummary: [],
    conceptKey: 'c',
    prerequisiteConcepts: [],
    steps: [
      { id: 'r', type: 'reading', question: 'q', options: ['a', 'b', 'c'], correctIndex: 0, explanation: 'e', hintTip: '', text: readingText, format: 'article', level },
    ],
  } as unknown as Topic;
}

describe('F5 — TEXT_PROFILE', () => {
  it('`TEXT_PROFILE` por nível', () => {
    expect(TEXT_PROFILE.A1.reading).toEqual({ min: 40, max: 70 });
    expect(TEXT_PROFILE.A1.listening).toEqual({ min: 25, max: 40 });
    expect(TEXT_PROFILE.A1.speaking).toEqual({ min: 8, max: 14 });
    expect(TEXT_PROFILE.A1.writing).toEqual({ min: 20, max: 35 });
    expect(TEXT_PROFILE.A2.reading).toEqual({ min: 70, max: 120 });
    expect(TEXT_PROFILE.A2.listening).toEqual({ min: 40, max: 70 });
    expect(TEXT_PROFILE.A2.speaking).toEqual({ min: 10, max: 16 });
    expect(TEXT_PROFILE.A2.writing).toEqual({ min: 30, max: 60 });
    expect(TEXT_PROFILE.B1.reading).toEqual({ min: 150, max: 250 });
    expect(TEXT_PROFILE.B1.listening).toEqual({ min: 70, max: 120 });
    expect(TEXT_PROFILE.B1.speaking).toEqual({ min: 14, max: 22 });
    expect(TEXT_PROFILE.B1.writing).toEqual({ min: 60, max: 100 });
    expect(TEXT_PROFILE.B2.reading).toEqual({ min: 280, max: 400 });
    expect(TEXT_PROFILE.B2.listening).toEqual({ min: 120, max: 180 });
    expect(TEXT_PROFILE.B2.speaking).toEqual({ min: 18, max: 28 });
    expect(TEXT_PROFILE.B2.writing).toEqual({ min: 100, max: 160 });
    expect(TEXT_PROFILE.C1.reading).toEqual({ min: 450, max: 650 });
    expect(TEXT_PROFILE.C1.listening).toEqual({ min: 180, max: 260 });
    expect(TEXT_PROFILE.C1.speaking).toEqual({ min: 22, max: 35 });
    expect(TEXT_PROFILE.C1.writing).toEqual({ min: 160, max: 240 });
  });

  it('`countWords`.', () => {
    expect(countWords('  a b   c ')).toBe(3);
    expect(countWords('')).toBe(0);
  });

  it('`validateTextProfile` ok/violations; `applyTextProfiles` marca; `textProfilePending`.', () => {
    const short = topic('A1', 'short');
    const r = validateTextProfile(short);
    expect(r.ok).toBe(false);
    expect(r.violations.length).toBeGreaterThan(0);
    const applied = applyTextProfiles([short], 'en');
    expect(applied.topics[0].textProfilePending).toBe(true);
    expect(applied.topics[0].textProfile?.readingWordCount).toBe(1);
    expect(applied.diagnostics.pending).toBe(1);
    expect(measureTextProfile(short).ok).toBe(false);
  });

  it('A1 aceita leitura curta dentro do perfil.', () => {
    const ok = topic('A1', Array.from({ length: 50 }, () => 'word').join(' '));
    expect(validateTextProfile(ok).ok).toBe(true);
  });
});
