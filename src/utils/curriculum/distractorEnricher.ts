/**
 * @file src/utils/curriculum/distractorEnricher.ts
 * @description Enriquecedor determinístico e seguro de imersão (CUR-NEW-06 / Ciclo 12) que eleva passos objetivos de 2 para 3–4 opções usando alternativas reais do mesmo idioma e nível CEFR, sem padding artificial nem vazamento PT.
 * @exports enrichTopicsMcDistractors
 */
import type { CEFRLevel, LessonStep, Topic } from '../../types/learning';

type McStepType = 'listening' | 'reading' | 'story';

interface PoolEntry {
  topicId: string;
  text: string;
}

function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Eleva passos `listening`, `reading` e `story` com apenas 2 opções para até `targetCount` (3 ou 4)
 * usando respostas reais de outras unidades do MESMO idioma e nível CEFR (preservando `correctIndex`
 * e imersão linguística B2/C1).
 */
export function enrichTopicsMcDistractors(
  topics: Topic[],
  targetCount = 4,
): Topic[] {
  const cappedTarget = Math.min(4, Math.max(3, targetCount));
  const pools = new Map<string, PoolEntry[]>();

  for (const topic of topics) {
    const lang = topic.languageCode ?? 'en';
    const level: CEFRLevel = topic.level;
    for (const step of topic.steps) {
      if (step.type !== 'listening' && step.type !== 'reading' && step.type !== 'story') {
        continue;
      }
      const key = `${lang}:${level}:${step.type}`;
      const list = pools.get(key) ?? [];
      for (const opt of step.options) {
        const trimmed = opt.trim();
        if (trimmed.length >= 2) {
          list.push({ topicId: topic.id, text: trimmed });
        }
      }
      pools.set(key, list);
    }
  }

  return topics.map((topic) => {
    const lang = topic.languageCode ?? 'en';
    const level: CEFRLevel = topic.level;
    let changed = false;

    const nextSteps: LessonStep[] = topic.steps.map((step) => {
      if (step.type !== 'listening' && step.type !== 'reading' && step.type !== 'story') {
        return step;
      }
      if (step.options.length !== 2) return step;

      const correctText = step.options[step.correctIndex] ?? step.options[0];
      const poolKey = `${lang}:${level}:${step.type as McStepType}`;
      const pool = pools.get(poolKey) ?? [];
      if (pool.length === 0) return step;

      const seen = new Set(step.options.map(normalize));
      const extras: string[] = [];
      const start = hashSeed(`${topic.id}:${step.id}`) % pool.length;

      for (let i = 0; i < pool.length && step.options.length + extras.length < cappedTarget; i += 1) {
        const candidate = pool[(start + i) % pool.length];
        if (candidate.topicId === topic.id) continue;
        const norm = normalize(candidate.text);
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        extras.push(candidate.text);
      }

      if (extras.length === 0) return step;

      const merged = [...step.options, ...extras];
      const shift = hashSeed(`${step.id}:rot`) % merged.length;
      const rotated = [
        ...merged.slice(merged.length - shift),
        ...merged.slice(0, merged.length - shift),
      ];
      const nextCorrectIndex = rotated.findIndex(
        (opt) => normalize(opt) === normalize(correctText),
      );
      if (nextCorrectIndex < 0) return step;

      changed = true;
      return {
        ...step,
        options: rotated,
        correctIndex: nextCorrectIndex,
      };
    });

    return changed ? { ...topic, steps: nextSteps } : topic;
  });
}
