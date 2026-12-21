/**
 * @file src/components/ScriptStrokeTrainer.tsx
 * @description Treinador de Alfabetos e Traços (Hiragana, Katakana, Cirílico, Árabe RTL, Hebraico Alefbet RTL, Hanzi e caracteres especiais).
 * @exports ScriptStrokeTrainer
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, PenTool, RotateCcw, Sparkles } from 'lucide-react';
import {
  ARABIC_ALPHABET,
  CHINESE_HANZI,
  HEBREW_ALEFBET,
  HEBREW_NIQQUD,
  JAPANESE_HIRAGANA,
  JAPANESE_KANJI,
  JAPANESE_KATAKANA,
  MANDARIN_TONES,
  NORDIC_SPECIAL_LETTERS,
  RUSSIAN_CYRILLIC,
  TURKISH_SPECIAL_LETTERS,
  type ScriptCharacterItem,
} from '../data/scriptTrainerData';
import {
  buildPreA1FoundationDrills,
  getPreA1FoundationMeta,
} from '../data/curriculum/preA1Foundations';
import type { LanguageCode } from '../types/learning';
import { DualAudioButtons } from './DualAudioButtons';

export type HebrewScriptTab = 'alefbet' | 'niqqud';

export interface ResolvedScriptDataset {
  supported: boolean;
  items: ScriptCharacterItem[];
  title: string;
  audioLang: LanguageCode;
  isRtl: boolean;
}

export function resolveScriptDataset(
  languageCode: LanguageCode,
  jaSet: 'hiragana' | 'katakana' | 'kanji' = 'hiragana',
  heSet: HebrewScriptTab = 'alefbet',
): ResolvedScriptDataset {
  if (languageCode === 'ja') {
    const items =
      jaSet === 'hiragana'
        ? JAPANESE_HIRAGANA
        : jaSet === 'katakana'
          ? JAPANESE_KATAKANA
          : JAPANESE_KANJI;
    return {
      supported: true,
      items,
      title: `Hiragana (${JAPANESE_HIRAGANA.length}) / Katakana (${JAPANESE_KATAKANA.length}) / Kanji (${JAPANESE_KANJI.length})`,
      audioLang: 'ja',
      isRtl: false,
    };
  }
  if (languageCode === 'zh') {
    return {
      supported: true,
      items: CHINESE_HANZI,
      title: `Hanzi (${CHINESE_HANZI.length}) & 4 Tons`,
      audioLang: 'zh',
      isRtl: false,
    };
  }
  if (languageCode === 'ru') {
    return {
      supported: true,
      items: RUSSIAN_CYRILLIC,
      title: `Alfabeto Cirílico Completo (${RUSSIAN_CYRILLIC.length} letras)`,
      audioLang: 'ru',
      isRtl: false,
    };
  }
  if (languageCode === 'ar') {
    return {
      supported: true,
      items: ARABIC_ALPHABET,
      title: `Alfabeto Árabe Completo (${ARABIC_ALPHABET.length} letras · RTL)`,
      audioLang: 'ar',
      isRtl: true,
    };
  }
  if (languageCode === 'he') {
    const items = heSet === 'niqqud' ? HEBREW_NIQQUD : HEBREW_ALEFBET;
    return {
      supported: true,
      items,
      title: `Alefbet Hebraico (${HEBREW_ALEFBET.length}) & Niqqud (${HEBREW_NIQQUD.length}) · RTL`,
      audioLang: 'he',
      isRtl: true,
    };
  }
  if (languageCode === 'tr') {
    return {
      supported: true,
      items: TURKISH_SPECIAL_LETTERS,
      title: `Caracteres Especiais do Turco (${TURKISH_SPECIAL_LETTERS.length})`,
      audioLang: 'tr',
      isRtl: false,
    };
  }
  if (languageCode === 'nb' || languageCode === 'da' || languageCode === 'sv') {
    return {
      supported: true,
      items: NORDIC_SPECIAL_LETTERS,
      title: `Letras Nórdicas Especiais (${NORDIC_SPECIAL_LETTERS.length})`,
      audioLang: languageCode,
      isRtl: false,
    };
  }
  return {
    supported: false,
    items: [],
    title: 'Alfabeto Latino Padrão',
    audioLang: languageCode,
    isRtl: false,
  };
}

interface ScriptStrokeTrainerProps {
  languageCode: LanguageCode;
  initialChars?: ScriptCharacterItem[];
  compact?: boolean;
}

export function ScriptStrokeTrainer({
  languageCode,
  initialChars,
  compact = false,
}: ScriptStrokeTrainerProps) {
  const [jaSet, setJaSet] = useState<'hiragana' | 'katakana' | 'kanji'>('hiragana');
  const [preA1Answers, setPreA1Answers] = useState<Record<string, number>>({});
  const preA1Drills = useMemo(
    () => buildPreA1FoundationDrills(languageCode),
    [languageCode],
  );
  const preA1Meta = useMemo(
    () => getPreA1FoundationMeta(languageCode),
    [languageCode],
  );
  const [heSet, setHeSet] = useState<HebrewScriptTab>('alefbet');
  const [showWatermark, setShowWatermark] = useState(true);
  const [strokeCountDrawn, setStrokeCountDrawn] = useState(0);

  const resolvedDataset = useMemo(
    () => resolveScriptDataset(languageCode, jaSet, heSet),
    [languageCode, jaSet, heSet],
  );

  const activeList = useMemo<ScriptCharacterItem[]>(() => {
    if (initialChars && initialChars.length > 0) return initialChars;
    return resolvedDataset.items;
  }, [initialChars, resolvedDataset.items]);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeItem = activeList[selectedIdx % activeList.length] ?? activeList[0];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCountDrawn(0);
  };

  useEffect(() => {
    clearCanvas();
  }, [activeItem?.char, languageCode, jaSet, heSet]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pos = getPointerPos(e);
    ctx.strokeStyle = '#116DFF';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pos = getPointerPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    setStrokeCountDrawn((c) => c + 1);
  };

  const effectiveAudioLang: LanguageCode = resolvedDataset.audioLang;

  if (!initialChars?.length && !resolvedDataset.supported) {
    return (
      <div
        data-testid="script-trainer-latin-info"
        className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 text-sm text-slate-700 dark:text-slate-200"
      >
        <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
          <PenTool className="h-4.5 w-4.5 text-cyan-700 dark:text-cyan-400" />
          <span>Treinador de Escrita &amp; Ordem de Traços</span>
        </div>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
          O idioma selecionado (<strong>{languageCode.toUpperCase()}</strong>) utiliza o alfabeto latino padrão e não requer módulo de traços não-latinos.
          O treinador de escrita dedica-se a Japonês (Hiragana/Katakana/Kanji), Mandarim (Hanzi), Russo (Cirílico), Árabe (RTL), Hebraico (Alefbet/Niqqud RTL), Turco e Nórdicos (NB/DA/SV).
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4" dir={resolvedDataset.isRtl ? 'rtl' : undefined}>
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-200 dark:border-cyan-800 bg-cyan-50/60 dark:bg-cyan-950/30 p-4">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <PenTool className="h-4.5 w-4.5 text-cyan-700 dark:text-cyan-400" />
              <span>
                Treinador de Escrita &amp; Ordem de Traços ({resolvedDataset.title})
              </span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Desenhe sobre a grade guia seguindo a ordem oficial dos traços e ouça a pronúncia nativa.
            </p>
          </div>

          {languageCode === 'ja' && !initialChars && (
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1">
              {(['hiragana', 'katakana', 'kanji'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setJaSet(tab);
                    setSelectedIdx(0);
                  }}
                  className={`rounded-lg px-3 py-1 text-xs font-bold capitalize transition cursor-pointer ${
                    jaSet === tab
                      ? 'bg-cyan-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          {languageCode === 'he' && !initialChars && (
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1">
              {(['alefbet', 'niqqud'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setHeSet(tab);
                    setSelectedIdx(0);
                  }}
                  className={`rounded-lg px-3 py-1 text-xs font-bold capitalize transition cursor-pointer ${
                    heSet === tab
                      ? 'bg-cyan-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab === 'alefbet' ? 'Alefbet' : 'Niqqud'}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Character Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {activeList.map((item, idx) => (
          <button
            key={`${item.char}-${idx}`}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`rounded-xl border px-3 py-1.5 font-display text-sm font-bold transition cursor-pointer ${
              selectedIdx % activeList.length === idx
                ? 'border-blue-500 bg-blue-600 text-white shadow-2xs'
                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            {item.char}{' '}
            <span className="ml-1 font-mono text-[10px] opacity-80">
              {item.reading}
            </span>
          </button>
        ))}
      </div>

      {activeItem && (
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[240px_1fr]">
          {/* Drawing Pad */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-[220px] w-[220px] overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 select-none">
              {/* Grid crosshairs */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-full w-px border-l border-dashed border-slate-300/80" />
              </div>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-px w-full border-t border-dashed border-slate-300/80" />
              </div>

              {showWatermark && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[120px] leading-none font-bold text-slate-300/60">
                  {activeItem.char.split(' ')[0]}
                </div>
              )}

              <canvas
                ref={canvasRef}
                width={220}
                height={220}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative z-10 h-full w-full touch-none cursor-crosshair"
              />
            </div>

            <div className="flex w-full items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() => setShowWatermark((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                {showWatermark ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    <span>Sem guia</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    <span>Com guia</span>
                  </>
                )}
              </button>
              <span className="font-mono text-[11px] font-bold text-slate-500">
                Traços: {strokeCountDrawn}/{activeItem.strokes}
              </span>
              <button
                type="button"
                onClick={clearCanvas}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Limpar</span>
              </button>
            </div>
          </div>

          {/* Stroke Order & Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl font-extrabold text-slate-900">
                    {activeItem.char}
                  </span>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-700">
                    {activeItem.reading}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-semibold text-emerald-700">
                  {activeItem.meaningPt}
                </p>
                {activeItem.direction === 'rtl' && (
                  <span className="mt-1 mr-1 inline-block rounded-lg bg-cyan-100 px-2 py-0.5 text-[11px] font-bold text-cyan-900">
                    ← RTL · Direita para Esquerda
                  </span>
                )}
                {activeItem.cursiveNote && (
                  <p className="mt-1 inline-block rounded-lg bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                    ⚠️ {activeItem.cursiveNote}
                  </p>
                )}
              </div>

              <DualAudioButtons
                text={activeItem.exampleWord.split('(')[0].trim()}
                languageCode={effectiveAudioLang}
                size="xs"
              />
            </div>

            {activeItem.forms && (
              <div className="grid grid-cols-4 gap-2 rounded-xl border border-indigo-200/80 bg-indigo-50/50 p-2.5 text-center" dir="rtl">
                <div>
                  <p className="text-[10px] font-bold text-slate-500">Isolada</p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-slate-900">{activeItem.forms.isolated}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500">Inicial</p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-slate-900">{activeItem.forms.initial}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500">Medial</p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-slate-900">{activeItem.forms.medial}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500">Final</p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-slate-900">{activeItem.forms.final}</p>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
              <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Ordem recomendada dos {activeItem.strokes} traços
              </p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                {activeItem.strokeHints.map((hint, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-1.5">
                    <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-blue-500" />
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-emerald-200/70 bg-emerald-50/50 px-3 py-2 text-xs">
              <span>
                <strong>Exemplo:</strong> {activeItem.exampleWord} —{' '}
                <em>{activeItem.examplePt}</em>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Mandarin 4-Tone Contour Visual Helper */}
      {effectiveAudioLang === 'zh' && !compact && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Guia Visual dos 4 Tons do Mandarim
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {MANDARIN_TONES.map((t) => (
              <div
                key={t.tone}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-700">{t.namePt}</span>
                  <DualAudioButtons
                    text={t.exampleHanzi}
                    languageCode="zh"
                    size="xs"
                  />
                </div>
                <p className="mt-1 font-mono text-lg font-extrabold text-slate-800">
                  {t.contour}{' '}
                  <span className="text-sm font-semibold text-emerald-700">
                    {t.exampleHanzi} ({t.examplePinyin}) = {t.examplePt}
                  </span>
                </p>
                <p className="mt-1 text-[11px] text-slate-600">
                  {t.descriptionPt}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Pre-A1 Foundation Drills (ja, zh, ar, he, ru) */}
      {!compact && preA1Drills.length > 0 && (
        <div
          data-testid="pre-a1-foundation-drills"
          className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 dark:border-indigo-800 dark:bg-indigo-950/30"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-indigo-950 dark:text-indigo-100">
                Quiz Pré-A1 de Escrita &amp; Sons{preA1Meta ? ` · ${preA1Meta.scriptNamePt}` : ''}
              </h3>
              <p className="mt-0.5 text-xs text-indigo-900/80 dark:text-indigo-200/80">
                {preA1Meta?.placementTipPt ?? 'Pratique reconhecimento inicial do sistema de escrita.'}
              </p>
            </div>
            {Object.keys(preA1Answers).length > 0 && (
              <button
                type="button"
                onClick={() => setPreA1Answers({})}
                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-800 hover:bg-indigo-100 cursor-pointer dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Refazer quiz</span>
              </button>
            )}
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
            {preA1Drills.map((drill) => {
              const chosen = preA1Answers[drill.id];
              const answered = chosen !== undefined;
              const isCorrect = chosen === drill.correctIndex;
              return (
                <div
                  key={drill.id}
                  className="flex flex-col justify-between rounded-xl border border-indigo-100 bg-white p-3 text-xs dark:border-indigo-800 dark:bg-slate-900"
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-slate-100">
                      {drill.promptPt}
                    </p>
                    <p className="my-2 text-center font-display text-2xl font-extrabold text-indigo-700 dark:text-indigo-300">
                      {drill.symbol}
                    </p>
                    <div className="space-y-1.5">
                      {drill.options.map((opt, idx) => {
                        const selected = chosen === idx;
                        const btnCls = !answered
                          ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                          : idx === drill.correctIndex
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : selected
                              ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200'
                              : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800/50';
                        return (
                          <button
                            key={opt}
                            type="button"
                            data-testid={`pre-a1-option-${drill.id}-${idx}`}
                            onClick={() =>
                              setPreA1Answers((prev) => ({ ...prev, [drill.id]: idx }))
                            }
                            className={`w-full rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-semibold transition cursor-pointer ${btnCls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  {answered && (
                    <p
                      className={`mt-2 text-[11px] font-semibold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isCorrect ? 'Correto! ' : 'Tente observar: '}
                      {drill.hintPt}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
