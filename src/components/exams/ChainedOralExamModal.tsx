/**
 * @file src/components/exams/ChainedOralExamModal.tsx
 * @description Modal interativo de Exame Oral Encadeado (Partes 1–3) com áudio neural do examinador, resposta por voz ou texto e rubrica final CEFR.
 * @exports ChainedOralExamModal
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import type { CEFRLevel, LanguageCode } from '../../types/learning';
import {
  buildOralProctoringAudit,
  createChainedOralSession,
  evaluateChainedOralSession,
  generateNextOralTurn,
  type ChainedOralSession,
} from '../../utils/chainedOralExamEngine';
import {
  isSpeechRecognitionSupported,
  startSpeechRecognition,
  stopSpeaking,
} from '../../utils/speech';
import { DualAudioButtons } from '../DualAudioButtons';

interface ChainedOralExamModalProps {
  open: boolean;
  languageCode: LanguageCode;
  dialectCode?: string;
  targetLevel?: CEFRLevel;
  onClose: () => void;
}

const PART_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Parte 1 · Rotina & Interesses',
  2: 'Parte 2 · Experiência Pessoal',
  3: 'Parte 3 · Análise & Sociedade',
};

export function ChainedOralExamModal({
  open,
  languageCode,
  dialectCode,
  targetLevel = 'B1',
  onClose,
}: ChainedOralExamModalProps) {
  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });
  const [session, setSession] = useState<ChainedOralSession>(() =>
    createChainedOralSession(languageCode, targetLevel),
  );
  const [answerDraft, setAnswerDraft] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [micVerified, setMicVerified] = useState(false);
  const [micStatus, setMicStatus] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const stopRecRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (open) {
      setSession(createChainedOralSession(languageCode, targetLevel));
      setAnswerDraft('');
      setMicVerified(false);
      setMicError(null);
      setMicStatus(null);
    }
    return () => {
      stopRecRef.current?.();
      stopRecRef.current = null;
      stopSpeaking();
    };
  }, [open, languageCode, targetLevel]);

  const evaluation = useMemo(
    () => (session.completed ? evaluateChainedOralSession(session) : null),
    [session],
  );

  const auditTrail = useMemo(
    () =>
      session.completed
        ? buildOralProctoringAudit(session.turns, micVerified, languageCode)
        : null,
    [session, micVerified, languageCode],
  );

  if (!open) return null;

  const currentTurn = session.turns[session.turns.length - 1];
  const currentPart = currentTurn?.part ?? 1;
  const sttSupported = isSpeechRecognitionSupported();

  const handleToggleMic = () => {
    if (isListening) {
      stopRecRef.current?.();
      stopRecRef.current = null;
      setIsListening(false);
      setMicStatus(null);
      return;
    }

    setMicError(null);
    setIsListening(true);
    stopRecRef.current = startSpeechRecognition(dialectCode || languageCode, {
      onResult: (transcript) => {
        setMicVerified(true);
        setAnswerDraft((prev) =>
          prev.trim() ? `${prev.trim()} ${transcript}` : transcript,
        );
      },
      onError: (msg) => {
        setMicError(msg);
        setIsListening(false);
        setMicStatus(null);
      },
      onEnd: () => {
        setIsListening(false);
        setMicStatus(null);
        stopRecRef.current = null;
      },
      onStatus: (msg) => setMicStatus(msg),
    });
  };

  const handleSubmitTurn = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = answerDraft.trim();
    if (!trimmed || session.completed) return;
    if (isListening) {
      stopRecRef.current?.();
      stopRecRef.current = null;
      setIsListening(false);
    }
    setSession((prev) => generateNextOralTurn(prev, trimmed));
    setAnswerDraft('');
    setMicError(null);
  };

  const handleRestart = () => {
    stopRecRef.current?.();
    stopRecRef.current = null;
    setIsListening(false);
    setMicVerified(false);
    setMicStatus(null);
    setMicError(null);
    setAnswerDraft('');
    setSession(createChainedOralSession(languageCode, targetLevel));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label="Exame Oral Encadeado"
        data-testid="chained-oral-exam-panel"
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                Exame Oral Encadeado (Partes 1–3)
              </span>
              <span
                data-testid="oral-proctoring-badge"
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  micVerified
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:ring-emerald-800'
                    : 'bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>
                  {micVerified ? 'Microfone Verificado' : 'Proctoring SHA-256 Ativo'}
                </span>
              </span>
            </div>
            <h2 className="mt-1 font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
              Entrevista Adaptativa · Nível Alvo {targetLevel}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar exame oral encadeado"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Part 1-3 Progress */}
        <div className="grid grid-cols-3 gap-2 border-b border-slate-100 bg-slate-50/70 px-6 py-3 dark:border-slate-800 dark:bg-slate-950/40">
          {([1, 2, 3] as const).map((partNum) => {
            const turnData = session.turns.find((t) => t.part === partNum);
            const isAnswered = Boolean(turnData?.studentResponse?.trim());
            const isCurrent = !session.completed && currentPart === partNum;
            return (
              <div
                key={partNum}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  isAnswered
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : isCurrent
                      ? 'border-blue-400 bg-blue-50 text-blue-800 dark:border-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span>Parte {partNum}</span>
                  {isAnswered && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                </div>
                <p className="mt-0.5 truncate text-[10px] font-medium opacity-90">
                  {PART_LABELS[partNum].split(' · ')[1]}
                </p>
              </div>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {session.turns.map((turn, idx) => (
            <div
              key={`${turn.part}-${idx}`}
              className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-700 dark:text-blue-300">
                  <MessageSquare className="h-3.5 w-3.5" />
                  {PART_LABELS[turn.part]}
                </span>
                <DualAudioButtons
                  text={turn.examinerPrompt}
                  languageCode={languageCode}
                  preferredAccent={dialectCode}
                  size="xs"
                />
              </div>
              <p className="text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
                {turn.examinerPrompt}
              </p>

              {turn.studentResponse && (
                <div className="space-y-1.5 rounded-xl border border-emerald-200 bg-white p-3 dark:border-emerald-900/60 dark:bg-slate-900">
                  <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    Sua resposta:
                  </p>
                  <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {turn.studentResponse}
                  </p>
                  {turn.detectedKeywords && turn.detectedKeywords.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                        Conceitos-chave:
                      </span>
                      {turn.detectedKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Active Answer Form */}
          {!session.completed && (
            <form onSubmit={handleSubmitTurn} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="chained-oral-answer"
                  className="text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  Responda à {PART_LABELS[currentPart]} por voz ou texto:
                </label>
                {sttSupported && (
                  <button
                    type="button"
                    onClick={handleToggleMic}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                      isListening
                        ? 'bg-rose-600 text-white hover:bg-rose-700'
                        : 'border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                    }`}
                  >
                    {isListening ? (
                      <>
                        <MicOff className="h-3.5 w-3.5" />
                        <span>Parar Microfone</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-3.5 w-3.5" />
                        <span>Falar Resposta</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {micStatus && (
                <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">
                  {micStatus}
                </p>
              )}
              {micError && (
                <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                  {micError}
                </p>
              )}

              <textarea
                id="chained-oral-answer"
                data-testid="chained-oral-answer-input"
                rows={3}
                value={answerDraft}
                onChange={(e) => setAnswerDraft(e.target.value)}
                placeholder="Desenvolva sua resposta com detalhes e exemplos..."
                className="w-full rounded-2xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  data-testid="chained-oral-submit-btn"
                  disabled={!answerDraft.trim()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {currentPart < 3 ? 'Enviar e Avançar' : 'Concluir Exame'}
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* Final CEFR Rubric */}
          {session.completed && evaluation && (
            <div
              data-testid="chained-oral-rubric"
              className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-800 dark:bg-emerald-950/30"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-emerald-700 dark:text-emerald-300" />
                  <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                    Rubrica Final CEFR
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-700 px-3 py-1 font-mono text-xs font-extrabold text-white">
                    Nível {evaluation.cefrEstimate}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1 font-mono text-xs font-extrabold text-slate-900 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-700">
                    {evaluation.score}/100
                  </span>
                </div>
              </div>

              <p className="text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-200">
                {evaluation.feedbackPt}
              </p>

              {auditTrail && (
                <div className="space-y-3 rounded-xl border border-indigo-200 bg-white p-3.5 dark:border-indigo-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-indigo-800 dark:text-indigo-300">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Rubrica Analítica CEFR &amp; Auditoria SHA-256
                    </span>
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                      CEFR {auditTrail.rubric.estimatedCefr}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                      { label: 'Fluência', val: auditTrail.rubric.fluency },
                      { label: 'Léxico', val: auditTrail.rubric.lexicalResource },
                      { label: 'Gramática', val: auditTrail.rubric.grammar },
                      { label: 'Pronúncia', val: auditTrail.rubric.pronunciation },
                    ].map((dim) => (
                      <div
                        key={dim.label}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-center dark:border-slate-700 dark:bg-slate-800/60"
                      >
                        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                          {dim.label}
                        </p>
                        <p className="font-mono text-xs font-extrabold text-slate-900 dark:text-slate-100">
                          {dim.val}/100
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/60">
                    <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">
                      Fingerprint de Auditoria (SHA-256):
                    </p>
                    <p
                      data-testid="oral-audit-fingerprint"
                      className="mt-0.5 break-all font-mono text-[10px] font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {auditTrail.auditFingerprint}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {evaluation.strengthsPt.length > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-white p-3 dark:border-emerald-900/60 dark:bg-slate-900">
                    <p className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                      Pontos Fortes
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {evaluation.strengthsPt.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {evaluation.improvementsPt.length > 0 && (
                  <div className="rounded-xl border border-amber-200 bg-white p-3 dark:border-amber-900/60 dark:bg-slate-900">
                    <p className="text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                      Oportunidades de Melhoria
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {evaluation.improvementsPt.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-700 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Refazer Exame Oral</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
