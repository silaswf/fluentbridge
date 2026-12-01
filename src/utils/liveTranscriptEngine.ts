/**
 * @file src/utils/liveTranscriptEngine.ts
 * @description Gerador determinístico de ata pós-aula a partir de linhas de transcrição ao vivo, com extração de vocabulário e erros recorrentes.
 * @exports PostClassMinutesResult, buildPostClassMinutes
 */
import type { LanguageCode } from '../types/learning';

export interface PostClassMinutesResult {
  summaryPt: string;
  newVocabulary: Array<{ word: string; contextLine: string }>;
  recurringErrors: string[];
  formattedMarkdown: string;
}

const TRANSCRIPT_STOPWORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'have', 'was', 'are', 'you', 'your',
  'que', 'para', 'com', 'uma', 'por', 'mais', 'como', 'mas', 'não', 'nao', 'sim', 'ok',
  'teacher', 'professor', 'student', 'aluno', 'aluna', 'hello', 'thanks', 'obrigado',
  'los', 'las', 'una', 'les', 'des', 'der', 'die', 'das', 'gli',
]);

const ERROR_MARKERS = [
  'correction:',
  'correção:',
  'correcao:',
  'instead of',
  'em vez de',
  'avoid saying',
  'evite dizer',
  'errado:',
  'mistake:',
  'erro:',
  'grammar:',
  'pronunciation:',
];

export function buildPostClassMinutes(
  transcriptLines: string[],
  languageCode: LanguageCode,
  sessionTitle: string
): PostClassMinutesResult {
  const cleanLines = transcriptLines
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const newVocabulary: Array<{ word: string; contextLine: string }> = [];
  const seenWords = new Set<string>();
  const recurringErrors: string[] = [];
  const seenErrors = new Set<string>();

  for (const line of cleanLines) {
    const lowerLine = line.toLowerCase();

    // Detecção de erros/correções recorrentes
    if (ERROR_MARKERS.some((marker) => lowerLine.includes(marker)) || /\*[^*]+\*/.test(line)) {
      const normalizedErr = line.replace(/^\[[^\]]+\]\s*/, '').trim();
      if (!seenErrors.has(normalizedErr.toLowerCase())) {
        seenErrors.add(normalizedErr.toLowerCase());
        recurringErrors.push(normalizedErr);
      }
    }

    // Prioriza termos destacados entre aspas ou após "vocab:" / "word:"
    const quotedMatches = line.match(/["“']([^"”']{3,40})["”']/g) ?? [];
    for (const match of quotedMatches) {
      const term = match.replace(/["“”']/g, '').trim();
      const key = term.toLowerCase();
      if (term && !TRANSCRIPT_STOPWORDS.has(key) && !seenWords.has(key)) {
        seenWords.add(key);
        newVocabulary.push({ word: term, contextLine: line });
      }
    }

    // Extrai palavras relevantes de conteúdo se ainda houver espaço
    const stripped = line
      .replace(/^\[[^\]]+\]\s*/, '')
      .replace(/^(teacher|professor|student|aluno|aluna)\s*:\s*/i, '')
      .replace(/[.,!?;:"'()[\]{}]/g, ' ');
    for (const token of stripped.split(/\s+/).filter(Boolean)) {
      const key = token.toLowerCase();
      const isCjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(token);
      if (!isCjk && token.length < 6) continue;
      if (TRANSCRIPT_STOPWORDS.has(key)) continue;
      if (seenWords.has(key)) continue;
      seenWords.add(key);
      newVocabulary.push({ word: token, contextLine: line });
      if (newVocabulary.length >= 12) break;
    }
  }

  const title = sessionTitle.trim() || 'Aula ao Vivo';
  const summaryPt =
    cleanLines.length === 0
      ? `Ata da sessão "${title}" (${languageCode.toUpperCase()}): nenhuma fala registrada na transcrição.`
      : `Ata da sessão "${title}" (${languageCode.toUpperCase()}): ${cleanLines.length} turno(s) analisado(s), ${newVocabulary.length} item(ns) de vocabulário destacado(s) e ${recurringErrors.length} ponto(s) de correção identificado(s).`;

  const vocabSection =
    newVocabulary.length > 0
      ? newVocabulary
          .map((item) => `- **${item.word}** — _${item.contextLine}_`)
          .join('\n')
      : '- Nenhum vocabulário novo destacado.';

  const errorsSection =
    recurringErrors.length > 0
      ? recurringErrors.map((err) => `- ${err}`).join('\n')
      : '- Nenhum erro recorrente registrado.';

  const formattedMarkdown = [
    `# Ata da Aula: ${title}`,
    `**Idioma:** ${languageCode.toUpperCase()}`,
    '',
    '## Resumo',
    summaryPt,
    '',
    '## Vocabulário Novo',
    vocabSection,
    '',
    '## Erros Recorrentes e Correções',
    errorsSection,
  ].join('\n');

  return {
    summaryPt,
    newVocabulary,
    recurringErrors,
    formattedMarkdown,
  };
}
