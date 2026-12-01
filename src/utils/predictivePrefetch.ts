/**
 * @file src/utils/predictivePrefetch.ts
 * @description Pré-carregamento preditivo de áudios/frases dos próximos passos ou da próxima unidade respeitando Save-Data e idle callbacks.
 * @exports getNextPredictivePrefetchPlan, schedulePredictivePrefetch
 */
import type { LanguageCode, LessonStep, Topic } from '../types/learning';

const MAX_PREFETCH_TEXTS = 12;

function extractTextsFromStep(step: LessonStep): string[] {
  switch (step.type) {
    case 'listening':
    case 'dictation':
    case 'picture_choice':
      return step.audioText ? [step.audioText] : [];
    case 'speaking':
    case 'writing_builder':
    case 'word_bank':
      return step.targetSentence ? [step.targetSentence] : [];
    case 'minimal_pairs':
      return [step.targetWord, step.contrastWord].filter(Boolean);
    case 'story':
      return step.lines.slice(0, 4).map((line) => line.text).filter(Boolean);
    case 'vocab_intro':
      return step.cards.slice(0, 4).map((card) => card.word).filter(Boolean);
    case 'fill_blank': {
      const answer = step.options[step.correctIndex] ?? '';
      const combined = `${step.sentenceBefore} ${answer} ${step.sentenceAfter}`.trim();
      return combined ? [combined] : [];
    }
    case 'script_phonics':
      return step.soundQuiz?.audioText ? [step.soundQuiz.audioText] : [];
    default:
      return [];
  }
}

function collectUniqueTexts(steps: LessonStep[], limit = MAX_PREFETCH_TEXTS): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const step of steps) {
    for (const raw of extractTextsFromStep(step)) {
      const clean = raw.trim();
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      result.push(clean);
      if (result.length >= limit) return result;
    }
  }
  return result;
}

export function getNextPredictivePrefetchPlan(
  topics: Topic[],
  completedTopicIds: string[],
  currentTopicId?: string,
  currentStepIdx?: number,
): { texts: string[]; label: string } {
  if (!topics || topics.length === 0) {
    return { texts: [], label: 'Nenhum conteúdo disponível para pré-carregamento.' };
  }

  const completedSet = new Set(completedTopicIds);
  const currentTopic = currentTopicId
    ? topics.find((t) => t.id === currentTopicId)
    : undefined;

  if (currentTopic) {
    const startIdx = Math.max(0, (currentStepIdx ?? 0) + 1);
    const upcomingSteps = currentTopic.steps.slice(startIdx, startIdx + 4);
    const upcomingTexts = collectUniqueTexts(upcomingSteps);
    if (upcomingTexts.length > 0) {
      return {
        texts: upcomingTexts,
        label: `Próximos passos de ${currentTopic.titlePt}`,
      };
    }
  }

  const nextTopic = topics.find(
    (t) => !completedSet.has(t.id) && t.id !== currentTopicId,
  );
  if (nextTopic) {
    const nextTexts = collectUniqueTexts(nextTopic.steps.slice(0, 5));
    return {
      texts: nextTexts,
      label: `Próxima unidade: ${nextTopic.titlePt}`,
    };
  }

  return {
    texts: [],
    label: 'Todas as unidades já foram concluídas.',
  };
}

interface NetworkInfoLike {
  saveData?: boolean;
}

export function schedulePredictivePrefetch(
  texts: string[],
  languageCode: LanguageCode,
  onWarmText?: (text: string, lang: LanguageCode) => Promise<void> | void,
): () => void {
  const nav =
    typeof navigator !== 'undefined'
      ? (navigator as Navigator & { connection?: NetworkInfoLike })
      : undefined;
  if (nav?.connection?.saveData) {
    return () => {};
  }

  const cleanTexts = texts.map((t) => t.trim()).filter(Boolean);
  if (cleanTexts.length === 0) {
    return () => {};
  }

  let cancelled = false;
  let idleHandle: number | null = null;
  let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

  const runPrefetch = async () => {
    for (const text of cleanTexts) {
      if (cancelled) return;
      try {
        await onWarmText?.(text, languageCode);
      } catch {
        // Prefetch é melhor-esforço e nunca deve quebrar o fluxo principal
      }
    }
  };

  const globalObj = globalThis as typeof globalThis & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  if (typeof globalObj.requestIdleCallback === 'function') {
    idleHandle = globalObj.requestIdleCallback(
      () => {
        if (!cancelled) void runPrefetch();
      },
      { timeout: 1500 },
    );
  } else {
    timeoutHandle = setTimeout(() => {
      if (!cancelled) void runPrefetch();
    }, 120);
  }

  return () => {
    cancelled = true;
    if (idleHandle !== null && typeof globalObj.cancelIdleCallback === 'function') {
      globalObj.cancelIdleCallback(idleHandle);
      idleHandle = null;
    }
    if (timeoutHandle !== null) {
      clearTimeout(timeoutHandle);
      timeoutHandle = null;
    }
  };
}
