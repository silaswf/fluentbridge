/**
 * @file src/components/steps/LessonStepRenderer.tsx
 * @description Renderizador central das etapas da lição no LessonPlayer, delegando cada tipo de passo para sua respectiva view especializada.
 * @exports LessonStepRenderer
 */
import type {
  GlossWord,
  LanguageCode,
  LessonStep,
  MatchingPair,
  SkillType,
  Topic,
  VocabCard,
} from '../../types/learning';
import type { JapaneseScriptMode } from '../../utils/japaneseKana';
import type { PhoneticFeedbackResult } from '../../utils/phoneticFeedback';
import { DictationStepView } from '../lesson/DictationStepView';
import { FillBlankStepView } from '../lesson/FillBlankStepView';
import type { ExtensiveReadingAnswerMap } from '../lesson/ExtensiveReadingStepView';
import { ExtensiveReadingStepView } from '../lesson/ExtensiveReadingStepView';
import { ReadingStepView } from '../lesson/ReadingStepView';
import { ParaphraseStepView } from './ParaphraseStepView';
import { SpeakingStepView } from '../lesson/SpeakingStepView';
import {
  WritingBuilderStepView,
  WritingFreeStepView,
} from '../lesson/WritingStepView';
import {
  FORMAT_LABELS,
  renderInteractivePassage,
  renderUnitVocabInUseStrip,
} from './lessonStepHelpers';
import { stepConceptKeys } from './lessonCheckUtils';
import { ListeningStepView } from './ListeningStepView';
import { MatchingStepView } from './MatchingStepView';
import { Phase8StepsView } from './Phase8StepsView';
import { PictureChoiceStepView } from './PictureChoiceStepView';
import { ScriptPhonicsStepView } from './ScriptPhonicsStepView';
import { SpotErrorStepView } from './SpotErrorStepView';
import { TipStepView } from './TipStepView';
import { VocabIntroStep } from './VocabIntroStep';
import { WordBankStepView } from './WordBankStepView';

interface LessonStepRendererProps {
  currentStep: LessonStep;
  topic: Topic;
  topicVocab: VocabCard[];
  dialectCode: string;
  jaScriptMode: JapaneseScriptMode;
  jaText: (s: string) => string;
  rateMultiplier: number;
  studiedVocabIds: string[];
  expandedTraceCardId: string | null;
  checkedStatus: 'idle' | 'correct' | 'incorrect';
  selectedOption: number | null;
  extReadingAnswers?: ExtensiveReadingAnswerMap;
  extReadingQuestionIndex?: number;
  onSetExtReadingQuestionIndex?: (idx: number) => void;
  isPlayingAudio: boolean;
  showTranscript: boolean;
  selectedGloss: GlossWord | null;
  matchingColumns: { targets: MatchingPair[]; pts: MatchingPair[] };
  matchedIds: string[];
  pickedTargetId: string | null;
  pickedPtId: string | null;
  matchErrorIds: [string, string] | null;
  isRecordingSpeech: boolean;
  speechStatus: string;
  isRecordingClip: boolean;
  clipSeconds: number;
  recordedBlob: Blob | null;
  recordedDuration: number;
  recordedAudioUrl: string | null;
  speechError: string;
  clipError: string;
  spokenText: string;
  speakingEval: PhoneticFeedbackResult | null;
  hasLinkedTeacher: boolean;
  sentClipToTeacher: boolean;
  manualSpeakDone: boolean;
  builderBank: string[];
  pickedIndices: number[];
  freeText: string;
  freeWordCount: number;
  submittedToTeacher: boolean;
  showModelAnswer: boolean;
  dictationText: string;
  storyShowTranslations: boolean;
  storyActiveLine: number | null;
  onChangeDialect: (code: string) => void;
  onPlayAudio: (text: string, rate?: number) => void;
  onMarkStudied: (cardId: string) => void;
  onMarkAllStudied: (cardIds: string[]) => void;
  onToggleTraceCard: (cardId: string) => void;
  onSetSelectedOption: (idx: number | null) => void;
  onSetCheckedStatus: (status: 'idle' | 'correct' | 'incorrect') => void;
  onRegisterCorrect: (xp: number) => void;
  onRegisterMistake: () => void;
  /** F3.1 — `attempt(stepId, type, correct, usedHint)`. */
  onRecordAttempt?: (attempt: { stepId: string; type: string; correct: boolean; usedHint?: boolean; conceptKeys?: string[] }) => void;
  /** F3.1 — dica ativa nesta etapa (`usedHint`). */
  usedHint?: boolean;
  onSetIsPlayingAudio: (val: boolean) => void;
  onSetShowTranscript: React.Dispatch<React.SetStateAction<boolean>>;
  onSelectGloss: (g: GlossWord | null) => void;
  onPickTarget: (id: string, targetText: string) => void;
  onPickPt: (id: string) => void;
  onToggleMic: () => void;
  onStartOrStopVoiceClip: () => void;
  onSendAudioClipToTeacher: () => void;
  onManualSpeakingComplete: (manualText?: string) => void;
  onRequestTeacherLink?: () => void;
  onSetPickedIndices: React.Dispatch<React.SetStateAction<number[]>>;
  onSetFreeText: (text: string) => void;
  onSendFreeWriting: () => void;
  onToggleModelAnswer: () => void;
  onRecordMistake?: (payload: {
    topicId: string;
    topicTitle: string;
    skill: SkillType | 'grammar' | 'vocab';
    prompt: string;
    studentAnswer: string;
    expectedAnswer: string;
    explanation: string;
  }) => void;
  onSetDictationText: (text: string) => void;
  onSetStoryShowTranslations: React.Dispatch<React.SetStateAction<boolean>>;
  onPlayStoryLineAt: (
    lines: Array<{ voice: 'female' | 'male'; dialectCode: string; text: string }>,
    idx: number,
    sequential: boolean,
  ) => void;
}

export function LessonStepRenderer(props: LessonStepRendererProps) {
  const { currentStep, topic, topicVocab, dialectCode } = props;
  const langCode: LanguageCode | undefined = topic.languageCode;

  switch (currentStep.type) {
    case 'vocab_intro':
      return (
        <VocabIntroStep
          cards={currentStep.cards}
          topicLanguageCode={langCode}
          jaScriptMode={props.jaScriptMode}
          studiedVocabIds={props.studiedVocabIds}
          expandedTraceCardId={props.expandedTraceCardId}
          onMarkStudied={props.onMarkStudied}
          onMarkAllStudied={() =>
            props.onMarkAllStudied(currentStep.cards.map((c) => c.id))
          }
          onToggleTraceCard={props.onToggleTraceCard}
        />
      );

    case 'script_phonics':
      return (
        <ScriptPhonicsStepView
          step={currentStep}
          dialectCode={dialectCode}
          quizAnswerIdx={props.selectedOption}
          checkedStatus={props.checkedStatus}
          onSelectQuizOption={(idx) => props.onSetSelectedOption(idx)}
          onCheckQuiz={() => {
            if (props.selectedOption === null) return;
            const ok = props.selectedOption === currentStep.soundQuiz.correctIndex;
            props.onRecordAttempt?.({ stepId: currentStep.id, type: 'script_phonics', correct: ok, usedHint: props.usedHint ?? false, conceptKeys: stepConceptKeys(currentStep, props.topic) });
            if (ok) {
              props.onSetCheckedStatus('correct');
              props.onRegisterCorrect(15);
            } else {
              props.onSetCheckedStatus('incorrect');
              props.onRegisterMistake();
            }
          }}
        />
      );

    case 'tip':
      return <TipStepView step={currentStep} languageCode={langCode} />;

    case 'paraphrase':
      return (
        <ParaphraseStepView
          step={currentStep}
          languageCode={langCode}
          level={topic.level}
          onCompleted={() => {
            props.onRecordAttempt?.({
              stepId: currentStep.id,
              type: 'paraphrase',
              correct: true,
              usedHint: props.usedHint ?? false,
              conceptKeys: stepConceptKeys(currentStep, props.topic),
            });
            props.onSetCheckedStatus('correct');
            props.onRegisterCorrect(20);
          }}
          onWrongAttempt={() => {
            props.onRecordAttempt?.({
              stepId: currentStep.id,
              type: 'paraphrase',
              correct: false,
              usedHint: props.usedHint ?? false,
              conceptKeys: stepConceptKeys(currentStep, props.topic),
            });
            props.onRegisterMistake();
          }}
        />
      );

    case 'listening':
      return (
        <ListeningStepView
          step={currentStep}
          languageCode={langCode}
          level={topic.level}
          preferredAccent={dialectCode}
          onSelectAccent={props.onChangeDialect}
          isPlayingAudio={props.isPlayingAudio}
          setIsPlayingAudio={props.onSetIsPlayingAudio}
          showTranscript={props.showTranscript}
          setShowTranscript={props.onSetShowTranscript}
          selectedOption={props.selectedOption}
          setSelectedOption={props.onSetSelectedOption}
          checkedStatus={props.checkedStatus}
          rateMultiplier={props.rateMultiplier}
          unitVocabInUseNode={renderUnitVocabInUseStrip(
            currentStep.audioText,
            topicVocab,
            (w) => props.onPlayAudio(w, 0.9),
          )}
        />
      );

    case 'reading':
      return (
        <ReadingStepView
          step={currentStep}
          languageCode={langCode}
          displayText={props.jaText(currentStep.text)}
          formatLabel={FORMAT_LABELS[currentStep.format]}
          selectedGloss={props.selectedGloss}
          onSelectGloss={props.onSelectGloss}
          renderPassage={renderInteractivePassage}
          selectedOption={props.selectedOption}
          setSelectedOption={props.onSetSelectedOption}
          checkedStatus={props.checkedStatus}
          rateMultiplier={props.rateMultiplier}
          unitVocabInUseNode={renderUnitVocabInUseStrip(
            props.jaText(currentStep.text),
            topicVocab,
            (w) => props.onPlayAudio(w, 0.9),
          )}
        />
      );

    case 'matching':
      return (
        <MatchingStepView
          step={currentStep}
          languageCode={langCode}
          matchingColumns={props.matchingColumns}
          matchedIds={props.matchedIds}
          pickedTargetId={props.pickedTargetId}
          pickedPtId={props.pickedPtId}
          matchErrorIds={props.matchErrorIds}
          onPickTarget={props.onPickTarget}
          onPickPt={props.onPickPt}
        />
      );

    case 'picture_choice':
      return (
        <PictureChoiceStepView
          step={currentStep}
          languageCode={langCode}
          onComplete={(ok) => {
            props.onRecordAttempt?.({ stepId: currentStep.id, type: 'picture_choice', correct: ok, usedHint: props.usedHint ?? false, conceptKeys: stepConceptKeys(currentStep, props.topic) });
            props.onSetCheckedStatus(ok ? 'correct' : 'incorrect');
            if (ok) {
              props.onRegisterCorrect(20);
            } else {
              props.onRegisterMistake();
            }
          }}
        />
      );

    case 'word_bank':
      return (
        <WordBankStepView
          step={currentStep}
          languageCode={langCode}
          level={topic.level}
          onCompleted={() => {
            props.onRecordAttempt?.({ stepId: currentStep.id, type: 'word_bank', correct: true, usedHint: props.usedHint ?? false, conceptKeys: stepConceptKeys(currentStep, props.topic) });
            props.onSetCheckedStatus('correct');
            props.onRegisterCorrect(20);
          }}
          onWrongAttempt={() => {
            props.onRecordAttempt?.({ stepId: currentStep.id, type: 'word_bank', correct: false, usedHint: props.usedHint ?? false, conceptKeys: stepConceptKeys(currentStep, props.topic) });
            props.onRegisterMistake();
          }}
        />
      );

    case 'spot_error':
      return (
        <SpotErrorStepView
          step={currentStep}
          languageCode={langCode}
          level={topic.level}
          onCompleted={() => {
            props.onRecordAttempt?.({ stepId: currentStep.id, type: 'spot_error', correct: true, usedHint: props.usedHint ?? false, conceptKeys: stepConceptKeys(currentStep, props.topic) });
            props.onSetCheckedStatus('correct');
            props.onRegisterCorrect(20);
          }}
          onWrongAttempt={() => {
            props.onRecordAttempt?.({ stepId: currentStep.id, type: 'spot_error', correct: false, usedHint: props.usedHint ?? false, conceptKeys: stepConceptKeys(currentStep, props.topic) });
            props.onRegisterMistake();
          }}
        />
      );

    case 'fill_blank':
      return (
        <FillBlankStepView
          step={currentStep}
          selectedOption={props.selectedOption}
          checkedStatus={props.checkedStatus}
          onSelectOption={props.onSetSelectedOption}
        />
      );

    case 'extensive_reading':
      return (
        <ExtensiveReadingStepView
          step={currentStep}
          languageCode={langCode ?? 'en'}
          checkedStatus={props.checkedStatus}
          selectedOption={props.selectedOption}
          answersByQuestion={props.extReadingAnswers}
          activeQuestionIndex={props.extReadingQuestionIndex}
          onSelectOption={props.onSetSelectedOption}
          onSetQuestionIndex={(idx) => {
            props.onSetExtReadingQuestionIndex?.(idx);
            props.onSetPickedIndices([idx]);
          }}
        />
      );

    case 'speaking':
      return (
        <SpeakingStepView
          step={currentStep}
          languageCode={langCode ?? 'en'}
          dialectCode={dialectCode}
          isRecordingSpeech={props.isRecordingSpeech}
          speechStatus={props.speechStatus}
          isRecordingClip={props.isRecordingClip}
          clipSeconds={props.clipSeconds}
          recordedBlob={props.recordedBlob}
          recordedDuration={props.recordedDuration}
          recordedAudioUrl={props.recordedAudioUrl}
          speechError={props.speechError}
          clipError={props.clipError}
          spokenText={props.spokenText}
          speakingEval={props.speakingEval}
          hasLinkedTeacher={props.hasLinkedTeacher}
          sentClipToTeacher={props.sentClipToTeacher}
          manualSpeakDone={props.manualSpeakDone}
          checkedStatus={props.checkedStatus}
          onToggleMic={props.onToggleMic}
          onStartOrStopVoiceClip={props.onStartOrStopVoiceClip}
          onSendAudioClipToTeacher={props.onSendAudioClipToTeacher}
          onManualSpeakingComplete={props.onManualSpeakingComplete}
          onRequestTeacherLink={props.onRequestTeacherLink}
        />
      );

    case 'writing_builder':
      return (
        <WritingBuilderStepView
          step={currentStep}
          builderBank={props.builderBank}
          pickedIndices={props.pickedIndices}
          setPickedIndices={props.onSetPickedIndices}
          checkedStatus={props.checkedStatus}
        />
      );

    case 'writing_free':
      return (
        <WritingFreeStepView
          step={currentStep}
          languageCode={langCode}
          level={topic.level}
          preferredAccent={dialectCode}
          onSelectAccent={props.onChangeDialect}
          freeText={props.freeText}
          setFreeText={props.onSetFreeText}
          freeWordCount={props.freeWordCount}
          hasLinkedTeacher={props.hasLinkedTeacher}
          submittedToTeacher={props.submittedToTeacher}
          onSendToTeacher={props.onSendFreeWriting}
          onRequestTeacherLink={props.onRequestTeacherLink}
          showModelAnswer={props.showModelAnswer}
          onToggleModelAnswer={props.onToggleModelAnswer}
          onSaveMistakesToBank={
            props.onRecordMistake
              ? (items) => {
                  for (const item of items) {
                    props.onRecordMistake?.({
                      topicId: topic.id,
                      topicTitle: topic.titlePt,
                      skill: 'writing',
                      prompt: item.prompt,
                      studentAnswer: item.studentAnswer,
                      expectedAnswer: item.expectedAnswer,
                      explanation: item.explanation,
                    });
                  }
                }
              : undefined
          }
        />
      );

    case 'dictation':
      return (
        <DictationStepView
          step={currentStep}
          languageCode={langCode}
          level={topic.level}
          checkedStatus={props.checkedStatus}
          dictationText={props.dictationText}
          onChangeDictationText={props.onSetDictationText}
        />
      );

    case 'minimal_pairs':
    case 'story':
      return (
        <>
          <Phase8StepsView
            currentStep={currentStep}
            languageCode={langCode}
            level={topic.level}
            checkedStatus={props.checkedStatus}
            dictationText={props.dictationText}
            setDictationText={props.onSetDictationText}
            selectedOption={props.selectedOption}
            setSelectedOption={props.onSetSelectedOption}
            storyShowTranslations={props.storyShowTranslations}
            setStoryShowTranslations={props.onSetStoryShowTranslations}
            storyActiveLine={props.storyActiveLine}
            playStoryLineAt={props.onPlayStoryLineAt}
          />
          {currentStep.type === 'story' &&
            renderUnitVocabInUseStrip(
              currentStep.lines.map((l) => l.text).join('\n'),
              topicVocab,
              (w) => props.onPlayAudio(w, 0.9),
            )}
        </>
      );

    default:
      return null;
  }
}
