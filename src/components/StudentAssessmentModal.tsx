/**
 * @file src/components/StudentAssessmentModal.tsx
 * @description Modal interativo para o aluno responder provas customizadas do professor, com correção automática, explicação por questão e recompensa proporcional de XP.
 * @exports gradeCustomAssessment, StudentAssessmentModal, StudentAssessmentModalProps
 */
import { useState } from 'react';
import { Award, CheckCircle2, ClipboardList, X, XCircle } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import type {
  CustomAssessment,
  CustomAssessmentAttempt,
  UserProfile,
} from '../types/learning';

export interface StudentAssessmentModalProps {
  assessment: CustomAssessment;
  student: Pick<UserProfile, 'id' | 'name' | 'schoolId'>;
  existingAttempt?: CustomAssessmentAttempt;
  onSubmitAttempt: (attempt: CustomAssessmentAttempt, xpEarned: number) => void;
  onClose: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function gradeCustomAssessment(
  assessment: CustomAssessment,
  answers: number[],
  student: Pick<UserProfile, 'id' | 'name' | 'schoolId'>,
): { attempt: CustomAssessmentAttempt; xpEarned: number } {
  const totalQuestions = assessment.questions.length;
  const correctCount = assessment.questions.reduce((acc, q, idx) => {
    return answers[idx] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const scorePercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const xpEarned =
    totalQuestions > 0
      ? Math.max(10, Math.round((scorePercent / 100) * totalQuestions * 20))
      : 0;

  const attempt: CustomAssessmentAttempt = {
    id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    assessmentId: assessment.id,
    schoolId: student.schoolId ?? assessment.schoolId,
    studentId: student.id,
    studentName: student.name,
    scorePercent,
    correctCount,
    totalQuestions,
    answers: [...answers],
    completedAt: new Date().toISOString(),
  };

  return { attempt, xpEarned };
}

export function StudentAssessmentModal({
  assessment,
  student,
  existingAttempt,
  onSubmitAttempt,
  onClose,
}: StudentAssessmentModalProps) {
  const [answers, setAnswers] = useState<number[]>(() =>
    existingAttempt
      ? existingAttempt.answers
      : assessment.questions.map(() => -1),
  );
  const [submittedResult, setSubmittedResult] = useState<{
    attempt: CustomAssessmentAttempt;
    xpEarned: number;
  } | null>(() =>
    existingAttempt
      ? {
          attempt: existingAttempt,
          xpEarned: Math.max(
            10,
            Math.round(
              (existingAttempt.scorePercent / 100) *
                existingAttempt.totalQuestions *
                20,
            ),
          ),
        }
      : null,
  );

  const allAnswered =
    assessment.questions.length > 0 && answers.every((a) => a >= 0);

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    if (submittedResult) return;
    setAnswers((prev) => prev.map((val, i) => (i === qIdx ? optIdx : val)));
  };

  const handleSubmit = () => {
    if (submittedResult || !allAnswered) return;
    const result = gradeCustomAssessment(assessment, answers, student);
    setSubmittedResult(result);
    onSubmitAttempt(result.attempt, result.xpEarned);
  };

  const { dialogRef, dialogProps } = useAccessibleModal({ open: true, onClose });

  return (
    <div
      data-testid="student-assessment-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-label={assessment.title}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="h-5 w-5 text-blue-600" />
            <div>
              <h2 className="font-display text-base font-extrabold text-slate-900">
                {assessment.title}
              </h2>
              {assessment.description && (
                <p className="text-xs text-slate-500">{assessment.description}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar prova"
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {submittedResult && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Resultado da Avaliação
                </p>
                <p className="font-display text-2xl font-extrabold text-slate-900">
                  {submittedResult.attempt.scorePercent}% ({submittedResult.attempt.correctCount}/
                  {submittedResult.attempt.totalQuestions} acertos)
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-1.5 text-xs font-extrabold text-amber-800">
                <Award className="h-4 w-4" />+{submittedResult.xpEarned} XP
              </div>
            </div>
          )}

          {assessment.questions.map((q, qIdx) => {
            const chosenIdx = answers[qIdx];
            const isGraded = Boolean(submittedResult);
            const isCorrect = isGraded && chosenIdx === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">
                    {qIdx + 1}. {q.prompt}
                  </p>
                  {isGraded &&
                    (isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    ))}
                </div>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosenIdx === optIdx;
                    const isRightAnswer = q.correctIndex === optIdx;

                    let optionStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-blue-300';
                    if (isGraded) {
                      if (isRightAnswer) {
                        optionStyle =
                          'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold';
                      } else if (isSelected && !isRightAnswer) {
                        optionStyle =
                          'border-rose-400 bg-rose-50 text-rose-900';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'border-blue-600 bg-blue-50 text-blue-900 font-semibold';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isGraded}
                        onClick={() => handleSelectOption(qIdx, optIdx)}
                        className={`flex w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${optionStyle}`}
                      >
                        <span className="font-extrabold">
                          {OPTION_LETTERS[optIdx]})
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {isGraded && q.explanation && (
                  <p className="rounded-xl bg-white px-3 py-2 text-xs text-slate-600 border border-slate-200">
                    <strong className="text-slate-800">Explicação: </strong>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {submittedResult ? 'Fechar' : 'Cancelar'}
          </button>
          {!submittedResult && (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Enviar Respostas
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
