/**
 * @file src/components/tutor/TutorChatMessages.tsx
 * @description Área de mensagens do Tutor IA com áudio neural, tradução, análise de prosódia, feedback inline e bolha de streaming.
 * @exports TutorChatMessages
 */
import type { RefObject } from 'react';
import { Bot, Languages, Lightbulb } from 'lucide-react';
import type { LanguageCode, TutorMessage } from '../../types/learning';
import { DualAudioButtons } from '../DualAudioButtons';

interface TutorChatMessagesProps {
  messages: TutorMessage[];
  showTranslations: Record<string, boolean>;
  languageCode: LanguageCode;
  isSending: boolean;
  streamingReplyText: string;
  personaName: string;
  usedGeminiSession: boolean;
  chatEndRef: RefObject<HTMLDivElement | null>;
  onToggleTranslation: (messageId: string) => void;
}

export function TutorChatMessages({
  messages,
  showTranslations,
  languageCode,
  isSending,
  streamingReplyText,
  personaName,
  usedGeminiSession,
  chatEndRef,
  onToggleTranslation,
}: TutorChatMessagesProps) {
  return (
    <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F9FC] p-4 dark:bg-slate-950 sm:p-6">
      {messages.map((msg) => {
        const isTutor = msg.sender === 'tutor';
        const showPt = Boolean(showTranslations[msg.id]);

        return (
          <div
            key={msg.id}
            className={`flex flex-col ${isTutor ? 'items-start' : 'items-end'}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-3 shadow-2xs sm:max-w-[78%] ${
                isTutor
                  ? 'border border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                  : 'bg-blue-600 text-white'
              }`}
            >
              <p className="text-sm leading-relaxed font-medium">{msg.textEn}</p>

              {isTutor && (
                <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2 dark:border-slate-800">
                  <DualAudioButtons
                    text={msg.textEn}
                    languageCode={languageCode}
                    showSlow
                    size="xs"
                  />
                  {msg.translationPt && (
                    <button
                      type="button"
                      onClick={() => onToggleTranslation(msg.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
                    >
                      <Languages className="h-3 w-3" />
                      <span>{showPt ? 'Ocultar PT' : 'Traduzir'}</span>
                    </button>
                  )}
                </div>
              )}

              {isTutor && showPt && msg.translationPt && (
                <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {msg.translationPt}
                </p>
              )}
            </div>

            {!isTutor && (msg.feedbackPt || msg.correctedEn || msg.prosody) && (
              <div className="mt-1.5 max-w-[85%] space-y-1.5 rounded-2xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-100">
                {msg.prosody && (
                  <div className="rounded-xl border border-emerald-200/80 bg-white/80 px-2.5 py-1.5 text-[11px] text-slate-800 dark:border-emerald-800 dark:bg-slate-900 dark:text-slate-200">
                    <div className="flex flex-wrap items-center gap-2 font-mono font-bold text-emerald-800 dark:text-emerald-300">
                      <span>
                        🎙️ {msg.prosody.wpm} WPM ({msg.prosody.paceLabel})
                      </span>
                      <span>· Entonação {msg.prosody.intonationScore}%</span>
                      <span>· Fluência {msg.prosody.fluencyScore}%</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                      {msg.prosody.tipPt}
                    </p>
                  </div>
                )}
                {msg.feedbackPt && (
                  <p className="flex items-start gap-1.5">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <span>{msg.feedbackPt}</span>
                  </p>
                )}
                {msg.correctedEn && (
                  <p className="mt-1 font-semibold text-emerald-800 dark:text-emerald-300">
                    Forma mais natural: “{msg.correctedEn}”
                  </p>
                )}
                {Array.isArray(msg.errorTags) &&
                  msg.errorTags.filter((t) => t !== 'unknown').length > 0 && (
                    <div
                      data-testid="tutor-confirmed-error-chips"
                      className="mt-1 flex flex-wrap gap-1"
                    >
                      {msg.errorTags
                        .filter((t) => t !== 'unknown')
                        .map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-amber-300 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200"
                          >
                            #{tag}
                          </span>
                        ))}
                    </div>
                  )}
              </div>
            )}
          </div>
        );
      })}

      {isSending && streamingReplyText && (
        <div
          data-testid="ai-tutor-streaming-bubble"
          className="flex flex-col items-start"
        >
          <div className="max-w-[88%] rounded-2xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-slate-900 shadow-2xs dark:border-blue-800 dark:bg-blue-950/50 dark:text-slate-100 sm:max-w-[78%]">
            <p className="text-sm leading-relaxed font-medium">
              {streamingReplyText}
              <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-blue-600 align-middle dark:bg-blue-400" />
            </p>
          </div>
        </div>
      )}

      {isSending && !streamingReplyText && (
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <Bot className="h-4 w-4 animate-bounce text-blue-600 dark:text-blue-400" />
          <span>
            {personaName} está preparando a resposta
            {usedGeminiSession ? ' via Gemini...' : '...'}
          </span>
        </div>
      )}
      <div ref={chatEndRef} />
    </div>
  );
}
