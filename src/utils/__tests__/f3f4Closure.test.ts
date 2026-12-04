/**
 * @file src/utils/__tests__/f3f4Closure.test.ts
 * @description F3.1/F4 — testes de fechamento de lacunas: `attempt`, `conceptDeltas` por etapa, `conceptKeys`, STT confiança, `evaluateProduction`, `checkpointVersion`, `finalCheckpointIdForLevel`, `checkpointGateMode`, `offlineOutbox` `checkpointResults`.
 */
import { describe, expect, it } from 'vitest';
import {
  applyMasteryDeltas,
  attempt,
  emptyTelemetry,
  evaluateSpeaking,
  recordAttempt,
  scoreLesson,
} from '../curriculum/masteryEngine';
import {
  applyCheckpointResult,
  CHECKPOINT_PASS,
  CHECKPOINT_VERSION,
  checkpointPassed,
  checkpointStateForModule,
  checkpointVersionForContent,
  evaluateProduction,
  finalCheckpointIdForLevel,
  mergeCheckpointResults,
} from '../curriculum/checkpointEngine';
import { buildModuleCheckpoint, validateCheckpointItem } from '../curriculum/checkpointEngine';
import { auditLanguage } from '../curriculum/contentAudit';
import { CURRICULUM_FLAGS } from '../../config/curriculumFlags';
import { resolveOfflineConflict } from '../offlineOutbox';
import type { Topic, UserProfile } from '../../types/learning';

describe('F3.1 — attempt(stepId,type,correct,usedHint)', () => {
  it('`attempt` registra; `recordAttempt` acumula `attempts`', () => {
    let t = emptyTelemetry();
    t = attempt(t, 's1', 'listening', true, false);
    t = attempt(t, 's2', 'listening', false, true);
    expect(t.total).toBe(2);
    expect(t.correct).toBe(1);
    expect(t.incorrect).toBe(1);
    expect(t.hintsUsed).toBe(1);
    expect(t.failedStepIds).toEqual(['s2']);
    expect(t.attempts?.length).toBe(2);
  });

  it('`recordAttempt` por etapa com `conceptKeys`', () => {
    let t = emptyTelemetry();
    t = recordAttempt(t, { stepId: 'a', type: 'listening', correct: true, conceptKeys: ['c1'] });
    t = recordAttempt(t, { stepId: 'b', type: 'listening', correct: false, conceptKeys: ['c1'] });
    const score = scoreLesson({ ...t, conceptKeys: ['c1'] }, 'A1');
    // por etapa: 1 acerto + 1 erro em c1 => +0.08 -0.05
    expect(score.conceptDeltas.c1).toBeCloseTo(0.015, 5);
    const mastery = applyMasteryDeltas({}, score.conceptDeltas);
    expect(mastery.c1).toBeCloseTo(0.015, 5);
  });

  it('fallback `conceptKeys` da unidade quando sem por-etapa', () => {
    let t = emptyTelemetry();
    t = recordAttempt(t, { stepId: 'a', type: 'listening', correct: true });
    const score = scoreLesson({ ...t, conceptKeys: ['unit'] }, 'A1');
    expect(score.conceptDeltas.unit).toBeCloseTo(0.08, 5);
  });

  it('STT sem confiança não pontua', () => {
    expect(evaluateSpeaking('Bonjour', 'Bonjour', 'A1', true).correct).toBe(true);
    expect(evaluateSpeaking('Bonjour', 'Bonjour', 'A1', false).correct).toBe(false);
    expect(evaluateSpeaking('', 'Bonjour', 'A1', true).correct).toBe(false);
  });
});

describe('F4 — produção, checkpointVersion, gate', () => {
  it('`evaluateProduction` por rubrica', () => {
    expect(evaluateProduction('', { skill: 'writing' })).toBe(false);
    expect(evaluateProduction('a b c d e f g h', { skill: 'writing', minWords: 8 })).toBe(true);
    expect(evaluateProduction('a b', { skill: 'writing', minWords: 8 })).toBe(false);
    expect(evaluateProduction('I would like a coffee please', { skill: 'writing', keywords: ['coffee'] })).toBe(true);
    expect(evaluateProduction('I would like tea', { skill: 'writing', keywords: ['coffee'] })).toBe(false);
    expect(evaluateProduction('I want a table for two', { skill: 'speaking', slots: [['table', 'reservation'], ['two', 'people']] })).toBe(true);
  });

  it('`checkpointVersion` incrementa quando conteúdo muda; base `CHECKPOINT_VERSION`', () => {
    expect(CHECKPOINT_VERSION).toBe(1);
    const topic = {
      id: 't1', level: 'A1', languageCode: 'en', titlePt: 'x', titleEn: 'x', subtitle: '', estimatedMinutes: 5,
      topicTipsSummary: [], steps: [], conceptKey: 'c', prerequisiteConcepts: [],
    } as unknown as Topic;
    const v1 = checkpointVersionForContent([topic]);
    expect(v1).toBeGreaterThanOrEqual(CHECKPOINT_VERSION);
    const topicChanged = { ...topic, steps: [{ id: 's', type: 'tip', tip: { summary: 'x', warning: null } }] } as unknown as Topic;
    expect(checkpointVersionForContent([topicChanged])).not.toBe(v1);
  });

  it('`checkpointVersion` preservado em `checkpointResults`', () => {
    const r = applyCheckpointResult({ checkpointResults: {}, completedCheckpoints: [] }, 'chk-1', 90, 'A1', { checkpointVersion: 7 });
    expect(r.checkpointResults['chk-1'].checkpointVersion).toBe(7);
    const merged = mergeCheckpointResults(r.checkpointResults, { 'chk-1': { scorePercent: 80, passed: true, attempts: 1, completedAt: 'x' } });
    expect(merged['chk-1'].checkpointVersion).toBe(7);
  });

  it('`finalCheckpointIdForLevel`', () => {
    expect(finalCheckpointIdForLevel('en', 'A1', ['en-a1-m02', 'en-a1-m01', 'en-a1-m06'])).toBe('chk-en-en-a1-m06');
    expect(finalCheckpointIdForLevel('en', 'A1', [])).toBeNull();
  });

  it('`CHECKPOINT_PASS`; `checkpointPassed`; `checkpointStateForModule`', () => {
    expect(CHECKPOINT_PASS).toEqual({ A1: 70, A2: 70, B1: 75, B2: 80, C1: 80 });
    expect(checkpointPassed(70, 'A1')).toBe(true);
    expect(checkpointPassed(69, 'A1')).toBe(false);
    expect(checkpointStateForModule(true, 5, 5)).toBe('passed');
    expect(checkpointStateForModule(false, 4, 5)).toBe('locked');
    expect(checkpointStateForModule(false, 5, 5)).toBe('available');
    expect(checkpointStateForModule(false, 5, 5, true)).toBe('in_progress');
  });

  it('`checkpointGateMode` soft/strict; default soft; `cumulativeCheckpoints`', () => {
    expect(CURRICULUM_FLAGS.checkpointGateMode === 'soft' || CURRICULUM_FLAGS.checkpointGateMode === 'strict').toBe(true);
    expect(CURRICULUM_FLAGS.cumulativeCheckpoints).toBe(true);
  });
});

describe('F4 — picture_choice no checkpoint renderiza imagem + tradução', () => {
  const topic = {
    id: 't1',
    level: 'A1',
    languageCode: 'en',
    titlePt: 'x',
    titleEn: 'x',
    subtitle: '',
    estimatedMinutes: 5,
    topicTipsSummary: [],
    conceptKey: 'c',
    prerequisiteConcepts: [],
    moduleId: 'en-a1-m01',
    moduleTitlePt: 'Módulo',
    steps: [
      {
        id: 'pc1',
        type: 'picture_choice',
        stageLabelPt: 'Associação Visual',
        promptPt: 'Qual imagem representa receipt?',
        audioText: 'receipt',
        targetWord: 'receipt',
        correctIndex: 3,
        explanationPt: 'receipt = recibo',
        options: [
          { conceptId: 'on-sale', label: 'on sale', translationPt: 'em promoção' },
          { conceptId: 'fitting-room', label: 'fitting room', translationPt: 'provador' },
          { conceptId: 'fabric', label: 'fabric', translationPt: 'tecido' },
          { conceptId: 'receipt', label: 'receipt', translationPt: 'recibo', imageUrl: 'https://example.com/receipt.svg' },
        ],
      },
    ],
  } as unknown as Topic;

  it('`extractFromStep picture_choice` preserva `imageUrl`/`translationPt`/`conceptId`/`targetWord`/áudio; `correctIndex` válido', () => {
    const cp = buildModuleCheckpoint('en-a1-m01', [topic], { languageCode: 'en', moduleId: 'en-a1-m01' });
    const item = cp.items.find((i) => i.stepType === 'picture_choice');
    expect(item, 'picture_choice presente').toBeTruthy();
    expect(item!.options).toEqual(expect.arrayContaining(['on sale', 'fitting room', 'fabric', 'receipt']));
    expect(validateCheckpointItem(item!)).toBe(true);
    expect(item!.options![item!.correctIndex!]).toBe('receipt');
    expect(item!.targetWord).toBe('receipt');
    expect(item!.audioText).toBe('receipt');
    expect(item!.translationPt).toBe('recibo');
    expect(item!.conceptId).toBe('receipt');
    expect(item!.imageUrl).toBe('https://example.com/receipt.svg');
    expect(item!.pictureChoiceOptions).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ label: 'receipt', conceptId: 'receipt', translationPt: 'recibo', imageUrl: 'https://example.com/receipt.svg' }),
      ]),
    );
    // `pictureChoiceOptions` alinhado com `options`; `translationPt`/`imageUrl` acompanham `label`.
    const correct = item!.pictureChoiceOptions!.find((o) => o.label === 'receipt');
    expect(correct?.translationPt).toBe('recibo');
  });

  it('`checkpointVersion` muda quando `imageUrl`/`translationPt` mudam', () => {
    const a = checkpointVersionForContent([topic]);
    const pc = topic.steps[0] as import('../../types/learning').PictureChoiceStep;
    const changed = {
      ...topic,
      steps: [
        {
          ...pc,
          options: pc.options.map((o) => (o.label === 'receipt' ? { ...o, imageUrl: 'https://x/r2.svg' } : o)),
        },
      ],
    } as unknown as Topic;
    expect(checkpointVersionForContent([changed])).not.toBe(a);
  });

  it('`auditLanguage` F4 `checkpointPictureChoiceImageInvalid` + `checkpointTranslationMissing`', () => {
    const good = auditLanguage('en', [topic], []);
    expect(good.checkpointPictureChoiceImageInvalid).toBe(0);
    expect(good.checkpointTranslationMissing).toBe(0);
  });
});

describe('F4 — offlineOutbox checkpointResults', () => {
  it('`resolveOfflineConflict` merge `checkpointResults` + `completedCheckpoints`', () => {
    const local = {
      completedCheckpoints: ['a'], checkpointResults: { a: { scorePercent: 70, passed: true, attempts: 1, completedAt: 'x' } },
    } as unknown as UserProfile;
    const cloud = {
      completedCheckpoints: ['b'], checkpointResults: { a: { scorePercent: 90, passed: true, attempts: 2, completedAt: 'y' }, b: { scorePercent: 80, passed: true, attempts: 1, completedAt: 'y' } },
    } as unknown as UserProfile;
    const merged = resolveOfflineConflict(local, cloud, 'merge');
    expect(merged.completedCheckpoints).toEqual(expect.arrayContaining(['a', 'b']));
    expect(merged.checkpointResults?.a.scorePercent).toBe(90);
    expect(merged.checkpointResults?.a.attempts).toBe(2);
    expect(merged.checkpointResults?.b.passed).toBe(true);
  });
});
