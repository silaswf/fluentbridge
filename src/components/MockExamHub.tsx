/**
 * @file src/components/MockExamHub.tsx
 * @description Central de Simulados Oficiais Cronometrados (100 exames em 25 formatos incl. IELTS, CELPIP, DET, TÖMER, YAEL, Norskprøve, PD3 e CELPE-Bras) com Modo Prova Real, Redação Cronometrada e Evolução Comparativa.
 * @exports computeWritingStats, getEffectiveAudioPlaysLimit, canPlayListeningAudio, WritingStats, MockExamHub
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { getExamTypeById, getExamTypesByLanguage } from '../data/exams/examCatalog';
import { loadExamsByLanguage } from '../data/exams/lazyExamsLoader';
import type {
  AnalyticalWritingRubric,
  ExamPracticeCategory,
  ExamTypeMeta,
  MockExam,
  SpeakingEvaluationResult,
} from '../types/exams';
import type { ExamAttemptRecord, LanguageCourse } from '../types/learning';
import { saveAudioClip } from '../utils/audioDb';
import {
  isAudioRecordingSupported,
  startAudioRecording,
} from '../utils/audioRecorder';
import {
  gradeSpeakingWithRubric,
  gradeWritingWithRubric,
} from '../utils/examAiGrader';
import { gradeMockExam, type GradedExamResult } from '../utils/examScoring';
import {
  buildExamEvidence,
  type SecondaryEvidenceEvent,
} from '../utils/curriculum/secondaryEvidence';
import { shuffleOptionsWithAnswer } from '../utils/deterministicShuffle';
import { transcribeAudioBlob } from '../utils/speech';
import { sendLtiGradePassback } from '../utils/ltiEngine';
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import type { WritingCoachResult } from '../utils/writingCoachEngine';
import { ChainedOralExamModal } from './exams/ChainedOralExamModal';
import { ExamCatalogView } from './exams/ExamCatalogView';
import {
  canPlayListeningAudio,
  computeWritingStats,
  getEffectiveAudioPlaysLimit,
  type SpeakingPartState,
  type WritingStats,
} from './exams/examHelpers';
import { ExamResultView } from './exams/ExamResultView';
import { ExamRunnerView } from './exams/ExamRunnerView';
import { ExamTimerHeader } from './exams/ExamTimerHeader';

export {
  canPlayListeningAudio,
  computeWritingStats,
  getEffectiveAudioPlaysLimit,
  type WritingStats,
};

interface MockExamHubProps {
  activeCourse: LanguageCourse;
  activeDialect?: string;
  geminiApiKey?: string;
  hasLinkedTeacher?: boolean;
  onRequestTeacherLink?: () => void;
  onSubmitSpeaking?: (payload: {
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
  pastAttempts: ExamAttemptRecord[];
  onCompleteExam: (attempt: ExamAttemptRecord) => void;
  onRecordMistake?: (payload: {
    topicId: string;
    topicTitle: string;
    skill: 'listening' | 'reading' | 'speaking' | 'writing' | 'grammar' | 'vocab';
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
  }) => void;
  /** C8.2 (CUR-04) — evidência secundária confirmada (erros + mastery idempotente, sem XP); quando presente, substitui o loop legado de `onRecordMistake`. */
  onRecordEvidence?: (events: SecondaryEvidenceEvent[]) => void;
}

export function MockExamHub({
  activeCourse,
  activeDialect,
  geminiApiKey,
  hasLinkedTeacher = false,
  onRequestTeacherLink,
  onSubmitSpeaking,
  pastAttempts,
  onCompleteExam,
  onRecordMistake,
  onRecordEvidence,
}: MockExamHubProps) {
  const effectiveDialect = activeDialect || activeCourse.dialects[0]?.code || 'en-US';

  const examTypes = useMemo(
    () => getExamTypesByLanguage(activeCourse.code),
    [activeCourse.code],
  );
  const [exams, setExams] = useState<MockExam[]>([]);
  useEffect(() => {
    let active = true;
    void loadExamsByLanguage(activeCourse.code).then((list) => {
      if (active) setExams(list);
    });
    return () => {
      active = false;
    };
  }, [activeCourse.code]);

  const [selectedCategory, setSelectedCategory] =
    useState<ExamPracticeCategory>('full');
  const [activeExam, setActiveExam] = useState<MockExam | null>(null);
  const [activeMeta, setActiveMeta] = useState<ExamTypeMeta | null>(null);
  const [activeSectionTab, setActiveSectionTab] = useState<
    'reading' | 'listening' | 'language_use' | 'writing' | 'speaking'
  >('reading');

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writingResponse, setWritingResponse] = useState('');
  const [writingCoachResult, setWritingCoachResult] =
    useState<WritingCoachResult | null>(null);
  const [isRunningCoach, setIsRunningCoach] = useState(false);
  const [speakingParts, setSpeakingParts] = useState<
    Record<string, SpeakingPartState>
  >({});
  const [recordingPartId, setRecordingPartId] = useState<string | null>(null);
  const [transcribingPartId, setTranscribingPartId] = useState<string | null>(null);
  const [speakingSentParts, setSpeakingSentParts] = useState<Record<string, boolean>>({});
  const activeRecordingRef = useRef<Awaited<ReturnType<typeof startAudioRecording>>>(null);

  const [audioPlays, setAudioPlays] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [writingSecondsLeft, setWritingSecondsLeft] = useState(1200);
  const [realExamMode, setRealExamMode] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [showEvolutionPanel, setShowEvolutionPanel] = useState(false);
  const [chainedOralOpen, setChainedOralOpen] = useState(false);
  const lastCompletedAttemptIdRef = useRef<string | null>(null);
  const [result, setResult] = useState<GradedExamResult | null>(null);
  const [writingRubric, setWritingRubric] =
    useState<AnalyticalWritingRubric | null>(null);
  const [speakingEval, setSpeakingEval] =
    useState<SpeakingEvaluationResult | null>(null);
  const [isAiGrading, setIsAiGrading] = useState(false);

  useEffect(() => {
    return () => {
      activeRecordingRef.current?.cancel();
    };
  }, []);

  const includeReading =
    selectedCategory === 'full' || selectedCategory === 'reading';
  const includeListening =
    selectedCategory === 'full' || selectedCategory === 'listening';
  const includeLangUse =
    selectedCategory === 'full' || selectedCategory === 'language_use';
  const includeWriting =
    selectedCategory === 'full' || selectedCategory === 'writing';
  const includeSpeaking =
    selectedCategory === 'full' || selectedCategory === 'speaking';

  const finishExam = (examToGrade: MockExam, metaToGrade: ExamTypeMeta) => {
    const partsList = (examToGrade.speakingTask?.parts ?? []).map((p) => ({
      partLabel: p.partLabel,
      transcript: speakingParts[p.id]?.transcript ?? '',
      durationSec: speakingParts[p.id]?.durationSec ?? 0,
    }));
    const hasSpokenInput = partsList.some((p) => p.transcript.trim().length > 0);
    const provisionalSpeakingPct = hasSpokenInput
      ? Math.min(
          95,
          Math.max(
            45,
            Math.round(
              partsList
                .map((p) => p.transcript.trim().split(/\s+/).filter(Boolean).length)
                .reduce((a, b) => a + b, 0) * 1.6,
            ),
          ),
        )
      : undefined;

    const graded = gradeMockExam(
      examToGrade,
      metaToGrade,
      answers,
      writingResponse,
      includeSpeaking ? provisionalSpeakingPct : undefined,
      selectedCategory,
    );
    setResult(graded);
    const attemptId = `attempt-${examToGrade.id}-${Date.now()}`;
    lastCompletedAttemptIdRef.current = attemptId;
    onCompleteExam({
      id: attemptId,
      examId: examToGrade.id,
      examTypeId: metaToGrade.id,
      languageCode: activeCourse.code,
      officialScoreLabel: graded.officialLabel,
      rawPercent: graded.rawPercent,
      passed: graded.passed,
      practiceCategory: selectedCategory,
      sectionScores: {
        reading: graded.sectionBreakdown.reading.percent,
        listening: graded.sectionBreakdown.listening.percent,
        language_use: graded.sectionBreakdown.language_use.percent,
        writing: graded.sectionBreakdown.writing.percent,
        speaking: graded.sectionBreakdown.speaking.percent,
      },
      completedAt: new Date().toISOString().slice(0, 10),
    });

    if (typeof window !== 'undefined') {
      try {
        const rawLti = window.sessionStorage.getItem('fb_lti_launch_v1');
        if (rawLti) {
          const parsedLti = JSON.parse(rawLti) as {
            launchId?: string;
            schoolId?: string;
            userEmail?: string;
          };
          if (parsedLti.launchId && parsedLti.schoolId) {
            void sendLtiGradePassback(
              {
                launchId: parsedLti.launchId,
                schoolId: parsedLti.schoolId,
                studentEmail: parsedLti.userEmail ?? '',
                scoreGiven: Math.round(graded.rawPercent),
                scoreMaximum: 100,
              },
              DEFAULT_BACKEND_API_URL,
            );
          }
        }
      } catch {
        // ignore invalid LTI session payload
      }
    }

    if (onRecordEvidence || onRecordMistake) {
      const evidence = buildExamEvidence({
        exam: examToGrade,
        topicTitle: `${metaToGrade.name} · ${examToGrade.title}`,
        answers,
        attemptId,
        includeSections: {
          reading: includeReading,
          listening: includeListening,
          language_use: includeLangUse,
        },
      });
      if (onRecordEvidence) {
        if (evidence.length > 0) onRecordEvidence(evidence);
      } else if (onRecordMistake) {
        for (const ev of evidence.filter((e) => !e.correct)) {
          onRecordMistake({
            topicId: ev.topicId,
            topicTitle: ev.topicTitle,
            skill: ev.skill,
            prompt: ev.prompt,
            studentAnswer: ev.studentAnswer,
            expectedAnswer: ev.expectedAnswer,
            explanation: ev.explanation,
          });
        }
      }
    }

    setIsAiGrading(true);
    void Promise.all([
      includeWriting
        ? gradeWritingWithRubric(
            examToGrade,
            metaToGrade,
            writingResponse,
            geminiApiKey,
          )
        : Promise.resolve(null),
      includeSpeaking && hasSpokenInput
        ? gradeSpeakingWithRubric(
            examToGrade,
            metaToGrade,
            partsList,
            geminiApiKey,
          )
        : Promise.resolve(null),
    ]).then(([wRubric, sEval]) => {
      if (wRubric) setWritingRubric(wRubric);
      if (sEval) {
        setSpeakingEval(sEval);
        const finalSpeakingPct =
          typeof sEval.overallPercent === 'number'
            ? sEval.overallPercent
            : provisionalSpeakingPct;
        const refined = gradeMockExam(
          examToGrade,
          metaToGrade,
          answers,
          writingResponse,
          includeSpeaking ? finalSpeakingPct : undefined,
          selectedCategory,
        );
        setResult(refined);
        onCompleteExam({
          id: attemptId,
          examId: examToGrade.id,
          examTypeId: metaToGrade.id,
          languageCode: activeCourse.code,
          officialScoreLabel: refined.officialLabel,
          rawPercent: refined.rawPercent,
          passed: refined.passed,
          practiceCategory: selectedCategory,
          sectionScores: {
            reading: refined.sectionBreakdown.reading.percent,
            listening: refined.sectionBreakdown.listening.percent,
            language_use: refined.sectionBreakdown.language_use.percent,
            writing: refined.sectionBreakdown.writing.percent,
            speaking: refined.sectionBreakdown.speaking.percent,
          },
          completedAt: new Date().toISOString().slice(0, 10),
        });
      }
      setIsAiGrading(false);
    });
  };

  const finishExamRef = useRef(finishExam);
  finishExamRef.current = finishExam;

  useEffect(() => {
    if (!activeExam || !activeMeta || result) return undefined;
    if (secondsLeft <= 0) {
      finishExamRef.current(activeExam, activeMeta);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, activeMeta, result, secondsLeft]);

  useEffect(() => {
    if (
      !activeExam ||
      !activeMeta ||
      result ||
      activeSectionTab !== 'writing'
    ) {
      return undefined;
    }
    if (writingSecondsLeft <= 0) return undefined;
    const timer = window.setInterval(() => {
      setWritingSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, activeMeta, result, activeSectionTab, writingSecondsLeft]);

  const previousAttempt = useMemo(() => {
    const filtered = pastAttempts.filter(
      (a) => a.id !== lastCompletedAttemptIdRef.current,
    );
    return filtered[filtered.length - 1] ?? null;
  }, [pastAttempts]);

  const startSimulation = (exam: MockExam, catOverride?: ExamPracticeCategory) => {
    const cat = catOverride ?? selectedCategory;
    const meta = getExamTypeById(exam.examTypeId) ?? examTypes[0];
    if (!meta) return;
    setSelectedCategory(cat);
    const balancedExam: MockExam = {
      ...exam,
      questions: exam.questions.map((q) => {
        const shuffled = shuffleOptionsWithAnswer(
          q.options,
          q.correctIndex,
          `exam:${exam.id}:${q.id}`,
        );
        return {
          ...q,
          options: shuffled.options,
          correctIndex: shuffled.correctIndex,
        };
      }),
    };
    setActiveExam(balancedExam);
    setActiveMeta(meta);
    setAnswers({});
    setWritingResponse('');
    setSpeakingParts({});
    setSpeakingSentParts({});
    setAudioPlays({});
    setResult(null);
    setWritingRubric(null);
    setSpeakingEval(null);
    setShowExitConfirm(false);
    setWritingSecondsLeft(1200);
    setActiveSectionTab(cat === 'full' ? 'reading' : cat);
    const scaledMinutes =
      cat === 'full'
        ? exam.durationMinutes
        : cat === 'writing' || cat === 'speaking'
          ? 20
          : 15;
    setSecondsLeft(scaledMinutes * 60);
  };

  const handleToggleSpeakRecord = async (partId: string, maxSec: number) => {
    if (recordingPartId === partId && activeRecordingRef.current) {
      activeRecordingRef.current.stop();
      setRecordingPartId(null);
      return;
    }
    if (!isAudioRecordingSupported()) return;

    setRecordingPartId(partId);
    const startedAt = Date.now();
    const rec = await startAudioRecording({
      maxSeconds: Math.max(20, maxSec),
      onComplete: async (blob) => {
        setRecordingPartId(null);
        const durationSec = Math.max(2, Math.round((Date.now() - startedAt) / 1000));
        const audioId = `exam-sp-${partId}-${Date.now()}`;
        const audioUrl = URL.createObjectURL(blob);
        await saveAudioClip(audioId, blob);

        setSpeakingParts((prev) => ({
          ...prev,
          [partId]: {
            ...(prev[partId] ?? { transcript: '' }),
            audioId,
            audioBlob: blob,
            audioUrl,
            durationSec,
          },
        }));

        setTranscribingPartId(partId);
        const stt = await transcribeAudioBlob(blob, effectiveDialect);
        setTranscribingPartId(null);
        if (stt.ok && stt.text) {
          setSpeakingParts((prev) => ({
            ...prev,
            [partId]: {
              ...(prev[partId] ?? { durationSec }),
              transcript: stt.text ?? prev[partId]?.transcript ?? '',
            },
          }));
        }
      },
      onError: () => {
        setRecordingPartId(null);
      },
    });
    if (rec) {
      activeRecordingRef.current = rec;
    } else {
      setRecordingPartId(null);
    }
  };

  const handleSendSpeakingPartToTeacher = (
    partId: string,
    partLabel: string,
    prompt: string,
  ) => {
    if (!activeExam || !onSubmitSpeaking) return;
    if (!hasLinkedTeacher) {
      onRequestTeacherLink?.();
      return;
    }
    const partState = speakingParts[partId];
    if (!partState?.audioId) return;

    onSubmitSpeaking({
      topicId: activeExam.id,
      topicTitle: `${activeExam.title} — ${partLabel}`,
      promptPt: prompt,
      targetSentence: prompt,
      responseText: partState.transcript || '(Áudio gravado no simulado oficial)',
      audioId: partState.audioId,
      audioBlob: partState.audioBlob,
      audioDurationSec: partState.durationSec || 15,
      autoPronunciationScore: speakingEval?.overallPercent,
    });
    setSpeakingSentParts((prev) => ({ ...prev, [partId]: true }));
  };

  if (activeExam && activeMeta) {
    const availableTabs: Array<{
      id: 'reading' | 'listening' | 'language_use' | 'writing' | 'speaking';
      label: string;
    }> = [
      ...(includeReading
        ? [
            {
              id: 'reading' as const,
              label: `Reading (${activeExam.questions.filter((q) => q.section === 'reading').length})`,
            },
          ]
        : []),
      ...(includeListening
        ? [
            {
              id: 'listening' as const,
              label: `Listening (${activeExam.questions.filter((q) => q.section === 'listening').length})`,
            },
          ]
        : []),
      ...(includeLangUse
        ? [
            {
              id: 'language_use' as const,
              label: `Use of Language (${activeExam.questions.filter((q) => q.section === 'language_use').length})`,
            },
          ]
        : []),
      ...(includeWriting ? [{ id: 'writing' as const, label: 'Writing' }] : []),
      ...(includeSpeaking && activeExam.speakingTask
        ? [
            {
              id: 'speaking' as const,
              label: `Speaking (${activeExam.speakingTask.parts.length})`,
            },
          ]
        : []),
    ];

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <ExamTimerHeader
          activeExam={activeExam}
          activeMeta={activeMeta}
          selectedCategory={selectedCategory}
          realExamMode={realExamMode}
          hasResult={Boolean(result)}
          secondsLeft={secondsLeft}
          showExitConfirm={showExitConfirm}
          onFinishExam={() => finishExam(activeExam, activeMeta)}
          onRequestExit={() => {
            if (realExamMode && !result) {
              setShowExitConfirm(true);
            } else {
              setActiveExam(null);
              setResult(null);
            }
          }}
          onConfirmExit={() => {
            setShowExitConfirm(false);
            setActiveExam(null);
            setResult(null);
          }}
          onCancelExit={() => setShowExitConfirm(false)}
        />

        {result ? (
          <ExamResultView
            activeExam={activeExam}
            activeMeta={activeMeta}
            result={result}
            previousAttempt={previousAttempt}
            isAiGrading={isAiGrading}
            includeReading={includeReading}
            includeListening={includeListening}
            includeLangUse={includeLangUse}
            includeWriting={includeWriting}
            includeSpeaking={includeSpeaking}
            writingRubric={writingRubric}
            speakingEval={speakingEval}
            answers={answers}
            onRestart={() => startSimulation(activeExam)}
          />
        ) : (
          <ExamRunnerView
            activeCourse={activeCourse}
            activeExam={activeExam}
            activeMeta={activeMeta}
            activeDialect={activeDialect}
            effectiveDialect={effectiveDialect}
            geminiApiKey={geminiApiKey}
            realExamMode={realExamMode}
            activeSectionTab={activeSectionTab}
            availableTabs={availableTabs}
            answers={answers}
            audioPlays={audioPlays}
            writingResponse={writingResponse}
            writingSecondsLeft={writingSecondsLeft}
            writingCoachResult={writingCoachResult}
            isRunningCoach={isRunningCoach}
            speakingParts={speakingParts}
            recordingPartId={recordingPartId}
            transcribingPartId={transcribingPartId}
            speakingSentParts={speakingSentParts}
            hasSubmitSpeaking={Boolean(onSubmitSpeaking)}
            onSelectTab={setActiveSectionTab}
            onSelectAnswer={(qId, optIdx) =>
              setAnswers((prev) => ({ ...prev, [qId]: optIdx }))
            }
            onIncrementAudioPlay={(qId) =>
              setAudioPlays((prev) => ({ ...prev, [qId]: (prev[qId] ?? 0) + 1 }))
            }
            onChangeWritingResponse={setWritingResponse}
            onSetWritingCoachResult={setWritingCoachResult}
            onSetIsRunningCoach={setIsRunningCoach}
            onToggleSpeakRecord={(partId, maxSec) =>
              void handleToggleSpeakRecord(partId, maxSec)
            }
            onSendSpeakingPartToTeacher={handleSendSpeakingPartToTeacher}
            onChangeSpeakingTranscript={(partId, transcript) =>
              setSpeakingParts((prev) => ({
                ...prev,
                [partId]: {
                  ...(prev[partId] ?? { durationSec: 15 }),
                  transcript,
                },
              }))
            }
            onFinishExam={() => finishExam(activeExam, activeMeta)}
          />
        )}
      </div>
    );
  }

  return (
    <>
      <ExamCatalogView
        activeCourse={activeCourse}
        examTypes={examTypes}
        exams={exams}
        pastAttempts={pastAttempts}
        selectedCategory={selectedCategory}
        realExamMode={realExamMode}
        showEvolutionPanel={showEvolutionPanel}
        onSelectCategory={setSelectedCategory}
        onToggleRealExamMode={() => setRealExamMode((v) => !v)}
        onToggleEvolutionPanel={() => setShowEvolutionPanel((v) => !v)}
        onOpenChainedOralExam={() => setChainedOralOpen(true)}
        onStartSimulation={(sim) => startSimulation(sim)}
      />
      <ChainedOralExamModal
        open={chainedOralOpen}
        languageCode={activeCourse.code}
        dialectCode={effectiveDialect}
        onClose={() => setChainedOralOpen(false)}
      />
    </>
  );
}
