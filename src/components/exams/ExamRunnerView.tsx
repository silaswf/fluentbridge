/**
 * @file src/components/exams/ExamRunnerView.tsx
 * @description Interface de execução de simulado ativo com abas de seção (Reading, Listening, Use of Language, Writing cronometrado com Writing Coach IA e Speaking com STT/prosódia).
 * @exports ExamRunnerView
 */
import {
  Award,
  BookOpen,
  FileText,
  Headphones,
  Loader2,
  Mic,
  Send,
  Sparkles,
  Square,
  Timer,
} from 'lucide-react';
import type { ExamTypeMeta, MockExam } from '../../types/exams';
import type { LanguageCourse } from '../../types/learning';
import { analyzeSpeechProsody } from '../../utils/prosodyAnalyzer';
import { isRtlLanguage } from '../../utils/platform';
import { toBcp47Lang } from '../../utils/i18n';
import {
  getExamTextProfile,
  getExamTextProfileHint,
  getExamTextProfileLabel,
} from '../../utils/exams/examTextProfile';
import { loadStoredUiLocale } from '../../utils/i18n';
import {
  evaluateExamWritingWithCoach,
  type WritingCoachResult,
} from '../../utils/writingCoachEngine';
import { DualAudioButtons } from '../DualAudioButtons';
import {
  canPlayListeningAudio,
  computeWritingStats,
  formatExamTimer,
  getEffectiveAudioPlaysLimit,
  type SpeakingPartState,
} from './examHelpers';

interface ExamRunnerViewProps {
  activeCourse: LanguageCourse;
  activeExam: MockExam;
  activeMeta: ExamTypeMeta;
  activeDialect?: string;
  effectiveDialect: string;
  geminiApiKey?: string;
  realExamMode: boolean;
  activeSectionTab: 'reading' | 'listening' | 'language_use' | 'writing' | 'speaking';
  availableTabs: Array<{
    id: 'reading' | 'listening' | 'language_use' | 'writing' | 'speaking';
    label: string;
  }>;
  answers: Record<string, number>;
  audioPlays: Record<string, number>;
  writingResponse: string;
  writingSecondsLeft: number;
  writingCoachResult: WritingCoachResult | null;
  isRunningCoach: boolean;
  speakingParts: Record<string, SpeakingPartState>;
  recordingPartId: string | null;
  transcribingPartId: string | null;
  speakingSentParts: Record<string, boolean>;
  hasSubmitSpeaking: boolean;
  onSelectTab: (
    tab: 'reading' | 'listening' | 'language_use' | 'writing' | 'speaking',
  ) => void;
  onSelectAnswer: (questionId: string, optIdx: number) => void;
  onIncrementAudioPlay: (questionId: string) => void;
  onChangeWritingResponse: (val: string) => void;
  onSetWritingCoachResult: (res: WritingCoachResult | null) => void;
  onSetIsRunningCoach: (val: boolean) => void;
  onToggleSpeakRecord: (partId: string, maxSec: number) => void;
  onSendSpeakingPartToTeacher: (
    partId: string,
    partLabel: string,
    prompt: string,
  ) => void;
  onChangeSpeakingTranscript: (partId: string, transcript: string) => void;
  onFinishExam: () => void;
}

export function ExamRunnerView({
  activeCourse,
  activeExam,
  activeMeta,
  activeDialect,
  effectiveDialect,
  geminiApiKey,
  realExamMode,
  activeSectionTab,
  availableTabs,
  answers,
  audioPlays,
  writingResponse,
  writingSecondsLeft,
  writingCoachResult,
  isRunningCoach,
  speakingParts,
  recordingPartId,
  transcribingPartId,
  speakingSentParts,
  hasSubmitSpeaking,
  onSelectTab,
  onSelectAnswer,
  onIncrementAudioPlay,
  onChangeWritingResponse,
  onSetWritingCoachResult,
  onSetIsRunningCoach,
  onToggleSpeakRecord,
  onSendSpeakingPartToTeacher,
  onChangeSpeakingTranscript,
  onFinishExam,
}: ExamRunnerViewProps) {
  const writingStats = computeWritingStats(
    writingResponse,
    activeExam.writingTask.minWords,
  );

  const visibleQuestions = activeExam.questions.filter(
    (q) => q.section === activeSectionTab,
  );
  const passageProfile = getExamTextProfile(activeExam);
  const uiLocale = loadStoredUiLocale();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2">
        {availableTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            data-testid={`exam-section-tab-${tab.id}`}
            onClick={() => onSelectTab(tab.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              activeSectionTab === tab.id
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {(activeSectionTab === 'reading' ||
        activeSectionTab === 'listening' ||
        activeSectionTab === 'language_use') &&
        visibleQuestions.map((q, idx) => {
          const playsUsed = audioPlays[q.id] ?? 0;
          const playsLimit = getEffectiveAudioPlaysLimit(
            realExamMode,
            q.audioPlaysLimit,
          );
          const canPlay = canPlayListeningAudio(
            playsUsed,
            realExamMode,
            q.audioPlaysLimit,
          );
          return (
            <div
              key={q.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 uppercase">
                  {q.section === 'reading' && (
                    <BookOpen className="h-3 w-3 text-emerald-600" />
                  )}
                  {q.section === 'listening' && (
                    <Headphones className="h-3 w-3 text-blue-600" />
                  )}
                  {q.section === 'language_use' && (
                    <Sparkles className="h-3 w-3 text-violet-600" />
                  )}
                  {q.section === 'language_use' ? 'Use of Language' : q.section} · Q
                  {idx + 1}
                </span>
              </div>

              {q.passageText && (
                <div
                  dir={isRtlLanguage(activeCourse.code) ? 'rtl' : 'ltr'}
            lang={toBcp47Lang(activeCourse.code)}
                  className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800"
                >
                  {q.passageTitle && (
                    <p className="mb-1.5 font-display font-bold text-slate-900">
                      {q.passageTitle}
                    </p>
                  )}
                  <p>{q.passageText}</p>
                  {passageProfile.pending && (
                    <p
                      data-testid="exam-passage-profile-pending"
                      title={getExamTextProfileHint(uiLocale)}
                      className="mt-2 inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:ring-amber-800"
                    >
                      <span className="truncate">{getExamTextProfileLabel(uiLocale)}</span>
                      <span className="font-mono">
                        {passageProfile.totalWords}/{passageProfile.range.min} palavras
                      </span>
                    </p>
                  )}
                </div>
              )}

              {q.audioText && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50/60 p-3.5">
                  <div>
                    <p className="text-xs font-bold text-blue-900">
                      Áudio da Questão (máximo {playsLimit} reproduções como na prova real)
                    </p>
                    <p className="text-[11px] text-blue-700">
                      Reproduções usadas: {playsUsed}/{playsLimit}
                    </p>
                  </div>
                  {canPlay ? (
                    <DualAudioButtons
                      text={q.audioText}
                      languageCode={activeCourse.code}
                      preferredAccent={
                        activeMeta?.id === 'celpip' &&
                        (!activeDialect || activeDialect === 'en-US')
                          ? 'en-CA'
                          : effectiveDialect
                      }
                      size="sm"
                      onPlayStart={() => onIncrementAudioPlay(q.id)}
                    />
                  ) : (
                    <button
                      type="button"
                      disabled
                      data-testid={`audio-limit-disabled-${q.id}`}
                      className="rounded-lg bg-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-500 cursor-not-allowed"
                    >
                      Limite atingido ({playsUsed}/{playsLimit})
                    </button>
                  )}
                </div>
              )}

              <p
                dir={isRtlLanguage(activeCourse.code) ? 'rtl' : 'ltr'}
            lang={toBcp47Lang(activeCourse.code)}
                className="mt-3 font-display text-sm font-bold text-slate-900"
              >
                {q.prompt}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, optIdx)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition cursor-pointer ${
                        selected
                          ? 'border-blue-500 bg-blue-50 text-blue-900 ring-1 ring-blue-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}) {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

      {/* Writing Section */}
      {activeSectionTab === 'writing' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 uppercase">
              <FileText className="h-3 w-3" />
              Writing · Redação Cronometrada
            </span>
            <span
              data-testid="writing-timer-badge"
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 font-mono text-xs font-extrabold ${
                writingSecondsLeft <= 120
                  ? 'bg-rose-100 text-rose-700 animate-pulse'
                  : 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
              }`}
            >
              <Timer className="h-3.5 w-3.5" />
              <span>{formatExamTimer(writingSecondsLeft)}</span>
            </span>
          </div>
          <p
            dir={isRtlLanguage(activeCourse.code) ? 'rtl' : 'ltr'}
            lang={toBcp47Lang(activeCourse.code)}
            className="mt-2 font-display text-sm font-bold text-slate-900"
          >
            {activeExam.writingTask.prompt}
          </p>
          {!realExamMode && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {activeExam.writingTask.rubricCriteria.map((crit, cIdx) => (
                <li
                  key={cIdx}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                >
                  ✓ {crit}
                </li>
              ))}
            </ul>
          )}
          <textarea
            rows={6}
            value={writingResponse}
            onChange={(e) => onChangeWritingResponse(e.target.value)}
            dir={isRtlLanguage(activeCourse.code) ? 'rtl' : 'ltr'}
            lang={toBcp47Lang(activeCourse.code)}
            placeholder={`Escreva pelo menos ${activeExam.writingTask.minWords} palavras em ${activeCourse.namePt}...`}
            className="mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900"
          />
          <div className="mt-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <div className="flex flex-wrap items-center gap-3">
                <span>
                  Palavras: <strong>{writingStats.wordCount}</strong> / mín.{' '}
                  {activeExam.writingTask.minWords}
                </span>
                <span>
                  Caracteres: <strong>{writingStats.charCount}</strong>
                </span>
                <span>
                  Parágrafos: <strong>{writingStats.paragraphCount}</strong>
                </span>
              </div>
              <span
                data-testid="writing-status-badge"
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  writingStats.status === 'Abaixo do mínimo'
                    ? 'bg-amber-100 text-amber-800'
                    : writingStats.status === 'Extensão avançada ★'
                      ? 'bg-indigo-100 text-indigo-800'
                      : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {writingStats.status}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all ${
                  writingStats.progressPercent >= 100
                    ? 'bg-emerald-500'
                    : 'bg-amber-500'
                }`}
                style={{ width: `${writingStats.progressPercent}%` }}
              />
            </div>
          </div>

          {!realExamMode && (
            <div className="mt-4 space-y-3 border-t border-slate-100 pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-600">
                  Writing Coach IA (nota oficial + reescrita C1)
                </span>
                <button
                  type="button"
                  data-testid="run-writing-coach-btn"
                  disabled={isRunningCoach || writingResponse.trim().length < 15}
                  onClick={async () => {
                    onSetIsRunningCoach(true);
                    const coachRes = await evaluateExamWritingWithCoach({
                      languageCode: activeCourse.code,
                      examTitle: activeExam.title,
                      formatLabel: activeMeta?.name ?? activeExam.title,
                      promptText: activeExam.writingTask?.prompt ?? '',
                      studentText: writingResponse,
                      geminiApiKey,
                    });
                    onSetWritingCoachResult(coachRes);
                    onSetIsRunningCoach(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {isRunningCoach ? 'Analisando...' : 'Avaliar com Writing Coach IA'}
                  </span>
                </button>
              </div>
              {writingCoachResult && (
                <div
                  data-testid="writing-coach-result"
                  className="space-y-2 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-xs text-slate-800"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-indigo-950">
                      {writingCoachResult.officialScaleLabel}:{' '}
                      {writingCoachResult.estimatedScoreLabel}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                      {writingCoachResult.usedAi ? 'Gemini IA' : 'Análise Local'}
                    </span>
                  </div>
                  <p className="text-slate-700">{writingCoachResult.overallFeedbackPt}</p>
                  {writingCoachResult.grammarNotes.length > 0 && (
                    <ul className="space-y-1 text-[11px] text-amber-900">
                      {writingCoachResult.grammarNotes.map((g, gi) => (
                        <li key={gi}>
                          • <strong>{g.issue}:</strong> {g.suggestion}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="rounded-xl bg-white p-2.5 text-[11px] text-slate-700 ring-1 ring-indigo-100">
                    <strong className="text-indigo-900">Sugestão de Reescrita C1:</strong>
                    <p className="mt-0.5">{writingCoachResult.c1RewriteExample}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Speaking Interview Section */}
      {activeSectionTab === 'speaking' && activeExam.speakingTask && (
        <div
          data-testid="exam-speaking-section"
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs"
        >
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900 uppercase">
              <Mic className="h-3 w-3" />
              {activeExam.speakingTask.title}
            </span>
            <p className="mt-1.5 text-xs text-slate-600">
              {activeExam.speakingTask.instructionsPt}
            </p>
          </div>

          {activeExam.speakingTask.parts.map((part) => {
            const st = speakingParts[part.id];
            const isRec = recordingPartId === part.id;
            const isTranscribing = transcribingPartId === part.id;
            const isSent = Boolean(speakingSentParts[part.id]);

            return (
              <div
                key={part.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800">
                    {part.partLabel}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    Prep: {part.prepSeconds}s · Fala: {part.speakSeconds}s
                  </span>
                </div>

                <p
                  dir={isRtlLanguage(activeCourse.code) ? 'rtl' : 'ltr'}
            lang={toBcp47Lang(activeCourse.code)}
                  className="font-display text-sm font-bold text-slate-900"
                >
                  {part.prompt}
                </p>

                {!realExamMode && (
                  <ul className="flex flex-wrap gap-1.5">
                    {part.bulletPoints.map((bp, bi) => (
                      <li
                        key={bi}
                        className="rounded-lg bg-white px-2.5 py-1 text-[11px] text-slate-600 ring-1 ring-slate-200"
                      >
                        • {bp}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSpeakRecord(part.id, part.speakSeconds)}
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

                  {st?.audioId && hasSubmitSpeaking && (
                    <button
                      type="button"
                      disabled={isSent}
                      onClick={() =>
                        onSendSpeakingPartToTeacher(part.id, part.partLabel, part.prompt)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold cursor-pointer ${
                        isSent
                          ? 'bg-indigo-100 text-indigo-800'
                          : 'border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                      }`}
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>{isSent ? 'Enviado ao Professor ✓' : 'Enviar ao Professor'}</span>
                    </button>
                  )}
                </div>

                {isTranscribing && (
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Transcrevendo sua fala via Whisper...</span>
                  </p>
                )}

                {st?.audioUrl && (
                  <audio controls src={st.audioUrl} className="h-8 w-full max-w-sm" />
                )}

                <textarea
                  rows={2}
                  value={st?.transcript ?? ''}
                  onChange={(e) => onChangeSpeakingTranscript(part.id, e.target.value)}
                  placeholder="Transcrição automática Whisper (ou digite sua resposta oral para testar a rubrica IA)..."
                  className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-800"
                />
                {(st?.transcript ?? '').trim().length > 0 && (() => {
                  const prosody = analyzeSpeechProsody({
                    transcript: st?.transcript ?? '',
                    durationSec: Math.max(3, st?.durationSec ?? 12),
                    languageCode: activeCourse.code,
                  });
                  return (
                    <div
                      data-testid="exam-speaking-prosody"
                      className="flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 font-mono text-[11px] font-bold text-emerald-900"
                    >
                      <span>🎙️ {prosody.wpm} WPM ({prosody.paceLabel})</span>
                      <span>· Entonação {prosody.intonationScore}%</span>
                      <span>· Fluência {prosody.fluencyScore}%</span>
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          data-testid="finish-exam-btn"
          onClick={onFinishExam}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-xs font-bold text-white shadow-sm hover:bg-blue-700 cursor-pointer"
        >
          <Award className="h-4 w-4" />
          <span>Finalizar &amp; Calcular Nota Oficial + Rubrica IA</span>
        </button>
      </div>
    </div>
  );
}
