/**
 * @file src/components/teacher/AssessmentsBuilderTab.tsx
 * @description Aba do painel docente para criação/exclusão de provas e quizzes customizados (4 alternativas A/B/C/D) e visualização da tabela de notas dos alunos.
 * @exports AssessmentsBuilderTab, AssessmentsBuilderTabProps
 */
import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  FilePlus2,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import { getLanguageCourseMeta, LANGUAGE_COURSES_META } from '../../data/platformDefaults';
import type {
  ClassGroup,
  CustomAssessment,
  CustomAssessmentAttempt,
  CustomAssessmentQuestion,
  LanguageCode,
} from '../../types/learning';

export interface AssessmentsBuilderTabProps {
  teacherId: string;
  schoolId?: string;
  classes: ClassGroup[];
  assessments: CustomAssessment[];
  attempts: CustomAssessmentAttempt[];
  onCreateAssessment: (assessment: CustomAssessment) => void;
  onDeleteAssessment: (assessmentId: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function createEmptyQuestion(): CustomAssessmentQuestion {
  return {
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    prompt: '',
    options: ['', '', '', ''],
    correctIndex: 0,
    explanation: '',
  };
}

export function AssessmentsBuilderTab({
  teacherId,
  schoolId,
  classes,
  assessments,
  attempts,
  onCreateAssessment,
  onDeleteAssessment,
}: AssessmentsBuilderTabProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [languageCode, setLanguageCode] = useState<LanguageCode>('en');
  const [classId, setClassId] = useState<string>('');
  const [dueDate, setDueDate] = useState<string>('');
  const [questions, setQuestions] = useState<CustomAssessmentQuestion[]>([
    createEmptyQuestion(),
  ]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedAssessmentFilter, setSelectedAssessmentFilter] =
    useState<string>('ALL');

  const classMap = useMemo(
    () => new Map(classes.map((c) => [c.id, c])),
    [classes],
  );
  const assessmentMap = useMemo(
    () => new Map(assessments.map((a) => [a.id, a])),
    [assessments],
  );

  const filteredAttempts = useMemo(() => {
    if (selectedAssessmentFilter === 'ALL') return attempts;
    return attempts.filter((at) => at.assessmentId === selectedAssessmentFilter);
  }, [attempts, selectedAssessmentFilter]);

  const handleUpdateQuestion = (
    idx: number,
    patch: Partial<CustomAssessmentQuestion>,
  ) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)),
    );
  };

  const handleUpdateOption = (qIdx: number, optIdx: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx) return q;
        const nextOptions: [string, string, string, string] = [...q.options] as [
          string,
          string,
          string,
          string,
        ];
        nextOptions[optIdx] = value;
        return { ...q, options: nextOptions };
      }),
    );
  };

  const handleAddQuestion = () => {
    setQuestions((prev) => [...prev, createEmptyQuestion()]);
  };

  const handleRemoveQuestion = (idx: number) => {
    if (questions.length <= 1) return;
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!title.trim()) {
      setErrorMsg('Informe um título para a prova.');
      return;
    }

    const validQuestions = questions.map((q) => ({
      ...q,
      prompt: q.prompt.trim(),
      options: q.options.map((o) => o.trim()) as [string, string, string, string],
      explanation: q.explanation?.trim() || undefined,
    }));

    const hasInvalidQuestion = validQuestions.some(
      (q) => !q.prompt || q.options.some((opt) => !opt),
    );
    if (hasInvalidQuestion) {
      setErrorMsg(
        'Preencha o enunciado e as 4 alternativas (A, B, C, D) de todas as questões.',
      );
      return;
    }

    const newAssessment: CustomAssessment = {
      id: `assess-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      schoolId,
      teacherId,
      languageCode,
      title: title.trim(),
      description: description.trim() || undefined,
      classId: classId || undefined,
      dueDate: dueDate || undefined,
      questions: validQuestions,
      createdAt: new Date().toISOString(),
    };

    onCreateAssessment(newAssessment);
    setTitle('');
    setDescription('');
    setDueDate('');
    setClassId('');
    setQuestions([createEmptyQuestion()]);
  };

  return (
    <div data-testid="assessments-builder-tab" className="space-y-6">
      {/* Formulário de Criação */}
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2">
          <FilePlus2 className="h-5 w-5 text-blue-600" />
          <h3 className="font-display text-base font-bold text-slate-900">
            Criar Nova Prova / Quiz Customizado
          </h3>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600">
              Título da Prova
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Simulado Mensal B1 - Present Perfect"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600">
              Idioma
            </label>
            <select
              value={languageCode}
              onChange={(e) => setLanguageCode(e.target.value as LanguageCode)}
              className="w-full rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {LANGUAGE_COURSES_META.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.namePt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600">
              Turma Alvo
            </label>
            <select
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <option value="">Todas as turmas</option>
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} ({cls.level})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-600">
              Data Limite (opcional)
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-slate-600">
            Instruções / Descrição (opcional)
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Orientações gerais para os alunos..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          />
        </div>

        {/* Questões */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Questões ({questions.length})
            </h4>
            <button
              type="button"
              onClick={handleAddQuestion}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
            >
              <Plus className="h-3.5 w-3.5" />
              Adicionar Questão
            </button>
          </div>

          {questions.map((q, qIdx) => (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-blue-700">
                  Questão {qIdx + 1}
                </span>
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(qIdx)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remover
                  </button>
                )}
              </div>

              <input
                type="text"
                value={q.prompt}
                onChange={(e) =>
                  handleUpdateQuestion(qIdx, { prompt: e.target.value })
                }
                placeholder="Enunciado da questão..."
                className="w-full rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              />

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {OPTION_LETTERS.map((letter, optIdx) => (
                  <div
                    key={letter}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-2.5 py-1.5"
                  >
                    <input
                      type="radio"
                      name={`correct-${q.id}`}
                      checked={q.correctIndex === optIdx}
                      onChange={() =>
                        handleUpdateQuestion(qIdx, { correctIndex: optIdx })
                      }
                      aria-label={`Marcar alternativa ${letter} como correta`}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span className="text-xs font-extrabold text-slate-500">
                      {letter})
                    </span>
                    <input
                      type="text"
                      value={q.options[optIdx]}
                      onChange={(e) =>
                        handleUpdateOption(qIdx, optIdx, e.target.value)
                      }
                      placeholder={`Alternativa ${letter}`}
                      className="w-full bg-transparent text-xs text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    />
                  </div>
                ))}
              </div>

              <input
                type="text"
                value={q.explanation ?? ''}
                onChange={(e) =>
                  handleUpdateQuestion(qIdx, { explanation: e.target.value })
                }
                placeholder="Explicação do gabarito (opcional, exibida após envio)"
                className="w-full rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-700 focus:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-blue-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            Publicar Prova
          </button>
        </div>
      </form>

      {/* Banco de Provas Publicadas */}
      <div className="rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
            <ClipboardCheck className="h-4 w-4 text-blue-600" />
            <span>Provas Publicadas ({assessments.length})</span>
          </h3>
        </div>

        {assessments.length === 0 ? (
          <p className="text-xs text-slate-500">
            Nenhuma prova customizada criada ainda.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {assessments.map((a) => {
              const langMeta = getLanguageCourseMeta(a.languageCode);
              const targetClass = a.classId ? classMap.get(a.classId) : null;
              const attemptCount = attempts.filter(
                (at) => at.assessmentId === a.id,
              ).length;

              return (
                <div
                  key={a.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">
                      {langMeta.flag} {a.title}
                    </p>
                    <p className="text-slate-500">
                      {a.questions.length} questões ·{' '}
                      {targetClass ? targetClass.name : 'Todas as turmas'}
                      {a.dueDate ? ` · Prazo: ${a.dueDate}` : ''} ·{' '}
                      {attemptCount} envio(s)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteAssessment(a.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Excluir
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Tabela de Notas das Tentativas */}
      <div className="rounded-2xl border border-slate-200 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
            <Users className="h-4 w-4 text-emerald-600" />
            <span>Notas dos Alunos ({filteredAttempts.length})</span>
          </h3>

          <select
            value={selectedAssessmentFilter}
            onChange={(e) => setSelectedAssessmentFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            <option value="ALL">Todas as provas</option>
            {assessments.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title}
              </option>
            ))}
          </select>
        </div>

        {filteredAttempts.length === 0 ? (
          <p className="text-xs text-slate-500">
            Nenhuma tentativa enviada pelos alunos até o momento.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-bold">Aluno</th>
                  <th className="py-2 pr-3 font-bold">Prova</th>
                  <th className="py-2 pr-3 font-bold">Acertos</th>
                  <th className="py-2 pr-3 font-bold">Nota</th>
                  <th className="py-2 font-bold">Concluído em</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAttempts.map((at) => {
                  const assess = assessmentMap.get(at.assessmentId);
                  return (
                    <tr key={at.id}>
                      <td className="py-2 pr-3 font-bold text-slate-900">
                        {at.studentName}
                      </td>
                      <td className="py-2 pr-3 text-slate-700">
                        {assess?.title ?? at.assessmentId}
                      </td>
                      <td className="py-2 pr-3 text-slate-700">
                        {at.correctCount}/{at.totalQuestions}
                      </td>
                      <td className="py-2 pr-3">
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 font-extrabold ${
                            at.scorePercent >= 70
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {at.scorePercent}%
                        </span>
                      </td>
                      <td className="py-2 text-slate-500">
                        {new Date(at.completedAt).toLocaleDateString('pt-BR')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
