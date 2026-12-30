/**
 * @file src/components/steps/lessonCheckUtils.ts
 * @description Funções puras de avaliação de respostas, extração de dicas e coleta de habilidades praticadas para o LessonPlayer.
 * @exports StepMistakePayload, evaluateStepAnswer, getActiveStepHintText, collectPracticedSkills
 */
import type { ErrorTag, LessonStep, SkillType, Topic } from '../../types/learning';
import { evaluatePronunciation } from '../../utils/speech';
import { classifyError } from '../../utils/tutor/errorTaxonomy';
import { normalizeAnswer } from './lessonStepHelpers';

export interface StepMistakePayload {
  topicId: string;
  topicTitle: string;
  skill: SkillType | 'grammar' | 'vocab';
  prompt: string;
  studentAnswer: string;
  expectedAnswer: string;
  explanation: string;
  /** F3/F8 — taxonomia de erro. */
  errorTag?: ErrorTag;
}

export interface StepCheckOutcome {
  handled: boolean;
  isMultipleChoice: boolean;
  correct: boolean;
  xpReward: number;
  mistake?: StepMistakePayload;
}

export function evaluateStepAnswer(params: {
  step: LessonStep;
  topic: Topic;
  selectedOption: number | null;
  dictationText: string;
  pickedIndices: number[];
  builderBank: string[];
}): StepCheckOutcome {
  const { step, topic, selectedOption, dictationText, pickedIndices, builderBank } = params;

  if (
    step.type === 'listening' ||
    step.type === 'reading' ||
    step.type === 'fill_blank' ||
    step.type === 'minimal_pairs' ||
    step.type === 'story'
  ) {
    if (selectedOption === null) {
      return { handled: false, isMultipleChoice: true, correct: false, xpReward: 0 };
    }
    const ok = selectedOption === step.correctIndex;
    return {
      handled: true,
      isMultipleChoice: true,
      correct: ok,
      xpReward: 20,
      mistake: ok
        ? undefined
        : {
            topicId: topic.id,
            topicTitle: topic.titlePt,
            skill:
              step.type === 'reading' || step.type === 'story'
                ? 'reading'
                : step.type === 'fill_blank'
                  ? 'grammar'
                  : 'listening',
            prompt:
              step.type === 'fill_blank'
                ? `${step.sentenceBefore} ___ ${step.sentenceAfter}`
                : step.type === 'minimal_pairs'
                  ? step.promptPt
                  : step.question,
            studentAnswer:
              step.type === 'minimal_pairs'
                ? step.options[selectedOption]?.word ?? ''
                : step.options[selectedOption] ?? '',
            expectedAnswer:
              step.type === 'minimal_pairs'
                ? step.options[step.correctIndex]?.word ?? ''
                : step.options[step.correctIndex] ?? '',
            explanation: step.explanation,
            errorTag: (() => {
              const studentAns =
                step.type === 'minimal_pairs'
                  ? step.options[selectedOption]?.word ?? ''
                  : step.options[selectedOption] ?? '';
              const expectedAns =
                step.type === 'minimal_pairs'
                  ? step.options[step.correctIndex]?.word ?? ''
                  : step.options[step.correctIndex] ?? '';
              const inferred = classifyError(studentAns, expectedAns, topic.languageCode ?? 'en').find((t) => t !== 'unknown');
              if (inferred) return inferred;
              return step.type === 'fill_blank' ? 'preposition' : 'vocabulary';
            })(),
          },
    };
  }

  if (step.type === 'extensive_reading') {
    if (selectedOption === null) return { handled: false, isMultipleChoice: true, correct: false, xpReward: 0 };
    // F5 `extensive_reading`: pergunta ativa = `currentQuestionIndex`; aqui `selectedOption` vs `correctIndex` da 1ª não. Usar `pickedIndices[0]` como índice da questão.
    const qIndex = pickedIndices[0] ?? 0;
    const q = step.questions[qIndex];
    if (!q) return { handled: false, isMultipleChoice: true, correct: false, xpReward: 0 };
    const ok = selectedOption === q.correctIndex;
    return {
      handled: true,
      isMultipleChoice: true,
      correct: ok,
      xpReward: 20,
      mistake: ok
        ? undefined
        : {
            topicId: topic.id,
            topicTitle: topic.titlePt,
            skill: 'reading',
            prompt: q.prompt,
            studentAnswer: q.options[selectedOption] ?? '',
            expectedAnswer: q.options[q.correctIndex] ?? '',
            explanation: q.explanation,
          },
    };
  }

  if (step.type === 'dictation') {
    if (!dictationText.trim()) {
      return { handled: false, isMultipleChoice: false, correct: false, xpReward: 0 };
    }
    const ok = evaluatePronunciation(step.audioText, dictationText).score >= 75;
    return {
      handled: true,
      isMultipleChoice: false,
      correct: ok,
      xpReward: 25,
      mistake: ok
        ? undefined
        : {
            topicId: topic.id,
            topicTitle: topic.titlePt,
            skill: 'listening',
            prompt: step.promptPt,
            studentAnswer: dictationText.trim(),
            expectedAnswer: step.audioText,
            explanation: `Tradução: ${step.translationPt}`,
          },
    };
  }

  if (step.type === 'writing_builder') {
    const built = pickedIndices.map((idx) => builderBank[idx]).join(' ');
    const ok = normalizeAnswer(built) === normalizeAnswer(step.targetSentence);
    return {
      handled: true,
      isMultipleChoice: false,
      correct: ok,
      xpReward: 20,
      mistake: ok
        ? undefined
        : {
            topicId: topic.id,
            topicTitle: topic.titlePt,
            skill: 'writing',
            prompt: step.promptPt,
            studentAnswer: built,
            expectedAnswer: step.targetSentence,
            explanation: step.explanation,
          },
    };
  }

  return { handled: false, isMultipleChoice: false, correct: false, xpReward: 0 };
}

export function getActiveStepHintText(step?: LessonStep): string | null {
  if (!step) return null;
  if (step.type === 'vocab_intro') {
    return 'Ouça cada palavra e frase de exemplo antes de seguir. Ao concluir esta etapa, os cards entram automaticamente na sua aba de Revisão!';
  }
  if (step.type === 'script_phonics') return step.introPt;
  if (step.type === 'tip') return step.tip.warning ?? step.tip.summary;
  if (step.type === 'speaking') return step.focusTip;
  if (step.type === 'picture_choice') return step.promptPt;
  if (step.type === 'word_bank') {
    return step.promptPt ?? 'Toque nas palavras na ordem correta para montar a frase.';
  }
  if (step.type === 'spot_error') {
    return step.hintTip ?? 'Observe atentamente concordância, tempo verbal e preposições na frase.';
  }
  if (step.type === 'extensive_reading') return step.hintTip ?? 'Leia com atenção; use o glossário e responda às 4 questões.';
  return ('hintTip' in step ? step.hintTip : null) ?? null;
}

/** F3.1 — `conceptKeys` por etapa; fallback `conceptKey` + `prerequisiteConcepts` da unidade. */
export function stepConceptKeys(step: LessonStep, topic: Topic): string[] {
  const perStep = (step as { conceptKeys?: string[] }).conceptKeys;
  if (Array.isArray(perStep) && perStep.length > 0) return perStep.filter(Boolean);
  return [topic.conceptKey, ...(topic.prerequisiteConcepts ?? [])].filter(
    (k): k is string => Boolean(k),
  );
}

export function collectPracticedSkills(steps: LessonStep[]): SkillType[] {
  const practicedSet = new Set<SkillType>();
  for (const s of steps) {
    if (s.type === 'listening' || s.type === 'dictation' || s.type === 'minimal_pairs') {
      practicedSet.add('listening');
    }
    if (s.type === 'reading' || s.type === 'story' || s.type === 'extensive_reading') practicedSet.add('reading');
    if (s.type === 'speaking') practicedSet.add('speaking');
    if (s.type === 'writing_builder' || s.type === 'writing_free' || s.type === 'paraphrase') {
      practicedSet.add('writing');
    }
  }
  return Array.from(practicedSet);
}
