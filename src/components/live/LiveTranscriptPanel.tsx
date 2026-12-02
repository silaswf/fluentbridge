/**
 * @file src/components/live/LiveTranscriptPanel.tsx
 * @description Painel de transcrição ao vivo (Web Speech API + entrada manual) com geração de ata pós-aula e tarefa/flashcards em 1 clique.
 * @exports LiveTranscriptPanel
 */
import { useEffect, useRef, useState } from 'react';
import { FileText, Mic, MicOff, Plus, Sparkles } from 'lucide-react';
import {
  buildPostClassMinutes,
  type PostClassMinutesResult,
} from '../../utils/liveTranscriptEngine';
import { buildMicroLessonFromLiveNotes } from '../../utils/microLessonEngine';
import type { LanguageCode, LiveSessionRecord } from '../../types/learning';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

const SPEECH_LOCALE_BY_LANG: Record<LanguageCode, string> = {
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  de: 'de-DE',
  it: 'it-IT',
  ru: 'ru-RU',
  ja: 'ja-JP',
  zh: 'zh-CN',
  ar: 'ar-SA',
  nl: 'nl-NL',
  af: 'af-ZA',
  sv: 'sv-SE',
  tr: 'tr-TR',
  he: 'he-IL',
  nb: 'nb-NO',
  da: 'da-DK',
  pt: 'pt-BR',
};

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

interface LiveTranscriptPanelProps {
  session: LiveSessionRecord;
  isTeacher: boolean;
  onApplyNotes: (notes: string) => void;
  onGeneratePostClassTask: (session: LiveSessionRecord) => void;
}

export function LiveTranscriptPanel({
  session,
  isTeacher,
  onApplyNotes,
  onGeneratePostClassTask,
}: LiveTranscriptPanelProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [manualLine, setManualLine] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [minutesPreview, setMinutesPreview] = useState<PostClassMinutesResult | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const listeningRef = useRef(false);

  const speechSupported = getSpeechRecognitionCtor() !== null;

  useEffect(() => {
    return () => {
      listeningRef.current = false;
      recognitionRef.current?.stop();
    };
  }, []);

  const toggleSpeech = () => {
    if (isListening) {
      listeningRef.current = false;
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;

    const recognition = new Ctor();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = SPEECH_LOCALE_BY_LANG[session.languageCode] ?? 'en-US';

    recognition.onresult = (event) => {
      const nextLines: string[] = [];
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const res = event.results[i];
        if (res?.isFinal && res[0]?.transcript) {
          const text = res[0].transcript.trim();
          if (text) nextLines.push(text);
        }
      }
      if (nextLines.length > 0) {
        setLines((prev) => [...prev, ...nextLines]);
      }
    };

    recognition.onerror = () => {
      listeningRef.current = false;
      setIsListening(false);
    };

    recognition.onend = () => {
      if (listeningRef.current) {
        try {
          recognition.start();
        } catch {
          listeningRef.current = false;
          setIsListening(false);
        }
      }
    };

    recognitionRef.current = recognition;
    listeningRef.current = true;
    setIsListening(true);
    recognition.start();
  };

  const handleAddManualLine = () => {
    const clean = manualLine.trim();
    if (!clean) return;
    setLines((prev) => [...prev, clean]);
    setManualLine('');
  };

  const handleGenerateMinutes = () => {
    const result = buildPostClassMinutes(lines, session.languageCode, session.title);
    setMinutesPreview(result);
    onApplyNotes(result.formattedMarkdown);
  };

  const handleConvertTranscriptToHomework = () => {
    const transcriptText =
      lines.length > 0 ? lines.join('\n') : session.transcriptMinutes ?? '';
    const baseSession: LiveSessionRecord = {
      ...session,
      transcriptMinutes: transcriptText || session.transcriptMinutes,
      notes: minutesPreview?.formattedMarkdown
        ? `${session.notes ? `${session.notes}\n` : ''}${minutesPreview.formattedMarkdown}`
        : session.notes,
    };
    const microLesson = buildMicroLessonFromLiveNotes(baseSession);
    const termsSuffix =
      microLesson.extractedTerms.length > 0
        ? `\nTermos-chave extraídos: ${microLesson.extractedTerms.join(', ')}`
        : '';
    const enrichedNotes = `${baseSession.notes}${termsSuffix}`.trim();
    if (enrichedNotes && enrichedNotes !== session.notes) {
      onApplyNotes(enrichedNotes);
    }
    onGeneratePostClassTask({
      ...baseSession,
      notes: enrichedNotes,
    });
  };

  return (
    <div
      data-testid="live-transcript-panel"
      className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
            <FileText className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Transcrição ao Vivo &amp; Ata Pós-Aula</span>
          </h4>
          <p className="text-[11px] text-slate-600 dark:text-slate-300">
            Capture falas ou adicione linhas manuais (use &quot;correction:&quot; ou aspas para destacar erros/vocabulário).
          </p>
        </div>

        <button
          type="button"
          onClick={toggleSpeech}
          disabled={!speechSupported}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
            isListening
              ? 'bg-rose-600 text-white hover:bg-rose-700'
              : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="h-3.5 w-3.5" />
              <span>Parar Transcrição</span>
            </>
          ) : (
            <>
              <Mic className="h-3.5 w-3.5" />
              <span>{speechSupported ? 'Transcrever Voz' : 'Voz indisponível neste navegador'}</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <input
          type="text"
          value={manualLine}
          onChange={(e) => setManualLine(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAddManualLine();
            }
          }}
          placeholder='Ex: Teacher: correction: say "look forward to" instead of "look forward"'
          className="min-w-[220px] flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <button
          type="button"
          onClick={handleAddManualLine}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Adicionar linha</span>
        </button>
      </div>

      {lines.length > 0 && (
        <div className="max-h-36 space-y-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-700 dark:bg-slate-900">
          {lines.map((line, idx) => (
            <p key={`${idx}-${line.slice(0, 12)}`} className="text-slate-700 dark:text-slate-200">
              <span className="mr-1.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                #{idx + 1}
              </span>
              {line}
            </p>
          ))}
        </div>
      )}

      {minutesPreview && (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs text-indigo-950 dark:border-indigo-800/60 dark:bg-indigo-950/30 dark:text-indigo-100">
          <p className="font-bold">{minutesPreview.summaryPt}</p>
          <p className="mt-1 text-[11px] text-slate-700 dark:text-slate-300">
            Ata aplicada às notas da sessão ({minutesPreview.newVocabulary.length} vocábulo(s),{' '}
            {minutesPreview.recurringErrors.length} correção(ões)).
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          data-testid="live-generate-minutes-btn"
          onClick={handleGenerateMinutes}
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-indigo-950/50 cursor-pointer"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Gerar Ata Pós-Aula</span>
        </button>

        {isTeacher && (
          <>
            <button
              type="button"
              data-testid="transcript-to-homework-btn"
              onClick={handleConvertTranscriptToHomework}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Converter Ata em Micro-Lição / Tarefa</span>
            </button>
            <button
              type="button"
              onClick={() => onGeneratePostClassTask(session)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Gerar Tarefa + Flashcards</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
