/**
 * @file src/utils/curriculum/textDepthMerge.ts
 * @description Ciclo 7 (M3) — Merge lazy de profundidade autoral de listening, speaking e writing_free para atender TEXT_PROFILE por CEFR sem alterar perguntas de compreensão nem gerar texto sintético.
 * @exports TextDepthEntry, TextDepthRegistry, mergeTextDepth
 */
import type { LessonStep, Topic } from '../../types/learning';

export interface TextDepthEntry {
  /** Texto autoral completo para o passo `listening` (preserva question/options/correctIndex). */
  listening?: string;
  /** Frase(s) alvo autorais para passo(s) `speaking` fora do perfil. */
  speaking?: string | string[];
  /** Resposta-modelo autoral para o passo `writing_free`. */
  writing?: string;
}

export type TextDepthRegistry = Record<string, TextDepthEntry>;

/**
 * Aplica textos autorais registrados em `registry` aos tópicos correspondentes.
 * Não altera perguntas/alternativas/gabaritos e não gera ou concatena texto.
 */
export function mergeTextDepth(
  topics: Topic[],
  registry: TextDepthRegistry,
): Topic[] {
  if (!registry || Object.keys(registry).length === 0) return topics;

  return topics.map((topic) => {
    const entry = registry[topic.id];
    if (!entry) return topic;

    let speakingIdx = 0;
    const speakingList =
      typeof entry.speaking === 'string'
        ? [entry.speaking]
        : Array.isArray(entry.speaking)
          ? entry.speaking
          : [];

    let changed = false;
    const nextSteps: LessonStep[] = topic.steps.map((step) => {
      if (step.type === 'listening' && entry.listening) {
        changed = true;
        return {
          ...step,
          audioText: entry.listening,
        };
      }
      if (step.type === 'speaking' && speakingList.length > 0) {
        const replacement = speakingList[speakingIdx] ?? speakingList[speakingList.length - 1];
        speakingIdx += 1;
        if (replacement && replacement !== step.targetSentence) {
          changed = true;
          return {
            ...step,
            targetSentence: replacement,
          };
        }
      }
      if (step.type === 'writing_free' && entry.writing) {
        changed = true;
        return {
          ...step,
          modelAnswer: entry.writing,
        };
      }
      return step;
    });

    return changed ? { ...topic, steps: nextSteps } : topic;
  });
}
