/**
 * @file src/components/exams/examHelpers.ts
 * @description Funções utilitárias e tipos compartilhados entre o MockExamHub e suas subviews (estatísticas de redação, limite de áudio e formatação de timer).
 * @exports WritingStats, SpeakingPartState, CATEGORY_OPTIONS, computeWritingStats, getEffectiveAudioPlaysLimit, canPlayListeningAudio, formatExamTimer
 */
import type { ExamPracticeCategory } from '../../types/exams';

export interface WritingStats {
  wordCount: number;
  charCount: number;
  paragraphCount: number;
  progressPercent: number;
  status: 'Abaixo do mínimo' | 'Meta atingida ✓' | 'Extensão avançada ★';
}

export interface SpeakingPartState {
  transcript: string;
  audioId?: string;
  audioBlob?: Blob;
  audioUrl?: string;
  durationSec: number;
}

export const CATEGORY_OPTIONS: Array<{
  id: ExamPracticeCategory;
  label: string;
  short: string;
}> = [
  { id: 'full', label: 'Prova Completa (Todas)', short: 'Completa' },
  { id: 'reading', label: 'Reading (Leitura)', short: 'Reading' },
  { id: 'listening', label: 'Listening (Audição)', short: 'Listening' },
  { id: 'language_use', label: 'Use of Language', short: 'Gramática/Uso' },
  { id: 'writing', label: 'Writing (Redação)', short: 'Writing' },
  { id: 'speaking', label: 'Speaking (Entrevista Oral)', short: 'Speaking' },
];

/**
 * Computes word, character, paragraph counts and target progress for timed writing.
 */
export function computeWritingStats(text: string, minWords: number): WritingStats {
  const trimmed = text.trim();
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
  const charCount = text.length;
  const paragraphCount = trimmed
    ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
    : 0;
  const safeMin = Math.max(1, minWords);
  const progressPercent = Math.min(100, Math.round((wordCount / safeMin) * 100));
  const status: WritingStats['status'] =
    wordCount < safeMin
      ? 'Abaixo do mínimo'
      : wordCount >= Math.round(safeMin * 1.4)
        ? 'Extensão avançada ★'
        : 'Meta atingida ✓';
  return {
    wordCount,
    charCount,
    paragraphCount,
    progressPercent,
    status,
  };
}

/**
 * Returns the effective listening audio play limit (enforces max 2 plays in Real Exam mode).
 */
export function getEffectiveAudioPlaysLimit(
  realExamMode: boolean,
  questionLimit?: number,
): number {
  return realExamMode ? 2 : (questionLimit ?? 2);
}

/**
 * Checks whether a listening question's audio can still be played.
 */
export function canPlayListeningAudio(
  playsUsed: number,
  realExamMode: boolean,
  questionLimit?: number,
): boolean {
  return playsUsed < getEffectiveAudioPlaysLimit(realExamMode, questionLimit);
}

/**
 * Formats seconds as MM:SS for exam timers.
 */
export function formatExamTimer(secs: number): string {
  const mm = Math.floor(secs / 60);
  const ss = secs % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}
