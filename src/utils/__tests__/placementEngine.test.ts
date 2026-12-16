/**
 * @file src/utils/__tests__/placementEngine.test.ts
 * @description Suíte de testes unitários Vitest validando placementEngine.
 */
import { describe, expect, it } from 'vitest';
import {
  ALL_PLACEMENT_QUESTIONS,
  getPlacementBankByLanguage,
} from '../../data/placement';
import type { CEFRLevel, LanguageCode } from '../../types/learning';
import {
  ADAPTIVE_LEVELS,
  INITIAL_PLACEMENT_LEVEL,
  TOTAL_PLACEMENT_QUESTIONS,
  computeAdaptivePlacementResult,
  getNextAdaptiveLevel,
  pickNextPlacementQuestion,
  type PlacementAnswerRecord,
} from '../placementEngine';

function simulateAdaptiveTestForStudent(
  lang: LanguageCode,
  trueStudentLevel: CEFRLevel,
): ReturnType<typeof computeAdaptivePlacementResult> {
  const bank = getPlacementBankByLanguage(lang);
  const trueIdx = ADAPTIVE_LEVELS.indexOf(trueStudentLevel);
  const records: PlacementAnswerRecord[] = [];
  const answeredIds = new Set<string>();
  let probeLevel: CEFRLevel = INITIAL_PLACEMENT_LEVEL;

  for (let i = 0; i < TOTAL_PLACEMENT_QUESTIONS; i++) {
    const q = pickNextPlacementQuestion(bank, probeLevel, answeredIds, i * 3);
    expect(q).not.toBeNull();
    if (!q) break;

    answeredIds.add(q.id);
    const qIdx = ADAPTIVE_LEVELS.indexOf(q.level);
    const isCorrect = qIdx <= trueIdx;
    const selectedIndex = isCorrect
      ? q.correctIndex
      : (q.correctIndex + 1) % q.options.length;

    records.push({
      question: q,
      selectedIndex,
      isCorrect,
    });
    probeLevel = getNextAdaptiveLevel(q.level, isCorrect);
  }

  expect(records.length).toBe(TOTAL_PLACEMENT_QUESTIONS);
  expect(answeredIds.size).toBe(TOTAL_PLACEMENT_QUESTIONS);
  return computeAdaptivePlacementResult(records);
}

describe('Adaptive multi-language placement engine & 935-question bank (C8.3 CUR-06)', () => {
  it('ships 935 target-language placement questions (55 per language across 17 languages, 11 per CEFR level: 8 reading/language_use + 3 listening)', () => {
    expect(ALL_PLACEMENT_QUESTIONS.length).toBe(935);
    const uniqueIds = new Set(ALL_PLACEMENT_QUESTIONS.map((q) => q.id));
    expect(uniqueIds.size).toBe(935);

    for (const lang of ['en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt'] as const) {
      const bank = getPlacementBankByLanguage(lang);
      expect(bank.length).toBe(55);

      for (const lvl of ADAPTIVE_LEVELS) {
        const atLevel = bank.filter((q) => q.level === lvl);
        expect(atLevel.length).toBe(11);
        // C8.3 (CUR-06): exatamente 3 itens de listening por nível, com roteiro de áudio
        const listening = atLevel.filter((q) => q.skill === 'listening');
        expect(listening.length).toBe(3);
        for (const q of listening) {
          expect(q.audioText).toBeTruthy();
          expect((q.audioText ?? '').trim().length).toBeGreaterThanOrEqual(15);
          // o roteiro de áudio nunca é exibido como texto: prompt é pergunta de compreensão distinta
          expect(q.prompt).not.toBe(q.audioText);
        }
      }

      for (const q of bank) {
        expect(q.options.length).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.prompt.length).toBeGreaterThan(10);
        expect(q.topicNote.length).toBeGreaterThan(10);
        // Prompts must NOT be written in Portuguese (except when Portuguese is the target language)
        if (lang !== 'pt') {
          expect(q.prompt).not.toMatch(/Qual frase|Escolha a frase|Complete a frase em/i);
        }
      }
    }
  });

  it('increases level on correct answers and decreases level on wrong answers across 15 questions', () => {
    expect(getNextAdaptiveLevel('B1', true)).toBe('B2');
    expect(getNextAdaptiveLevel('B2', true)).toBe('C1');
    expect(getNextAdaptiveLevel('C1', true)).toBe('C1');
    expect(getNextAdaptiveLevel('B1', false)).toBe('A2');
    expect(getNextAdaptiveLevel('A2', false)).toBe('A1');
    expect(getNextAdaptiveLevel('A1', false)).toBe('A1');
  });

  it('C8.3: picker honours skill=listening and excludeListening', () => {
    for (const lang of ['en', 'de', 'ja', 'pt'] as const) {
      const bank = getPlacementBankByLanguage(lang);
      for (const lvl of ADAPTIVE_LEVELS) {
        const listeningPick = pickNextPlacementQuestion(bank, lvl, new Set(), 7, { skill: 'listening' });
        expect(listeningPick).not.toBeNull();
        expect(listeningPick?.skill).toBe('listening');
        for (let seed = 0; seed < 12; seed++) {
          const noAudioPick = pickNextPlacementQuestion(bank, lvl, new Set(), seed, { excludeListening: true });
          expect(noAudioPick).not.toBeNull();
          expect(noAudioPick?.skill).not.toBe('listening');
        }
      }
    }
  });

  it('C8.3: skipping every listening slot (no-audio mode) preserves the CAT estimate', () => {
    const LISTENING_STEPS = new Set([4, 9, 13]);
    // Replica a lógica do PlacementTestModal: nos passos de listening o item é
    // sorteado, mas ao pular ("sem áudio") ele NÃO é registrado nas respostas e é
    // substituído por um item não-listening; a estimativa usa só itens respondidos.
    for (const lang of ['en', 'es', 'de', 'ar', 'pt'] as const) {
      const bank = getPlacementBankByLanguage(lang);
      for (const trueLevel of ADAPTIVE_LEVELS) {
        const trueIdx = ADAPTIVE_LEVELS.indexOf(trueLevel);
        const records: PlacementAnswerRecord[] = [];
        const answeredIds = new Set<string>();
        const skippedIds = new Set<string>();
        let probeLevel: CEFRLevel = INITIAL_PLACEMENT_LEVEL;
        let noAudio = false;
        for (let step = 1; step <= TOTAL_PLACEMENT_QUESTIONS; step++) {
          const excluded = new Set([...answeredIds, ...skippedIds]);
          let q = pickNextPlacementQuestion(bank, probeLevel, excluded, step * 7, {
            skill: !noAudio && LISTENING_STEPS.has(step) ? 'listening' : undefined,
            excludeListening: noAudio || !LISTENING_STEPS.has(step),
          });
          expect(q).not.toBeNull();
          if (!q) break;
          if (LISTENING_STEPS.has(step) && q.skill === 'listening') {
            // aluno sem áudio: pula sem registrar; entra no modo sem áudio e substitui
            skippedIds.add(q.id);
            noAudio = true;
            const replacement = pickNextPlacementQuestion(
              bank, q.level, new Set([...answeredIds, ...skippedIds]), step * 7 + 999,
              { excludeListening: true },
            );
            expect(replacement).not.toBeNull();
            if (!replacement) break;
            q = replacement;
          }
          answeredIds.add(q.id);
          const isCorrect = ADAPTIVE_LEVELS.indexOf(q.level) <= trueIdx;
          records.push({
            question: q,
            selectedIndex: isCorrect ? q.correctIndex : (q.correctIndex + 1) % q.options.length,
            isCorrect,
          });
          probeLevel = getNextAdaptiveLevel(q.level, isCorrect);
        }
        expect(records.length).toBe(TOTAL_PLACEMENT_QUESTIONS);
        expect(records.some((r) => r.question.skill === 'listening')).toBe(false);
        expect(computeAdaptivePlacementResult(records).recommendedLevel).toBe(trueLevel);
      }
    }
  });

  it('accurately diagnoses A1, A2, B1, B2, and C1 students after 15 adaptive questions across all 17 languages', () => {
    for (const lang of ['en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh', 'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt'] as const) {
      for (const targetLevel of ADAPTIVE_LEVELS) {
        const summary = simulateAdaptiveTestForStudent(lang, targetLevel);
        expect(summary.totalQuestions).toBe(15);
        expect(summary.recommendedLevel).toBe(targetLevel);
      }
    }
  });
});
