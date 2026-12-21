/**
 * @file src/components/exams/ExamSpeakingSection.tsx
 * @description Seção de Entrevista Oral (Speaking) em 3 partes do MockExamHub com gravação Whisper STT, envio ao professor e exibição opcional de métricas de Prosódia (WPM / Ritmo / Fluência).
 * @exports ExamSpeakingSection, ExamSpeakingPartState, ExamProsodyMetrics
 */
import { Activity, Loader2, Mic, Send, Square } from 'lucide-react';
import type { ExamSpeakingTask } from '../../types/exams';
import type { LanguageCode } from '../../types/learning';
import { isRtlLanguage } from '../../utils/platform';
import { toBcp47Lang } from '../../utils/i18n';

export interface ExamSpeakingPartState {
  audioId?: string;
  audioUrl?: string;
  transcript: string;
  durationSec: number;
}

export interface ExamProsodyMetrics {
  wpm: number;
  rhythmLabel: string;
  fluencyScore: number;
  pauseCount?: number;
  feedbackPt?: string;
}

export interface ExamSpeakingSectionProps {
  speakingTask: ExamSpeakingTask;
  languageCode: LanguageCode;
  speakingParts: Record<string, ExamSpeakingPartState>;
  onUpdateTranscript: (partId: string, transcript: string) => void;
  recordingPartId: string | null;
  transcribingPartId: string | null;
  speakingSentParts: Record<string, boolean>;
  realExamMode?: boolean;
  onToggleSpeakRecord: (partId: string, speakSeconds: number) => void | Promise<void>;
  onSubmitSpeaking?: boolean | ((...args: unknown[]) => unknown);
  onSendSpeakingPartToTeacher?: (
    partId: string,
    partLabel: string,
    prompt: string,
  ) => void;
  prosodyAnalysis?: Record<string, ExamProsodyMetrics> | ExamProsodyMetrics | null;
}

export function ExamSpeakingSection({
  speakingTask,
  languageCode,
  speakingParts,
  onUpdateTranscript,
  recordingPartId,
  transcribingPartId,
  speakingSentParts,
  realExamMode = false,
  onToggleSpeakRecord,
  onSubmitSpeaking,
  onSendSpeakingPartToTeacher,
  prosodyAnalysis,
}: ExamSpeakingSectionProps) {
  const isGlobalProsody = (
    p: Record<string, ExamProsodyMetrics> | ExamProsodyMetrics | null | undefined,
  ): p is ExamProsodyMetrics =>
    Boolean(p && typeof (p as ExamProsodyMetrics).wpm === 'number');

  const globalProsody = isGlobalProsody(prosodyAnalysis) ? prosodyAnalysis : null;
  const perPartProsody =
    prosodyAnalysis && !isGlobalProsody(prosodyAnalysis) ? prosodyAnalysis : null;

  return (
    <div
      data-testid="exam-speaking-section"
      className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900"
    >
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900 uppercase dark:bg-emerald-950/60 dark:text-emerald-200">
          <Mic className="h-3 w-3" />
          {speakingTask.title}
        </span>
        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
          {speakingTask.instructionsPt}
        </p>
      </div>

      {globalProsody && (
        <div
          data-testid="speaking-prosody-summary"
          className="flex flex-wrap items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/30"
        >
          <span className="inline-flex items-center gap-1 font-bold text-emerald-900 dark:text-emerald-200">
            <Activity className="h-3.5 w-3.5" />
            Prosódia:
          </span>
          <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
            {globalProsody.wpm} WPM
          </span>
          <span className="rounded-full bg-white px-2 py-0.5 font-semibold text-emerald-800 dark:bg-slate-800 dark:text-emerald-200">
            Ritmo: {globalProsody.rhythmLabel}
          </span>
          <span className="rounded-full bg-white px-2 py-0.5 font-semibold text-blue-800 dark:bg-slate-800 dark:text-blue-200">
            Fluência: {globalProsody.fluencyScore}%
          </span>
          {globalProsody.feedbackPt && (
            <span className="text-slate-600 dark:text-slate-300">
              {globalProsody.feedbackPt}
            </span>
          )}
        </div>
      )}

      {speakingTask.parts.map((part) => {
        const st = speakingParts[part.id];
        const isRec = recordingPartId === part.id;
        const isTranscribing = transcribingPartId === part.id;
        const isSent = Boolean(speakingSentParts[part.id]);
        const partProsody = perPartProsody?.[part.id];

        return (
          <div
            key={part.id}
            className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800 dark:bg-blue-950/60 dark:text-blue-200">
                {part.partLabel}
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Prep: {part.prepSeconds}s · Fala: {part.speakSeconds}s
              </span>
            </div>

            <p
              dir={isRtlLanguage(languageCode) ? 'rtl' : 'ltr'}
              lang={toBcp47Lang(languageCode)}
              className="font-display text-sm font-bold text-slate-900 dark:text-slate-100"
            >
              {part.prompt}
            </p>

            {!realExamMode && (
              <ul className="flex flex-wrap gap-1.5">
                {part.bulletPoints.map((bp, bi) => (
                  <li
                    key={bi}
                    className="rounded-lg bg-white px-2.5 py-1 text-[11px] text-slate-600 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700"
                  >
                    • {bp}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void onToggleSpeakRecord(part.id, part.speakSeconds)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white cursor-pointer ${
                  isRec
                    ? 'animate-pulse bg-rose-600'
                    : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {isRec ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-white" />
                    <span>Parar Gravação</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-3.5 w-3.5" />
                    <span>Gravar Resposta (Whisper STT)</span>
                  </>
                )}
              </button>

              {st?.audioId && Boolean(onSubmitSpeaking) && onSendSpeakingPartToTeacher && (
                <button
                  type="button"
                  disabled={isSent}
                  onClick={() =>
                    onSendSpeakingPartToTeacher(part.id, part.partLabel, part.prompt)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold cursor-pointer ${
                    isSent
                      ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                      : 'border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-200'
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {isSent ? 'Enviado ao Professor ✓' : 'Enviar ao Professor'}
                  </span>
                </button>
              )}
            </div>

            {isTranscribing && (
              <p className="flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Transcrevendo sua fala via Whisper...</span>
              </p>
            )}

            {st?.audioUrl && (
              <audio controls src={st.audioUrl} className="h-8 w-full max-w-sm" />
            )}

            {partProsody && (
              <div
                data-testid={`speaking-prosody-part-${part.id}`}
                className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-[11px] dark:border-emerald-900/50 dark:bg-emerald-950/30"
              >
                <Activity className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-300" />
                <span className="font-mono font-bold text-slate-800 dark:text-slate-100">
                  {partProsody.wpm} WPM
                </span>
                <span className="text-emerald-800 dark:text-emerald-200">
                  Ritmo: <strong>{partProsody.rhythmLabel}</strong>
                </span>
                <span className="text-blue-800 dark:text-blue-200">
                  Fluência: <strong>{partProsody.fluencyScore}%</strong>
                </span>
                {typeof partProsody.pauseCount === 'number' && (
                  <span className="text-slate-600 dark:text-slate-300">
                    Pausas: {partProsody.pauseCount}
                  </span>
                )}
              </div>
            )}

            <textarea
              rows={2}
              value={st?.transcript ?? ''}
              onChange={(e) => onUpdateTranscript(part.id, e.target.value)}
              placeholder="Transcrição automática Whisper (ou digite sua resposta oral para testar a rubrica IA)..."
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        );
      })}
    </div>
  );
}
