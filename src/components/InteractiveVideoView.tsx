/**
 * @file src/components/InteractiveVideoView.tsx
 * @description Player de vídeos curtos interativos (streaming R2 HTTP 206) com legendas karaoke sincronizadas, salvamento SM-2 e integração com YouTube Study Lab.
 * @exports InteractiveVideoView
 */
import { useEffect, useRef, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  Clapperboard,
  Eye,
  EyeOff,
  Pause,
  Play,
  Repeat,
  Volume2,
  X,
  Youtube,
} from 'lucide-react';
import {
  getInteractiveVideosByLanguage,
  lookupSubtitleWord,
  type InteractiveSubtitleLine,
  type InteractiveVideoClip,
  type VideoWordToken,
} from '../data/interactiveVideos';
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import type { LanguageCode } from '../types/learning';
import { fetchWorkerWithAuth } from '../utils/workerApiClient';
import { YouTubeStudyLab } from './YouTubeStudyLab';
import type { ImmersionCheckpoint } from '../utils/immersionExpander';
import {
  loadJapaneseScriptMode,
  saveJapaneseScriptMode,
  toJapaneseKana,
  type JapaneseScriptMode,
} from '../utils/japaneseKana';
import { isRtlLanguage } from '../utils/platform';
import { speakText, stopSpeaking } from '../utils/speech';

interface InteractiveVideoViewProps {
  languageCode: LanguageCode;
  initialClipId?: string;
  savedWords?: Set<string>;
  onSaveWordToDeck?: (payload: {
    word: string;
    translation: string;
    ipa: string;
    exampleEn: string;
    examplePt: string;
    category: string;
  }) => void;
  onCompleteClip?: (clipId: string, scorePercent: number) => void;
}

export function InteractiveVideoView({
  languageCode,
  initialClipId,
  savedWords = new Set<string>(),
  onSaveWordToDeck,
  onCompleteClip,
}: InteractiveVideoViewProps) {
  const clips = getInteractiveVideosByLanguage(languageCode);
  const [selectedId, setSelectedId] = useState(
    initialClipId || clips[0]?.id || '',
  );
  const activeClip: InteractiveVideoClip | undefined =
    clips.find((c) => c.id === selectedId) ?? clips[0];

  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [karaokeWordIdx, setKaraokeWordIdx] = useState(-1);
  const [videoTabMode, setVideoTabMode] = useState<'curated' | 'youtube'>('curated');
  const [isPlaying, setIsPlaying] = useState(false);
  const [loopLine, setLoopLine] = useState(false);
  const [showPtSubtitle, setShowPtSubtitle] = useState(true);
  const [speed, setSpeed] = useState<0.75 | 1 | 1.15>(1);
  const [inspected, setInspected] = useState<{
    token: VideoWordToken;
    line: InteractiveSubtitleLine;
  } | null>(null);
  const [recentlySaved, setRecentlySaved] = useState<Set<string>>(new Set());
  const [r2VideoMap, setR2VideoMap] = useState<Record<string, string>>({});
  const [uploadMsg, setUploadMsg] = useState('');
  const [jaScriptMode, setJaScriptMode] = useState<JapaneseScriptMode>(() =>
    loadJapaneseScriptMode(),
  );
  const [activeCheckpoint, setActiveCheckpoint] = useState<ImmersionCheckpoint | null>(
    null,
  );
  const [checkpointAnswers, setCheckpointAnswers] = useState<Record<string, number>>(
    {},
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let active = true;
    const loadR2Catalog = async () => {
      try {
        const res = await fetchWorkerWithAuth(`${DEFAULT_BACKEND_API_URL}/api/media/list`);
        if (!res || !res.ok) return;
        const data = (await res.json()) as { ok?: boolean; items?: Array<{ key: string; url: string }> };
        if (!active || !data.ok || !Array.isArray(data.items)) return;
        const mapped: Record<string, string> = {};
        for (const item of data.items) {
          const base = item.key.replace(/^videos\//, '').replace(/\.(mp4|webm)$/i, '');
          if (base) mapped[base] = item.url;
        }
        if (Object.keys(mapped).length > 0) {
          setR2VideoMap((prev) => ({ ...mapped, ...prev }));
        }
      } catch {
        // Offline or worker unavailable — keep local gradient player
      }
    };
    void loadR2Catalog();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed, selectedId, r2VideoMap]);

  const cancelRef = useRef(false);
  const loopRef = useRef(loopLine);
  loopRef.current = loopLine;

  const clipsRef = useRef(clips);
  clipsRef.current = clips;

  useEffect(() => {
    setSelectedId(initialClipId || clipsRef.current[0]?.id || '');
    setCurrentLineIdx(0);
    setIsPlaying(false);
    setInspected(null);
    setActiveCheckpoint(null);
    setCheckpointAnswers({});
    cancelRef.current = true;
    stopSpeaking();
  }, [languageCode, initialClipId]);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
      stopSpeaking();
    };
  }, []);

  const activeLine = activeClip?.lines[currentLineIdx] ?? activeClip?.lines[0];

  useEffect(() => {
    if (!isPlaying || !activeLine) {
      setKaraokeWordIdx(-1);
      return;
    }
    const words = activeLine.textTarget.trim().split(/\s+/).filter(Boolean);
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
  }, [isPlaying, currentLineIdx, speed, activeLine]);

  if (!activeClip) return null;

  const rtl = isRtlLanguage(languageCode);

  const playLineAt = (idx: number, advance: boolean) => {
    const line = activeClip.lines[idx];
    if (!line) {
      setIsPlaying(false);
      return;
    }
    cancelRef.current = false;
    setCurrentLineIdx(idx);
    setIsPlaying(true);

    speakText(line.textTarget, {
      langCode: line.dialectCode,
      voice: line.voice,
      rate: speed,
      onEnd: () => {
        if (cancelRef.current) {
          setIsPlaying(false);
          return;
        }
        if (loopRef.current) {
          playLineAt(idx, advance);
          return;
        }
        const cp = activeClip.checkpoints?.find((c) => c.afterLineIdx === idx);
        if (advance && cp && checkpointAnswers[cp.id] === undefined) {
          setIsPlaying(false);
          setActiveCheckpoint(cp);
          return;
        }
        if (advance && idx + 1 < activeClip.lines.length) {
          playLineAt(idx + 1, true);
        } else {
          setIsPlaying(false);
        }
      },
    });
  };

  const pausePlayback = () => {
    cancelRef.current = true;
    stopSpeaking();
    setIsPlaying(false);
  };

  const handleClickWord = (line: InteractiveSubtitleLine, rawWord: string) => {
    pausePlayback();
    const token = lookupSubtitleWord(line, rawWord);
    setInspected({ token, line });
    speakText(token.surface, { langCode: line.dialectCode, rate: 0.9 });
  };

  const handleSaveInspected = () => {
    if (!inspected || !onSaveWordToDeck) return;
    const wordKey = inspected.token.lemma.toLowerCase();
    onSaveWordToDeck({
      word: inspected.token.lemma,
      translation: inspected.token.translationPt,
      ipa: inspected.token.ipa,
      exampleEn: inspected.line.textTarget,
      examplePt: inspected.line.textPt,
      category: `Vídeo · ${activeClip.categoryPt}`,
    });
    setRecentlySaved((prev) => new Set(prev).add(wordKey));
  };

  const isInspectedSaved = inspected
    ? savedWords.has(inspected.token.lemma.toLowerCase()) ||
      recentlySaved.has(inspected.token.lemma.toLowerCase())
    : false;

  const activeVideoUrl = r2VideoMap[activeClip.id] || activeClip.videoUrl;

  const handleUploadR2Video = async (file: File) => {
    const apiBase = DEFAULT_BACKEND_API_URL.trim().replace(/\/+$/, '');
    if (!apiBase) return;
    setUploadMsg('Enviando MP4 para o Cloudflare R2...');
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('key', `${activeClip.id}-${file.name}`);
      const res = await fetchWorkerWithAuth(`${apiBase}/api/media/upload`, {
        method: 'POST',
        body: form,
      });
      if (!res || !res.ok) {
        setUploadMsg(`Falha no envio (${res?.status ?? 401}).`);
        return;
      }
      const data = (await res.json()) as { ok?: boolean; url?: string };
      if (data.ok && data.url) {
        setR2VideoMap((prev) => ({ ...prev, [activeClip.id]: data.url! }));
        setUploadMsg('Vídeo hospedado no Cloudflare R2!');
      }
    } catch {
      setUploadMsg('Erro de rede ao enviar vídeo.');
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switch: Curated Clips vs YouTube Study Lab */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          data-testid="tab-curated-videos"
          onClick={() => setVideoTabMode('curated')}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            videoTabMode === 'curated'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'border border-slate-200 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Clapperboard className="h-4 w-4" />
          <span>Vídeos Curados</span>
        </button>
        <button
          type="button"
          data-testid="tab-youtube-study"
          onClick={() => {
            pausePlayback();
            setVideoTabMode('youtube');
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            videoTabMode === 'youtube'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'border border-slate-200 bg-white dark:bg-slate-900 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <Youtube className="h-4 w-4" />
          <span>Estudar com YouTube</span>
        </button>
      </div>

      {videoTabMode === 'youtube' ? (
        <YouTubeStudyLab
          languageCode={languageCode}
          savedWords={savedWords}
          onSaveWordToDeck={onSaveWordToDeck}
        />
      ) : (
        <>
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4">
        <div>
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <Clapperboard className="h-4.5 w-4.5 text-indigo-600" />
            <span>Vídeos Curtos com Legendas Duplas Clicáveis</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            Clique em <strong>qualquer palavra da legenda</strong> para ver tradução, IPA, ouvir a pronúncia e salvar direto no seu Deck SM-2.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {([0.75, 1, 1.15] as const).map((r) => (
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

      {/* Clip Selector */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {clips.map((clip) => {
          const active = clip.id === activeClip.id;
          return (
            <button
              key={clip.id}
              type="button"
              onClick={() => {
                pausePlayback();
                setSelectedId(clip.id);
                setCurrentLineIdx(0);
                setInspected(null);
              }}
              className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                active
                  ? 'border-indigo-500 bg-indigo-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white dark:bg-slate-900 text-slate-800 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-bold opacity-85">
                <span>
                  {clip.level} · {clip.categoryPt}
                </span>
                <span className="font-mono">{clip.durationLabel}</span>
              </div>
              <p className="mt-1 font-display text-xs font-extrabold">{clip.titleTarget}</p>
              <p className={`text-[11px] ${active ? 'text-indigo-100' : 'text-slate-500'}`}>
                {clip.titlePt}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive Video Stage */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 shadow-lg">
        <div
          className={`relative flex min-h-[260px] flex-col justify-between bg-gradient-to-br ${activeClip.gradientClass} p-5 text-white sm:p-7`}
        >
          {/* Top Scene Overlay */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold backdrop-blur-xs">
                {activeClip.level} · {activeClip.sceneSettingPt}
              </span>
              <h3 className="mt-1.5 font-display text-lg font-extrabold">
                {activeClip.titleTarget}
              </h3>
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
                  className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-white/25 cursor-pointer"
                >
                  <span>{jaScriptMode === 'kana' ? 'あいう Kana' : '漢字 Padrão'}</span>
                </button>
              )}
              <label className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-white/25 cursor-pointer">
                <span>Subir MP4 (R2)</span>
                <input
                  type="file"
                  accept="video/mp4,video/webm"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleUploadR2Video(f);
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => setShowPtSubtitle((v) => !v)}
                className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-white/25 cursor-pointer"
              >
                {showPtSubtitle ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showPtSubtitle ? 'Legenda Dupla' : 'Só Idioma'}</span>
              </button>
              <button
                type="button"
                onClick={() => setLoopLine((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold cursor-pointer ${
                  loopLine ? 'bg-amber-400 text-slate-950' : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <Repeat className="h-3.5 w-3.5" />
                <span>Loop</span>
              </button>
            </div>
          </div>

          {/* Optional Real MP4/WebM Video Stream from Cloudflare R2 */}
          {activeVideoUrl && (
            <video
              ref={videoRef}
              src={activeVideoUrl}
              controls
              playsInline
              onTimeUpdate={(e) => {
                const vid = e.currentTarget;
                if (!vid.duration || activeClip.lines.length === 0) return;
                const ratio = vid.currentTime / vid.duration;
                const nextIdx = Math.min(
                  activeClip.lines.length - 1,
                  Math.floor(ratio * activeClip.lines.length),
                );
                if (nextIdx !== currentLineIdx) setCurrentLineIdx(nextIdx);
              }}
              className="mt-3 max-h-60 w-full rounded-2xl border border-white/15 bg-black"
            >
              <track
                kind="captions"
                src="data:text/vtt;charset=utf-8,WEBVTT"
                srcLang={languageCode}
                label="Legendas"
              />
            </video>
          )}

          {/* Interactive Dual Subtitle Stage */}
          {activeLine && (
            <div className="my-5 rounded-2xl border border-white/15 bg-slate-950/75 p-4 text-center backdrop-blur-md">
              <p className="mb-1.5 text-[11px] font-bold tracking-wider text-sky-300 uppercase">
                {activeLine.speaker} {isPlaying ? '· Falando...' : '· Toque em uma palavra'}
              </p>

              <div
                dir={rtl ? 'rtl' : 'ltr'}
                className="flex flex-wrap items-center justify-center gap-1.5 text-base font-extrabold leading-relaxed sm:text-lg"
              >
                {activeLine.textTarget.split(/\s+/).map((word, wIdx) => {
                  const isKaraokeActive = isPlaying && wIdx === karaokeWordIdx;
                  const isKaraokePast =
                    isPlaying && karaokeWordIdx >= 0 && wIdx < karaokeWordIdx;
                  return (
                    <button
                      key={`${activeLine.id}-${wIdx}`}
                      type="button"
                      data-testid="subtitle-word-btn"
                      data-karaoke-active={isKaraokeActive ? 'true' : undefined}
                      onClick={() => handleClickWord(activeLine, word)}
                      className={`rounded-lg px-1.5 py-0.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer ${
                        isKaraokeActive
                          ? 'scale-105 bg-amber-400 text-slate-950 shadow-xs'
                          : isKaraokePast
                            ? 'text-sky-200 hover:bg-amber-300 hover:text-slate-950'
                            : 'text-white hover:bg-amber-300 hover:text-slate-950'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>

              {showPtSubtitle && (
                <p className="mt-2 text-xs font-medium text-slate-300">
                  {activeLine.textPt}
                </p>
              )}
              {uploadMsg && (
                <p className="mt-2 text-[11px] font-bold text-emerald-300">
                  {uploadMsg}
                </p>
              )}
            </div>
          )}

          {/* Controls & Segment Timeline */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => (isPlaying ? pausePlayback() : playLineAt(currentLineIdx, true))}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-blue-500 cursor-pointer"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-white" />}
              <span>{isPlaying ? 'Pausar Cena' : 'Reproduzir Cena'}</span>
            </button>

            <div className="flex flex-1 items-center gap-1.5">
              {activeClip.lines.map((ln, idx) => (
                <button
                  key={ln.id}
                  type="button"
                  onClick={() => playLineAt(idx, true)}
                  title={`Fala ${idx + 1}: ${ln.speaker}`}
                  aria-label={`Ir para fala ${idx + 1}: ${ln.speaker}`}
                  className="flex min-h-6 flex-1 items-center py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded cursor-pointer"
                >
                  <span
                    className={`block h-2.5 w-full rounded-full transition ${
                      idx === currentLineIdx
                        ? 'bg-amber-400'
                        : idx < currentLineIdx
                          ? 'bg-blue-400/70'
                          : 'bg-white/20 hover:bg-white/35'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] font-bold text-slate-300">
              {currentLineIdx + 1}/{activeClip.lines.length}
            </span>
          </div>
        </div>

        {/* Word Inspector Popover */}
        {inspected && (
          <div
            data-testid="video-word-popover"
            className="animate-fade-up border-t border-slate-700 bg-slate-900 p-4 text-white sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-extrabold text-amber-300">
                    {inspected.token.lemma}
                  </span>
                  <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-sky-300">
                    {inspected.token.ipa}
                  </span>
                  <span className="rounded-full bg-indigo-500/30 px-2 py-0.5 text-[10px] font-bold text-indigo-200">
                    {inspected.token.partOfSpeech}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-white">
                  {inspected.token.translationPt}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  {inspected.token.notePt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    speakText(inspected.token.surface, {
                      langCode: inspected.line.dialectCode,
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
                    data-testid="video-save-sm2-btn"
                    disabled={isInspectedSaved}
                    onClick={handleSaveInspected}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      isInspectedSaved
                        ? 'bg-emerald-600/30 text-emerald-300 ring-1 ring-emerald-500/40 cursor-default'
                        : 'bg-emerald-600 text-white hover:bg-emerald-500'
                    }`}
                  >
                    {isInspectedSaved ? (
                      <>
                        <BookmarkCheck className="h-3.5 w-3.5" />
                        <span>No seu Deck SM-2</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="h-3.5 w-3.5" />
                        <span>+ Salvar no Deck SM-2</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setInspected(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                  aria-label="Fechar tradução"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* In-Video Mid-Clip Comprehension Checkpoint */}
      {activeCheckpoint && (
        <div
          data-testid="video-mid-checkpoint"
          className="animate-fade-up rounded-2xl border-2 border-indigo-400 bg-indigo-50 p-4 space-y-3"
        >
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
            Checagem no Vídeo (Fala #{activeCheckpoint.afterLineIdx + 1})
          </p>
          <p className="text-sm font-bold text-slate-900">{activeCheckpoint.question}</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {activeCheckpoint.options.map((opt, oIdx) => {
              const ans = checkpointAnswers[activeCheckpoint.id];
              const answered = ans !== undefined;
              const isCorrect = answered && oIdx === activeCheckpoint.correctIndex;
              const isWrong = answered && ans === oIdx && !isCorrect;
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => {
                    const updated = { ...checkpointAnswers, [activeCheckpoint.id]: oIdx };
                    setCheckpointAnswers(updated);
                    const totalCps = activeClip.checkpoints?.length ?? 1;
                    if (Object.keys(updated).length >= totalCps) {
                      const hits = (activeClip.checkpoints ?? []).filter(
                        (c) => updated[c.id] === c.correctIndex,
                      ).length;
                      onCompleteClip?.(
                        activeClip.id,
                        Math.round((hits / totalCps) * 100),
                      );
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-indigo-900">
                {activeCheckpoint.explanationPt}
              </p>
              {activeCheckpoint.afterLineIdx + 1 < activeClip.lines.length && (
                <button
                  type="button"
                  onClick={() => {
                    const nextIdx = activeCheckpoint.afterLineIdx + 1;
                    setActiveCheckpoint(null);
                    playLineAt(nextIdx, true);
                  }}
                  className="rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
                >
                  Continuar vídeo →
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Full Interactive Script Below */}
      <div className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-5 space-y-2.5">
        <p className="text-xs font-bold text-slate-500 uppercase">
          Roteiro Interativo Completo (clique na fala para ouvir ou em qualquer palavra)
        </p>
        {activeClip.lines.map((ln, idx) => {
          const isCurrent = idx === currentLineIdx;
          return (
            <div
              key={ln.id}
              className={`rounded-2xl border p-3 transition ${
                isCurrent
                  ? 'border-indigo-400 bg-indigo-50/70'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-indigo-700">{ln.speaker}</span>
                <button
                  type="button"
                  onClick={() => playLineAt(idx, false)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-900 px-2 py-1 text-[10px] font-bold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 cursor-pointer"
                >
                  <Play className="h-3 w-3 text-indigo-600" />
                  <span>Ouvir fala</span>
                </button>
              </div>
              <div
                dir={rtl ? 'rtl' : 'ltr'}
                className="mt-1 flex flex-wrap gap-1 text-sm font-bold text-slate-900"
              >
                {(languageCode === 'ja' && jaScriptMode === 'kana'
                  ? toJapaneseKana(ln.textTarget)
                  : ln.textTarget
                )
                  .split(/\s+/)
                  .map((w, wi) => (
                  <button
                    key={wi}
                    type="button"
                    onClick={() => handleClickWord(ln, w)}
                    className="rounded px-0.5 hover:bg-amber-200 hover:text-slate-950 cursor-pointer"
                  >
                    {w}
                  </button>
                ))}
              </div>
              {showPtSubtitle && (
                <p className="mt-0.5 text-xs text-slate-600">{ln.textPt}</p>
              )}
            </div>
          );
        })}
      </div>
        </>
      )}
    </div>
  );
}
