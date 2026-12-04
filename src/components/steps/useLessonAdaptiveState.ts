/**
 * @file src/components/steps/useLessonAdaptiveState.ts
 * @description Hook para gerenciar estado de gamificação (vidas, combo, XP, modo sem pressão), histórico adaptativo e perfil IRT/CAT no LessonPlayer.
 * @exports useLessonAdaptiveState
 */
import { useMemo, useState } from 'react';
import type { CEFRLevel, LanguageCode } from '../../types/learning';
import {
  computeAdaptiveProfile,
  loadAdaptiveHistory,
  recordAdaptiveAttempt,
  saveAdaptiveOverride,
  type AdaptiveDifficultyMode,
} from '../../utils/adaptiveDifficulty';
import {
  loadHebrewScriptMode,
  saveHebrewScriptMode,
  stripHebrewNiqqud,
  type HebrewScriptMode,
} from '../../utils/hebrewNiqqud';
import {
  getIrtTierMeta,
  loadIrtProfile,
  recordIrtOutcome,
  resolveAdaptiveDifficultyTier,
} from '../../utils/irtDifficultyEngine';
import {
  loadJapaneseScriptMode,
  saveJapaneseScriptMode,
  toJapaneseKana,
  type JapaneseScriptMode,
} from '../../utils/japaneseKana';
import { isSoundMuted, playSound, setSoundMuted } from '../../utils/soundFx';
import {
  emptyTelemetry,
  recordAttempt,
  type LessonAttempt,
  type LessonTelemetry,
} from '../../utils/curriculum/masteryEngine';

export function useLessonAdaptiveState(
  studentName: string,
  currentUserId: string | undefined,
  langKey: LanguageCode,
  level: CEFRLevel,
  onAutoShowHint: () => void,
) {
  const irtUserId = currentUserId || 'guest';
  const [irtProfile, setIrtProfile] = useState(() => loadIrtProfile(irtUserId, langKey));
  const irtTier = resolveAdaptiveDifficultyTier(irtProfile.theta);
  const irtTierMeta = getIrtTierMeta(irtTier);

  const [hearts, setHearts] = useState(5);
  const [relaxedMode, setRelaxedMode] = useState(false);
  const [combo, setCombo] = useState(0);
  const [adaptiveSeed] = useState(() => loadAdaptiveHistory(studentName, langKey));
  const [sessionCorrectCount, setSessionCorrectCount] = useState(
    () => adaptiveSeed.recent.filter(Boolean).length,
  );
  const [sessionWrongCount, setSessionWrongCount] = useState(
    () => adaptiveSeed.recent.filter((v) => !v).length,
  );
  const [adaptiveOverride, setAdaptiveOverride] =
    useState<AdaptiveDifficultyMode | null>(() => adaptiveSeed.manualOverride);
  const [showHeartRecovery, setShowHeartRecovery] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);
  const [xpPulse, setXpPulse] = useState<number | null>(null);
  const [muted, setMuted] = useState(() => isSoundMuted());
  const [jaScriptMode, setJaScriptMode] = useState<JapaneseScriptMode>(() => loadJapaneseScriptMode());
  const [heScriptMode, setHeScriptMode] = useState<HebrewScriptMode>(() => loadHebrewScriptMode());
  // F3 — agregador de telemetria de lição (total/correct/incorrect/hints/byStepType/failedStepIds).
  const [telemetry, setTelemetry] = useState<LessonTelemetry>(() => emptyTelemetry());

  const toggleSound = () => {
    const next = !muted;
    setSoundMuted(next);
    setMuted(next);
  };

  const toggleJaScriptMode = () => {
    const next: JapaneseScriptMode = jaScriptMode === 'standard' ? 'kana' : 'standard';
    setJaScriptMode(next);
    saveJapaneseScriptMode(next);
  };

  const toggleHeScriptMode = () => {
    const next: HebrewScriptMode = heScriptMode === 'niqqud' ? 'modern' : 'niqqud';
    setHeScriptMode(next);
    saveHebrewScriptMode(next);
  };

  const jaText = (s: string) =>
    langKey === 'ja' && jaScriptMode === 'kana'
      ? toJapaneseKana(s)
      : langKey === 'he' && heScriptMode === 'modern'
        ? stripHebrewNiqqud(s)
        : s;

  const adaptiveProfile = useMemo(
    () =>
      computeAdaptiveProfile(
        sessionCorrectCount,
        sessionWrongCount,
        combo,
        adaptiveOverride,
      ),
    [sessionCorrectCount, sessionWrongCount, combo, adaptiveOverride],
  );

  const registerCorrect = (baseXp = 20) => {
    playSound('correct');
    const nextCombo = combo + 1;
    setCombo(nextCombo);
    setSessionCorrectCount((c) => c + 1);
    recordAdaptiveAttempt(studentName, langKey, true);
    const delta = baseXp + (nextCombo >= 3 ? 5 : 0);
    setEarnedXp((prev) => prev + delta);
    setXpPulse(delta);
    window.setTimeout(() => setXpPulse(null), 1200);
  };

  const registerMistake = () => {
    playSound('wrong');
    setCombo(0);
    setSessionWrongCount((c) => c + 1);
    const updatedAdaptive = recordAdaptiveAttempt(studentName, langKey, false);
    const nextProfile = computeAdaptiveProfile(
      updatedAdaptive.recent.filter(Boolean).length,
      updatedAdaptive.recent.filter((v) => !v).length,
      0,
      adaptiveOverride,
    );
    if (nextProfile.autoShowHints) onAutoShowHint();
    setEarnedXp((prev) => prev + 6);
    setXpPulse(6);
    window.setTimeout(() => setXpPulse(null), 1200);
    if (!relaxedMode) {
      setHearts((prev) => {
        const next = Math.max(0, prev - 1);
        if (next === 0) setShowHeartRecovery(true);
        return next;
      });
    }
  };

  const recordMultipleChoiceIrt = (correct: boolean) => {
    setIrtProfile(recordIrtOutcome(irtUserId, langKey, level, correct));
  };

  /** F3.1 — `attempt(stepId, type, correct, usedHint)`. */
  const attempt = (stepId: string, type: string, correct: boolean, usedHint = false, conceptKeys?: string[]) => {
    setTelemetry((prev) => recordAttempt(prev, { stepId, type, correct, usedHint, conceptKeys }));
  };
  /** F3 — registra `attempt(stepId, type, correct, usedHint)`. */
  const recordAttemptForStep = (attempt: LessonAttempt) => {
    setTelemetry((prev) => recordAttempt(prev, attempt));
  };
  const resetTelemetry = () => setTelemetry(emptyTelemetry());
  const getTelemetry = (): LessonTelemetry => telemetry;

  const cycleAdaptiveOverride = (
    updater: (prev: AdaptiveDifficultyMode | null) => AdaptiveDifficultyMode | null,
  ) => {
    setAdaptiveOverride((prev) => {
      const next = updater(prev);
      saveAdaptiveOverride(studentName, langKey, next);
      if (next === 'guided') onAutoShowHint();
      return next;
    });
  };

  return {
    irtProfile,
    irtTier,
    irtTierMeta,
    hearts,
    setHearts,
    relaxedMode,
    setRelaxedMode,
    combo,
    showHeartRecovery,
    setShowHeartRecovery,
    earnedXp,
    setEarnedXp,
    xpPulse,
    muted,
    toggleSound,
    jaScriptMode,
    heScriptMode,
    toggleJaScriptMode,
    toggleHeScriptMode,
    jaText,
    adaptiveProfile,
    registerCorrect,
    registerMistake,
    recordMultipleChoiceIrt,
    attempt,
    recordAttemptForStep,
    resetTelemetry,
    getTelemetry,
    telemetry,
    cycleAdaptiveOverride,
  };
}
