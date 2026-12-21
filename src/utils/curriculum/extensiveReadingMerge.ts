/**
 * @file src/utils/curriculum/extensiveReadingMerge.ts
 * @description F5 — Funde `extensive_reading` autoral por idioma (`src/data/curriculum/extensiveReading/ext_<lang>.ts`) nas unidades, sem gerar texto; idempotente.
 * @exports mergeExtensiveReading, ExtensiveReadingData
 */
import type { ExtensiveReadingStep, LanguageCode, Topic } from '../../types/learning';
import { shuffleOptionsDeterministic } from '../optionBalancer';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

const STEP_ID_SUFFIX = 'extensive-reading';

/**
 * Insere (ou substitui) um `ExtensiveReadingStep` autoral por unidade.
 * Idempotente: remove passo `extensive_reading` anterior do mesmo `id`.
 * Embaralha alternativas deterministicamente para eliminar viés em `correctIndex === 0` (CUR-NEW-01).
 */
export function mergeExtensiveReading(
  _languageCode: LanguageCode,
  topics: Topic[],
  registry: Record<string, ExtensiveReadingData>,
): Topic[] {
  if (!registry || Object.keys(registry).length === 0) return topics;
  return topics.map((topic) => {
    const data = registry[topic.id];
    if (!data) return topic;
    const stepId = `${topic.id}-${STEP_ID_SUFFIX}`;
    const shuffledQuestions = (data.questions ?? []).map((q, idx) => {
      const sh = shuffleOptionsDeterministic(
        q.options,
        q.correctIndex,
        `${stepId}::q${idx}`,
      );
      return {
        ...q,
        options: sh.options,
        correctIndex: sh.correctIndex,
      };
    });
    const step: ExtensiveReadingStep = {
      ...data,
      questions: shuffledQuestions,
      id: stepId,
      type: 'extensive_reading',
      level: data.level ?? topic.level,
    };
    const without = topic.steps.filter((s) => s.id !== stepId && s.type !== 'extensive_reading');
    return { ...topic, steps: [...without, step] };
  });
}
