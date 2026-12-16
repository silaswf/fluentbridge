/**
 * @file src/components/PodcastImmersionView.tsx
 * @description Player de Podcasts de Imersão por idioma com legendas karaoke sincronizadas, palavras clicáveis para SM-2, áudio neural e checkpoints de compreensão.
 * @exports PodcastImmersionView
 */
import { useEffect, useRef, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Play,
  Square,
  Tv,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  PODCAST_EPISODES,
  type PodcastEpisode,
  type PodcastLine,
} from '../data/podcastEpisodes';
import type { LanguageCode } from '../types/learning';
import type { ImmersionCheckpoint } from '../utils/immersionExpander';
import {
  loadJapaneseScriptMode,
  saveJapaneseScriptMode,
  toJapaneseKana,
  type JapaneseScriptMode,
} from '../utils/japaneseKana';
import { prefetchNextSpeechTurn, speakText, stopSpeaking } from '../utils/speech';
import {
  buildPodcastEvidence,
  type SecondaryEvidenceEvent,
} from '../utils/curriculum/secondaryEvidence';
import { MultiAccentDialogueLab } from './immersion/MultiAccentDialogueLab';

interface PodcastImmersionViewProps {
  languageCode: LanguageCode;
  initialEpisodeId?: string;
  savedWords?: Set<string>;
  onSaveWordToDeck?: (payload: {
    word: string;
    translation: string;
    ipa: string;
    exampleEn: string;
    examplePt: string;
    category: string;
  }) => void;
  onStartShadowingText?: (text: string, dialectCode: string) => void;
  onCompleteEpisode?: (episodeId: string, scorePercent: number) => void;
  /** C8.2 (CUR-04) — evidência secundária confirmada dos checkpoints de áudio (sem XP adicional). */
  onEvidence?: (events: SecondaryEvidenceEvent[]) => void;
}

export function PodcastImmersionView({
  languageCode,
  initialEpisodeId,
  savedWords = new Set<string>(),
  onSaveWordToDeck,
  onCompleteEpisode,
  onEvidence,
}: PodcastImmersionViewProps) {
  const episodes = PODCAST_EPISODES.filter(
    (e) => e.languageCode === languageCode,
  );
  const [selectedId, setSelectedId] = useState(
    initialEpisodeId || episodes[0]?.id || '',
  );
  const activeEp: PodcastEpisode | undefined =
    episodes.find((e) => e.id === selectedId) ?? episodes[0];

  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [karaokeWordIdx, setKaraokeWordIdx] = useState<number>(-1);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.2>(1);
  const [showTranslations, setShowTranslations] = useState(false);
  const [inspectedWord, setInspectedWord] = useState<{
    word: string;
    line: PodcastLine;
  } | null>(null);
  const [recentlySaved, setRecentlySaved] = useState<Set<string>>(new Set());
  const [jaScriptMode, setJaScriptMode] = useState<JapaneseScriptMode>(() =>
    loadJapaneseScriptMode(),
  );
  const [activeCheckpoint, setActiveCheckpoint] = useState<ImmersionCheckpoint | null>(
    null,
  );
  const [checkpointAnswers, setCheckpointAnswers] = useState<Record<string, number>>(
    {},
  );
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [immersionTab, setImmersionTab] = useState<'podcasts' | 'multi-accent'>('podcasts');
  const cancelRef = useRef(false);

  const episodesRef = useRef(episodes);
  episodesRef.current = episodes;

  useEffect(() => {
    setSelectedId(initialEpisodeId || episodesRef.current[0]?.id || '');
    setPickedOpt(null);
    setChecked(false);
    setActiveCheckpoint(null);
    setCheckpointAnswers({});
    setInspectedWord(null);
    cancelRef.current = true;
    stopSpeaking();
    setActiveLineIdx(null);
  }, [languageCode, initialEpisodeId]);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (activeLineIdx === null || !activeEp) {
      setKaraokeWordIdx(-1);
      return;
    }
    const line = activeEp.lines[activeLineIdx];
    if (!line) {
      setKaraokeWordIdx(-1);
      return;
    }
    const displayText =
      languageCode === 'ja' && jaScriptMode === 'kana'
        ? toJapaneseKana(line.text)
        : line.text;
    const words = displayText.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      setKaraokeWordIdx(-1);
      return;
    }
    setKaraokeWordIdx(0);
    const msPerWord = Math.max(180, Math.round(360 / speed));
    let idx = 0;
    const timer = setInterval(() => {
      idx += 1;
      if (idx >= words.length) {
        clearInterval(timer);
        return;
      }
      setKaraokeWordIdx(idx);
    }, msPerWord);
    return () => clearInterval(timer);
  }, [activeLineIdx, speed, activeEp, languageCode, jaScriptMode]);

  const handleClickPodcastWord = (line: PodcastLine, rawWord: string) => {
    const clean = rawWord
      .normalize('NFKC')
      .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    const target = clean || rawWord;
    cancelRef.current = true;
    stopSpeaking();
    setActiveLineIdx(null);
    setInspectedWord({ word: target, line });
    speakText(target, { langCode: line.dialectCode, rate: 0.9 });
  };

  const handleSavePodcastWord = () => {
    if (!inspectedWord || !onSaveWordToDeck || !activeEp) return;
    const key = inspectedWord.word.toLowerCase();
    onSaveWordToDeck({
      word: inspectedWord.word,
      translation: `Contexto: "${inspectedWord.line.translationPt}"`,
      ipa: 'Pronúncia neural disponível',
      exampleEn: inspectedWord.line.text,
      examplePt: inspectedWord.line.translationPt,
      category: `Podcast · ${activeEp.titlePt}`,
    });
    setRecentlySaved((prev) => new Set(prev).add(key));
  };

  const isPodcastWordSaved = inspectedWord
    ? savedWords.has(inspectedWord.word.toLowerCase()) ||
      recentlySaved.has(inspectedWord.word.toLowerCase())
    : false;

  const playFrom = (idx: number, sequential: boolean) => {
    if (!activeEp) return;
    const line = activeEp.lines[idx];
    if (!line) {
      setActiveLineIdx(null);
      return;
    }
    cancelRef.current = false;
    speakText(line.text, {
      langCode: line.dialectCode,
      voice: line.voice,
      rate: speed,
      onStart: () => {
        setActiveLineIdx(idx);
        // AUD-16: prefetch turn-ahead (1 fala à frente) para reprodução gapless
        if (sequential && idx + 1 < activeEp.lines.length) {
          const nextLine = activeEp.lines[idx + 1];
          if (nextLine) {
            prefetchNextSpeechTurn(nextLine.text, {
              langCode: nextLine.dialectCode,
              voice: nextLine.voice,
              rate: speed,
            });
          }
        }
      },
      onEnd: () => {
        if (!sequential || cancelRef.current) {
          setActiveLineIdx(null);
          return;
        }
        const cp = activeEp.checkpoints.find((c) => c.afterLineIdx === idx);
        if (cp && checkpointAnswers[cp.id] === undefined) {
          setActiveLineIdx(null);
          setActiveCheckpoint(cp);
          return;
        }
        if (idx + 1 < activeEp.lines.length) {
          playFrom(idx + 1, true);
        } else {
          setActiveLineIdx(null);
        }
      },
    });
  };

  if (!activeEp) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          data-testid="immersion-tab-podcasts"
          onClick={() => setImmersionTab('podcasts')}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
            immersionTab === 'podcasts'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'border border-slate-200 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Podcasts &amp; Karaoke
        </button>
        <button
          type="button"
          data-testid="immersion-tab-multi-accent"
          onClick={() => {
            cancelRef.current = true;
            stopSpeaking();
            setActiveLineIdx(null);
            setImmersionTab('multi-accent');
          }}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
            immersionTab === 'multi-accent'
              ? 'bg-indigo-600 text-white shadow-2xs'
              : 'border border-slate-200 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Diálogos Multi-Sotaque
        </button>
      </div>

      {immersionTab === 'multi-accent' ? (
        <MultiAccentDialogueLab languageCode={languageCode} />
      ) : (
        <>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <Headphones className="h-4.5 w-4.5 text-indigo-600" />
            <span>Podcasts Curtos &amp; Imersão Multi-Voz (A1–C1)</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            Episódios curtos de ~2 min com duas vozes neurais sincronizadas, controle de velocidade e compreensão auditiva.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {languageCode === 'ja' && (
            <button
              type="button"
              onClick={() => {
                const next: JapaneseScriptMode =
                  jaScriptMode === 'standard' ? 'kana' : 'standard';
                setJaScriptMode(next);
                saveJapaneseScriptMode(next);
              }}
              className="rounded-lg border border-violet-200 bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-violet-800 cursor-pointer"
            >
              {jaScriptMode === 'kana' ? 'あいう Kana' : '漢字 Padrão'}
            </button>
          )}
          {([0.75, 1, 1.2] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setSpeed(r)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition cursor-pointer ${
                speed === r
                  ? 'bg-indigo-600 text-white'
                  : 'border border-indigo-200 bg-white dark:bg-slate-900 text-indigo-700'
              }`}
            >
              {r}x
            </button>
          ))}
        </div>
      </div>

      {/* Episode Selector */}
      <div className="flex flex-wrap gap-2">
        {episodes.map((ep) => (
          <button
            key={ep.id}
            type="button"
            onClick={() => {
              cancelRef.current = true;
              stopSpeaking();
              setActiveLineIdx(null);
              setSelectedId(ep.id);
              setPickedOpt(null);
              setChecked(false);
            }}
            className={`rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
              activeEp.id === ep.id
                ? 'border-indigo-500 bg-indigo-600 text-white shadow-2xs'
                : 'border-slate-200 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="font-mono text-[10px] font-bold opacity-80">
              {ep.level} · {ep.durationLabel}
            </span>
            <p className="font-bold">{ep.titleTarget}</p>
          </button>
        ))}
      </div>

      {/* Active Episode Player */}
      <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-700">
              {activeEp.level} · {activeEp.titlePt}
            </span>
            <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
              {activeEp.titleTarget}
            </h3>
            <p className="text-xs text-slate-500">{activeEp.themePt}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowTranslations((v) => !v)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {showTranslations ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Ocultar PT</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Mostrar PT</span>
                </>
              )}
            </button>

            {activeLineIdx !== null ? (
              <button
                type="button"
                onClick={() => {
                  cancelRef.current = true;
                  stopSpeaking();
                  setActiveLineIdx(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                <Square className="h-3.5 w-3.5 fill-white" />
                <span>Parar episódio</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => playFrom(0, true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-white" />
                <span>Ouvir episódio completo</span>
              </button>
            )}
          </div>
        </div>

        {/* Synchronized Karaoke Script */}
        <div className="space-y-2.5">
          {activeEp.lines.map((line, idx) => {
            const isActive = activeLineIdx === idx;
            const displayText =
              languageCode === 'ja' && jaScriptMode === 'kana'
                ? toJapaneseKana(line.text)
                : line.text;
            const words = displayText.split(/\s+/).filter(Boolean);
            return (
              <div
                key={idx}
                role="button"
                tabIndex={0}
                onClick={() => playFrom(idx, false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    playFrom(idx, false);
                  }
                }}
                className={`w-full rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-indigo-400 bg-indigo-50 ring-2 ring-indigo-100'
                    : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-indigo-700">
                  <span>{line.speaker}</span>
                  <span className="font-mono text-[10px] text-slate-400">
                    Clique na linha para ouvir · ou na palavra para salvar
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap gap-1 text-sm font-bold text-slate-900">
                  {words.map((word, wIdx) => {
                    const isKaraokeActive = isActive && wIdx === karaokeWordIdx;
                    const isKaraokePast =
                      isActive && karaokeWordIdx >= 0 && wIdx < karaokeWordIdx;
                    return (
                      <button
                        key={`${idx}-${wIdx}`}
                        type="button"
                        data-testid="podcast-word-btn"
                        data-karaoke-active={isKaraokeActive ? 'true' : undefined}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleClickPodcastWord(line, word);
                        }}
                        className={`rounded-md px-1 py-0.5 transition cursor-pointer ${
                          isKaraokeActive
                            ? 'bg-indigo-600 text-white shadow-2xs'
                            : isKaraokePast
                              ? 'text-indigo-700 hover:bg-amber-200 hover:text-slate-900'
                              : 'hover:bg-amber-200 hover:text-slate-900'
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
                {showTranslations && (
                  <p className="mt-1 text-xs text-slate-600">
                    {line.translationPt}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Inline Word Popover for Podcast */}
        {inspectedWord && (
          <div
            data-testid="podcast-word-popover"
            className="animate-fade-up flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-slate-900 p-4 text-white shadow-sm"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-base font-extrabold text-amber-300">
                  {inspectedWord.word}
                </span>
                <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                  {inspectedWord.line.dialectCode}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-200">
                Contexto: {inspectedWord.line.translationPt}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  speakText(inspectedWord.word, {
                    langCode: inspectedWord.line.dialectCode,
                    rate: 0.85,
                  })
                }
                className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700 cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5 text-sky-400" />
                <span>Ouvir</span>
              </button>
              {onSaveWordToDeck && (
                <button
                  type="button"
                  data-testid="podcast-save-sm2-btn"
                  disabled={isPodcastWordSaved}
                  onClick={handleSavePodcastWord}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    isPodcastWordSaved
                      ? 'bg-emerald-600/30 text-emerald-300 ring-1 ring-emerald-500/40 cursor-default'
                      : 'bg-emerald-600 text-white hover:bg-emerald-500'
                  }`}
                >
                  {isPodcastWordSaved ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5" />
                      <span>Salvo no SM-2</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5" />
                      <span>Salvar no SM-2</span>
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setInspectedWord(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Fechar palavra"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Mid-Episode In-Audio Checkpoint (pauses playback until answered) */}
        {activeCheckpoint && (
          <div
            data-testid="podcast-mid-checkpoint"
            className="animate-fade-up rounded-2xl border-2 border-indigo-400 bg-indigo-50 p-4 space-y-3"
          >
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
              Checagem durante o episódio (Fala #{activeCheckpoint.afterLineIdx + 1})
            </p>
            <p className="text-sm font-bold text-slate-900">{activeCheckpoint.question}</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeCheckpoint.options.map((opt, oIdx) => {
                const answered = checkpointAnswers[activeCheckpoint.id];
                const isAnswered = answered !== undefined;
                const isCorrect = isAnswered && oIdx === activeCheckpoint.correctIndex;
                const isWrong = isAnswered && answered === oIdx && !isCorrect;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => {
                      const updated = { ...checkpointAnswers, [activeCheckpoint.id]: oIdx };
                      setCheckpointAnswers(updated);
                      if (Object.keys(updated).length >= activeEp.checkpoints.length) {
                        const hits = activeEp.checkpoints.filter(
                          (c) => updated[c.id] === c.correctIndex,
                        ).length;
                        onCompleteEpisode?.(
                          activeEp.id,
                          Math.round((hits / activeEp.checkpoints.length) * 100),
                        );
                        if (onEvidence) {
                          onEvidence(
                            buildPodcastEvidence({
                              languageCode,
                              episode: activeEp,
                              answers: updated,
                            }),
                          );
                        }
                      }
                    }}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                      isCorrect
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                        : isWrong
                          ? 'border-rose-400 bg-rose-50 text-rose-900'
                          : 'border-slate-200 bg-white dark:bg-slate-900 text-slate-800 hover:border-indigo-300'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {checkpointAnswers[activeCheckpoint.id] !== undefined && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <p className="text-xs font-semibold text-indigo-900">
                  {activeCheckpoint.explanationPt}
                </p>
                {activeCheckpoint.afterLineIdx + 1 < activeEp.lines.length && (
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = activeCheckpoint.afterLineIdx + 1;
                      setActiveCheckpoint(null);
                      playFrom(nextIdx, true);
                    }}
                    className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
                  >
                    Continuar episódio →
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Quick Comprehension Check + Checkpoints Summary */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-slate-900">
              Compreensão do episódio: {activeEp.question}
            </p>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-indigo-800">
              {activeEp.checkpoints.length} checagens no áudio
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {activeEp.options.map((opt, oIdx) => {
              const isSelected = pickedOpt === oIdx;
              const isCorrect = checked && oIdx === activeEp.correctIndex;
              const isWrong = checked && isSelected && oIdx !== activeEp.correctIndex;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => {
                    setPickedOpt(oIdx);
                    setChecked(true);
                  }}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${
                    isCorrect
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                      : isWrong
                        ? 'border-rose-400 bg-rose-50 text-rose-900'
                        : isSelected
                          ? 'border-indigo-400 bg-indigo-50 text-indigo-900'
                          : 'border-slate-200 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{opt}</span>
                  {isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  {isWrong && <XCircle className="h-4 w-4 text-rose-600" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <Tv className="h-4 w-4 shrink-0 text-indigo-600" />
          <span>
            <strong>Imersão em vídeo recomendada:</strong> {activeEp.videoTipPt}
          </span>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
