/**
 * @file src/components/teacher/AssignmentsSection.tsx
 * @description Seção de criação e listagem de Tarefas de Casa por turma e idioma no Estúdio do Professor.
 * @exports AssignmentsSection
 */
import { useState } from 'react';
import type {
  ClassGroup,
  LanguageCode,
  TeacherAssignment,
} from '../../types/learning';
import { LANGUAGE_COURSES_META } from '../../data/platformDefaults';

interface AssignmentsSectionProps {
  classes: ClassGroup[];
  assignments: TeacherAssignment[];
  onCreateAssignment: (payload: {
    title: string;
    description: string;
    classId?: string;
    studentId?: string;
    languageCode: LanguageCode;
    topicId?: string;
    dueDate: string;
  }) => void;
  onDeleteAssignment?: (assignmentId: string) => void;
  onRequestConfirm: (pending: {
    title: string;
    description: string;
    confirmLabel: string;
    tone: 'danger' | 'warning' | 'primary';
    action: () => void;
  }) => void;
}

export function AssignmentsSection({
  classes,
  assignments,
  onCreateAssignment,
  onDeleteAssignment,
  onRequestConfirm,
}: AssignmentsSectionProps) {
  const [assignTitle, setAssignTitle] = useState('');
  const [assignDesc, setAssignDesc] = useState('');
  const [assignClassId, setAssignClassId] = useState('');
  const [assignLang, setAssignLang] = useState<LanguageCode>('en');
  const [assignDueDate, setAssignDueDate] = useState(() =>
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  );

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
      <h3 className="font-display text-sm font-extrabold text-slate-900">
        Nova Tarefa de Casa
      </h3>
      <input
        value={assignTitle}
        onChange={(e) => setAssignTitle(e.target.value)}
        placeholder="Título (ex: Completar Unidade A1-2)"
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
      />
      <input
        value={assignDesc}
        onChange={(e) => setAssignDesc(e.target.value)}
        placeholder="Instrução rápida para a turma..."
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
      />
      <div className="grid grid-cols-2 gap-2">
        <select
          value={assignLang}
          onChange={(e) => setAssignLang(e.target.value as LanguageCode)}
          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
        >
          {LANGUAGE_COURSES_META.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.namePt}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={assignDueDate}
          onChange={(e) => setAssignDueDate(e.target.value)}
          className="rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
        />
      </div>
      <select
        value={assignClassId}
        onChange={(e) => setAssignClassId(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs"
      >
        <option value="">Todas as turmas</option>
        {classes.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={() => {
          if (!assignTitle.trim()) return;
          onCreateAssignment({
            title: assignTitle.trim(),
            description: assignDesc.trim(),
            classId: assignClassId || undefined,
            languageCode: assignLang,
            dueDate: assignDueDate,
          });
          setAssignTitle('');
          setAssignDesc('');
        }}
        className="w-full rounded-xl bg-indigo-600 py-2 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
      >
        Publicar tarefa
      </button>

      {assignments.length > 0 && (
        <div className="space-y-1.5 border-t border-slate-100 pt-2">
          {assignments.slice(0, 4).map((a) => (
            <div
              key={a.id}
              className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px]"
            >
              <span className="truncate font-semibold text-slate-800">
                {a.title} ({a.dueDate})
              </span>
              {onDeleteAssignment && (
                <button
                  type="button"
                  onClick={() =>
                    onRequestConfirm({
                      title: `Remover tarefa "${a.title}"?`,
                      description:
                        'A tarefa deixará de aparecer na trilha dos alunos.',
                      confirmLabel: 'Remover tarefa',
                      tone: 'danger',
                      action: () => onDeleteAssignment(a.id),
                    })
                  }
                  className="text-rose-600 hover:underline cursor-pointer"
                >
                  Remover
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
