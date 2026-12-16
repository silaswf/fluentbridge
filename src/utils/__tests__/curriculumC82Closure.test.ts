/**
 * @file src/utils/__tests__/curriculumC82Closure.test.ts
 * @description C8.2 (CUR-04/CUR-05) — Evidência secundária confirmada (simulados/leitores/podcasts) alimentando `mistakeBank`/`masteryByConcept` sem XP, com dedupe idempotente e rollback por flag; gramática com `conceptKey` canônico válido e cobertura de notas L1 ≥40% em A1–B2 (global e por idioma).
 */
import { describe, expect, it } from 'vitest';
import { ALL_MOCK_EXAMS } from '../../data/exams';
import { loadLanguageCourseData } from '../../data/courseLoader';
import {
  getGrammarGuideByLanguage,
  getGrammarEntryByConcept,
} from '../../data/grammarGuide';
import type { GradedChapter } from '../../data/gradedReaders';
import type { PodcastEpisode } from '../../data/podcastEpisodes';
import type { LanguageCode } from '../../types/learning';
import {
  applySecondaryEvidence,
  buildExamEvidence,
  buildPodcastEvidence,
  buildReaderEvidence,
  classifySecondaryErrorTag,
  type SecondaryEvidenceEvent,
} from '../curriculum/secondaryEvidence';

function makeEvent(overrides: Partial<SecondaryEvidenceEvent>): SecondaryEvidenceEvent {
  return {
    module: 'exam',
    languageCode: 'en',
    topicId: 'ielts-sim-1',
    topicTitle: 'IELTS Academic · Simulado 1',
    skill: 'reading',
    prompt: 'What does the passage say?',
    studentAnswer: 'Wrong option',
    expectedAnswer: 'Right option',
    explanation: 'The passage states the right option.',
    errorTag: 'vocabulary',
    conceptKey: 'exam-en-reading',
    eventKey: 'attempt-test:q1',
    correct: false,
    ...overrides,
  };
}

describe('C8.2 CUR-04 — applySecondaryEvidence (unidade)', () => {
  it('erro confirmado registra no mistakeBank (clipping LGPD) e reduz mastery sem XP', () => {
    const longAnswer = 'x'.repeat(500);
    const result = applySecondaryEvidence(
      { mistakeBank: [], masteryByConcept: { 'exam-en-reading': 0.5 } },
      [makeEvent({ studentAnswer: longAnswer })],
      { enabled: true, masteryEnabled: true, now: '2026-12-15T00:00:00.000Z' },
    );
    expect(result.appliedEvents).toBe(1);
    expect(result.mistakeBank).toHaveLength(1);
    const entry = result.mistakeBank![0];
    expect(entry.confirmed).toBe(true);
    expect(entry.errorTag).toBe('vocabulary');
    expect(entry.conceptKey).toBe('exam-en-reading');
    expect(entry.studentAnswer.length).toBeLessThanOrEqual(181);
    expect(result.masteryByConcept?.['exam-en-reading']).toBeCloseTo(0.47, 5);
    expect(result.lessonAttemptLog).toHaveLength(1);
    expect(result.lessonAttemptLog![0].id).toBe('sec:attempt-test:q1');
  });

  it('acerto não registra erro e soma mastery pequeno', () => {
    const result = applySecondaryEvidence(
      { mistakeBank: [], masteryByConcept: {} },
      [makeEvent({ correct: true, studentAnswer: 'Right option' })],
      { enabled: true, masteryEnabled: true, now: '2026-12-15T00:00:00.000Z' },
    );
    expect(result.mistakeBank).toHaveLength(0);
    expect(result.masteryByConcept?.['exam-en-reading']).toBeCloseTo(0.03, 5);
  });

  it('é idempotente: reaplicar os mesmos eventos não duplica nada', () => {
    const events = [makeEvent({}), makeEvent({ eventKey: 'attempt-test:q2', correct: true, studentAnswer: 'Right option' })];
    const once = applySecondaryEvidence(
      { mistakeBank: [], masteryByConcept: { 'exam-en-reading': 0.1 } },
      events,
      { enabled: true, masteryEnabled: true, now: '2026-12-15T00:00:00.000Z' },
    );
    const twice = applySecondaryEvidence(
      {
        mistakeBank: once.mistakeBank,
        masteryByConcept: once.masteryByConcept,
        lessonAttemptLog: once.lessonAttemptLog,
      },
      events,
      { enabled: true, masteryEnabled: true, now: '2026-12-15T01:00:00.000Z' },
    );
    expect(once.appliedEvents).toBe(2);
    expect(twice.appliedEvents).toBe(0);
    expect(twice.skippedEvents).toBe(2);
    expect(twice.masteryByConcept).toEqual(once.masteryByConcept);
    expect(twice.mistakeBank).toHaveLength(1);
  });

  it('flag desligada (rollback) não escreve nada e preserva histórico', () => {
    const state = {
      mistakeBank: [],
      masteryByConcept: { 'exam-en-reading': 0.4 },
      lessonAttemptLog: [],
    };
    const result = applySecondaryEvidence(state, [makeEvent({})], {
      enabled: false,
      masteryEnabled: true,
    });
    expect(result.appliedEvents).toBe(0);
    expect(result.mistakeBank).toEqual(state.mistakeBank);
    expect(result.masteryByConcept).toEqual(state.masteryByConcept);
    expect(result.lessonAttemptLog).toEqual(state.lessonAttemptLog);
  });

  it('com mastery desligado registra erro sem tocar no mastery', () => {
    const result = applySecondaryEvidence(
      { mistakeBank: [], masteryByConcept: { 'exam-en-reading': 0.5 } },
      [makeEvent({})],
      { enabled: true, masteryEnabled: false, now: '2026-12-15T00:00:00.000Z' },
    );
    expect(result.mistakeBank).toHaveLength(1);
    expect(result.masteryByConcept?.['exam-en-reading']).toBe(0.5);
  });

  it('erro sem resposta do aluno não entra no mistakeBank', () => {
    const result = applySecondaryEvidence(
      { mistakeBank: [] },
      [makeEvent({ studentAnswer: '   ' })],
      { enabled: true, masteryEnabled: true, now: '2026-12-15T00:00:00.000Z' },
    );
    expect(result.mistakeBank).toHaveLength(0);
  });

  it('clamp: erros repetidos nunca levam mastery abaixo de 0', () => {
    const events = [0, 1, 2, 3].map((i) =>
      makeEvent({ eventKey: `attempt-x:q${i}`, conceptKey: 'exam-en-listening', skill: 'listening' as const }),
    );
    const result = applySecondaryEvidence(
      { mistakeBank: [], masteryByConcept: {} },
      events,
      { enabled: true, masteryEnabled: true, now: '2026-12-15T00:00:00.000Z' },
    );
    expect(result.masteryByConcept?.['exam-en-listening']).toBe(0);
  });
});

describe('C8.2 CUR-04 — builders e classificador (unidade)', () => {
  it('classifica language_use por palavras-chave da explicação', () => {
    expect(
      classifySecondaryErrorTag({
        section: 'language_use',
        prompt: 'Choose the sentence:',
        explanation: 'The article "the" is required before singular countable nouns.',
      }),
    ).toBe('article');
    expect(
      classifySecondaryErrorTag({
        section: 'language_use',
        prompt: 'Select the verb form:',
        explanation: 'Present perfect requires have/has + past participle.',
      }),
    ).toBe('tense');
    expect(
      classifySecondaryErrorTag({
        section: 'language_use',
        prompt: 'Pick the connector:',
        explanation: 'This connector signals cause and consequence.',
      }),
    ).toBe('vocabulary');
    expect(classifySecondaryErrorTag({ section: 'reading', prompt: 'Why?', explanation: 'Because the text says so.' })).toBe(
      'vocabulary',
    );
  });

  it('buildExamEvidence cobre somente seções incluídas e respondidas', () => {
    const exam = ALL_MOCK_EXAMS.find((e) => e.id === 'ielts-sim-1')!;
    const allWrong: Record<string, number> = {};
    for (const q of exam.questions) allWrong[q.id] = (q.correctIndex + 1) % q.options.length;
    const events = buildExamEvidence({
      exam,
      topicTitle: 'IELTS Academic · Simulado 1',
      answers: allWrong,
      attemptId: 'attempt-test',
      includeSections: { reading: true, listening: false, language_use: false },
    });
    expect(events.length).toBe(exam.questions.filter((q) => q.section === 'reading').length);
    expect(events.every((e) => e.correct === false && e.skill === 'reading')).toBe(true);
    expect(events.every((e) => e.conceptKey === 'exam-en-reading')).toBe(true);
    expect(events[0].eventKey.startsWith('attempt-test:')).toBe(true);
  });

  it('buildReaderEvidence marca acertos/erros por índice com chave de capítulo', () => {
    const chapter: GradedChapter = {
      id: 'reader-test-1',
      chapterNumber: 1,
      level: 'A2',
      titleTarget: 'Test',
      titlePt: 'Teste',
      sentences: [],
      glossary: [],
      questions: [
        { prompt: 'P1?', options: ['a', 'b'], correctIndex: 1, explanation: 'E1' },
        { prompt: 'P2?', options: ['a', 'b'], correctIndex: 0, explanation: 'E2' },
      ],
    };
    const events = buildReaderEvidence({
      languageCode: 'en',
      chapter,
      questions: chapter.questions ?? [],
      answers: { 0: 1, 1: 1 },
    });
    expect(events.map((e) => e.correct)).toEqual([true, false]);
    expect(events[0].conceptKey).toBe('reader-en-a2');
    expect(events[1].eventKey).toBe('reader-test-1:q1');
    expect(events[1].errorTag).toBe('vocabulary');
  });

  it('buildPodcastEvidence usa conceptKey do episódio quando presente', () => {
    const episode = {
      id: 'pod-test',
      languageCode: 'en',
      level: 'B1',
      titlePt: 'Episódio teste',
      titleTarget: 'Test episode',
      durationLabel: '5 min',
      themePt: 'Teste',
      conceptKey: 'en_curated_listening-test',
      videoTipPt: '',
      lines: [],
      checkpoints: [
        { id: 'cp1', afterLineIdx: 0, question: 'Q?', options: ['a', 'b', 'c'], correctIndex: 2, explanationPt: 'Because...' },
      ],
      question: '',
      options: [],
      correctIndex: 0,
    } satisfies PodcastEpisode;
    const events = buildPodcastEvidence({ languageCode: 'en', episode, answers: { cp1: 0 } });
    expect(events).toHaveLength(1);
    expect(events[0].correct).toBe(false);
    expect(events[0].conceptKey).toBe('en_curated_listening-test');
    expect(events[0].skill).toBe('listening');
  });
});

describe('C8.2 CUR-05 — gramática: conceptKey canônico e notas L1 (dados reais)', () => {
  const LANGS: LanguageCode[] = [
    'en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt',
  ];
  const A1B2 = new Set(['A1', 'A2', 'B1', 'B2']);

  it('toda entrada com conceptKey aponta para conceito canônico do idioma', async () => {
    const perLang = await Promise.all(
      LANGS.map(async (lang) => {
        const data = await loadLanguageCourseData(lang);
        const canonical = new Set((data?.topics ?? []).map((t) => t.conceptKey).filter(Boolean));
        return getGrammarGuideByLanguage(lang)
          .filter((entry) => entry.conceptKey && !canonical.has(entry.conceptKey))
          .map((entry) => `${lang}:${entry.id}->${entry.conceptKey}`);
      }),
    );
    expect(perLang.flat()).toEqual([]);
  }, 180000);

  it('cobertura de note em A1–B2 ≥ 40% global e em cada idioma', () => {
    let total = 0;
    let withNote = 0;
    for (const lang of LANGS) {
      const a1b2 = getGrammarGuideByLanguage(lang).filter((e) => A1B2.has(e.level));
      const noted = a1b2.filter((e) => e.note && e.note.trim().length > 0).length;
      total += a1b2.length;
      withNote += noted;
      expect(noted / a1b2.length, lang).toBeGreaterThanOrEqual(0.4);
    }
    expect(withNote / total).toBeGreaterThanOrEqual(0.4);
  });

  it('cobertura global de conceptKey em A1–B2 ≥ 40%', () => {
    let total = 0;
    let withConcept = 0;
    for (const lang of LANGS) {
      for (const entry of getGrammarGuideByLanguage(lang)) {
        if (!A1B2.has(entry.level)) continue;
        total += 1;
        if (entry.conceptKey) withConcept += 1;
      }
    }
    expect(withConcept / total).toBeGreaterThanOrEqual(0.4);
  });

  it('getGrammarEntryByConcept resolve uma entrada mapeada real', () => {
    const enEntries = getGrammarGuideByLanguage('en');
    const mapped = enEntries.find((e) => e.conceptKey);
    expect(mapped).toBeTruthy();
    const found = getGrammarEntryByConcept('en', mapped!.conceptKey!);
    expect(found?.conceptKey).toBe(mapped!.conceptKey);
    expect(getGrammarEntryByConcept('en', 'exam-en-reading')).toBeUndefined();
    expect(getGrammarEntryByConcept('en', '')).toBeUndefined();
  });
});
