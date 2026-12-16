/**
 * @file src/utils/__tests__/f6f7FullIntegration.test.ts
 * @description Suite de integração completa das fases F6 (Immersion B2/C1) e F7 (Exercise Mix A1-C1)
 * para todos os 17 idiomas e 5 níveis CEFR (2.550 unidades), cobrindo todos os campos reais de LessonStep,
 * paridade CJK, coerência semântica de paraphrase, preservação de dictation, equilíbrio de checkpoints e rollback de flags.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import type { LanguageCode, CEFRLevel, LessonStep, Topic } from '../../types/learning';
import { getLanguageBlueprint } from '../../data/curriculum/blueprints';
import {
  CURRICULUM_FLAGS,
  EXERCISE_MIX_ENABLED,
  IMMERSION_ENABLED,
  isExerciseMixEnabled,
  isImmersionEnabled,
  getExerciseMixPolicyVersion,
  getImmersionPolicyVersion,
} from '../../config/curriculumFlags';
import {
  loadLanguageCourseData,
  clearCourseCache,
  getCourseCacheKey,
} from '../../data/courseLoader';
import { computeMixDiagnostics } from '../curriculum/exerciseMix';
import { detectPedagogicalLeak } from '../curriculum/languageDetector';
import { buildModuleCheckpoint } from '../curriculum/checkpointEngine';

const ALL_17_LANGUAGES: readonly LanguageCode[] = [
  'en', 'es', 'fr', 'it', 'de', 'ru', 'ja', 'zh',
  'ar', 'nl', 'af', 'sv', 'tr', 'he', 'nb', 'da', 'pt',
] as const;

const ALL_5_LEVELS: readonly CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'] as const;

function stepToLeakFieldBuckets(step: LessonStep): Array<{
  label: string;
  fields: {
    question?: string;
    options?: string[];
    explanation?: string;
    hintTip?: string;
    contextPt?: string;
  };
}> {
  const s = step as unknown as Record<string, unknown>;
  const asStr = (v: unknown) => (typeof v === 'string' && v.trim().length > 0 ? v : undefined);
  const asArr = (v: unknown) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.trim().length > 0) : undefined;

  if (step.type === 'tip') {
    const tip = (s.tip ?? {}) as Record<string, unknown>;
    return [
      {
        label: 'tip',
        fields: {
          question: asStr(tip.title),
          explanation: asStr(tip.summary),
          hintTip: asStr(tip.details),
          contextPt: asStr(tip.warning),
        },
      },
    ];
  }

  const buckets: Array<{
    label: string;
    fields: {
      question?: string;
      options?: string[];
      explanation?: string;
      hintTip?: string;
      contextPt?: string;
    };
  }> = [
    {
      label: 'main',
      fields: {
        question: asStr(s.question) ?? asStr(s.promptPt),
        options: asArr(s.options),
        explanation: asStr(s.explanation),
        hintTip: asStr(s.hintTip),
        contextPt:
          asStr(s.contextPt) ??
          asStr(s.focusTip) ??
          asStr(s.settingPt) ??
          asStr(s.translationPt) ??
          asStr(s.targetMeaning),
      },
    },
  ];

  const scenarioPt = asStr(s.scenarioPt);
  const stageLabelPt = asStr(s.stageLabelPt);
  if (scenarioPt || stageLabelPt) {
    buckets.push({
      label: 'meta',
      fields: {
        question: scenarioPt,
        contextPt: stageLabelPt,
      },
    });
  }

  if (step.type === 'extensive_reading' && Array.isArray(s.questions)) {
    const qs = s.questions as Array<Record<string, unknown>>;
    qs.forEach((q, idx) => {
      buckets.push({
        label: `ext_q_${idx}`,
        fields: {
          question: asStr(q.prompt) ?? asStr(q.question),
          options: asArr(q.options),
          explanation: asStr(q.explanation),
        },
      });
    });
  }

  return buckets;
}

describe('F6 + F7 Full Integration (17 languages x 5 levels = 2,537 topics pós-consolidação C8.3 CUR-07)', () => {
  beforeEach(() => {
    clearCourseCache();
  });

  afterEach(() => {
    CURRICULUM_FLAGS.immersion = true;
    CURRICULUM_FLAGS.exerciseMix = true;
    clearCourseCache();
  });

  it('activates production flags and full allowlists (34 F6 + 85 F7)', () => {
    expect(CURRICULUM_FLAGS.immersion).toBe(true);
    expect(CURRICULUM_FLAGS.exerciseMix).toBe(true);
    expect(IMMERSION_ENABLED.size).toBe(34);
    expect(EXERCISE_MIX_ENABLED.size).toBe(85);

    for (const lang of ALL_17_LANGUAGES) {
      for (const level of ALL_5_LEVELS) {
        expect(isExerciseMixEnabled(lang, level)).toBe(true);
        if (level === 'B2' || level === 'C1') {
          expect(isImmersionEnabled(lang, level)).toBe(true);
        } else {
          expect(isImmersionEnabled(lang, level)).toBe(false);
        }
      }
    }
  });

  it.each(ALL_17_LANGUAGES)(
    'satisfies Matrix §12.1, unique IDs, paraphrase coherence, dictation retention, and F6 0-leak for %s',
    async (lang) => {
      const bp = getLanguageBlueprint(lang);
      const bundle = await loadLanguageCourseData(lang);
      const topics: Topic[] = bundle.topics;
      expect(topics.length).toBeGreaterThanOrEqual(bp.minUnits);
      expect(topics.length).toBeLessThanOrEqual(bp.maxUnits);
      const mixDiagById = computeMixDiagnostics(topics, bundle.vocab);

      let a2B1Dictations = 0;
      let b2C1Count = 0;

      for (const topic of topics) {
        const steps = topic.steps ?? [];
        const stepIds = steps.map((st) => st.id);
        expect(new Set(stepIds).size, `${lang}/${topic.id} duplicate step id`).toBe(stepIds.length);

        const diag = mixDiagById[topic.id];
        expect(diag.violations, `${lang}/${topic.id} mix violations: ${JSON.stringify(diag.violations)}`).toEqual([]);
        expect(diag.pendingInjections ?? [], `${lang}/${topic.id} pending injections`).toEqual([]);

        const dictCount = steps.filter((st) => st.type === 'dictation').length;
        const storyCount = steps.filter((st) => st.type === 'story').length;
        if (topic.level === 'A2' || topic.level === 'B1') {
          a2B1Dictations += dictCount;
        }
        if (topic.level === 'A1') {
          expect(dictCount + storyCount).toBeGreaterThanOrEqual(1);
          expect(steps.filter((st) => st.type === 'picture_choice').length).toBe(1);
        } else {
          expect(steps.filter((st) => st.type === 'spot_error').length).toBeGreaterThanOrEqual(1);
        }

        if (topic.level === 'B1' || topic.level === 'B2' || topic.level === 'C1') {
          expect(steps.filter((st) => st.type === 'extensive_reading').length).toBe(1);
          const paraSteps = steps.filter((st) => st.type === 'paraphrase');
          expect(paraSteps.length).toBe(1);
          const p = paraSteps[0] as {
            sourceSentence: string;
            modelAnswer: string;
            acceptedKeywords: string[];
          };
          expect(p.sourceSentence.trim().length).toBeGreaterThanOrEqual(8);
          expect(p.modelAnswer.trim().length).toBeGreaterThanOrEqual(8);
          expect(p.modelAnswer.trim()).not.toBe(p.sourceSentence.trim());
          // Keywords must come from sourceSentence (stripping combining marks for AR/HE)
          const cleanSrc = p.sourceSentence.replace(/[\u0591-\u05C7\u064B-\u065F\u0670]/g, '').toLowerCase();
          expect(p.acceptedKeywords.length).toBeGreaterThan(0);
          expect(
            p.acceptedKeywords.some((kw) => cleanSrc.includes(kw.toLowerCase())),
            `${lang}/${topic.id} paraphrase keywords ${JSON.stringify(p.acceptedKeywords)} not in source "${p.sourceSentence}"`,
          ).toBe(true);
        }

        if (topic.level === 'B2' || topic.level === 'C1') {
          expect(steps.filter((st) => st.type === 'matching').length).toBe(0);
          b2C1Count += 1;
          for (const step of steps) {
            for (const bucket of stepToLeakFieldBuckets(step)) {
              const res = detectPedagogicalLeak(bucket.fields, lang, topic.level);
              expect(
                res.leak,
                `F6 leak in ${lang}/${topic.level}/${topic.id}/${step.id} [${bucket.label}]: detected=${JSON.stringify(res.detected)}`,
              ).toBe(false);
            }
          }
        }

        if (topic.level === 'C1') {
          const speakingSteps = steps.filter((st) => st.type === 'speaking');
          expect(speakingSteps.length).toBe(2);
          const sentences = speakingSteps.map((st) => (st as { targetSentence?: string }).targetSentence ?? '');
          expect(new Set(sentences).size).toBe(2);
        }
      }

      // C8.3 (CUR-07): af consolidou af-b2-4 → af-v9-b2-3 (B2 tem 29 unidades; total B2+C1 = 59)
      expect(b2C1Count).toBe(lang === 'af' ? 59 : 60);
      expect(a2B1Dictations, `${lang} lost all A2/B1 dictation steps`).toBeGreaterThan(0);

      if (lang === 'pt') {
        const ptA1 = topics.filter((t) => t.level === 'A1');
        // C8.3 (CUR-07): pt-a1-9 consolidado em pt-exp-a1-5 (A1 tem 29 unidades)
        expect(ptA1.length).toBe(29);
        const hasEnglishPrompt = ptA1.some((t) =>
          (t.steps ?? []).some((st) => {
            const q = (st as { question?: string }).question ?? '';
            return /\b(what|choose|complete|how|which)\b/i.test(q);
          }),
        );
        expect(hasEnglishPrompt).toBe(true);
      }
    },
    30000,
  );

  it('produces valid CJK word_bank tokens (4..16) and distractors in ja and zh A1-B2', async () => {
    for (const lang of ['ja', 'zh'] as const) {
      const bundle = await loadLanguageCourseData(lang);
      const targets = bundle.topics.filter((t) => t.level !== 'C1');
      for (const topic of targets) {
        const wbSteps = (topic.steps ?? []).filter((s) => s.type === 'word_bank');
        expect(wbSteps.length, `${lang}/${topic.id} missing word_bank`).toBeGreaterThanOrEqual(1);
        for (const wb of wbSteps) {
          const tokens = (wb as { tokens?: string[] }).tokens ?? [];
          const distractors = (wb as { distractors?: string[] }).distractors ?? [];
          expect(tokens.length, `${lang}/${topic.id} tokens length`).toBeGreaterThanOrEqual(4);
          expect(tokens.length, `${lang}/${topic.id} tokens length`).toBeLessThanOrEqual(16);
          expect(distractors.length, `${lang}/${topic.id} distractors length`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('builds balanced word_bank checkpoint items without CJK comma tells', async () => {
    for (const lang of ['en', 'es', 'fr', 'ja', 'ar', 'pt'] as const) {
      const bundle = await loadLanguageCourseData(lang);
      const a1Topics = bundle.topics.filter((t) => t.level === 'A1').slice(0, 6);
      const cp = buildModuleCheckpoint('Module 1', a1Topics, {
        languageCode: lang,
        titlePt: 'Module 1',
      });
      expect(cp.items.length).toBeGreaterThanOrEqual(10);
      for (const item of cp.items) {
        if (
          item.id.includes('word-bank') &&
          Array.isArray(item.options) &&
          item.options.length > 1 &&
          typeof item.correctIndex === 'number'
        ) {
          const opts = item.options;
          const correctIdx = item.correctIndex;
          const correctLen = opts[correctIdx].length;
          const distLens = opts.filter((_, idx) => idx !== correctIdx).map((o) => o.length);
          const avgDist = distLens.reduce((a, b) => a + b, 0) / Math.max(1, distLens.length);
          if (avgDist > 0) {
            expect(correctLen / avgDist, `${lang} item "${item.id}" unbalanced`).toBeLessThanOrEqual(1.35);
          }
          if (lang === 'ja') {
            const correctHasComma = /、/.test(opts[correctIdx]);
            const distHasComma = opts.some((o, idx) => idx !== correctIdx && /、/.test(o));
            expect(correctHasComma).toBe(distHasComma);
          }
        }
      }
    }
  }, 30000);

  it('isolates cache keys and actually disables F6 immersion & F7 mix in runtime when flags are off', async () => {
    const keyEnabled = getCourseCacheKey('en');
    const mixVerOn = getExerciseMixPolicyVersion();
    const immVerOn = getImmersionPolicyVersion();

    CURRICULUM_FLAGS.exerciseMix = false;
    CURRICULUM_FLAGS.immersion = false;
    clearCourseCache();

    expect(isExerciseMixEnabled('en', 'A1')).toBe(false);
    expect(isImmersionEnabled('en', 'B2')).toBe(false);
    expect(getExerciseMixPolicyVersion()).not.toBe(mixVerOn);
    expect(getImmersionPolicyVersion()).not.toBe(immVerOn);
    expect(getCourseCacheKey('en')).not.toBe(keyEnabled);

    const legacyBundle = await loadLanguageCourseData('en');
    const hasParaphraseInjected = legacyBundle.topics.some((t) =>
      (t.steps ?? []).some((s) => s.id.endsWith('-paraphrase')),
    );
    expect(hasParaphraseInjected).toBe(false);

    // Confirm F6 immersion=false actually affects loaded B2 topics (injected cohesion strings revert to PT base)
    const b2Topic = legacyBundle.topics.find((t) => t.level === 'B2');
    expect(b2Topic).toBeDefined();
    const spotErr = b2Topic?.steps.find((s) => s.type === 'spot_error') as { promptPt?: string } | undefined;
    if (spotErr?.promptPt) {
      expect(spotErr.promptPt).toMatch(/erro|opção/i);
    }
  });
});
