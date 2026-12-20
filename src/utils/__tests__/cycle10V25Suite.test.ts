/**
 * @file src/utils/__tests__/cycle10V25Suite.test.ts
 * @description Suíte de regressão do Ciclo 10 (FluentBridge v25.0.0 / Worker v22.8.0): módulos balanceados 5–6 unidades, arcos temáticos A1→C1, registro declarativo courseLanguageRegistry, profiling granular, kill-switch por idioma, alertas operacionais, estimador de custo do Tutor, coortes anonimizadas e módulos extraídos do googleMeet.
 * @exports N/A (suíte Vitest)
 */
import { describe, expect, it, vi } from 'vitest';
import { loadLanguageCourseData } from '../../data/courseLoader';
import { COURSE_LANGUAGE_REGISTRY } from '../../data/courseLanguageRegistry';
import { LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import {
  getEffectiveLanguageFlags,
  isLanguageEnabled,
} from '../../config/curriculumFlags';
import { resolveModuleThematicArc } from '../curriculum/thematicArcs';
import { estimateTutorSessionCostUsd } from '../tutorCostEstimator';
import {
  exportAnonymizedCohortSummary,
  recordProductMetric,
  resetProductMetrics,
} from '../productAnalytics';
// @ts-expect-error Worker lib JS module without .d.ts
import { dispatchOperationalAlert, resetAlertCooldowns } from '../../../cloudflare-worker/lib/alerting.js';
// @ts-expect-error Worker lib JS module without .d.ts
import { decryptJson, encryptJson, encodeSignedState, decodeSignedStateFull } from '../../../cloudflare-worker/lib/googleMeetCrypto.js';
// @ts-expect-error Worker lib JS module without .d.ts
import { getOAuthStorageKeys } from '../../../cloudflare-worker/lib/googleMeetStorage.js';

const ALL_CODES = LANGUAGE_COURSES_META.map((c) => c.code);

describe('FluentBridge v25.0.0 — Cycle 10 Complete Regression Suite', () => {
  it('C10.1: all 17 languages have balanced modules (5..6 units) and thematic narrative arcs', async () => {
    for (const code of ALL_CODES) {
      const bundle = await loadLanguageCourseData(code);
      expect(bundle.modules?.length ?? 0, `${code}: modules`).toBeGreaterThanOrEqual(25);
      for (const mod of bundle.modules ?? []) {
        expect(mod.topicIds.length, `${code} ${mod.moduleId} min 5`).toBeGreaterThanOrEqual(5);
        expect(mod.topicIds.length, `${code} ${mod.moduleId} max 6`).toBeLessThanOrEqual(6);
        expect(mod.arcId, `${code} ${mod.moduleId} arcId`).toBeTruthy();
        expect(mod.arcTitlePt, `${code} ${mod.moduleId} arcTitlePt`).toBeTruthy();
        expect(mod.arcGoalPt, `${code} ${mod.moduleId} arcGoalPt`).toBeTruthy();
      }
      // Verify loadMetrics includes granular C10.4 stage timings
      expect(typeof bundle.loadMetrics?.cohesionMs).toBe('number');
      expect(typeof bundle.loadMetrics?.enrichmentMs).toBe('number');
    }

    const ptA1 = resolveModuleThematicArc('pt', 'A1', 0, 5);
    expect(ptA1.arcTitlePt).toBe('Survival & First Contacts');
    const enC1 = resolveModuleThematicArc('en', 'C1', 5, 6);
    expect(enC1.arcId).toBe('c1-executive-fluency');
  }, 180000);

  it('ARQ-02: COURSE_LANGUAGE_REGISTRY covers all 17 languages with all 3 lazy loaders', () => {
    for (const code of ALL_CODES) {
      const entry = COURSE_LANGUAGE_REGISTRY[code];
      expect(entry, `missing registry entry for ${code}`).toBeTruthy();
      expect(typeof entry.loadExtensiveReading).toBe('function');
      expect(typeof entry.loadA1A2Reading).toBe('function');
      expect(typeof entry.loadTextDepth).toBe('function');
    }
  });

  it('ARQ-08 / ADP-02: per-language kill-switch isolates a single language without affecting others', () => {
    expect(isLanguageEnabled('en')).toBe(true);
    expect(isLanguageEnabled('fr', { fr: { enabled: false } })).toBe(false);
    expect(isLanguageEnabled('en', { fr: { enabled: false } })).toBe(true);
    const flags = getEffectiveLanguageFlags('de', {
      de: { masteryScoring: false, tutorPedagogy: false },
    });
    expect(flags.masteryScoring).toBe(false);
    expect(flags.cumulativeCheckpoints).toBe(true);
    expect(flags.tutorPedagogy).toBe(false);
  });

  it('INF-06 / INF-09: dispatchOperationalAlert handles unset webhook, redacts PII, and enforces cooldown', async () => {
    resetAlertCooldowns();
    const skipped = await dispatchOperationalAlert({}, { key: 'quota:test', message: 'limit reached' });
    expect(skipped.sent).toBe(false);
    expect(skipped.skippedReason).toBe('webhook_not_configured');

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('ok', { status: 200 }));
    const first = await dispatchOperationalAlert(
      { ALERT_WEBHOOK_URL: 'https://hooks.example.com/alert' },
      {
        key: 'quota:gemini',
        severity: 'warning',
        route: '/api/gemini-tutor',
        message: 'Failure for user ana@escola.br token=SECRET123',
      },
    );
    expect(first.sent).toBe(true);
    const sentBody = String(fetchSpy.mock.calls[0][1]?.body || '');
    expect(sentBody).not.toContain('ana@escola.br');
    expect(sentBody).not.toContain('SECRET123');

    const second = await dispatchOperationalAlert(
      { ALERT_WEBHOOK_URL: 'https://hooks.example.com/alert' },
      { key: 'quota:gemini', message: 'repeat' },
    );
    expect(second.sent).toBe(false);
    expect(second.skippedReason).toBe('cooldown_active');
    fetchSpy.mockRestore();
  });

  it('IA-08: estimateTutorSessionCostUsd calculates Gemini + Azure TTS (with cache hit) + Whisper STT', () => {
    const est = estimateTutorSessionCostUsd({
      geminiInputTokens: 2000,
      geminiOutputTokens: 600,
      azureTtsChars: 1000,
      whisperSeconds: 30,
      cacheHitRatio: 0.5,
    });
    expect(est.geminiUsd).toBeGreaterThan(0);
    expect(est.ttsUsd).toBeCloseTo(0.008, 6);
    expect(est.sttUsd).toBeCloseTo(0.003, 6);
    expect(est.totalUsd).toBeCloseTo(est.geminiUsd + est.ttsUsd + est.sttUsd, 6);
    expect(est.withinFreeTierEstimate).toBe(true);
  });

  it('ENG-02 / ADP-03: exportAnonymizedCohortSummary computes zero-PII rates cleanly', () => {
    resetProductMetrics();
    recordProductMetric({ type: 'lesson_started' });
    recordProductMetric({ type: 'lesson_started' });
    recordProductMetric({ type: 'lesson_completed' });
    recordProductMetric({ type: 'placement_completed', skippedListening: true });
    recordProductMetric({ type: 'teacher_grading_completed', durationMs: 12000 });
    recordProductMetric({ type: 'sm2_review_completed', count: 5 });

    const summary = exportAnonymizedCohortSummary();
    expect(summary.schemaVersion).toBe(1);
    expect(summary.lessonCompletionRate).toBe(0.5);
    expect(summary.placementAudioSkipRate).toBe(1);
    expect(summary.sm2ReviewsTotal).toBe(5);
    expect(summary.avgTeacherGradingMs).toBe(12000);
    expect(JSON.stringify(summary)).not.toMatch(/@|email|userId|studentId/i);
  });

  it('ARQ-06: extracted googleMeetCrypto & googleMeetStorage preserve round-trip AES-GCM & HMAC state', async () => {
    const secret = 'test-oauth-secret-key-for-unit-test';
    const encrypted = await encryptJson({ refreshToken: 'rt-123' }, secret, 'v1', 'k1');
    const decrypted = await decryptJson(encrypted, secret);
    expect(decrypted).toEqual({ refreshToken: 'rt-123' });

    const state = await encodeSignedState('prof@escola.local', secret, false, 'uid-9', 'https://fluentbridge.pages.dev');
    const decoded = await decodeSignedStateFull(state, secret);
    expect(decoded.valid).toBe(true);
    expect(decoded.userId).toBe('uid-9');
    expect(decoded.email).toBe('prof@escola.local');

    // Replay protection rejects reuse of same nonce
    const replayed = await decodeSignedStateFull(state, secret);
    expect(replayed.valid).toBe(false);
    expect(replayed.reason).toBe('replay');

    const keys = await getOAuthStorageKeys({ userId: 'uid-9', email: 'prof@escola.local' });
    expect(keys[0]).toBe('calendar/oauth/user/uid-9.enc.json');
    expect(keys[1]).toMatch(/^calendar\/oauth\/[a-f0-9]{64}\.enc\.json$/);
  });
});
