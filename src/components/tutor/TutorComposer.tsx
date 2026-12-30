/**
 * @file src/components/tutor/TutorComposer.tsx
 * @description Rodapé compositor do Tutor IA com sugestões clicáveis, ditado por voz e envio de mensagens.
 * @exports TutorComposer
 */
import { Mic, MicOff, Send, Sparkles } from 'lucide-react';
import { isSpeechRecognitionSupported } from '../../utils/speech';

interface TutorComposerProps {
  suggestions: string[];
  showSuggestions: boolean;
  voiceStatus: string;
  voiceError: string;
  isListeningVoice: boolean;
  input: string;
  isSending: boolean;
  onToggleSuggestions: () => void;
  onSelectSuggestion: (suggestion: string) => void;
  onToggleVoiceInput: () => void;
  onChangeInput: (value: string) => void;
  onSubmit: () => void;
}

export function TutorComposer({
  suggestions,
  showSuggestions,
  voiceStatus,
  voiceError,
  isListeningVoice,
  input,
  isSending,
  onToggleSuggestions,
  onSelectSuggestion,
  onToggleVoiceInput,
  onChangeInput,
  onSubmit,
}: TutorComposerProps) {
  return (
    <footer className="border-t border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900 sm:p-4">
      {suggestions.length > 0 && (
        <div className="mb-3">
          <button
            type="button"
            onClick={onToggleSuggestions}
            className="mb-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 cursor-pointer"
          >
            <Sparkles className="h-3 w-3 text-amber-500" />
            <span>
              {showSuggestions
                ? 'Sugestões de resposta (clique para enviar):'
                : 'Mostrar sugestões de resposta'}
            </span>
          </button>
          {showSuggestions && (
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectSuggestion(sug)}
                  className="rounded-xl border border-blue-200 bg-blue-50/70 px-3 py-1.5 text-left text-xs font-medium text-blue-900 transition hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60 cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {voiceStatus && (
        <p className="mb-2 text-xs font-semibold text-blue-700 dark:text-blue-300">
          {voiceStatus}
        </p>
      )}
      {voiceError && (
        <p className="mb-2 text-xs font-medium text-amber-800 dark:text-amber-300">
          {voiceError}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex items-center gap-2"
      >
        {isSpeechRecognitionSupported() && (
          <button
            type="button"
            onClick={onToggleVoiceInput}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition cursor-pointer ${
              isListeningVoice
                ? 'animate-pulse border-rose-500 bg-rose-500 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
            title={isListeningVoice ? 'Parar ditado por voz' : 'Falar no microfone'}
            aria-label={isListeningVoice ? 'Parar ditado por voz' : 'Falar no microfone no idioma da lição'}
          >
            {isListeningVoice ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
        )}

        <input
          value={input}
          onChange={(e) => onChangeInput(e.target.value)}
          placeholder="Escreva ou dite sua resposta no idioma da lição..."
          className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-blue-900"
        />

        <button
          type="submit"
          disabled={!input.trim() || isSending}
          className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-blue-600 px-4 text-xs font-bold text-white shadow-2xs transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Enviar</span>
        </button>
      </form>
    </footer>
  );
}
