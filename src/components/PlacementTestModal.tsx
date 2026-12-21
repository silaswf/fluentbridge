/**
 * @file src/components/PlacementTestModal.tsx
 * @description Modal do Teste de Nivelamento Adaptativo (CAT) de 15 perguntas nos 17 idiomas, diagnosticando o nível CEFR A1–C1.
 * @exports PlacementTestModal
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { getPlacementUiStrings } from '../data/placement/uiStrings';
import { loadPlacementBankByLanguage } from '../data/placement/lazyPlacementLoader';
import type { CEFRLevel, LanguageCode, Topic } from '../types/learning';
import {
  INITIAL_PLACEMENT_LEVEL,
  TOTAL_PLACEMENT_QUESTIONS,
  computeAdaptivePlacementResult,
  computePlacementMasteryPlan,
  getNextAdaptiveLevel,
  pickNextPlacementQuestion,
  type AdaptivePlacementSummary,
  type PlacementAnswerRecord,
  type PlacementQuestion,
} from '../utils/placementEngine';
import { playSound } from '../utils/soundFx';
import { speakTextAsync, stopSpeaking } from '../utils/speech';
import { getLanguageCourseMeta } from '../data/platformDefaults';
import { getPreA1FoundationMeta } from '../data/curriculum/preA1Foundations';
import { getRegionalAccents } from '../data/regionalAccents';
import { recordProductMetric } from '../utils/productAnalytics';

export interface PlacementCompletionDiagnostic {
  summary: AdaptivePlacementSummary;
  missedRecords: PlacementAnswerRecord[];
  /** F10 — só pula unidades de níveis anteriores quando o aluno confirma explicitamente. */
  skipMasteredUnits?: boolean;
  /** ADP-05 — sinaliza que o aluno pulou os itens de listening. */
  skippedListening?: boolean;
  /** ADP-NEW-03 — tópico clicado nas recomendações pós-placement para abrir direto no LessonPlayer. */
  launchTopicId?: string;
}

interface PlacementTestModalProps {
  languageCode?: LanguageCode;
  preferredDialectCode?: string;
  topics?: Topic[];
  onClose: () => void;
  onCompletePlacement: (
    recommendedLevel: CEFRLevel,
    score: number,
    diagnostic?: PlacementCompletionDiagnostic,
  ) => void;
}

/** C8.3 (CUR-06) — passos (1-based) do CAT dedicados a itens de listening quando o áudio está disponível. */
const LISTENING_STEPS = new Set([4, 9, 13]);

export function PlacementTestModal({
  languageCode = 'en',
  preferredDialectCode,
  topics = [],
  onClose,
  onCompletePlacement,
}: PlacementTestModalProps) {
  const [bank, setBank] = useState<PlacementQuestion[]>([]);
  const [bankLoading, setBankLoading] = useState(true);
  const ui = useMemo(
    () => getPlacementUiStrings(languageCode),
    [languageCode],
  );

  const [sessionSeed] = useState(() => Math.floor(Math.random() * 1000));
  const dialectCode = useMemo(() => {
    const meta = getLanguageCourseMeta(languageCode);
    const regional = getRegionalAccents(languageCode);
    if (
      preferredDialectCode &&
      (regional.some((a) => a.code === preferredDialectCode) ||
        meta.dialects.some((d) => d.code === preferredDialectCode))
    ) {
      return preferredDialectCode;
    }
    return meta.dialects[0]?.code ?? languageCode;
  }, [languageCode, preferredDialectCode]);
  const pickStepQuestionFrom = (
    questionBank: PlacementQuestion[],
    level: CEFRLevel,
    answeredIds: Set<string>,
    step: number,
    excludeListening: boolean,
  ): PlacementQuestion | null =>
    pickNextPlacementQuestion(questionBank, level, answeredIds, sessionSeed + step * 7, {
      skill: !excludeListening && LISTENING_STEPS.has(step) ? 'listening' : undefined,
      excludeListening: excludeListening || !LISTENING_STEPS.has(step),
    });
  const pickStepQuestion = (
    level: CEFRLevel,
    answeredIds: Set<string>,
    step: number,
    excludeListening: boolean,
  ): PlacementQuestion | null =>
    pickStepQuestionFrom(bank, level, answeredIds, step, excludeListening);
  const [records, setRecords] = useState<PlacementAnswerRecord[]>([]);
  const [currentLevel, setCurrentLevel] = useState<CEFRLevel>(
    INITIAL_PLACEMENT_LEVEL,
  );
  const [lastTransition, setLastTransition] = useState<'up' | 'down' | null>(
    null,
  );
  const [currentQuestion, setCurrentQuestion] =
    useState<PlacementQuestion | null>(null);

  useEffect(() => {
    let active = true;
    setBankLoading(true);
    loadPlacementBankByLanguage(languageCode)
      .then((loaded) => {
        if (!active) return;
        setBank(loaded);
        setRecords([]);
        setCurrentLevel(INITIAL_PLACEMENT_LEVEL);
        setLastTransition(null);
        setCurrentQuestion(
          pickStepQuestionFrom(loaded, INITIAL_PLACEMENT_LEVEL, new Set(), 1, false),
        );
        setBankLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setBankLoading(false);
      });
    return () => {
      active = false;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [languageCode]);
  const [picked, setPicked] = useState<number | null>(null);
  const [noAudioMode, setNoAudioMode] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioPlays, setAudioPlays] = useState(0);
  const [finished, setFinished] = useState(false);
  const [skipMasteredUnits, setSkipMasteredUnits] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const getFocusables = (container: HTMLElement) =>
      Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

    if (dialogRef.current) {
      getFocusables(dialogRef.current)[0]?.focus();
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = getFocusables(dialogRef.current);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      previousFocusRef.current?.focus();
    };
  }, [onClose]);

  const handleConfirm = () => {
    if (picked === null || !currentQuestion) return;
    const isRight = picked === currentQuestion.correctIndex;
    playSound(isRight ? 'correct' : 'wrong');

    const nextRecords: PlacementAnswerRecord[] = [
      ...records,
      {
        question: currentQuestion,
        selectedIndex: picked,
        isCorrect: isRight,
      },
    ];
    setRecords(nextRecords);
    setPicked(null);

    if (nextRecords.length >= TOTAL_PLACEMENT_QUESTIONS) {
      playSound('levelup');
      setFinished(true);
      return;
    }

    const nextLevel = getNextAdaptiveLevel(currentQuestion.level, isRight);
    setLastTransition(isRight ? 'up' : 'down');
    setCurrentLevel(nextLevel);

    const answeredIds = new Set(nextRecords.map((r) => r.question.id));
    const nextQ = pickStepQuestion(nextLevel, answeredIds, nextRecords.length + 1, noAudioMode);

    if (!nextQ) {
      playSound('levelup');
      setFinished(true);
      return;
    }
    setCurrentQuestion(nextQ);
  };

  const handlePlayAudio = async () => {
    if (!currentQuestion?.audioText || audioPlaying) return;
    setAudioError(false);
    setAudioPlaying(true);
    let started = false;
    try {
      await speakTextAsync(currentQuestion.audioText, {
        langCode: dialectCode,
        rate: 0.95,
        onStart: () => {
          started = true;
        },
      });
      if (started) {
        setAudioPlays((n) => n + 1);
      } else {
        setAudioError(true);
      }
    } catch {
      setAudioError(true);
    } finally {
      setAudioPlaying(false);
    }
  };

  const replaceCurrentWithNonListening = () => {
    if (!currentQuestion) return;
    const answeredIds = new Set(records.map((r) => r.question.id));
    const replacement = pickNextPlacementQuestion(
      bank,
      currentQuestion.level,
      answeredIds,
      sessionSeed + 999,
      { excludeListening: true },
    );
    stopSpeaking();
    setAudioPlaying(false);
    setAudioError(false);
    setAudioPlays(0);
    setPicked(null);
    if (replacement) {
      setCurrentQuestion(replacement);
    } else {
      setFinished(true);
    }
  };

  const handleSkipAudio = () => {
    setNoAudioMode(true);
    replaceCurrentWithNonListening();
  };

  const handleToggleNoAudio = (checked: boolean) => {
    setNoAudioMode(checked);
    if (checked && currentQuestion?.skill === 'listening') {
      replaceCurrentWithNonListening();
    }
  };

  useEffect(() => () => stopSpeaking(), []);

  useEffect(() => {
    setAudioPlaying(false);
    setAudioError(false);
    setAudioPlays(0);
  }, [currentQuestion?.id]);

  const summary = useMemo(
    () => computeAdaptivePlacementResult(records),
    [records],
  );
  const masteryPlan = useMemo(
    () =>
      computePlacementMasteryPlan(
        summary.recommendedLevel,
        summary,
        topics,
        languageCode,
      ),
    [summary, topics, languageCode],
  );

  const stepNumber = records.length + 1;

  return (
    <div
      className="safe-top safe-bottom fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="placement-test-modal-title"
        className="animate-fade-up flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <header className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-700">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span
                id="placement-test-modal-title"
                className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100"
              >
                {ui.title}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
              {ui.adaptiveBadge} ({bank.length})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
            aria-label={ui.closeAria}
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {bankLoading ? (
            <div
              data-testid="placement-bank-loading"
              className="flex flex-col items-center justify-center gap-3 py-12 text-center text-sm font-semibold text-slate-600 dark:text-slate-300"
            >
              <span className="h-7 w-7 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
              <span>Carregando banco adaptativo ({languageCode.toUpperCase()})...</span>
            </div>
          ) : !finished && currentQuestion ? (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>
                    {ui.questionProgress(stepNumber, TOTAL_PLACEMENT_QUESTIONS)}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] text-blue-700">
                    {lastTransition === 'up' && (
                      <TrendingUp className="h-3 w-3 text-emerald-600" />
                    )}
                    {lastTransition === 'down' && (
                      <TrendingDown className="h-3 w-3 text-amber-600" />
                    )}
                    <span>{ui.currentLevelProbe(currentQuestion.level || currentLevel)}</span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        (stepNumber / TOTAL_PLACEMENT_QUESTIONS) * 100,
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  data-testid="placement-no-audio-toggle"
                  checked={noAudioMode}
                  onChange={(e) => handleToggleNoAudio(e.target.checked)}
                  className="h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-600"
                />
                <span>{ui.noAudioToggle}</span>
              </label>

              <h2 className="font-display text-lg font-bold text-slate-900">
                {currentQuestion.prompt}
              </h2>

              {currentQuestion.skill === 'listening' && currentQuestion.audioText && (
                <div
                  data-testid="placement-listen-card"
                  className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-800 dark:bg-indigo-950/40"
                >
                  <p className="text-xs font-semibold text-indigo-900 dark:text-indigo-100">
                    {ui.listenHint}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      data-testid="placement-listen-play"
                      onClick={handlePlayAudio}
                      disabled={audioPlaying}
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>
                        {ui.listenBtn}
                        {audioPlays > 0 ? ` (${audioPlays})` : ''}
                      </span>
                    </button>
                    <button
                      type="button"
                      data-testid="placement-listen-skip"
                      onClick={handleSkipAudio}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      <VolumeX className="h-4 w-4" />
                      <span>{ui.skipAudioBtn}</span>
                    </button>
                  </div>
                  {audioError && (
                    <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-300">
                      {ui.audioUnavailableLabel}
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, oIdx) => {
                  const active = picked === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setPicked(oIdx)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left text-sm font-medium transition cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-100'
                          : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
                      }`}
                    >
                      <span>{opt}</span>
                      {active && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={picked === null}
                onClick={handleConfirm}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer"
              >
                <span>
                  {stepNumber === TOTAL_PLACEMENT_QUESTIONS
                    ? ui.finishTestBtn
                    : ui.nextQuestionBtn}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-5 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <Award className="h-9 w-9" />
              </div>

              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  {ui.completedBadge}
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
                  {ui.recommendedHeading(summary.recommendedLevel)}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {ui.summarySubtitle(
                    summary.correctCount,
                    summary.totalQuestions,
                    summary.abilityScore,
                  )}
                </p>
                {summary.recommendedLevel === 'A1' && getPreA1FoundationMeta(languageCode) && (
                  <p
                    data-testid="placement-pre-a1-tip"
                    className="mx-auto mt-2 max-w-md rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-950 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-100"
                  >
                    {getPreA1FoundationMeta(languageCode)?.placementTipPt}
                  </p>
                )}
                {noAudioMode && (
                  <p
                    data-testid="placement-no-listening-badge"
                    className="mx-auto mt-2 inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
                  >
                    <VolumeX className="h-3.5 w-3.5" />
                    Estimativa sem compreensão auditiva (áudio pulado)
                  </p>
                )}
              </div>

              <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs">
                {summary.breakdownByLevel.map((b) => (
                  <div
                    key={b.level}
                    className={`rounded-xl border p-2 ${
                      b.level === summary.recommendedLevel
                        ? 'border-blue-400 bg-blue-50 text-blue-900 font-extrabold'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    <p className="text-[11px] font-bold">{b.level}</p>
                    <p className="mt-0.5 text-xs">
                      {b.correct}/{b.answered}
                    </p>
                  </div>
                ))}
              </div>

              <div className="inline-flex items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50/70 px-5 py-3 font-mono text-sm font-extrabold text-blue-700">
                <Zap className="h-4 w-4" />
                <span>{ui.xpEarnedText}</span>
              </div>

              <div className="space-y-2 text-left">
                <p className="text-xs font-bold text-slate-500 uppercase">
                  {ui.breakdownTitle}
                </p>
                <div className="max-h-48 space-y-2 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                  {records.map((rec, qIdx) => (
                    <div
                      key={`${rec.question.id}-${qIdx}`}
                      className="flex items-start gap-2 text-xs"
                    >
                      <span
                        className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          rec.isCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        #{qIdx + 1} · {rec.question.level}{' '}
                        {rec.isCorrect ? '✓' : '✗'}
                      </span>
                      <span className="text-slate-700">
                        {rec.question.topicNote}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {masteryPlan.skippableTopicIds.length > 0 && (
                <label
                  data-testid="placement-skip-mastered-card"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-left text-xs text-emerald-950 cursor-pointer dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100"
                >
                  <input
                    type="checkbox"
                    data-testid="placement-skip-mastered-checkbox"
                    checked={skipMasteredUnits}
                    onChange={(e) => setSkipMasteredUnits(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-emerald-400 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>
                    <strong className="block font-bold">
                      Pular {masteryPlan.skippableTopicIds.length} unidades já dominadas ({masteryPlan.skippableLevels.join(', ')})
                    </strong>
                    <span className="mt-0.5 block text-[11px] leading-relaxed text-emerald-800 dark:text-emerald-200">
                      Opcional: marca esses módulos como concluídos sem conceder XP retroativo. Certificados desses níveis continuam exigindo aprovação no checkpoint final.
                    </span>
                  </span>
                </label>
              )}

              {topics.length > 0 && (
                <div className="space-y-1.5 text-left">
                  <p className="text-[11px] font-bold text-slate-500 uppercase">
                    Unidades recomendadas ({summary.recommendedLevel})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {topics
                      .filter(
                        (t) =>
                          (t.languageCode ?? languageCode) === languageCode &&
                          t.level === summary.recommendedLevel,
                      )
                      .slice(0, 3)
                      .map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            recordProductMetric({
                              type: 'placement_completed',
                              skippedListening: noAudioMode,
                            });
                            onCompletePlacement(
                              summary.recommendedLevel,
                              summary.correctCount,
                              {
                                summary,
                                missedRecords: records.filter((r) => !r.isCorrect),
                                skipMasteredUnits,
                                skippedListening: noAudioMode,
                                launchTopicId: t.id,
                              },
                            );
                          }}
                          className="rounded-xl border border-blue-200 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-800 hover:bg-blue-100 cursor-pointer"
                        >
                          {t.titlePt} →
                        </button>
                      ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  recordProductMetric({
                    type: 'placement_completed',
                    skippedListening: noAudioMode,
                  });
                  onCompletePlacement(
                    summary.recommendedLevel,
                    summary.correctCount,
                    {
                      summary,
                      missedRecords: records.filter((r) => !r.isCorrect),
                      skipMasteredUnits,
                      skippedListening: noAudioMode,
                    },
                  );
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-blue-700 cursor-pointer"
              >
                <span>{ui.applyResultBtn(summary.recommendedLevel)}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
