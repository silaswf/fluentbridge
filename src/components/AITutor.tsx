/**
 * @file src/components/AITutor.tsx
 * @description Tutor IA de Conversação (chat e chamada de voz com VAD e Barge-In): cenários contextualizados, correção gramatical, áudio neural, memória pedagógica e modo imersão.
 * @exports AITutor, parsePedagogicalMemory, ParsedPedagogicalMemory, evaluateScenarioMissions
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AITutorScenario,
  Accent,
  CEFRLevel,
  LanguageCode,
  MistakeEntry,
  PronunciationHistoryEntry,
  ProsodyAnalysis,
  Topic,
  TutorMessage,
  VocabCard,
} from '../types/learning';
import {
  buildEpisodicMemoryProfile,
  type EpisodicMemoryProfile,
} from '../utils/tutorMemory';
import type {
  DebatePersona,
  MultiSpeakerDebateScenario,
} from '../data/multiAccentDialogues';
import { loadTutorScenariosByLanguage } from '../data/tutorScenarios/lazyTutorScenariosLoader';
import {
  generateCustomAIScenario,
  generateDynamicOpeningVariation,
  generateDynamicUnitScenario,
  generateTutorReply,
  type UnitRoleplayAngle,
} from '../utils/aiTutorEngine';
import {
  speakText,
  startSpeechRecognition,
  stopSpeaking,
  transcribeAudioBlob,
} from '../utils/speech';
import {
  analyzeProsody,
  startContinuousVadSession,
  type VadSessionState,
} from '../utils/voiceVadEngine';
import {
  createRealtimeVoiceSession,
  type RealtimeVoiceSession,
  type RealtimeVoiceSnapshot,
} from '../utils/realtimeVoiceSession';
import { ScenarioPicker } from './tutor/ScenarioPicker';
import { TutorDailyMissionBanner } from './tutor/TutorDailyMissionBanner';
import { buildDailyTutorMissionFromMistakes } from '../utils/adaptiveInterleaving';
import { TutorChatMessages } from './tutor/TutorChatMessages';
import { TutorComposer } from './tutor/TutorComposer';
import { TutorHeaderBar } from './tutor/TutorHeaderBar';
import { TutorMemoryDrawer } from './tutor/TutorMemoryDrawer';
import { TutorMissionsBar } from './tutor/TutorMissionsBar';
import { TutorOfflineBanner } from './tutor/TutorOfflineBanner';
import { TutorOfflineDrillCard } from './tutor/TutorOfflineDrillCard';
import { VoiceCallOverlay } from './tutor/VoiceCallOverlay';
import {
  evaluateScenarioMissions,
  evaluateScenarioMissionsDetailed,
  parsePedagogicalMemory,
  type ParsedPedagogicalMemory,
} from './tutor/tutorHelpers';
import { isTutorPedagogyActive } from '../config/curriculumFlags';
import { isImmersionLevel } from '../utils/immersion';
import { getRecurringErrorTags, type ErrorTag } from '../utils/tutor/errorTaxonomy';
import type { TutorPromptContext } from '../utils/tutor/tutorPromptBuilder';
import type { SemanticEvaluatorSignal } from '../utils/tutor/tutorMissionRubric';
import type { TutorSessionSummary } from '../utils/tutor/tutorSessionScoring';
import {
  buildOfflineDrill,
  type TutorOfflineDrill,
  type TutorOfflineEvaluation,
} from '../utils/tutor/tutorOfflineDrill';

export {
  evaluateScenarioMissions,
  parsePedagogicalMemory,
  type ParsedPedagogicalMemory,
};

interface AITutorProps {
  accent: Accent;
  languageCode?: LanguageCode;
  activeDialect?: string;
  geminiApiKey?: string;
  topics?: Topic[];
  initialTopic?: Topic | null;
  pedagogicalMemory?: string;
  vocab?: VocabCard[];
  mistakeBank?: MistakeEntry[];
  pronunciationHistory?: PronunciationHistoryEntry[];
  masteryByConcept?: Record<string, number>;
  onClearInitialTopic?: () => void;
  onRecordTutorMistake?: (payload: {
    languageCode: LanguageCode;
    topicId: string;
    topicTitle: string;
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
    errorTag: ErrorTag;
    conceptKey?: string;
    confirmed?: boolean;
  }) => void;
  onCompleteSession: (xpOrSummary: number | TutorSessionSummary) => void;
}

export function AITutor({
  accent,
  languageCode = 'en',
  activeDialect,
  geminiApiKey,
  topics = [],
  initialTopic,
  pedagogicalMemory,
  vocab = [],
  mistakeBank = [],
  pronunciationHistory = [],
  masteryByConcept = {},
  onClearInitialTopic,
  onRecordTutorMistake,
  onCompleteSession,
}: AITutorProps) {
  const effectiveDialect = activeDialect || accent;
  const [visibleScenarios, setVisibleScenarios] = useState<AITutorScenario[]>([]);

  useEffect(() => {
    let cancelled = false;
    void loadTutorScenariosByLanguage(languageCode)
      .then(async (list) => {
        if (cancelled) return;
        if (list.length > 0) {
          setVisibleScenarios(list);
          return;
        }
        const fallback = await loadTutorScenariosByLanguage('en');
        if (!cancelled) setVisibleScenarios(fallback);
      })
      .catch(() => {
        if (!cancelled) setVisibleScenarios([]);
      });
    return () => {
      cancelled = true;
    };
  }, [languageCode]);

  const [hubTab, setHubTab] = useState<'scenarios' | 'by_unit' | 'custom'>(
    initialTopic ? 'by_unit' : 'scenarios',
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    initialTopic?.id ?? topics[0]?.id ?? '',
  );
  const [isGeneratingScenario, setIsGeneratingScenario] = useState(false);

  const [selectedScenario, setSelectedScenario] = useState<AITutorScenario | null>(
    null,
  );
  const [activeScenarioTopic, setActiveScenarioTopic] = useState<Topic | null>(
    initialTopic ?? null,
  );
  const sessionIdRef = useRef<string>(`tut-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [streamingReplyText, setStreamingReplyText] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [showTranslations, setShowTranslations] = useState<Record<string, boolean>>({});
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [callMode, setCallMode] = useState(false);
  const [vadState, setVadState] = useState<VadSessionState>('idle');
  const [audioBars, setAudioBars] = useState<number[]>(Array(12).fill(12));
  const [bargeInEnabled, setBargeInEnabled] = useState(true);
  const [isTutorSpeaking, setIsTutorSpeaking] = useState(false);
  const [vadSilenceMs, setVadSilenceMs] = useState<700 | 950 | 1400>(950);
  const [realtimeSnapshot, setRealtimeSnapshot] = useState<RealtimeVoiceSnapshot>({
    status: 'idle',
    transport: 'fallback',
    sessionId: null,
    lastRttMs: null,
    avgRttMs: null,
    turnCount: 0,
  });
  const realtimeSessionRef = useRef<RealtimeVoiceSession | null>(null);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState('');
  const [voiceError, setVoiceError] = useState('');
  const [usedGeminiSession, setUsedGeminiSession] = useState(false);
  const [sessionAwarded, setSessionAwarded] = useState(false);
  const [missionsBonusAwarded, setMissionsBonusAwarded] = useState(false);
  const [manualMissionDone, setManualMissionDone] = useState<Record<number, boolean>>({});
  const [semanticSignals, setSemanticSignals] = useState<
    Array<SemanticEvaluatorSignal | null>
  >([]);
  const [usedTargetWords, setUsedTargetWords] = useState<string[]>([]);
  const [missedTargetWords, setMissedTargetWords] = useState<string[]>([]);
  const [offlineDrill, setOfflineDrill] = useState<TutorOfflineDrill | null>(null);
  const [offlineAwarded, setOfflineAwarded] = useState(false);

  const parsedMemory = parsePedagogicalMemory(pedagogicalMemory);
  const episodicProfile: EpisodicMemoryProfile = useMemo(
    () =>
      buildEpisodicMemoryProfile(
        languageCode,
        vocab,
        mistakeBank,
        pronunciationHistory,
      ),
    [languageCode, vocab, mistakeBank, pronunciationHistory],
  );
  const [memoryDrawerOpen, setMemoryDrawerOpen] = useState(false);
  const stopRecRef = useRef<(() => void) | null>(null);
  const vadSessionRef = useRef<{ stop: () => void } | null>(null);
  const isAssistantSpeakingRef = useRef(false);
  const bargeInEnabledRef = useRef(bargeInEnabled);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bargeInEnabledRef.current = bargeInEnabled;
  }, [bargeInEnabled]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      stopRecRef.current?.();
      vadSessionRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (initialTopic) {
      setHubTab('by_unit');
      setSelectedUnitId(initialTopic.id);
      setSelectedScenario(null);
      onClearInitialTopic?.();
    } else if (topics.length > 0 && !topics.some((t) => t.id === selectedUnitId)) {
      setSelectedUnitId(topics[0].id);
    }
  }, [initialTopic, topics, selectedUnitId, onClearInitialTopic]);

  const speakTutorLine = useCallback(
    (text: string, overrideDialect?: string) => {
      speakText(text, {
        langCode: overrideDialect || effectiveDialect,
        onStart: () => {
          isAssistantSpeakingRef.current = true;
          setIsTutorSpeaking(true);
        },
        onEnd: () => {
          isAssistantSpeakingRef.current = false;
          setIsTutorSpeaking(false);
        },
      });
    },
    [effectiveDialect],
  );

  const handleBargeInTriggered = useCallback(() => {
    stopSpeaking();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis?.cancel();
    }
    isAssistantSpeakingRef.current = false;
    setIsTutorSpeaking(false);
    setVadState('listening');
  }, []);

  const getDebatePersonas = (sc: AITutorScenario | null): DebatePersona[] | null => {
    if (!sc) return null;
    const maybe = sc as Partial<MultiSpeakerDebateScenario>;
    return Array.isArray(maybe.personas) && maybe.personas.length >= 2 ? maybe.personas : null;
  };

  const resetSessionState = useCallback(() => {
    setStreamingReplyText('');
    setShowTranslations({});
    setInput('');
    setVoiceError('');
    setSessionAwarded(false);
    setMissionsBonusAwarded(false);
    setManualMissionDone({});
    setSemanticSignals([]);
    setUsedTargetWords([]);
    setMissedTargetWords([]);
    setOfflineDrill(null);
    setOfflineAwarded(false);
    sessionIdRef.current = `tut-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  }, []);

  const startScenario = (
    scenario: AITutorScenario,
    topicForScenario: Topic | null = null,
  ) => {
    stopSpeaking();
    isAssistantSpeakingRef.current = false;
    setIsTutorSpeaking(false);
    resetSessionState();
    setActiveScenarioTopic(topicForScenario);
    setSelectedScenario(scenario);
    const personas = getDebatePersonas(scenario);
    const openingText = personas
      ? `[${personas[0].name}] ${scenario.openingEn}`
      : scenario.openingEn;
    setMessages([
      {
        id: `msg-open-${Date.now()}`,
        sender: 'tutor',
        textEn: openingText,
        translationPt: scenario.openingPt,
        timestamp: 'Agora',
      },
    ]);
    setSuggestions(scenario.initialSuggestions);
    setUsedGeminiSession(Boolean(geminiApiKey?.trim()));
    if (autoSpeak || callMode) {
      speakTutorLine(scenario.openingEn, personas?.[0]?.dialectCode);
    }
  };

  const handleSendText = async (overrideText?: string, prosody?: ProsodyAnalysis) => {
    if (!selectedScenario || isSending) return;
    const text = (overrideText ?? input).trim();
    if (!text) return;

    setInput('');
    setVoiceError('');
    setStreamingReplyText('');
    setIsSending(true);

    const studentMsgId = `msg-stu-${Date.now()}`;
    const provisionalStudentMsg: TutorMessage = {
      id: studentMsgId,
      sender: 'student',
      textEn: text,
      prosody,
      timestamp: 'Agora',
    };

    setMessages([...messages, provisionalStudentMsg]);

    let spokenCursor = 0;
    const turnStartedAt =
      typeof performance !== 'undefined' ? performance.now() : Date.now();

    const personas = getDebatePersonas(selectedScenario);
    const tutorTurnsSoFar = messages.filter((m) => m.sender === 'tutor').length;
    const activePersona = personas
      ? personas[tutorTurnsSoFar % personas.length]
      : null;
    const scenarioForTurn: AITutorScenario = activePersona
      ? {
          ...selectedScenario,
          personaName: activePersona.name,
          personaRole: `${activePersona.role} (${activePersona.stancePt})`,
        }
      : selectedScenario;

    const linkedTopic = activeScenarioTopic;
    const unitTargetWords = linkedTopic
      ? vocab
          .filter((c) => c.topicId === linkedTopic.id && !c.isRecycled)
          .map((c) => c.word)
          .slice(0, 8)
      : [];
    const pedagogyActive = isTutorPedagogyActive();
    const tutorContext: TutorPromptContext | undefined = pedagogyActive
      ? {
          languageCode,
          level: scenarioForTurn.level,
          scenario: scenarioForTurn,
          persona: activePersona
            ? {
                name: activePersona.name,
                role: activePersona.role,
                stancePt: activePersona.stancePt,
              }
            : undefined,
          unit: linkedTopic
            ? {
                id: linkedTopic.id,
                titlePt: linkedTopic.titlePt,
                canDoPt: linkedTopic.canDoPt,
                targetWords: unitTargetWords,
                grammarFocus: linkedTopic.topicTipsSummary,
              }
            : undefined,
          learner: {
            weakWords: parsedMemory.weakWords,
            recentMistakes: mistakeBank
              .filter((m) => m.languageCode === languageCode && !m.resolved)
              .slice(0, 4)
              .map((m) => ({
                errorTag: (m.errorTag ?? 'unknown') as ErrorTag,
                expected: m.expectedAnswer,
                actual: m.studentAnswer,
              })),
            recurringTags: getRecurringErrorTags(mistakeBank, languageCode),
            mastery: masteryByConcept,
          },
          turn: tutorTurnsSoFar + 1,
          immersion: isImmersionLevel(scenarioForTurn.level, languageCode),
        }
      : undefined;

    const result = await generateTutorReply({
      scenario: scenarioForTurn,
      history: messages,
      userText: text,
      geminiApiKey,
      pedagogicalMemory,
      episodicInstruction: episodicProfile.promptInjection || undefined,
      tutorContext,
      onPartialReply: (partial) => {
        setStreamingReplyText(partial);
        if (callMode) {
          const unspoken = partial.slice(spokenCursor);
          const sentenceRegex = /^([\s\S]*?[.!?])(?=\s|$)/;
          let match = sentenceRegex.exec(unspoken);
          while (match) {
            const sentence = match[1].trim();
            spokenCursor += match[0].length;
            if (sentence) speakTutorLine(sentence, activePersona?.dialectCode);
            match = sentenceRegex.exec(partial.slice(spokenCursor));
          }
        }
      },
    });

    setStreamingReplyText('');
    setUsedGeminiSession(result.usedGemini);
    if (result.offlineMode) {
      const unitExamples = linkedTopic
        ? vocab
            .filter((card) => card.topicId === linkedTopic.id)
            .map((card) => card.exampleEn)
        : [];
      const unitSentences = linkedTopic
        ? linkedTopic.steps
            .filter((step) => step.type === 'speaking')
            .map((step) => (step as { targetSentence?: string }).targetSentence ?? '')
        : [];
      setOfflineDrill(
        buildOfflineDrill({
          languageCode: selectedScenario.languageCode ?? languageCode,
          level: selectedScenario.level,
          targetWords: unitTargetWords,
          sentences: [
            ...unitExamples,
            ...unitSentences,
            scenarioForTurn.openingEn,
            ...scenarioForTurn.initialSuggestions,
          ],
          seed: (selectedScenario.id.length + 1) * 7919 + (tutorTurnsSoFar + 1) * 31,
        }),
      );
    }
    if (callMode && realtimeSessionRef.current) {
      const turnElapsed =
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
        turnStartedAt;
      setRealtimeSnapshot(realtimeSessionRef.current.recordTurnLatency(turnElapsed));
    }

    const tutorMsg: TutorMessage = {
      id: `msg-tut-${Date.now() + 1}`,
      sender: 'tutor',
      textEn: activePersona ? `[${activePersona.name}] ${result.replyEn}` : result.replyEn,
      translationPt: result.replyPt,
      timestamp: 'Agora',
    };

    setMessages((prev) => [
      ...prev.map((m) =>
        m.id === studentMsgId
          ? {
              ...m,
              feedbackPt: result.feedbackPt,
              correctedEn: result.correctedEn,
              errorTags: result.errorTags,
              targetWordsUsed: result.targetWordsUsed,
            }
          : m,
      ),
      tutorMsg,
    ]);
    const nextUsedTargetWords = Array.from(
      new Set([...usedTargetWords, ...(result.targetWordsUsed ?? [])]),
    );
    if (result.targetWordsUsed?.length) {
      setUsedTargetWords(nextUsedTargetWords);
    }
    if (result.targetWordsMissed) {
      setMissedTargetWords(result.targetWordsMissed);
    }
    // IA-NEW-03: Aplica avaliações por goalIndex (sem replicar uma avaliação para todas as metas)
    const nextSemanticSignals = [...semanticSignals];
    let signalsUpdated = false;
    if (result.missionEvaluations && result.missionEvaluations.length > 0) {
      for (const item of result.missionEvaluations) {
        if (
          item.goalIndex >= 0 &&
          item.goalIndex < selectedScenario.goalsPt.length &&
          nextSemanticSignals[item.goalIndex]?.status !== 'completed'
        ) {
          nextSemanticSignals[item.goalIndex] = item;
          signalsUpdated = true;
        }
      }
    } else if (result.missionEvaluation) {
      const firstPendingIdx = selectedScenario.goalsPt.findIndex(
        (_, idx) => nextSemanticSignals[idx]?.status !== 'completed',
      );
      if (firstPendingIdx >= 0) {
        nextSemanticSignals[firstPendingIdx] = result.missionEvaluation;
        signalsUpdated = true;
      }
    }
    if (signalsUpdated) {
      setSemanticSignals(nextSemanticSignals);
    }
    if (
      pedagogyActive &&
      onRecordTutorMistake &&
      result.correctedEn?.trim() &&
      result.errorTags?.length
    ) {
      const confirmedTag = result.errorTags.find((tag) => tag !== 'unknown');
      if (confirmedTag) {
        onRecordTutorMistake({
          languageCode: selectedScenario.languageCode ?? languageCode,
          topicId: linkedTopic?.id ?? selectedScenario.id,
          topicTitle: linkedTopic?.titlePt ?? selectedScenario.titlePt,
          prompt: selectedScenario.settingPt,
          studentAnswer: text,
          expectedAnswer: result.correctedEn.trim(),
          explanation: result.feedbackPt || '',
          errorTag: confirmedTag,
          conceptKey: linkedTopic?.conceptKey,
          confirmed: true,
        });
      }
    }
    setSuggestions(result.suggestions);
    setIsSending(false);

    if (callMode) {
      const remaining = result.replyEn.slice(spokenCursor).trim();
      if (remaining) speakTutorLine(remaining, activePersona?.dialectCode);
    } else if (autoSpeak) {
      speakTutorLine(result.replyEn, activePersona?.dialectCode);
    }

    const studentTexts = [...messages, provisionalStudentMsg]
      .filter((m) => m.sender === 'student')
      .map((m) => m.textEn);
    const detailedMissions = pedagogyActive
      ? evaluateScenarioMissionsDetailed(selectedScenario.goalsPt, studentTexts, {
          languageCode: selectedScenario.languageCode ?? languageCode,
          semanticSignals: nextSemanticSignals,
        })
      : null;

    const totalStudentTurns = studentTexts.length;
    if (!result.offlineMode && totalStudentTurns >= 3 && !sessionAwarded) {
      setSessionAwarded(true);
      if (pedagogyActive && detailedMissions) {
        onCompleteSession({
          sessionId: sessionIdRef.current,
          level: selectedScenario.level,
          xpEarned: 35,
          studentTurns: studentTexts,
          missionStatuses: detailedMissions.map((m) => m.status),
          targetWordsUsedCount: nextUsedTargetWords.length,
          conceptKey: linkedTopic?.conceptKey,
        });
      } else {
        onCompleteSession(35);
      }
    }

    const autoDone = detailedMissions
      ? detailedMissions.map((m) => m.completed)
      : evaluateScenarioMissions(selectedScenario.goalsPt, studentTexts);
    // IA-NEW-03: Checkboxes manuais são apenas checklist visual; bônus de XP exige aprovação real automática
    const allMissionsCompleted =
      selectedScenario.goalsPt.length > 0 &&
      selectedScenario.goalsPt.every((_, idx) => Boolean(autoDone[idx]));
    if (!result.offlineMode && allMissionsCompleted && !missionsBonusAwarded) {
      setMissionsBonusAwarded(true);
      if (pedagogyActive && detailedMissions) {
        onCompleteSession({
          sessionId: sessionIdRef.current,
          level: selectedScenario.level,
          isBonusOnly: true,
          xpEarned: 15,
          studentTurns: studentTexts,
          missionStatuses: detailedMissions.map((m) => m.status),
          targetWordsUsedCount: nextUsedTargetWords.length,
          conceptKey: linkedTopic?.conceptKey,
        });
      } else {
        onCompleteSession(15);
      }
    }
  };

  const handleOfflineFinish = (evaluation: TutorOfflineEvaluation) => {
    if (!selectedScenario || offlineAwarded || evaluation.xp <= 0) return;
    setOfflineAwarded(true);
    if (isTutorPedagogyActive()) {
      onCompleteSession({
        sessionId: `${sessionIdRef.current}:offline`,
        level: selectedScenario.level,
        xpEarned: evaluation.xp,
        studentTurns: messages
          .filter((message) => message.sender === 'student')
          .map((message) => message.textEn),
        missionStatuses: [],
        targetWordsUsedCount: offlineDrill?.targetWordsUsed.length ?? 0,
        conceptKey: activeScenarioTopic?.conceptKey,
        offlineDrill: true,
      });
    } else {
      onCompleteSession(evaluation.xp);
    }
  };

  const handleSendRef = useRef(handleSendText);
  handleSendRef.current = handleSendText;

  useEffect(() => {
    if (!callMode || !selectedScenario) {
      realtimeSessionRef.current?.close();
      realtimeSessionRef.current = null;
      vadSessionRef.current?.stop();
      vadSessionRef.current = null;
      setVadState('idle');
      setAudioBars(Array(12).fill(12));
      return undefined;
    }

    let cancelled = false;
    setVoiceError('');
    const rtSession = createRealtimeVoiceSession();
    realtimeSessionRef.current = rtSession;
    void rtSession.connect().then((snap) => {
      if (!cancelled) setRealtimeSnapshot(snap);
    });
    void startContinuousVadSession({
      silenceMs: vadSilenceMs,
      isAssistantSpeaking: () => isAssistantSpeakingRef.current,
      bargeInEnabled: () => bargeInEnabledRef.current,
      onBargeIn: handleBargeInTriggered,
      onLevel: (_lvl, bars) => {
        if (!cancelled) setAudioBars(bars);
      },
      onStateChange: (nextState) => {
        if (!cancelled) setVadState(nextState);
      },
      onUtterance: async ({ blob, speechDurationMs, pauseMs, rmsSamples }) => {
        if (cancelled) return;
        setVadState('processing');
        const stt = await transcribeAudioBlob(blob, effectiveDialect);
        if (cancelled) return;
        if (stt.ok && stt.text) {
          const prosody = analyzeProsody(stt.text, speechDurationMs, pauseMs, rmsSamples);
          await handleSendRef.current(stt.text, prosody);
        } else if (stt.error) {
          setVoiceError(stt.error);
        }
        if (!cancelled) setVadState('listening');
      },
      onError: (msg) => {
        if (!cancelled) {
          setVoiceError(msg);
          setCallMode(false);
        }
      },
    }).then((session) => {
      if (cancelled) {
        session?.stop();
      } else {
        vadSessionRef.current = session;
      }
    });

    return () => {
      cancelled = true;
      rtSession.close();
      realtimeSessionRef.current = null;
      vadSessionRef.current?.stop();
      vadSessionRef.current = null;
    };
  }, [callMode, selectedScenario, vadSilenceMs, effectiveDialect, handleBargeInTriggered]);

  const handleToggleVoiceInput = () => {
    if (isListeningVoice) {
      stopRecRef.current?.();
      setIsListeningVoice(false);
      return;
    }

    setVoiceError('');
    setVoiceStatus('');
    setIsListeningVoice(true);
    stopRecRef.current = startSpeechRecognition(effectiveDialect, {
      onResult: (transcript) => {
        if (callMode) {
          void handleSendText(transcript);
        } else {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      },
      onStatus: (msg) => setVoiceStatus(msg),
      onError: (msg) => setVoiceError(msg),
      onEnd: () => {
        setIsListeningVoice(false);
        setVoiceStatus('');
      },
    });
  };

  const handleStartWithVariation = async (sc: AITutorScenario) => {
    setIsGeneratingScenario(true);
    const varied = await generateDynamicOpeningVariation(sc, geminiApiKey);
    setIsGeneratingScenario(false);
    startScenario(varied);
  };

  const handleStartUnitAngle = async (topic: Topic, angle: UnitRoleplayAngle) => {
    setIsGeneratingScenario(true);
    const { scenario } = await generateDynamicUnitScenario(topic, angle, geminiApiKey);
    setIsGeneratingScenario(false);
    startScenario(scenario, topic);
  };

  const handleStartCustomScenario = async (
    idea: string,
    level: CEFRLevel,
    surprise: boolean,
  ) => {
    setIsGeneratingScenario(true);
    const { scenario } = await generateCustomAIScenario(
      surprise ? '' : idea,
      languageCode,
      level,
      geminiApiKey,
    );
    setIsGeneratingScenario(false);
    startScenario(scenario, null);
  };

  if (!selectedScenario) {
    const dailyMission = buildDailyTutorMissionFromMistakes(
      mistakeBank,
      masteryByConcept,
      languageCode,
    );
    return (
      <div className="space-y-4">
        <TutorDailyMissionBanner
          mission={dailyMission}
          onStartMission={(focusPrompt) => {
            const activeLevel: CEFRLevel =
              (selectedUnitId
                ? topics.find((t) => t.id === selectedUnitId)?.level
                : undefined) ??
              topics[0]?.level ??
              'A2';
            void handleStartCustomScenario(focusPrompt, activeLevel, false);
          }}
        />
        <ScenarioPicker
        visibleScenarios={visibleScenarios}
        languageCode={languageCode}
        geminiApiKey={geminiApiKey}
        topics={topics}
        hubTab={hubTab}
        selectedUnitId={selectedUnitId}
        isGeneratingScenario={isGeneratingScenario}
        parsedMemory={parsedMemory}
        onChangeHubTab={setHubTab}
        onChangeSelectedUnitId={setSelectedUnitId}
        onStartScenario={(sc) => startScenario(sc, null)}
        onStartWithVariation={(sc) => void handleStartWithVariation(sc)}
        onStartUnitAngle={(t, a) => void handleStartUnitAngle(t, a)}
        onStartCustomScenario={(idea, lvl, surprise) =>
          void handleStartCustomScenario(idea, lvl, surprise)
        }
      />
      </div>
    );
  }

  const pedagogyUiActive = isTutorPedagogyActive();
  const studentMessages = messages.filter((m) => m.sender === 'student');
  const studentTurns = studentMessages.length;
  const studentTextsAll = studentMessages.map((m) => m.textEn);
  const missionDetails = pedagogyUiActive
    ? evaluateScenarioMissionsDetailed(selectedScenario.goalsPt, studentTextsAll, {
        languageCode,
        semanticSignals,
      })
    : undefined;
  const autoMissions = missionDetails
    ? missionDetails.map((d) => d.completed)
    : evaluateScenarioMissions(selectedScenario.goalsPt, studentTextsAll);
  const missionStates = selectedScenario.goalsPt.map(
    (_, idx) =>
      Boolean(
        autoMissions[idx] ||
          (manualMissionDone[idx] && missionDetails?.[idx]?.status !== 'contradicted'),
      ),
  );

  return (
    <div className="mx-auto flex h-[calc(100vh-8.5rem)] max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900 lg:h-[calc(100vh-4rem)]">
      <TutorHeaderBar
        scenario={selectedScenario}
        sessionAwarded={sessionAwarded}
        studentTurns={studentTurns}
        callMode={callMode}
        autoSpeak={autoSpeak}
        memoryDrawerOpen={memoryDrawerOpen}
        episodicCount90d={episodicProfile.summaryCounts.d90}
        onBack={() => {
          stopSpeaking();
          isAssistantSpeakingRef.current = false;
          setIsTutorSpeaking(false);
          setCallMode(false);
          resetSessionState();
          setActiveScenarioTopic(null);
          setSelectedScenario(null);
        }}
        onToggleCallMode={() => {
          const next = !callMode;
          setCallMode(next);
          if (next) setAutoSpeak(true);
        }}
        onToggleAutoSpeak={() => setAutoSpeak((v) => !v)}
        onToggleMemoryDrawer={() => setMemoryDrawerOpen((prev) => !prev)}
      />

      <TutorMissionsBar
        goalsPt={selectedScenario.goalsPt}
        missionStates={missionStates}
        missionDetails={missionDetails}
        onToggleMission={(idx, done) =>
          setManualMissionDone((prev) => ({ ...prev, [idx]: !done }))
        }
      />
      {offlineDrill && (
        <TutorOfflineBanner
          languageCode={selectedScenario.languageCode ?? languageCode}
          level={selectedScenario.level}
          retrying={isSending}
          onRetry={() => {
            const lastStudent = [...messages]
              .reverse()
              .find((message) => message.sender === 'student');
            setOfflineDrill(null);
            setOfflineAwarded(false);
            setInput(lastStudent?.textEn ?? '');
          }}
        />
      )}
      {pedagogyUiActive &&
        (usedTargetWords.length > 0 || missedTargetWords.length > 0) && (
          <div
            data-testid="tutor-target-words-summary"
            className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 bg-emerald-50/40 px-4 py-1.5 text-[11px] dark:border-slate-700 dark:bg-emerald-950/20 sm:px-6"
          >
            {usedTargetWords.length > 0 && (
              <span className="font-bold text-emerald-800 dark:text-emerald-300">
                ✓ Usadas: {usedTargetWords.join(', ')}
              </span>
            )}
            {missedTargetWords.length > 0 && (
              <span className="text-slate-600 dark:text-slate-300">
                · Sugestão natural: {missedTargetWords.slice(0, 4).join(', ')}
              </span>
            )}
          </div>
        )}

      {memoryDrawerOpen && (
        <div className="border-b border-slate-200/80 bg-slate-50/40 px-4 py-2 dark:border-slate-700 dark:bg-slate-900/60 sm:px-6">
          <TutorMemoryDrawer
            parsedMemory={parsedMemory}
            episodicProfile={episodicProfile}
            isOpen={memoryDrawerOpen}
            forceRender={memoryDrawerOpen}
            onToggleOpen={setMemoryDrawerOpen}
          />
        </div>
      )}

      {callMode && (
        <VoiceCallOverlay
          vadState={vadState}
          audioBars={audioBars}
          vadSilenceMs={vadSilenceMs}
          bargeInEnabled={bargeInEnabled}
          isTutorSpeaking={isTutorSpeaking}
          realtimeStatus={realtimeSnapshot.status}
          lastRttMs={realtimeSnapshot.lastRttMs}
          avgRttMs={realtimeSnapshot.avgRttMs}
          onChangeVadSilenceMs={setVadSilenceMs}
          onToggleBargeIn={() => setBargeInEnabled((v) => !v)}
          onBargeInTriggered={handleBargeInTriggered}
          onEndCall={() => setCallMode(false)}
        />
      )}

      <TutorChatMessages
        messages={messages}
        showTranslations={showTranslations}
        languageCode={selectedScenario?.languageCode ?? languageCode}
        isSending={isSending}
        streamingReplyText={streamingReplyText}
        personaName={selectedScenario.personaName}
        usedGeminiSession={usedGeminiSession}
        chatEndRef={chatEndRef}
        onToggleTranslation={(id) =>
          setShowTranslations((prev) => ({ ...prev, [id]: !prev[id] }))
        }
      />

      {offlineDrill ? (
        <TutorOfflineDrillCard drill={offlineDrill} onFinish={handleOfflineFinish} />
      ) : (
        <TutorComposer
          suggestions={suggestions}
          showSuggestions={showSuggestions}
          voiceStatus={voiceStatus}
          voiceError={voiceError}
          isListeningVoice={isListeningVoice}
          input={input}
          isSending={isSending}
          onToggleSuggestions={() => setShowSuggestions((v) => !v)}
          onSelectSuggestion={(sug) => void handleSendText(sug)}
          onToggleVoiceInput={handleToggleVoiceInput}
          onChangeInput={setInput}
          onSubmit={() => void handleSendText()}
        />
      )}
    </div>
  );
}
