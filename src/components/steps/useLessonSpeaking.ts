/**
 * @file src/components/steps/useLessonSpeaking.ts
 * @description Hook para gerenciar reconhecimento de fala (STT), gravação de clipe de voz (MediaRecorder) e envio de áudio ao professor no LessonPlayer.
 * @exports useLessonSpeaking
 */
import { useEffect, useRef, useState } from 'react';
import type { CEFRLevel, LanguageCode, LessonStep } from '../../types/learning';
import { saveAudioClip } from '../../utils/audioDb';
import {
  type AudioRecorderHandle,
  startAudioRecording,
} from '../../utils/audioRecorder';
import {
  evaluatePronunciation,
  startSpeechRecognition,
  transcribeAudioBlobDetailed,
} from '../../utils/speech';
import { analyzePhoneticFeedback } from '../../utils/phoneticFeedback';
import { evaluateSpeaking } from '../../utils/curriculum/masteryEngine';

interface UseLessonSpeakingArgs {
  topicId: string;
  topicTitle: string;
  languageCode: LanguageCode;
  /** F3 — nível para `SPEAKING_PASS`. */
  level: CEFRLevel;
  dialectCode: string;
  currentStep?: LessonStep;
  isCompletedScreen: boolean;
  checkedStatus: 'idle' | 'correct' | 'incorrect';
  onSetCheckedStatus: (status: 'idle' | 'correct' | 'incorrect') => void;
  onRegisterCorrect: (xp: number) => void;
  /** F3.1 — `attempt(stepId, type, correct, usedHint)`. */
  onRecordAttempt?: (attempt: { stepId: string; type: string; correct: boolean; usedHint?: boolean; conceptKeys?: string[] }) => void;
  /** F3.1 — dica ativa. */
  usedHint?: boolean;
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
  onRecordPronunciation?: (payload: {
    languageCode: LanguageCode;
    topicId: string;
    score: number;
    weakWords: string[];
  }) => void;
}

export function useLessonSpeaking({
  topicId,
  topicTitle,
  languageCode,
  level,
  dialectCode,
  currentStep,
  isCompletedScreen,
  checkedStatus,
  onSetCheckedStatus,
  onRegisterCorrect,
  onRecordAttempt,
  usedHint = false,
  onSubmitSpeaking,
  onRecordPronunciation,
}: UseLessonSpeakingArgs) {
  const [isRecordingSpeech, setIsRecordingSpeech] = useState(false);
  const [speechStatus, setSpeechStatus] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const [speechError, setSpeechError] = useState('');
  const [manualSpeakDone, setManualSpeakDone] = useState(false);
  const stopRecRef = useRef<(() => void) | null>(null);

  const [isRecordingClip, setIsRecordingClip] = useState(false);
  const [clipSeconds, setClipSeconds] = useState(0);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedDuration, setRecordedDuration] = useState(0);
  const [clipError, setClipError] = useState('');
  const [sentClipToTeacher, setSentClipToTeacher] = useState(false);
  const recorderHandleRef = useRef<AudioRecorderHandle | null>(null);

  useEffect(() => {
    return () => {
      stopRecRef.current?.();
      recorderHandleRef.current?.cancel();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
    };
  }, [recordedAudioUrl]);

  const resetSpeakingState = () => {
    stopRecRef.current?.();
    recorderHandleRef.current?.cancel();
    recorderHandleRef.current = null;
    setIsRecordingSpeech(false);
    setSpokenText('');
    setSpeechError('');
    setManualSpeakDone(false);
    setIsRecordingClip(false);
    setClipSeconds(0);
    setRecordedBlob(null);
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
    }
    setRecordedAudioUrl(null);
    setRecordedDuration(0);
    setClipError('');
    setSentClipToTeacher(false);
  };

  const handleToggleMic = () => {
    if (!currentStep || currentStep.type !== 'speaking') return;

    if (isRecordingSpeech) {
      stopRecRef.current?.();
      setIsRecordingSpeech(false);
      return;
    }

    setSpeechError('');
    setSpeechStatus('');
    setSpokenText('');
    setIsRecordingSpeech(true);

    stopRecRef.current = startSpeechRecognition(dialectCode, {
      onResult: (transcript, hasConfidence = true) => {
        setSpokenText(transcript);
        if (checkedStatus === 'idle' && currentStep && currentStep.type === 'speaking') {
          // F3 — `correct` só com similaridade ≥ SPEAKING_PASS; STT sem confiança/transcrição não pontua.
          const hasConf = hasConfidence && transcript.trim().length > 0;
          const evaluation = evaluateSpeaking(
            transcript,
            currentStep.targetSentence,
            level,
            hasConf,
          );
          onRecordAttempt?.({
            stepId: currentStep.id,
            type: 'speaking',
            correct: evaluation.correct,
            usedHint,
          });
          if (evaluation.correct) {
            onSetCheckedStatus('correct');
            onRegisterCorrect(20);
          } else {
            onSetCheckedStatus('incorrect');
          }
        }
      },
      onStatus: (msg) => setSpeechStatus(msg),
      onError: (msg) => {
        setSpeechError(msg);
      },
      onEnd: () => {
        setIsRecordingSpeech(false);
        setSpeechStatus('');
      },
    });
  };

  const handleStartOrStopVoiceClip = async () => {
    if (isRecordingClip) {
      recorderHandleRef.current?.stop();
      setIsRecordingClip(false);
      return;
    }

    setClipError('');
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }
    setRecordedBlob(null);
    setSentClipToTeacher(false);
    setClipSeconds(0);
    setIsRecordingClip(true);

    const handle = await startAudioRecording({
      maxSeconds: 30,
      onTick: (sec) => setClipSeconds(sec),
      onComplete: (blob, durationSec) => {
        setIsRecordingClip(false);
        setRecordedBlob(blob);
        setRecordedDuration(durationSec);
        setRecordedAudioUrl(URL.createObjectURL(blob));
      },
      onError: (msg) => {
        setIsRecordingClip(false);
        setClipError(msg);
      },
    });
    if (!handle) {
      setIsRecordingClip(false);
      return;
    }
    recorderHandleRef.current = handle;
  };

  const handleSendAudioClipToTeacher = async () => {
    if (!currentStep || currentStep.type !== 'speaking' || !recordedBlob || sentClipToTeacher) {
      return;
    }
    const audioId = `audio-${Date.now()}`;
    await saveAudioClip(audioId, recordedBlob);

    let effectiveSpoken = spokenText;
    let hasConfidence = effectiveSpoken.trim().length > 0;
    if (!effectiveSpoken) {
      const stt = await transcribeAudioBlobDetailed(recordedBlob, dialectCode);
      if (stt.ok && stt.text) {
        effectiveSpoken = stt.text;
        hasConfidence = true;
        setSpokenText(stt.text);
        setClipError('');
      } else {
        hasConfidence = false;
        // não fingir transcrição; não pontuar; preservar áudio para professor.
        setClipError(stt.error ?? 'Não captamos fala clara. Tente falar mais perto do microfone.');
      }
    }

    const autoScore = effectiveSpoken
      ? evaluatePronunciation(currentStep.targetSentence, effectiveSpoken).score
      : undefined;

    onSubmitSpeaking({
      topicId,
      topicTitle,
      promptPt: currentStep.promptPt,
      targetSentence: currentStep.targetSentence,
      // não substituir transcrição ausente por `targetSentence`; áudio preservado; STT sem confiança não pontua.
      responseText: effectiveSpoken || '',
      audioId,
      audioBlob: recordedBlob,
      audioDurationSec: recordedDuration,
      autoPronunciationScore: autoScore,
    });

    setSentClipToTeacher(true);
    if (checkedStatus === 'idle' && currentStep.type === 'speaking') {
      // F3 — STT sem confiança não pontua.
      const evaluation = evaluateSpeaking(
        effectiveSpoken ?? '',
        currentStep.targetSentence,
        level,
        hasConfidence && Boolean(effectiveSpoken),
      );
      onRecordAttempt?.({
        stepId: currentStep.id,
        type: 'speaking',
        correct: evaluation.correct,
        usedHint,
      });
      if (evaluation.correct) {
        onSetCheckedStatus('correct');
        onRegisterCorrect(30);
      } else {
        onSetCheckedStatus('incorrect');
      }
    }
  };

  const handleManualSpeakingComplete = (manualText?: string) => {
    if (checkedStatus !== 'idle') return;
    if (currentStep && currentStep.type === 'speaking') {
      // F3 / AUD-P0-07 — modo acessível: digitar a frase e avaliar por similaridade textual com mesmo limiar.
      const text = (typeof manualText === 'string' ? manualText : (spokenText ?? '')).trim();
      const hasConf = text.length > 0;
      const evaluation = evaluateSpeaking(text, currentStep.targetSentence, level, hasConf);
      onRecordAttempt?.({
        stepId: currentStep.id,
        type: 'speaking',
        correct: evaluation.correct,
        usedHint,
      });
      if (evaluation.correct) {
        setManualSpeakDone(true);
        onSetCheckedStatus('correct');
        onRegisterCorrect(15);
      } else {
        onSetCheckedStatus('incorrect');
      }
      return;
    }
    setManualSpeakDone(true);
    onSetCheckedStatus('correct');
    onRegisterCorrect(15);
  };

  const speakingEval =
    !isCompletedScreen && currentStep?.type === 'speaking' && spokenText
      ? analyzePhoneticFeedback(currentStep.targetSentence, spokenText, languageCode)
      : null;

  const lastLoggedPronunciationRef = useRef<string>('');
  useEffect(() => {
    if (
      isCompletedScreen ||
      !speakingEval ||
      !onRecordPronunciation ||
      !currentStep ||
      currentStep.type !== 'speaking'
    ) {
      return;
    }
    const sig = `${topicId}:${currentStep.id}:${spokenText}`;
    if (lastLoggedPronunciationRef.current === sig) return;
    lastLoggedPronunciationRef.current = sig;
    onRecordPronunciation({
      languageCode,
      topicId,
      score: speakingEval.score,
      weakWords: speakingEval.words.filter((w) => !w.matched).map((w) => w.word),
    });
  }, [
    isCompletedScreen,
    speakingEval,
    onRecordPronunciation,
    currentStep,
    spokenText,
    topicId,
    languageCode,
  ]);

  return {
    isRecordingSpeech,
    speechStatus,
    spokenText,
    speechError,
    manualSpeakDone,
    isRecordingClip,
    clipSeconds,
    recordedBlob,
    recordedAudioUrl,
    recordedDuration,
    clipError,
    sentClipToTeacher,
    speakingEval,
    resetSpeakingState,
    handleToggleMic,
    handleStartOrStopVoiceClip,
    handleSendAudioClipToTeacher,
    handleManualSpeakingComplete,
  };
}
