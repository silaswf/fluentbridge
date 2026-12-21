/**
 * @file src/utils/__tests__/wordBankA1Coverage.test.ts
 * @description F7 Etapa 2B — cobertura real de word_bank A1 nos 17 idiomas.
 */
import { describe, expect, it } from 'vitest';
import { clearCourseCache, loadLanguageCourseData } from '../../data/courseLoader';
import { CURRICULUM_FLAGS, EXERCISE_MIX_ENABLED } from '../../config/curriculumFlags';
import { computeMixDiagnostics, isInferredInjectedId } from '../curriculum/exerciseMix';
import type { WordBankStep } from '../../types/learning';

const LANGS = ['en','es','fr','it','de','ru','ja','zh','ar','nl','af','sv','tr','he','nb','da','pt'] as const;

function restoreAllowlist(snapshot: Set<string>) {
  EXERCISE_MIX_ENABLED.clear();
  for (const item of snapshot) EXERCISE_MIX_ENABLED.add(item);
}

describe('F7 Etapa 2B — word_bank A1 real coverage', () => {
  for (const lang of LANGS) {
    it(`generates exactly one valid word_bank for every A1 topic in ${lang}`, async () => {
      const originalExerciseMix = CURRICULUM_FLAGS.exerciseMix;
      const originalAllowlist = new Set(EXERCISE_MIX_ENABLED);
      clearCourseCache();
      try {
        // Testa com a configuração REAL de produção (exerciseMix=true e lang::A1 habilitado)
        CURRICULUM_FLAGS.exerciseMix = true;
        EXERCISE_MIX_ENABLED.add(`${lang}::A1`);
        const bundle = await loadLanguageCourseData(lang);
        const firstPass = bundle.topics.filter((topic) => topic.level === 'A1');

        expect(firstPass.length).toBeGreaterThanOrEqual(24);

        let picChoiceCount = 0;
        for (const topic of firstPass) {
          const wordBanks = topic.steps.filter((step): step is WordBankStep => step.type === 'word_bank');
          expect(wordBanks).toHaveLength(1);
          const wordBank = wordBanks[0];
          expect(wordBank.targetSentence).toBeTruthy();
          expect(Array.isArray(wordBank.tokens)).toBe(true);
          expect(wordBank.tokens.length).toBeGreaterThanOrEqual(4);
          expect(wordBank.tokens.length).toBeLessThanOrEqual(16);
          expect(wordBank.tokens.every((token: string) => token.length > 0)).toBe(true);

          const distractors = wordBank.distractors ?? [];
          expect(distractors.length).toBeGreaterThan(0);
          expect(new Set(distractors).size).toBe(distractors.length);
          expect(distractors.every((distractor: string) => !wordBank.tokens.includes(distractor))).toBe(true);

          if (topic.steps.some((step) => step.type === 'picture_choice')) picChoiceCount += 1;
          expect(topic.steps.some((step) => step.type === 'fill_blank')).toBe(true);
          const dictOrStoryCount = topic.steps.filter(
            (step) => step.type === 'dictation' || step.type === 'story',
          ).length;
          expect(dictOrStoryCount).toBe(1);

          if (lang === 'ja' || lang === 'zh') {
            const normalizedTarget = wordBank.targetSentence.replace(/[^\p{L}\p{N}]/gu, '');
            expect(wordBank.tokens.join('')).toBe(normalizedTarget);
          }
        }
        // §12.3: A1 mantém suporte visual (picture_choice) em >= 50% das unidades (15/30)
        expect(picChoiceCount).toBeGreaterThanOrEqual(15);

        const resultIds = firstPass.flatMap((topic) => topic.steps.map((step) => step.id));
        expect(new Set(resultIds).size).toBe(resultIds.length);

        const injectedCount = firstPass.reduce(
          (count: number, topic) =>
            count + topic.steps.filter((step) => step.type === 'word_bank' && isInferredInjectedId(step.id)).length,
          0,
        );
        expect(injectedCount).toBe(firstPass.length);

        const diagnostics = computeMixDiagnostics(firstPass, bundle.vocab);
        const pendingTotal = Object.values(diagnostics).reduce(
          (count: number, diagnostic) => count + (diagnostic.pendingInjections?.length ?? 0),
          0,
        );
        expect(pendingTotal).toBe(0);
      } finally {
        CURRICULUM_FLAGS.exerciseMix = originalExerciseMix;
        restoreAllowlist(originalAllowlist);
        clearCourseCache();
      }
    }, 180000);
  }
});
