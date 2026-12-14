/**
 * @file src/components/immersion/MultiAccentDialogueLab.tsx
 * @description Laboratório de diálogos multi-sotaque onde cada falante é reproduzido com seu próprio dialeto via speakText.
 * @exports MultiAccentDialogueLab
 */
import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Globe2, Play, Square, Volume2 } from 'lucide-react';
import { getMultiAccentDialogues } from '../../data/multiAccentDialogues';
import type { LanguageCode } from '../../types/learning';
import { speakText, stopSpeaking } from '../../utils/speech';

interface MultiAccentDialogueLabProps {
  languageCode: LanguageCode;
}

export function MultiAccentDialogueLab({
  languageCode,
}: MultiAccentDialogueLabProps) {
  const dialogues = getMultiAccentDialogues(languageCode);
  const [selectedId, setSelectedId] = useState(dialogues[0]?.id ?? '');
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [showTranslations, setShowTranslations] = useState(true);
  const cancelRef = useRef(false);

  const activeDialogue =
    dialogues.find((d) => d.id === selectedId) ?? dialogues[0];

  useEffect(() => {
    const list = getMultiAccentDialogues(languageCode);
    setSelectedId(list[0]?.id ?? '');
    cancelRef.current = true;
    stopSpeaking();
    setActiveLineIdx(null);
  }, [languageCode]);

  useEffect(() => {
    return () => {
      cancelRef.current = true;
      stopSpeaking();
    };
  }, []);

  if (!activeDialogue) return null;

  const playLine = (idx: number, sequential: boolean) => {
    const line = activeDialogue.lines[idx];
    if (!line) {
      setActiveLineIdx(null);
      return;
    }
    cancelRef.current = false;
    speakText(line.text, {
      langCode: line.dialectCode,
      onStart: () => setActiveLineIdx(idx),
      onEnd: () => {
        if (!sequential || cancelRef.current) {
          setActiveLineIdx(null);
          return;
        }
        if (idx + 1 < activeDialogue.lines.length) {
          playLine(idx + 1, true);
        } else {
          setActiveLineIdx(null);
        }
      },
    });
  };

  return (
    <div
      data-testid="multi-accent-dialogue-lab"
      className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-700">
            <Globe2 className="h-3 w-3" />
            <span>{activeDialogue.level} · Multi-Sotaque</span>
          </span>
          <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
            {activeDialogue.titlePt}
          </h3>
          <p className="text-xs text-slate-500">{activeDialogue.contextPt}</p>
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
              <span>Parar diálogo</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => playLine(0, true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-white" />
              <span>Ouvir diálogo completo</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2.5">
        {activeDialogue.lines.map((line, idx) => {
          const isActive = activeLineIdx === idx;
          return (
            <button
              key={`${line.speaker}-${idx}`}
              type="button"
              onClick={() => playLine(idx, false)}
              className={`w-full rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                isActive
                  ? 'border-indigo-400 bg-indigo-50 ring-2 ring-indigo-100'
                  : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-indigo-800">
                  {line.speaker}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-700 ring-1 ring-slate-200">
                  <Volume2 className="h-3 w-3 text-indigo-600" />
                  <span>{line.accentLabel}</span>
                </span>
              </div>
              <p className="mt-1.5 text-sm font-bold text-slate-900">{line.text}</p>
              {showTranslations && (
                <p className="mt-1 text-xs text-slate-600">{line.translationPt}</p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
