/**
 * @file src/components/LessonPlayer.tsx
 * @description Player interativo de lições multi-etapas (vocab, fonética, dicas, listening, reading, cloze, speaking, writing, ditado, pares mínimos e histórias) com calibração adaptativa IRT/CAT, XP e vidas.
 * @exports LessonPlayer
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import { isRtlLanguage } from '../utils/platform';
import { recordProductMetric } from '../utils/productAnalytics';
import { InterleavedWarmupCard } from './lesson/InterleavedWarmupCard';
import { pickInterleavedMistakeWarmup } from '../utils/adaptiveInterleaving';
import type {
  GlossWord,
  LanguageCode,
  LanguageDialect,
  LessonStep,
  MatchingPair,
  MistakeEntry,
  SkillType,
  Topic,
  TopicProgressRecord,
  VocabCard,
} from '../types/learning';
import { type UiLocale, toBcp47Lang } from '../utils/i18n';
import { getImmersionStrings } from '../utils/immersion';
import { balanceMultipleChoiceStep } from '../utils/optionBalancer';
import {
  getNextPredictivePrefetchPlan,
  schedulePredictivePrefetch,
} from '../utils/predictivePrefetch';
import { loadLessonShortcutsEnabled } from '../utils/accessibility';
import { playSound } from '../utils/soundFx';
import { fetchNeuralTtsBlob, speakText, stopSpeaking } from '../utils/speech';
import { getVocabIntroCards } from '../utils/curriculum/vocabLedger';
import { LessonCompletionSummary } from './steps/LessonCompletionSummary';
import { LessonFooterBar } from './steps/LessonFooterBar';
import { LessonHeaderBar } from './steps/LessonHeaderBar';
import { LessonHeartRecoveryModal } from './steps/LessonHeartRecoveryModal';
import { LessonMainBanners } from './steps/LessonMainBanners';
import { LessonStepRenderer } from './steps/LessonStepRenderer';
import type { ExtensiveReadingAnswerMap } from './lesson/ExtensiveReadingStepView';
import {
  countWritingUnits,
  evaluateFreeWritingSubmission,
  getEffectiveWritingMinWords,
} from '../utils/curriculum/writingValidation';
import {
  collectPracticedSkills,
  evaluateStepAnswer,
  getActiveStepHintText,
  stepConceptKeys,
} from './steps/lessonCheckUtils';
import { deterministicShuffle } from './steps/lessonStepHelpers';
import { useLessonAdaptiveState } from './steps/useLessonAdaptiveState';
import { useLessonKeyboard } from './steps/useLessonKeyboard';
import { useLessonSpeaking } from './steps/useLessonSpeaking';

interface LessonPlayerProps {
  topic: Topic;
  topicVocab?: VocabCard[];
  initialStepIdx?: number;
  initialCompletedSteps?: number[];
  dialectCode: string;
  dialects: LanguageDialect[];
  studentName: string;
  currentUserId?: string;
  mistakeBank?: MistakeEntry[];
  uiLocale?: UiLocale;
  hasLinkedTeacher?: boolean;
  onRequestTeacherLink?: () => void;
  onChangeDialect: (dialectCode: string) => void;
  onSaveProgress?: (topicId: string, progress: TopicProgressRecord) => void;
  onUnlockVocab?: (vocabIds: string[]) => void;
  onRecordMistake?: (payload: {
    topicId: string;
    topicTitle: string;
    skill: SkillType | 'grammar' | 'vocab';
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
    /** F3/F8 — categoria taxonômica. */
    errorTag?: import('../types/learning').ErrorTag;
  }) => void;
  onRecordPronunciation?: (payload: {
    languageCode: LanguageCode;
    topicId: string;
    score: number;
    weakWords: string[];
  }) => void;
  onSubmitWriting: (payload: {
    topicId: string;
    topicTitle: string;
    promptPt: string;
    responseText: string;
  }) => void;
  onSubmitSpeaking: (payload: {
    topicId: string;
    topicTitle: string;
    promptPt: string;
    targetSentence: string;
    responseText: string;
    audioId: string;
    audioBlob?: Blob;
    audioDurationSec: number;
    autoPronunciationScore?: number;
  }) => void;
  onCompleteLesson: (result: {
    topicId: string;
    xpEarned: number;
    practicedSkills: SkillType[];
    minutesSpent: number;
    /** CUR-NEW-03: falso quando acurácia < 60% (não conclui unidade). */
    passed?: boolean;
    /** F3 — telemetria de lição (total/correct/incorrect/hintsUsed/byStepType/failedStepIds). */
    stats?: import('../utils/curriculum/masteryEngine').LessonTelemetry;
    /** F3 — conceitos da unidade (`conceptKey` + `prerequisiteConcepts`). */
    conceptKeys?: string[];
    level?: import('../types/learning').CEFRLevel;
    languageCode?: import('../types/learning').LanguageCode;
    /** F3 — id idempotente (`topicId + at`). */
    lessonId?: string;
    at?: string;
  }) => void;
  onGoToReview: () => void;
  onPracticeWithAI?: (topic: Topic) => void;
  onClose: () => void;
}

export function LessonPlayer({
  topic,
  topicVocab = [],
  initialStepIdx = 0,
  initialCompletedSteps = [],
  dialectCode,
  dialects,
  studentName,
  currentUserId,
  mistakeBank,
  uiLocale = 'pt',
  hasLinkedTeacher = true,
  onRequestTeacherLink,
  onChangeDialect,
  onSaveProgress,
  onUnlockVocab,
  onRecordMistake,
  onRecordPronunciation,
  onSubmitWriting,
  onSubmitSpeaking,
  onCompleteLesson,
  onGoToReview,
  onPracticeWithAI,
  onClose,
}: LessonPlayerProps) {
  const langKey: LanguageCode = topic.languageCode ?? 'en';
  const { dialogRef: lessonDialogRef } = useAccessibleModal<HTMLDivElement>({
    open: true,
  });
  useEffect(() => {
    recordProductMetric({ type: 'lesson_started' });
  }, [topic.id, langKey, topic.level]);
  const [showPtTranslation, setShowPtTranslation] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showVocabDrawer, setShowVocabDrawer] = useState(false);
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [mobileStepsExpanded, setMobileStepsExpanded] = useState(false);
  const [completionOutcome, setCompletionOutcome] = useState<{ passed: boolean; accuracyPct: number } | null>(null);
  const scoredStepIdsRef = useRef<Set<string>>(new Set());

  const adaptive = useLessonAdaptiveState(
    studentName,
    currentUserId,
    langKey,
    topic.level,
    () => setShowHint(true),
  );

  const steps = useMemo<LessonStep[]>(() => {
    // F1: o `vocab_intro` exibe apenas cards donos, limitados ao teto do nível.
    const introCards = getVocabIntroCards(topic.level, topicVocab);
    const rawSteps =
      introCards.length > 0 && !topic.steps.some((s) => s.type === 'vocab_intro')
        ? [
            {
              id: `${topic.id}-vocab-intro`,
              type: 'vocab_intro' as const,
              titlePt: topic.titlePt,
              cards: introCards,
            },
            ...topic.steps,
          ]
        : topic.steps;

    return rawSteps.map((s) =>
      balanceMultipleChoiceStep(s, topic.level, topic.languageCode, adaptive.irtTier),
    );
  }, [topic.id, topic.steps, topic.titlePt, topic.level, topic.languageCode, topicVocab, adaptive.irtTier]);

  const safeInitialIdx = Math.max(
    0,
    Math.min(initialStepIdx, Math.max(0, steps.length - 1)),
  );
  const [stepIdx, setStepIdx] = useState(safeInitialIdx);
  const [completedStepIndices, setCompletedStepIndices] = useState<number[]>(
    () => initialCompletedSteps,
  );
  const [maxReachedStepIdx, setMaxReachedStepIdx] = useState(safeInitialIdx);
  const [studiedVocabIds, setStudiedVocabIds] = useState<string[]>([]);
  const [expandedTraceCardId, setExpandedTraceCardId] = useState<string | null>(null);
  const [isCompletedScreen, setIsCompletedScreen] = useState(false);

  // Step interaction state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [selectedGloss, setSelectedGloss] = useState<GlossWord | null>(null);
  const [pickedTargetId, setPickedTargetId] = useState<string | null>(null);
  const [pickedPtId, setPickedPtId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchErrorIds, setMatchErrorIds] = useState<[string, string] | null>(null);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [freeText, setFreeText] = useState('');
  const [submittedToTeacher, setSubmittedToTeacher] = useState(false);
  const [showModelAnswer, setShowModelAnswer] = useState(false);
  const [dictationText, setDictationText] = useState('');
  const [storyActiveLine, setStoryActiveLine] = useState<number | null>(null);
  const [storyShowTranslations, setStoryShowTranslations] = useState(false);
  const storyCancelRef = useRef(false);
  const [checkedStatus, setCheckedStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  // CUR-NEW-02: estado independente por questão em extensive_reading
  const [extReadingAnswers, setExtReadingAnswers] = useState<ExtensiveReadingAnswerMap>({});
  const [extReadingQuestionIndex, setExtReadingQuestionIndex] = useState(0);
  // CUR-NEW-03: fila única de retry para etapas objetivas erradas (sem loop infinito)
  const [retryQueueSteps, setRetryQueueSteps] = useState<LessonStep[]>([]);
  const retriedStepIdsRef = useRef<Set<string>>(new Set());
  // CUR-NEW-05: cronômetro real (exclui tempo com aba oculta)
  const lessonStartAtRef = useRef<number>(Date.now());
  const hiddenSinceRef = useRef<number | null>(null);
  const pausedMsRef = useRef<number>(0);

  useEffect(() => {
    lessonStartAtRef.current = Date.now();
    hiddenSinceRef.current = null;
    pausedMsRef.current = 0;
    retriedStepIdsRef.current = new Set();
    setRetryQueueSteps([]);
    const onVisibility = () => {
      if (typeof document === 'undefined') return;
      if (document.hidden) {
        hiddenSinceRef.current = Date.now();
      } else if (hiddenSinceRef.current !== null) {
        pausedMsRef.current += Math.max(0, Date.now() - hiddenSinceRef.current);
        hiddenSinceRef.current = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [topic.id]);

  const effectiveSteps = useMemo(
    () => (retryQueueSteps.length > 0 ? [...steps, ...retryQueueSteps] : steps),
    [steps, retryQueueSteps],
  );
  const currentStep: LessonStep | undefined = effectiveSteps[stepIdx];
  const progressPct = isCompletedScreen
    ? 100
    : Math.round(((stepIdx + 1) / Math.max(1, steps.length)) * 100);

  const builderBank = useMemo(() => {
    if (!currentStep || currentStep.type !== 'writing_builder') return [];
    const combined = [...currentStep.words, ...(currentStep.distractors ?? [])];
    return deterministicShuffle(combined, currentStep.id);
  }, [currentStep]);

  const matchingColumns = useMemo<{
    targets: MatchingPair[];
    pts: MatchingPair[];
  }>(() => {
    if (!currentStep || currentStep.type !== 'matching') {
      return { targets: [], pts: [] };
    }
    return {
      targets: deterministicShuffle(currentStep.pairs, `${currentStep.id}-t`),
      pts: deterministicShuffle(currentStep.pairs, `${currentStep.id}-p`),
    };
  }, [currentStep]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (isCompletedScreen) return;
    const plan = getNextPredictivePrefetchPlan([topic], [], topic.id, stepIdx);
    return schedulePredictivePrefetch(plan.texts, langKey, (text) =>
      fetchNeuralTtsBlob(text, dialectCode, undefined, { prefetch: true }).then(() => undefined),
    );
  }, [topic, stepIdx, isCompletedScreen, langKey, dialectCode]);

  const speaking = useLessonSpeaking({
    topicId: topic.id,
    topicTitle: topic.titlePt,
    languageCode: langKey,
    level: topic.level,
    dialectCode,
    currentStep,
    isCompletedScreen,
    checkedStatus,
    onSetCheckedStatus: setCheckedStatus,
    onRegisterCorrect: adaptive.registerCorrect,
    onRecordAttempt: adaptive.recordAttemptForStep,
    usedHint: showHint,
    onSubmitSpeaking,
    onRecordPronunciation,
  });

  const resetStepState = () => {
    stopSpeaking();
    speaking.resetSpeakingState();
    setIsPlayingAudio(false);
    setShowHint(false);
    setSelectedOption(null);
    setShowTranscript(false);
    setSelectedGloss(null);
    setPickedTargetId(null);
    setPickedPtId(null);
    setMatchedIds([]);
    setMatchErrorIds(null);
    setPickedIndices([]);
    setFreeText('');
    setSubmittedToTeacher(false);
    setShowModelAnswer(false);
    storyCancelRef.current = true;
    setDictationText('');
    setStoryActiveLine(null);
    setStoryShowTranslations(false);
    setCheckedStatus('idle');
    setExtReadingAnswers({});
    setExtReadingQuestionIndex(0);
  };

  const playAudio = (text: string, rate = 1) => {
    speakText(text, {
      langCode: dialectCode,
      rate,
      onStart: () => setIsPlayingAudio(true),
      onEnd: () => setIsPlayingAudio(false),
    });
  };

  const playStoryLineAt = (
    lines: Array<{ voice: 'female' | 'male'; dialectCode: string; text: string }>,
    idx: number,
    sequential: boolean,
  ) => {
    const line = lines[idx];
    if (!line) { setStoryActiveLine(null); return; }
    storyCancelRef.current = false;
    speakText(line.text, {
      langCode: line.dialectCode || dialectCode,
      voice: line.voice,
      onStart: () => setStoryActiveLine(idx),
      onEnd: () => {
        if (sequential && !storyCancelRef.current && idx + 1 < lines.length) playStoryLineAt(lines, idx + 1, true);
        else setStoryActiveLine(null);
      },
    });
  };

  const handleCheck = () => {
    if (!currentStep) return;
    const outcome = evaluateStepAnswer({
      step: currentStep,
      topic,
      selectedOption,
      dictationText,
      pickedIndices,
      builderBank,
    });
    if (!outcome.handled) return;

    adaptive.recordAttemptForStep({
      stepId: currentStep.id,
      type: currentStep.type,
      correct: outcome.correct,
      usedHint: showHint,
      conceptKeys: stepConceptKeys(currentStep, topic),
    });
    setCheckedStatus(outcome.correct ? 'correct' : 'incorrect');
    if (outcome.isMultipleChoice) {
      adaptive.recordMultipleChoiceIrt(outcome.correct);
    }
    if (currentStep.type === 'extensive_reading') {
      const qIdx = extReadingQuestionIndex;
      if (selectedOption !== null) {
        setExtReadingAnswers((prev) => ({
          ...prev,
          [qIdx]: { selected: selectedOption, status: outcome.correct ? 'correct' : 'incorrect' },
        }));
      }
    }
    if (outcome.correct) {
      adaptive.registerCorrect(outcome.xpReward);
    } else {
      adaptive.registerMistake();
      if (outcome.mistake) onRecordMistake?.(outcome.mistake);
      // CUR-NEW-03: Re-enfileira etapa objetiva errada 1 vez no final da lição
      const baseStepId = currentStep.id.replace(/::retry$/, '');
      if (
        currentStep.type !== 'extensive_reading' &&
        !currentStep.id.endsWith('::retry') &&
        !retriedStepIdsRef.current.has(baseStepId) &&
        ['listening', 'reading', 'fill_blank', 'minimal_pairs', 'story', 'dictation', 'writing_builder'].includes(currentStep.type)
      ) {
        retriedStepIdsRef.current.add(baseStepId);
        setRetryQueueSteps((prev) => [...prev, { ...currentStep, id: `${baseStepId}::retry` } as LessonStep]);
      }
    }
  };

  const tryResolveMatch = (nextTargetId: string | null, nextPtId: string | null) => {
    if (!currentStep || currentStep.type !== 'matching' || !nextTargetId || !nextPtId) return;
    if (nextTargetId === nextPtId) {
      playSound('match');
      const nextMatched = [...matchedIds, nextTargetId];
      setMatchedIds(nextMatched);
      setPickedTargetId(null);
      setPickedPtId(null);
      if (nextMatched.length === currentStep.pairs.length) {
        setCheckedStatus('correct');
        adaptive.recordAttemptForStep({ stepId: currentStep.id, type: 'matching', correct: true, usedHint: showHint, conceptKeys: stepConceptKeys(currentStep, topic) });
        adaptive.registerCorrect(22);
      }
    } else {
      adaptive.recordAttemptForStep({ stepId: currentStep.id, type: 'matching', correct: false, usedHint: showHint, conceptKeys: stepConceptKeys(currentStep, topic) });
      adaptive.registerMistake();
      setMatchErrorIds([nextTargetId, nextPtId]);
      window.setTimeout(() => {
        setMatchErrorIds(null);
        setPickedTargetId(null);
        setPickedPtId(null);
      }, 420);
    }
  };

  const handleNext = () => {
    // AUD-P1-18: impede avançar etapa de leitura extensiva enquanto houver questões sem resposta
    if (currentStep?.type === 'extensive_reading' && currentStep.questions.length > 1) {
      const firstUnanswered = currentStep.questions.findIndex(
        (_, idx) => !extReadingAnswers[idx],
      );
      if (firstUnanswered >= 0) {
        setExtReadingQuestionIndex(firstUnanswered);
        setPickedIndices([firstUnanswered]);
        setSelectedOption(extReadingAnswers[firstUnanswered]?.selected ?? null);
        setCheckedStatus('idle');
        return;
      }
    }

    const nextCompleted = completedStepIndices.includes(stepIdx)
      ? completedStepIndices
      : [...completedStepIndices, stepIdx];
    setCompletedStepIndices(nextCompleted);

    if (currentStep?.type === 'vocab_intro' && currentStep.cards.length > 0) {
      onUnlockVocab?.(currentStep.cards.map((c) => c.id));
    }

    if (stepIdx < effectiveSteps.length - 1) {
      const nextIdx = stepIdx + 1;
      setMaxReachedStepIdx((prev) => Math.max(prev, nextIdx));
      onSaveProgress?.(topic.id, {
        stepIdx: nextIdx,
        completedSteps: nextCompleted,
        totalSteps: effectiveSteps.length,
        updatedAt: new Date().toISOString(),
      });
      resetStepState();
      setStepIdx(nextIdx);
      return;
    }

    stopSpeaking();
    playSound('complete');
    const telemetry = adaptive.getTelemetry();
    const accuracy = telemetry.total > 0 ? telemetry.correct / telemetry.total : 1;
    const passed = accuracy >= 0.6;
    if (passed && topicVocab.length > 0) onUnlockVocab?.(topicVocab.map((c) => c.id));
    const finalXp = passed ? Math.max(25, adaptive.earnedXp + 25) : Math.max(0, adaptive.earnedXp);
    adaptive.setEarnedXp(finalXp);
    setCompletionOutcome({ passed, accuracyPct: Math.round(accuracy * 100) });
    setIsCompletedScreen(true);
    const at = new Date().toISOString();
    const activeMs = Math.max(
      1000,
      Date.now() - lessonStartAtRef.current - pausedMsRef.current,
    );
    const elapsedMinutes = Math.max(0.05, Number((activeMs / 60000).toFixed(2)));
    const conceptKeys = [
      topic.conceptKey,
      ...(topic.prerequisiteConcepts ?? []),
    ].filter((k): k is string => Boolean(k));
    onCompleteLesson({
      topicId: topic.id,
      xpEarned: finalXp,
      practicedSkills: collectPracticedSkills(steps),
      minutesSpent: elapsedMinutes,
      passed,
      stats: {
        ...telemetry,
        estimatedMinutes: topic.estimatedMinutes,
        minutesSpent: elapsedMinutes,
      },
      conceptKeys,
      level: topic.level,
      languageCode: topic.languageCode,
      lessonId: `${topic.id}::${at}`,
      at,
    });
  };

  const handleJumpToStep = (targetIdx: number) => {
    if (targetIdx === stepIdx || targetIdx > maxReachedStepIdx) return;
    resetStepState();
    setStepIdx(targetIdx);
    onSaveProgress?.(topic.id, {
      stepIdx: targetIdx,
      completedSteps: completedStepIndices,
      totalSteps: steps.length,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSendFreeWriting = (sendToTeacher: boolean) => {
    if (!currentStep || currentStep.type !== 'writing_free') return;
    const trimmed = freeText.trim();
    if (!trimmed) return;
    const evaluation = evaluateFreeWritingSubmission({
      text: trimmed,
      step: currentStep,
      level: topic.level,
      languageCode: langKey,
    });
    if (!evaluation.valid) {
      setCheckedStatus('incorrect');
      adaptive.registerMistake();
      adaptive.recordAttemptForStep({
        stepId: currentStep.id,
        type: 'writing_free',
        correct: false,
        usedHint: showHint,
        conceptKeys: stepConceptKeys(currentStep, topic),
      });
      return;
    }
    if (sendToTeacher && !submittedToTeacher) {
      onSubmitWriting({
        topicId: topic.id,
        topicTitle: topic.titlePt,
        promptPt: currentStep.promptPt,
        responseText: trimmed,
      });
      setSubmittedToTeacher(true);
    }
    if (checkedStatus === 'idle' && !scoredStepIdsRef.current.has(currentStep.id)) {
      scoredStepIdsRef.current.add(currentStep.id);
      adaptive.registerCorrect(sendToTeacher ? 30 : 20);
      adaptive.recordAttemptForStep({
        stepId: currentStep.id,
        type: 'writing_free',
        correct: true,
        usedHint: showHint,
        conceptKeys: stepConceptKeys(currentStep, topic),
      });
    }
    setCheckedStatus('correct');
    setShowModelAnswer(true);
  };

  useLessonKeyboard({
    isCompletedScreen,
    currentStep,
    shortcutsEnabled: loadLessonShortcutsEnabled(),
    showHeartRecovery: adaptive.showHeartRecovery,
    showHint,
    checkedStatus,
    selectedOption,
    dictationText,
    pickedIndicesLength: pickedIndices.length,
    dialectCode,
    onCloseHeartRecovery: () => adaptive.setShowHeartRecovery(false),
    onCloseHint: () => setShowHint(false),
    onClose,
    onSelectOption: setSelectedOption,
    onNext: handleNext,
    onCheck: handleCheck,
  });

  if (isCompletedScreen) {
    return (
      <LessonCompletionSummary
        topic={topic}
        studentName={studentName}
        earnedXp={adaptive.earnedXp}
        hearts={adaptive.hearts}
        relaxedMode={adaptive.relaxedMode}
        topicVocab={topicVocab}
        passed={completionOutcome?.passed ?? true}
        accuracyPct={completionOutcome?.accuracyPct}
        onClose={onClose}
        onGoToReview={onGoToReview}
        onPracticeWithAI={onPracticeWithAI}
        onRetry={() => {
          setIsCompletedScreen(false);
          setCompletionOutcome(null);
          scoredStepIdsRef.current.clear();
          resetStepState();
          setStepIdx(0);
        }}
      />
    );
  }

  if (!currentStep) return null;

  const imm = getImmersionStrings(langKey, showPtTranslation ? 'A1' : topic.level);
  const activeHint = getActiveStepHintText(currentStep);
  const freeWordCount =
    currentStep.type === 'writing_free' ? countWritingUnits(freeText, langKey) : 0;

  const lessonNode = (
    <div
      ref={lessonDialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={topic.titlePt}
      dir="ltr"
      className="fixed inset-0 z-50 flex flex-col bg-[#F7F9FC]"
    >
      <LessonHeartRecoveryModal
        open={adaptive.showHeartRecovery}
        onRecoverHearts={() => {
          adaptive.setHearts(3);
          setShowHint(true);
          adaptive.setShowHeartRecovery(false);
        }}
        onEnableRelaxedMode={() => {
          adaptive.setRelaxedMode(true);
          adaptive.setShowHeartRecovery(false);
        }}
      />

      <LessonHeaderBar
        topic={topic}
        steps={steps}
        stepIdx={stepIdx}
        completedStepIndices={completedStepIndices}
        maxReachedStepIdx={maxReachedStepIdx}
        progressPct={progressPct}
        xpPulse={adaptive.xpPulse}
        combo={adaptive.combo}
        hearts={adaptive.hearts}
        relaxedMode={adaptive.relaxedMode}
        muted={adaptive.muted}
        dialectCode={dialectCode}
        dialects={dialects}
        langKey={langKey}
        uiLocale={uiLocale}
        adaptiveLabelPt={adaptive.adaptiveProfile.labelPt}
        adaptiveSummaryPt={adaptive.adaptiveProfile.summaryPt}
        irtTierMeta={adaptive.irtTierMeta}
        irtTheta={adaptive.irtProfile.theta}
        mobileSettingsOpen={mobileSettingsOpen}
        mobileStepsExpanded={mobileStepsExpanded}
        showPtTranslation={showPtTranslation}
        jaScriptMode={adaptive.jaScriptMode}
        heScriptMode={adaptive.heScriptMode}
        showVocabDrawer={showVocabDrawer}
        topicVocabCount={topicVocab.length}
        activeHint={activeHint}
        showHint={showHint}
        currentStep={currentStep}
        onClose={() => {
          stopSpeaking();
          onClose();
        }}
        onToggleRelaxedMode={() => adaptive.setRelaxedMode((v) => !v)}
        onToggleSound={adaptive.toggleSound}
        onCycleDialect={() => {
          if (dialects.length < 2) return;
          const idx = dialects.findIndex((d) => d.code === dialectCode);
          onChangeDialect(dialects[(idx + 1) % dialects.length].code);
        }}
        onChangeDialect={onChangeDialect}
        onCycleAdaptiveOverride={adaptive.cycleAdaptiveOverride}
        onToggleMobileSettings={() => setMobileSettingsOpen((v) => !v)}
        onToggleMobileSteps={() => setMobileStepsExpanded((v) => !v)}
        onTogglePtTranslation={() => setShowPtTranslation((v) => !v)}
        onToggleJaScriptMode={adaptive.toggleJaScriptMode}
        onToggleHeScriptMode={adaptive.toggleHeScriptMode}
        onToggleVocabDrawer={() => setShowVocabDrawer((v) => !v)}
        onToggleHint={() => setShowHint((v) => !v)}
        onJumpToStep={handleJumpToStep}
      />

      <div
        role="region"
        aria-label="Conteúdo da lição"
        className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
        data-content-dir={isRtlLanguage(langKey) ? 'rtl' : 'ltr'}
        lang={toBcp47Lang(langKey, dialectCode)}
        data-target-lang={toBcp47Lang(langKey, dialectCode)}
      >
        <div className="mx-auto max-w-2xl space-y-5">
          {stepIdx === 0 && (
            <InterleavedWarmupCard
              items={pickInterleavedMistakeWarmup(mistakeBank, langKey, topic.id, 2)}
            />
          )}
          <LessonMainBanners
            currentStep={currentStep}
            topic={topic}
            topicVocab={topicVocab}
            isImmersion={imm.isImmersion}
            immersionBadgeLabel={imm.badgeLabel}
            showHint={showHint}
            activeHint={activeHint}
            showVocabDrawer={showVocabDrawer}
            jaText={adaptive.jaText}
            onCloseVocabDrawer={() => setShowVocabDrawer(false)}
          />

          <LessonStepRenderer
            currentStep={currentStep}
            topic={topic}
            topicVocab={topicVocab}
            dialectCode={dialectCode}
            jaScriptMode={adaptive.jaScriptMode}
            jaText={adaptive.jaText}
            rateMultiplier={adaptive.adaptiveProfile.recommendedRate}
            studiedVocabIds={studiedVocabIds}
            expandedTraceCardId={expandedTraceCardId}
            checkedStatus={checkedStatus}
            selectedOption={selectedOption}
            extReadingAnswers={extReadingAnswers}
            extReadingQuestionIndex={extReadingQuestionIndex}
            onSetExtReadingQuestionIndex={(idx) => {
              setExtReadingQuestionIndex(idx);
              setPickedIndices([idx]);
              setSelectedOption(extReadingAnswers[idx]?.selected ?? null);
              setCheckedStatus(extReadingAnswers[idx]?.status ?? 'idle');
            }}
            isPlayingAudio={isPlayingAudio}
            showTranscript={showTranscript}
            selectedGloss={selectedGloss}
            matchingColumns={matchingColumns}
            matchedIds={matchedIds}
            pickedTargetId={pickedTargetId}
            pickedPtId={pickedPtId}
            matchErrorIds={matchErrorIds}
            isRecordingSpeech={speaking.isRecordingSpeech}
            speechStatus={speaking.speechStatus}
            isRecordingClip={speaking.isRecordingClip}
            clipSeconds={speaking.clipSeconds}
            recordedBlob={speaking.recordedBlob}
            recordedDuration={speaking.recordedDuration}
            recordedAudioUrl={speaking.recordedAudioUrl}
            speechError={speaking.speechError}
            clipError={speaking.clipError}
            spokenText={speaking.spokenText}
            speakingEval={speaking.speakingEval}
            hasLinkedTeacher={hasLinkedTeacher}
            sentClipToTeacher={speaking.sentClipToTeacher}
            manualSpeakDone={speaking.manualSpeakDone}
            builderBank={builderBank}
            pickedIndices={pickedIndices}
            freeText={freeText}
            freeWordCount={freeWordCount}
            submittedToTeacher={submittedToTeacher}
            showModelAnswer={showModelAnswer}
            dictationText={dictationText}
            storyShowTranslations={storyShowTranslations}
            storyActiveLine={storyActiveLine}
            onChangeDialect={onChangeDialect}
            onPlayAudio={playAudio}
            onMarkStudied={(cardId) =>
              setStudiedVocabIds((prev) => (prev.includes(cardId) ? prev : [...prev, cardId]))
            }
            onMarkAllStudied={setStudiedVocabIds}
            onToggleTraceCard={(cardId) =>
              setExpandedTraceCardId((prev) => (prev === cardId ? null : cardId))
            }
            onSetSelectedOption={setSelectedOption}
            onSetCheckedStatus={setCheckedStatus}
            onRegisterCorrect={adaptive.registerCorrect}
            onRegisterMistake={adaptive.registerMistake}
            onRecordAttempt={adaptive.recordAttemptForStep}
            usedHint={showHint}
            onSetIsPlayingAudio={setIsPlayingAudio}
            onSetShowTranscript={setShowTranscript}
            onSelectGloss={setSelectedGloss}
            onPickTarget={(id, targetText) => {
              playAudio(targetText, 0.95);
              setPickedTargetId(id);
              tryResolveMatch(id, pickedPtId);
            }}
            onPickPt={(id) => {
              setPickedPtId(id);
              tryResolveMatch(pickedTargetId, id);
            }}
            onToggleMic={speaking.handleToggleMic}
            onStartOrStopVoiceClip={() => void speaking.handleStartOrStopVoiceClip()}
            onSendAudioClipToTeacher={() => void speaking.handleSendAudioClipToTeacher()}
            onManualSpeakingComplete={(manualText) => speaking.handleManualSpeakingComplete(manualText)}
            onRequestTeacherLink={onRequestTeacherLink}
            onSetPickedIndices={setPickedIndices}
            onSetFreeText={setFreeText}
            onSendFreeWriting={() => handleSendFreeWriting(true)}
            onToggleModelAnswer={() => setShowModelAnswer((v) => !v)}
            onRecordMistake={onRecordMistake}
            onSetDictationText={setDictationText}
            onSetStoryShowTranslations={setStoryShowTranslations}
            onPlayStoryLineAt={playStoryLineAt}
          />
        </div>
      </div>

      <LessonFooterBar
        currentStep={currentStep}
        stepIdx={stepIdx}
        totalSteps={effectiveSteps.length}
        checkedStatus={checkedStatus}
        combo={adaptive.combo}
        sentClipToTeacher={speaking.sentClipToTeacher}
        submittedToTeacher={submittedToTeacher}
        freeMinWords={
          currentStep.type === 'writing_free'
            ? getEffectiveWritingMinWords(currentStep, topic.level, langKey)
            : 6
        }
        extReadingAnsweredCount={Object.keys(extReadingAnswers).length}
        extReadingTotalQuestions={
          currentStep.type === 'extensive_reading' ? currentStep.questions.length : 0
        }
        extReadingActiveChecked={Boolean(extReadingAnswers[extReadingQuestionIndex])}
        onNextExtReadingQuestion={() => {
          if (currentStep.type !== 'extensive_reading') return;
          const nextIdx = currentStep.questions.findIndex((_, i) => !extReadingAnswers[i]);
          if (nextIdx >= 0) {
            setExtReadingQuestionIndex(nextIdx);
            setPickedIndices([nextIdx]);
            setSelectedOption(null);
            setCheckedStatus('idle');
          }
        }}
        pickedIndicesLength={pickedIndices.length}
        dictationText={dictationText}
        selectedOption={selectedOption}
        freeWordCount={freeWordCount}
        gotItContinueLabel={imm.gotItContinue}
        checkAnswerLabel={imm.checkAnswer}
        onNext={handleNext}
        onCheck={handleCheck}
        onCompleteFreeWriting={() => handleSendFreeWriting(false)}
      />
    </div>
  );
  return typeof document !== 'undefined'
    ? createPortal(lessonNode, document.body)
    : lessonNode;
}
