/**
 * @file src/components/GradedReadersView.tsx
 * @description Leitores Graduados por nível CEFR e idioma com glossário clicável, áudio integrado e acompanhamento de leitura.
 * @exports GradedReadersView
 */
import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, CheckCircle2, Play, Plus, Square, Volume2, XCircle } from 'lucide-react';
import type { CEFRLevel, LanguageCode } from '../types/learning';
import { getGradedReaderByLanguage } from '../data/gradedReaders';
import { isImmersionLevel } from '../utils/immersion';
import { shuffleOptionsWithAnswer } from '../utils/deterministicShuffle';
import {
  loadJapaneseScriptMode,
  saveJapaneseScriptMode,
  toJapaneseKana,
  type JapaneseScriptMode,
} from '../utils/japaneseKana';
import { prefetchNextSpeechTurn, speakText, speakTextAsync, stopSpeaking } from '../utils/speech';
import {
  buildReaderEvidence,
  type SecondaryEvidenceEvent,
} from '../utils/curriculum/secondaryEvidence';

interface GradedReadersViewProps {
  languageCode: LanguageCode;
  dialectCode: string;
  onAddWordToSrs?: (card: {
    word: string;
    translation: string;
    ipa: string;
    exampleEn: string;
    examplePt: string;
    level?: CEFRLevel;
  }) => void;
  onCompleteChapter?: (chapterId: string, scorePercent: number) => void;
  /** C8.2 (CUR-04) — evidência secundária confirmada do quiz de compreensão (sem XP adicional). */
  onEvidence?: (events: SecondaryEvidenceEvent[]) => void;
}

export function GradedReadersView({
  languageCode,
  dialectCode,
  onAddWordToSrs,
  onCompleteChapter,
  onEvidence,
}: GradedReadersViewProps) {
  const book = useMemo(() => getGradedReaderByLanguage(languageCode), [languageCode]);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [showPt, setShowPt] = useState(true);
  const [savedWords, setSavedWords] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [completedChapters, setCompletedChapters] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem('fb_completed_reader_chapters');
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });
  const [jaScriptMode, setJaScriptMode] = useState<JapaneseScriptMode>(() =>
    loadJapaneseScriptMode(),
  );

  useEffect(() => {
    setChapterIdx(0);
    setActiveSentenceIdx(null);
    setIsPlayingAll(false);
    setQuizAnswers({});
    stopSpeaking();
  }, [languageCode]);

  const chapter = book?.chapters[chapterIdx] ?? book?.chapters[0];
  const chapterInImmersion = chapter
    ? isImmersionLevel(chapter.level, languageCode)
    : false;

  useEffect(() => {
    setShowPt(!chapterInImmersion);
    setQuizAnswers({});
  }, [chapter?.id, chapterInImmersion]);

  const balancedQuestions = useMemo(
    () =>
      (chapter?.questions ?? []).map((q, qIdx) => {
        const shuffled = shuffleOptionsWithAnswer(
          q.options,
          q.correctIndex,
          `reader:${chapter?.id ?? 'ch'}:${qIdx}`,
        );
        return {
          ...q,
          options: shuffled.options,
          correctIndex: shuffled.correctIndex,
        };
      }),
    [chapter?.id, chapter?.questions],
  );

  if (!book || !chapter) return null;

  const markChapterCompleted = (scorePercent: number) => {
    if (!completedChapters.has(chapter.id)) {
      const next = new Set(completedChapters).add(chapter.id);
      setCompletedChapters(next);
      try {
        localStorage.setItem(
          'fb_completed_reader_chapters',
          JSON.stringify(Array.from(next)),
        );
      } catch {
        // ignore storage quota errors
      }
      onCompleteChapter?.(chapter.id, scorePercent);
    }
  };

  const playChapterContinuously = async () => {
    if (isPlayingAll) {
      stopSpeaking();
      setIsPlayingAll(false);
      setActiveSentenceIdx(null);
      return;
    }
    setIsPlayingAll(true);
    for (let i = 0; i < chapter.sentences.length; i++) {
      setActiveSentenceIdx(i);
      const nextSentence = chapter.sentences[i + 1];
      if (nextSentence) {
        prefetchNextSpeechTurn(nextSentence.target, { langCode: dialectCode, rate: 0.95 });
      }
      await speakTextAsync(chapter.sentences[i].target, { langCode: dialectCode, rate: 0.95 });
    }
    setIsPlayingAll(false);
    setActiveSentenceIdx(null);
  };

  return (
    <div data-testid="graded-readers-view" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
        <div>
          <h3 className="flex items-center gap-1.5 font-display text-base font-extrabold text-emerald-950">
            <BookOpen className="h-4.5 w-4.5 text-emerald-700" />
            <span>{book.seriesTitle}</span>
          </h3>
          <p className="text-xs text-emerald-800">{book.subtitlePt}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {languageCode === 'ja' && (
            <button
              type="button"
              onClick={() => {
                const next: JapaneseScriptMode =
                  jaScriptMode === 'standard' ? 'kana' : 'standard';
                setJaScriptMode(next);
                saveJapaneseScriptMode(next);
              }}
              className="rounded-xl border border-violet-300 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-violet-800 cursor-pointer"
            >
              {jaScriptMode === 'kana' ? 'あいう Kana' : '漢字 Padrão'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowPt((p) => !p)}
            className="rounded-xl border border-emerald-300 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-emerald-800 cursor-pointer"
          >
            {showPt ? 'Ocultar PT' : 'Mostrar PT'}
          </button>
          <button
            type="button"
            onClick={() => void playChapterContinuously()}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer ${
              isPlayingAll ? 'bg-rose-600' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {isPlayingAll ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlayingAll ? 'Parar narração' : 'Ouvir capítulo'}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {book.chapters.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              stopSpeaking();
              setIsPlayingAll(false);
              setActiveSentenceIdx(null);
              setChapterIdx(idx);
            }}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              chapterIdx === idx
                ? 'border-emerald-500 bg-emerald-600 text-white'
                : 'border-slate-200 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Cap. {ch.chapterNumber} · {ch.level}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-xs">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
          Capítulo {chapter.chapterNumber} · {chapter.level}
        </span>
        <h4 className="mt-2 font-display text-xl font-extrabold text-slate-900">
          {chapter.titleTarget}
        </h4>
        <p className="text-xs font-semibold text-slate-500">{chapter.titlePt}</p>

        <div className="mt-4 space-y-2.5">
          {chapter.sentences.map((s, sIdx) => {
            const isActive = activeSentenceIdx === sIdx;
            return (
              <div
                key={sIdx}
                onClick={() => {
                  setActiveSentenceIdx(sIdx);
                  void speakText(s.target, { langCode: dialectCode, rate: 0.95 });
                }}
                className={`rounded-2xl border p-3.5 transition cursor-pointer ${
                  isActive
                    ? 'border-emerald-400 bg-emerald-50/70'
                    : 'border-slate-200/80 bg-slate-50/50 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold leading-relaxed text-slate-900">
                    {languageCode === 'ja' && jaScriptMode === 'kana'
                      ? toJapaneseKana(s.target)
                      : s.target}
                  </p>
                  <Volume2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                </div>
                {showPt && (
                  <p className="mt-1 text-xs text-slate-600">{s.pt}</p>
                )}
              </div>
            );
          })}
        </div>

        {chapter.glossary.length > 0 && (
          <div className="mt-5 border-t border-slate-200 pt-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Vocabulário do Capítulo (clique para enviar ao SM-2)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {chapter.glossary.map((g) => {
                const saved = savedWords.includes(g.word);
                return (
                  <button
                    key={g.word}
                    type="button"
                    onClick={() => {
                      if (!saved) {
                        setSavedWords((prev) => [...prev, g.word]);
                        const ex =
                          chapter.sentences.find((s) =>
                            s.target.toLowerCase().includes(g.word.toLowerCase()),
                          ) ?? chapter.sentences[0];
                        onAddWordToSrs?.({
                          word: g.word,
                          translation: g.translation,
                          ipa: g.ipa,
                          exampleEn: ex?.target ?? g.word,
                          examplePt: ex?.pt ?? g.translation,
                          level: chapter.level,
                        });
                      }
                      void speakText(g.word, { langCode: dialectCode, rate: 0.9 });
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      saved
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-300'
                    }`}
                  >
                    {saved ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Plus className="h-3.5 w-3.5 text-emerald-600" />}
                    <span>{g.word}</span>
                    <span className="font-normal text-slate-500">({g.translation})</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {balancedQuestions.length > 0 ? (
          <div
            data-testid="graded-reader-quiz"
            className="mt-5 space-y-4 border-t border-slate-200 pt-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {chapterInImmersion
                  ? `Comprehension Check (${chapter.level})`
                  : 'Compreensão do Capítulo'}
              </p>
              {completedChapters.has(chapter.id) && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Concluído</span>
                </span>
              )}
            </div>

            {balancedQuestions.map((q, qIdx) => {
              const picked = quizAnswers[qIdx];
              const answered = typeof picked === 'number';
              return (
                <div
                  key={`${chapter.id}-q-${qIdx}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                >
                  <p className="text-xs font-bold text-slate-900">
                    {qIdx + 1}. {q.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isCorrect = optIdx === q.correctIndex;
                      const isPicked = picked === optIdx;
                      let cls =
                        'border-slate-200 bg-white dark:bg-slate-900 text-slate-800 hover:border-emerald-300';
                      if (answered) {
                        if (isCorrect) {
                          cls = 'border-emerald-400 bg-emerald-50 text-emerald-900';
                        } else if (isPicked) {
                          cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else {
                          cls = 'border-slate-200 bg-white dark:bg-slate-900 text-slate-400';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            const nextAnswers = { ...quizAnswers, [qIdx]: optIdx };
                            setQuizAnswers(nextAnswers);
                            if (
                              Object.keys(nextAnswers).length ===
                              balancedQuestions.length
                            ) {
                              const rightCount = balancedQuestions.filter(
                                (item, idx) =>
                                  nextAnswers[idx] === item.correctIndex,
                              ).length;
                              const pct = Math.round(
                                (rightCount / balancedQuestions.length) * 100,
                              );
                              if (onEvidence) {
                                onEvidence(
                                  buildReaderEvidence({
                                    languageCode,
                                    chapter,
                                    questions: balancedQuestions,
                                    answers: nextAnswers,
                                  }),
                                );
                              }
                              markChapterCompleted(pct);
                            }
                          }}
                          className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${cls}`}
                        >
                          <span>{opt}</span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          )}
                          {answered && isPicked && !isCorrect && (
                            <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className="text-[11px] text-slate-600">{q.explanation}</p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 flex justify-end border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => markChapterCompleted(100)}
              disabled={completedChapters.has(chapter.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {completedChapters.has(chapter.id)
                  ? 'Capítulo concluído'
                  : 'Marcar capítulo como lido'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
