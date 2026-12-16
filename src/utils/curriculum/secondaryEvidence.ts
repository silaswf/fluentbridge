/**
 * @file src/utils/curriculum/secondaryEvidence.ts
 * @description C8.2 (CUR-04) — Evidência adaptativa conservadora dos módulos secundários (simulados, Leitores Graduados e Podcasts): builders puros de eventos confirmados por correção determinística (MCQ/checkpoint), classificador heurístico de `ErrorTag` e aplicador idempotente que alimenta o `mistakeBank` (somente erros, com clipping LGPD) e o `masteryByConcept` (deltas pequenos ±0.03, sem XP), respeitando a flag `secondaryMasteryFeed` como rollback que desacopla novas escritas sem apagar histórico.
 * @exports SecondaryEvidenceEvent, SecondaryModule, buildExamEvidence, buildReaderEvidence, buildPodcastEvidence, classifySecondaryErrorTag, applySecondaryEvidence, SECONDARY_MASTERY_DELTAS
 */
import type { ErrorTag, LanguageCode, MistakeEntry, SkillType } from '../../types/learning';
import type { MockExam } from '../../types/exams';
import type { GradedChapter, ReaderComprehensionQuestion } from '../../data/gradedReaders';
import type { PodcastEpisode } from '../../data/podcastEpisodes';
import { addConfirmedSecondaryMistake } from '../mistakeBank';
import { applyMasteryDeltas, type LessonAttemptRecord } from './masteryEngine';

export type SecondaryModule = 'exam' | 'reader' | 'podcast';

export interface SecondaryEvidenceEvent {
  module: SecondaryModule;
  languageCode: LanguageCode;
  topicId: string;
  topicTitle: string;
  skill: SkillType | 'grammar' | 'vocab';
  prompt: string;
  studentAnswer: string;
  expectedAnswer: string;
  explanation: string;
  errorTag: ErrorTag;
  conceptKey: string;
  /** Chave de idempotência do evento (tentativa × item). */
  eventKey: string;
  correct: boolean;
}

export const SECONDARY_MASTERY_DELTAS = { correct: 0.03, wrong: -0.03 } as const;

function stripAccents(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/**
 * Classificador grosseiro de `ErrorTag` para erros secundários determinísticos.
 * Compreensão (reading/listening/leitores/podcasts) → `vocabulary`; em
 * `language_use`, tenta regras por palavras-chave da explicação/enunciado e
 * cai para `unknown` quando não há sinais — ao contrário do diagnóstico de IA
 * do Tutor (F8.4), aqui o erro é confirmado pela correção determinística.
 */
export function classifySecondaryErrorTag(input: {
  section?: string;
  prompt: string;
  explanation: string;
}): ErrorTag {
  if (input.section === 'reading' || input.section === 'listening') return 'vocabulary';
  const text = stripAccents(`${input.prompt} ${input.explanation}`.toLowerCase());
  if (/spelling|ortograf|grafia|orthograph|rechtschreib/.test(text)) return 'spelling';
  if (/pronunciation|pronunciacion|pronuncia|prononciation|aussprache/.test(text)) return 'pronunciation';
  if (/preposition|preposicion|preposicao|praposition|preposition/.test(text)) return 'preposition';
  if (/article|artigo|articulo|artikel|l'article/.test(text)) return 'article';
  if (/word order|orden de palabras|ordem das palavras|satzklammer|inversion|inversao/.test(text)) return 'word_order';
  if (/agreement|concordancia|subject-verb/.test(text)) return 'agreement';
  if (/register|registro|registre|formal|informal/.test(text)) return 'register';
  if (/tense|tiempo verbal|tempo verbal|present perfect|past perfect|subjuntiv|subjonctif|konjunktiv|backshift|conditional perfect/.test(text)) return 'tense';
  if (/vocabular|word choice|collocation|colocacion|connector|conector|connecteur|idiom|paraphrase|synonym|lexic/.test(text)) return 'vocabulary';
  return input.section === 'language_use' ? 'unknown' : 'vocabulary';
}

export function buildExamEvidence(input: {
  exam: MockExam;
  topicTitle: string;
  answers: Record<string, number>;
  attemptId: string;
  includeSections: { reading: boolean; listening: boolean; language_use: boolean };
}): SecondaryEvidenceEvent[] {
  const { exam, topicTitle, answers, attemptId, includeSections } = input;
  const events: SecondaryEvidenceEvent[] = [];
  for (const q of exam.questions) {
    if (!includeSections[q.section]) continue;
    const picked = answers[q.id];
    if (typeof picked !== 'number') continue;
    const correct = picked === q.correctIndex;
    events.push({
      module: 'exam',
      languageCode: exam.languageCode,
      topicId: exam.id,
      topicTitle,
      skill: q.section === 'language_use' ? 'grammar' : q.section,
      prompt: q.prompt,
      studentAnswer: q.options[picked] ?? '',
      expectedAnswer: q.options[q.correctIndex] ?? '',
      explanation: q.explanation,
      errorTag: classifySecondaryErrorTag({ section: q.section, prompt: q.prompt, explanation: q.explanation }),
      conceptKey: `exam-${exam.languageCode}-${q.section}`,
      eventKey: `${attemptId}:${q.id}`,
      correct,
    });
  }
  return events;
}

export function buildReaderEvidence(input: {
  languageCode: LanguageCode;
  chapter: GradedChapter;
  questions: ReaderComprehensionQuestion[];
  answers: Record<number, number>;
}): SecondaryEvidenceEvent[] {
  const { languageCode, chapter, questions, answers } = input;
  const events: SecondaryEvidenceEvent[] = [];
  questions.forEach((q, idx) => {
    const picked = answers[idx];
    if (typeof picked !== 'number') return;
    const correct = picked === q.correctIndex;
    events.push({
      module: 'reader',
      languageCode,
      topicId: chapter.id,
      topicTitle: `Leitura Graduada · ${chapter.titlePt}`,
      skill: 'reading',
      prompt: q.prompt,
      studentAnswer: q.options[picked] ?? '',
      expectedAnswer: q.options[q.correctIndex] ?? '',
      explanation: q.explanation,
      errorTag: 'vocabulary',
      conceptKey: `reader-${languageCode}-${chapter.level.toLowerCase()}`,
      eventKey: `${chapter.id}:q${idx}`,
      correct,
    });
  });
  return events;
}

export function buildPodcastEvidence(input: {
  languageCode: LanguageCode;
  episode: PodcastEpisode;
  answers: Record<string, number>;
}): SecondaryEvidenceEvent[] {
  const { languageCode, episode, answers } = input;
  const events: SecondaryEvidenceEvent[] = [];
  for (const cp of episode.checkpoints) {
    const picked = answers[cp.id];
    if (typeof picked !== 'number') continue;
    const correct = picked === cp.correctIndex;
    events.push({
      module: 'podcast',
      languageCode,
      topicId: episode.id,
      topicTitle: `Podcast · ${episode.titlePt}`,
      skill: 'listening',
      prompt: cp.question,
      studentAnswer: cp.options[picked] ?? '',
      expectedAnswer: cp.options[cp.correctIndex] ?? '',
      explanation: cp.explanationPt,
      errorTag: 'vocabulary',
      conceptKey: episode.conceptKey ?? `podcast-${languageCode}-listening`,
      eventKey: `${episode.id}:${cp.id}`,
      correct,
    });
  }
  return events;
}

export interface SecondaryEvidenceState {
  mistakeBank?: MistakeEntry[];
  masteryByConcept?: Record<string, number>;
  lessonAttemptLog?: LessonAttemptRecord[];
}

export interface SecondaryEvidenceResult extends SecondaryEvidenceState {
  appliedEvents: number;
  skippedEvents: number;
}

/**
 * Aplica evidências de forma pura e idempotente (dedupe por `sec:<eventKey>`
 * no `lessonAttemptLog`): erros alimentam o `mistakeBank` via
 * `addConfirmedSecondaryMistake`; acertos/erros ajustam `masteryByConcept` em
 * ±0.03 por item dentro da tentativa, com clamp 0..1. Sem XP e sem
 * `skillScores` — a evidência secundária nunca infla esses canais.
 */
export function applySecondaryEvidence(
  state: SecondaryEvidenceState,
  events: readonly SecondaryEvidenceEvent[],
  options: { enabled: boolean; masteryEnabled: boolean; now?: string },
): SecondaryEvidenceResult {
  if (!options.enabled || events.length === 0) {
    return {
      mistakeBank: state.mistakeBank,
      masteryByConcept: state.masteryByConcept,
      lessonAttemptLog: state.lessonAttemptLog,
      appliedEvents: 0,
      skippedEvents: events.length,
    };
  }
  const log = state.lessonAttemptLog ?? [];
  const seen = new Set(log.map((r) => r.id));
  const at = options.now ?? new Date().toISOString();
  let mistakeBank = state.mistakeBank;
  const deltas: Record<string, number> = {};
  const newRecords: LessonAttemptRecord[] = [];
  let applied = 0;
  let skipped = 0;
  for (const ev of events) {
    const recordId = `sec:${ev.eventKey}`;
    if (seen.has(recordId)) {
      skipped += 1;
      continue;
    }
    seen.add(recordId);
    applied += 1;
    if (!ev.correct) {
      mistakeBank = addConfirmedSecondaryMistake(mistakeBank, {
        languageCode: ev.languageCode,
        topicId: ev.topicId,
        topicTitle: ev.topicTitle,
        skill: ev.skill,
        prompt: ev.prompt,
        studentAnswer: ev.studentAnswer,
        expectedAnswer: ev.expectedAnswer,
        explanation: ev.explanation,
        errorTag: ev.errorTag,
        conceptKey: ev.conceptKey,
        confirmed: true,
      });
    }
    if (options.masteryEnabled && ev.conceptKey) {
      deltas[ev.conceptKey] =
        (deltas[ev.conceptKey] ?? 0) +
        (ev.correct ? SECONDARY_MASTERY_DELTAS.correct : SECONDARY_MASTERY_DELTAS.wrong);
    }
    newRecords.push({
      id: recordId,
      lessonId: recordId,
      topicId: ev.topicId,
      languageCode: ev.languageCode,
      at,
      accuracy: ev.correct ? 1 : 0,
      skillDelta: 0,
      correct: ev.correct ? 1 : 0,
      incorrect: ev.correct ? 0 : 1,
      hintsUsed: 0,
      conceptKeys: ev.conceptKey ? [ev.conceptKey] : [],
      failedStepIds: ev.correct ? [] : [ev.eventKey],
      practicedSkills:
        ev.skill === 'reading' || ev.skill === 'listening' || ev.skill === 'speaking' || ev.skill === 'writing'
          ? [ev.skill]
          : undefined,
    });
  }
  return {
    mistakeBank,
    masteryByConcept: options.masteryEnabled
      ? applyMasteryDeltas(state.masteryByConcept ?? {}, deltas)
      : state.masteryByConcept,
    lessonAttemptLog: [...log, ...newRecords].slice(-200),
    appliedEvents: applied,
    skippedEvents: skipped,
  };
}
