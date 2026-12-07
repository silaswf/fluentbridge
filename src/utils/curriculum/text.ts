/**
 * @file src/utils/curriculum/text.ts
 * @description Utilitários puros de texto para o Ciclo 6: normalização de palavras, contagem de palavras e extração de campos pedagógicos.
 * @exports normalizeWordKey, countWords, extractPedagogicalTexts
 */
import type { LessonStep, Topic } from '../../types/learning';

export function normalizeWordKey(word?: string): string {
  return (word ?? '').trim().toLowerCase();
}

/**
 * Conta palavras por espaço em branco, com equivalência lexical para prosa CJK não-espaçada
 * (mantendo paridade exata com textos CJK já tokenizados por espaço em `ext_ja`/`ext_zh`).
 */
export function countWords(text: string | undefined | null): number {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const cjkMatches = trimmed.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/g);
  if (
    cjkMatches &&
    cjkMatches.length >= 8 &&
    cjkMatches.length / Math.max(1, tokens.length) > 6
  ) {
    return Math.max(tokens.length, Math.round(cjkMatches.length / 2));
  }
  return tokens.length;
}

/**
 * Campos pedagógicos que precisam estar no idioma-alvo em B2/C1 (F6).
 * Mantém a lista centralizada para o auditor e para os testes de imersão.
 */
export function extractPedagogicalTexts(topic: Topic): Array<{ stepId: string; field: string; text: string }> {
  const out: Array<{ stepId: string; field: string; text: string }> = [];
  for (const step of topic.steps) {
    collectStepTexts(step, out);
  }
  return out;
}

function collectStepTexts(
  step: LessonStep,
  out: Array<{ stepId: string; field: string; text: string }>,
): void {
  const push = (field: string, text?: string) => {
    if (text && text.trim()) out.push({ stepId: step.id, field, text });
  };

  switch (step.type) {
    case 'listening':
      push('contextPt', step.contextPt);
      push('question', step.question);
      step.options.forEach((option, idx) => push(`options.${idx}`, option));
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'reading':
      push('question', step.question);
      step.options.forEach((option, idx) => push(`options.${idx}`, option));
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'story':
      push('question', step.question);
      step.options.forEach((option, idx) => push(`options.${idx}`, option));
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'fill_blank':
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'spot_error':
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'word_bank':
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'minimal_pairs':
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'picture_choice':
      push('explanationPt', step.explanationPt);
      push('promptPt', step.promptPt);
      break;
    case 'extensive_reading':
      step.paragraphs.forEach((p, idx) => push(`paragraphs.${idx}`, p));
      step.questions.forEach((q, idx) => {
        push(`questions.${idx}.prompt`, q.prompt);
        q.options.forEach((opt, oi) => push(`questions.${idx}.options.${oi}`, opt));
        push(`questions.${idx}.explanation`, q.explanation);
      });
      step.glossary?.forEach((g, idx) => push(`glossary.${idx}.word`, g.word));
      push('hintTip', step.hintTip);
      break;
    case 'writing_builder':
      push('explanation', step.explanation);
      push('hintTip', step.hintTip);
      break;
    case 'writing_free':
      push('hintTip', step.hintTip);
      break;
    case 'paraphrase':
      push('promptPt', step.promptPt);
      push('sourceSentence', step.sourceSentence);
      push('targetMeaning', step.targetMeaning);
      push('modelAnswer', step.modelAnswer);
      push('hintTip', step.hintTip);
      break;
    case 'tip':
      push('tip.details', step.tip.details);
      push('tip.summary', step.tip.summary);
      break;
    default:
      break;
  }
}
