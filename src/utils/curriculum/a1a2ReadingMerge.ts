/**
 * @file src/utils/curriculum/a1a2ReadingMerge.ts
 * @description F5 §10.5 — Mesclagem idempotente das passagens autorais de leitura A1 (40–70w) e A2 (70–120w) no step `reading` de cada unidade, com balanceamento de opções e glossário sincronizado.
 * @exports A1A2ReadingPassage, mergeA1A2Reading
 */
import type { LessonStep, Topic } from '../../types/learning';
import { balanceMultipleChoiceStep } from '../optionBalancer';

export interface A1A2ReadingPassage {
  text: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function syncReadingGlossary(
  topic: Topic,
  existingGlossary: Array<{ word: string; translation: string; ipa?: string }> | undefined,
  passageText: string,
): Array<{ word: string; translation: string; ipa?: string }> {
  const lowerText = passageText.toLowerCase();
  const matched: Array<{ word: string; translation: string; ipa?: string }> = [];
  const seen = new Set<string>();

  for (const g of existingGlossary ?? []) {
    if (g.word && lowerText.includes(g.word.toLowerCase()) && !seen.has(g.word.toLowerCase())) {
      seen.add(g.word.toLowerCase());
      matched.push(g);
    }
  }

  // Se menos de 3 termos do glossário original ocorrem na nova passagem, complementa com cards da unidade presentes no texto.
  if (matched.length < 3) {
    const vocabStep = topic.steps.find((s) => s.type === 'vocab_intro');
    if (vocabStep && vocabStep.type === 'vocab_intro') {
      for (const card of vocabStep.cards) {
        if (matched.length >= 4) break;
        const key = card.word.toLowerCase();
        if (card.word && lowerText.includes(key) && !seen.has(key)) {
          seen.add(key);
          matched.push({
            word: card.word,
            translation: card.translation,
            ipa: card.ipa,
          });
        }
      }
    }
  }

  // Garante >= 2 termos reais presentes no texto caso o glossário da unidade use termos distintos da narrativa A1/A2.
  if (matched.length < 2) {
    const isCjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(passageText);
    const tokens = isCjk
      ? (passageText.match(/[\u4e00-\u9fff\u3040-\u309f\u30a0-\u30ff]{2,4}/g) ?? [])
      : passageText
          .replace(/[.,!?;:"'()[\]{}«»„“”]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 3);
    for (const tok of tokens) {
      if (matched.length >= 3) break;
      const key = tok.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        matched.push({ word: tok, translation: tok });
      }
    }
  }

  return matched.length > 0 ? matched : (existingGlossary ?? []);
}

/**
 * Atualiza o primeiro step `reading` de cada tópico A1/A2 presente em `passagesByTopicId`
 * mantendo idempotência, balanceamento de opções e glossário alinhado ao texto.
 */
export function mergeA1A2Reading(
  topics: Topic[],
  passagesByTopicId?: Record<string, A1A2ReadingPassage>,
): Topic[] {
  if (!passagesByTopicId) return topics;
  return topics.map((topic) => {
    if (topic.level !== 'A1' && topic.level !== 'A2') return topic;
    const entry = passagesByTopicId[topic.id];
    if (!entry || !entry.text.trim()) return topic;

    let updated = false;
    const nextSteps = topic.steps.map((step): LessonStep => {
      if (!updated && step.type === 'reading') {
        updated = true;
        const nextStep: Extract<LessonStep, { type: 'reading' }> = {
          ...step,
          text: entry.text,
          question: entry.question,
          options: [...entry.options],
          correctIndex: entry.correctIndex,
          explanation: entry.explanation,
          glossary: syncReadingGlossary(topic, step.glossary, entry.text),
        };
        return balanceMultipleChoiceStep(
          nextStep,
          topic.level,
          topic.languageCode ?? 'en',
        );
      }
      return step;
    });

    return updated ? { ...topic, steps: nextSteps } : topic;
  });
}
