/**
 * @file src/components/admin/SchoolCoordinatorPanel.tsx
 * @description Painel dedicado do Coordenador Escolar (isSchoolAdmin) com isolamento estrito à sua própria escola: KPIs, professores, alunos com remanejamento, turmas, importação CSV, QR Code e exportação consolidada.
 * @exports SchoolCoordinatorPanel
 */
import { useMemo, useState } from 'react';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';
import {
  AlertTriangle,
  Building2,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  GraduationCap,
  History,
  Printer,
  QrCode,
  Upload,
  Users,
  X,
} from 'lucide-react';
import type {
  LanguageCode,
  PlatformState,
  SchoolNotice,
  SchoolTenant,
  UserProfile,
} from '../../types/learning';
import { SchoolNoticeBoard } from '../SchoolNoticeBoard';
import { ClassCefrHeatmapTab } from '../teacher/ClassCefrHeatmapTab';
import { StudentIndividualReportModal } from '../teacher/StudentIndividualReportModal';
import {
  generateSchoolQrDataUrl,
  generateSchoolQrSvg,
  parseStudentsCsv,
  type ParsedStudentCsvRow,
} from '../../utils/qrCodeSvg';
import {
  getEffectiveSchool,
  getSchoolClasses,
  getSchoolTeachers,
  resolveEntitySchoolId,
  resolveUserSchoolId,
} from '../../utils/tenantEngine';
import {
  buildSchoolMonthlyReport,
  exportMonthlyReportCsv,
  openPrintableMonthlyReport,
} from '../../utils/classReportEngine';
import { ConfirmDialog } from '../ConfirmDialog';
import { sanitizeCsvCell } from '../../utils/classReportCsv';
import {
  SchoolEnterprisePanel,
  type SchoolEnterpriseConfigPatch,
} from './SchoolEnterprisePanel';

interface SchoolCoordinatorPanelProps {
  state: PlatformState;
  currentUser: UserProfile;
  schools?: SchoolTenant[];
  onReassignStudentTeacher?: (studentId: string, teacherId?: string) => void;
  onBulkReassignStudents?: (
    studentIds: string[],
    teacherId?: string,
    classId?: string,
  ) => void;
  onImportSchoolStudents?: (
    schoolId: string,
    rows: ParsedStudentCsvRow[],
  ) => void;
  onCreateSchoolNotice?: (notice: Omit<SchoolNotice, 'id' | 'createdAt'>) => void;
  onDeleteSchoolNotice?: (noticeId: string) => void;
  onUpdateSchoolBranding?: (
    schoolId: string,
    branding: {
      name?: string;
      coordinatorSignatureName?: string;
      coordinatorTitle?: string;
      geminiApiKey?: string;
    },
  ) => void;
  onUpdateSchoolEnterpriseConfig?: (
    schoolId: string,
    patch: SchoolEnterpriseConfigPatch,
  ) => void;
}

export function SchoolCoordinatorPanel({
  state,
  currentUser,
  schools,
  onReassignStudentTeacher,
  onBulkReassignStudents,
  onImportSchoolStudents,
  onCreateSchoolNotice,
  onDeleteSchoolNotice,
  onUpdateSchoolBranding,
  onUpdateSchoolEnterpriseConfig,
}: SchoolCoordinatorPanelProps) {
  const mySchoolId = resolveUserSchoolId(currentUser);
  const mySchool = getEffectiveSchool(
    schools ?? state.schools,
    mySchoolId,
    state.schoolName,
  );

  const schoolUsers = state.users.filter(
    (u) => resolveUserSchoolId(u) === mySchoolId,
  );
  const schoolTeachers = getSchoolTeachers(schoolUsers, mySchoolId);
  const schoolStudents = schoolUsers.filter((u) => u.role === 'student');
  const schoolClasses = getSchoolClasses(state.classes, mySchoolId);
  const schoolSubmissions = state.submissions.filter(
    (s) => resolveEntitySchoolId(s) === mySchoolId,
  );

  const [copiedLink, setCopiedLink] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [showCsvImport, setShowCsvImport] = useState(false);
  const [csvText, setCsvText] = useState(
    'Nome,Email,Turma\nMaria Clara,maria@escola.com,B1-MANHA',
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [pendingReassign, setPendingReassign] = useState<{
    student: UserProfile;
    teacherId?: string;
    teacherName: string;
  } | null>(null);
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [bulkTeacherId, setBulkTeacherId] = useState<string>('');
  const [bulkClassId, setBulkClassId] = useState<string>('');
  const [schoolNameInput, setSchoolNameInput] = useState(mySchool.name);
  const [schoolGeminiKey, setSchoolGeminiKey] = useState(
    mySchool.geminiApiKey ?? '',
  );
  const [coordinatorSignatureName, setCoordinatorSignatureName] = useState(
    mySchool.coordinatorSignatureName ?? '',
  );
  const [coordinatorTitle, setCoordinatorTitle] = useState(
    mySchool.coordinatorTitle ?? '',
  );
  const [showAllocationHistory, setShowAllocationHistory] = useState(false);
  const [reportTarget, setReportTarget] = useState<{
    studentId: string;
    languageCode?: LanguageCode;
  } | null>(null);

  const scopedState = useMemo<PlatformState>(
    () => ({
      ...state,
      users: schoolUsers,
      classes: schoolClasses,
      submissions: schoolSubmissions,
    }),
    [state, schoolUsers, schoolClasses, schoolSubmissions],
  );

  const monthlyReport = useMemo(
    () =>
      buildSchoolMonthlyReport({
        schoolName: mySchool.name,
        users: schoolUsers,
        classes: schoolClasses,
        schoolId: mySchoolId,
      }),
    [mySchool.name, mySchoolId, schoolUsers, schoolClasses],
  );
  const activeStudentsCount = monthlyReport.rows.filter((r) => !r.atDropoutRisk).length;
  const allocationHistory = useMemo(
    () =>
      schoolStudents
        .flatMap((s) =>
          (s.allocationHistory ?? []).map((entry) => ({
            ...entry,
            studentName: s.name,
            toTeacherName:
              schoolTeachers.find((t) => t.id === entry.toTeacherId)?.name ??
              'Sem professor',
          })),
        )
        .sort((a, b) => b.changedAt.localeCompare(a.changedAt)),
    [schoolStudents, schoolTeachers],
  );

  const portalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?escola=${mySchool.slug}`
      : `/?escola=${mySchool.slug}`;

  const parsedRows = parseStudentsCsv(csvText);

  const handleExportSchoolCsv = () => {
    const header = 'Nome,Email,Turma,Professor,XP,UnidadesConcluidas';
    const lines = schoolStudents.map((st) => {
      const cls = schoolClasses.find((c) => c.id === st.classId)?.name ?? 'VIP/Livre';
      const teacher =
        schoolTeachers.find((t) => t.id === st.assignedTeacherId)?.name ?? 'Sem professor';
      return [
        st.name,
        st.email,
        cls,
        teacher,
        st.xp,
        st.completedTopicIds.length,
      ]
        .map((v) => sanitizeCsvCell(v))
        .join(',');
    });
    const blob = new Blob([[header, ...lines].join('\n')], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-${mySchool.slug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div data-testid="school-coordinator-panel" className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <Building2 className="h-3.5 w-3.5" />
              <span>Coordenação Escolar · {mySchool.name}</span>
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold">
              Painel da Escola ({mySchool.inviteCode})
            </h1>
            <p className="mt-1 text-xs text-blue-100">
              Visão isolada apenas para sua unidade escolar: professores, alunos, turmas e matrículas em lote.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard?.writeText(portalUrl);
                setCopiedLink(true);
                window.setTimeout(() => setCopiedLink(false), 2000);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedLink ? 'Link copiado' : `?escola=${mySchool.slug}`}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowQrModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>QR Code</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCsvImport((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-white hover:bg-white/25 cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Importar CSV</span>
            </button>
            <button
              type="button"
              onClick={handleExportSchoolCsv}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-600 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exportar CSV Consolidado</span>
            </button>
          </div>
        </div>
      </div>

      {feedback && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-900">
          {feedback}
        </div>
      )}

      {onUpdateSchoolBranding && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                Identidade, IA &amp; Assinatura Digital da Escola
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Nome exibido no portal, chave Gemini própria da escola e assinatura nos certificados CEFR.
              </p>
            </div>
            <button
              type="button"
              data-testid="coordinator-save-signature-btn"
              onClick={() => {
                onUpdateSchoolBranding(mySchool.id, {
                  name: schoolNameInput.trim() || mySchool.name,
                  coordinatorSignatureName: coordinatorSignatureName.trim(),
                  coordinatorTitle: coordinatorTitle.trim(),
                  geminiApiKey: schoolGeminiKey.trim(),
                });
                setFeedback('Identidade, IA e assinatura da escola salvas!');
              }}
              className="rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
            >
              Salvar Configurações
            </button>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Nome da Escola
              </label>
              <input
                data-testid="coordinator-panel-school-name-input"
                value={schoolNameInput}
                onChange={(e) => setSchoolNameInput(e.target.value)}
                placeholder="Nome da escola"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Chave Gemini API Própria da Escola (opcional)
              </label>
              <input
                type="password"
                data-testid="coordinator-panel-gemini-key-input"
                value={schoolGeminiKey}
                onChange={(e) => setSchoolGeminiKey(e.target.value)}
                placeholder="AIzaSy... (chave própria)"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Nome na Assinatura (opcional)
              </label>
              <input
                data-testid="coordinator-panel-signature-input"
                value={coordinatorSignatureName}
                onChange={(e) => setCoordinatorSignatureName(e.target.value)}
                placeholder="Ex: Dra. Beatriz Nogueira"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                Cargo / Título (opcional)
              </label>
              <input
                data-testid="coordinator-panel-title-input"
                value={coordinatorTitle}
                onChange={(e) => setCoordinatorTitle(e.target.value)}
                placeholder="Ex: Coordenadora Pedagógica"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>
          </div>
        </div>
      )}

      {/* Boletim Mensal Automatizado da Escola (CSV + PDF) */}
      <section
        data-testid="school-monthly-report-card"
        className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 shadow-xs space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-indigo-950">
              <FileSpreadsheet className="h-4.5 w-4.5 text-indigo-600" />
              <span>Boletim Mensal · {monthlyReport.monthLabel}</span>
            </h2>
            <p className="text-xs text-indigo-800/80">
              Presença, unidades concluídas, média de simulados e alunos em risco de evasão (&gt; 7 dias inativos).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              data-testid="export-monthly-csv-btn"
              onClick={() => exportMonthlyReportCsv(monthlyReport)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 bg-white px-3 py-1.5 text-xs font-bold text-indigo-900 hover:bg-indigo-100 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Exportar CSV</span>
            </button>
            <button
              type="button"
              data-testid="print-monthly-pdf-btn"
              onClick={() => openPrintableMonthlyReport(monthlyReport)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Imprimir / Salvar PDF</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-indigo-100 bg-white p-3">
            <p className="font-mono text-lg font-extrabold text-indigo-700">
              {activeStudentsCount}/{monthlyReport.totalStudents}
            </p>
            <p className="text-[11px] font-semibold text-slate-600">Alunos ativos</p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-white p-3">
            <p className="font-mono text-lg font-extrabold text-emerald-700">
              {monthlyReport.totalCompletedUnits}
            </p>
            <p className="text-[11px] font-semibold text-slate-600">Unidades concluídas</p>
          </div>
          <div className="rounded-xl border border-indigo-100 bg-white p-3">
            <p className="font-mono text-lg font-extrabold text-blue-700">
              {monthlyReport.avgExamScore}%
            </p>
            <p className="text-[11px] font-semibold text-slate-600">Média simulados</p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3">
            <p className="font-mono text-lg font-extrabold text-rose-700">
              {monthlyReport.atRiskCount}
            </p>
            <p className="flex items-center gap-1 text-[11px] font-semibold text-rose-800">
              <AlertTriangle className="h-3 w-3" />
              <span>Risco evasão (&gt;7d)</span>
            </p>
          </div>
        </div>
      </section>

      {/* Mural de Avisos da Escola */}
      <SchoolNoticeBoard
        schoolId={mySchoolId}
        notices={state.schoolNotices ?? []}
        canManage={true}
        authorName={currentUser.name}
        onCreateNotice={onCreateSchoolNotice}
        onDeleteNotice={onDeleteSchoolNotice}
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-blue-600">
            {schoolStudents.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">Alunos da escola</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-indigo-600">
            {schoolTeachers.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">Professores</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-emerald-600">
            {schoolClasses.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">Turmas</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="font-mono text-2xl font-extrabold text-amber-600">
            {schoolSubmissions.length}
          </p>
          <p className="text-xs font-semibold text-slate-500">Submissões</p>
        </div>
      </div>

      {showCsvImport && (
        <section className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-xs">
          <h2 className="font-display text-sm font-bold text-slate-900">
            Importação em Lote de Alunos (CSV: Nome,Email,Turma)
          </h2>
          <textarea
            rows={4}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs"
          />
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              {parsedRows.length} registro(s) válido(s)
            </span>
            <button
              type="button"
              disabled={parsedRows.length === 0}
              onClick={() => {
                onImportSchoolStudents?.(mySchoolId, parsedRows);
                setFeedback(`${parsedRows.length} aluno(s) importado(s) para ${mySchool.name}.`);
                setShowCsvImport(false);
              }}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
            >
              Confirmar Importação
            </button>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
          <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
            <GraduationCap className="h-4.5 w-4.5 text-indigo-600" />
            <span>Professores ({schoolTeachers.length})</span>
          </h2>
          <div className="mt-3 space-y-2">
            {schoolTeachers.length === 0 ? (
              <p className="text-xs text-slate-500">Nenhum professor vinculado a esta escola.</p>
            ) : (
              schoolTeachers.map((t) => {
                const count = schoolStudents.filter((s) => s.assignedTeacherId === t.id).length;
                return (
                  <div
                    key={t.id}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{t.name}</p>
                      <p className="text-[11px] text-slate-500">{t.email}</p>
                    </div>
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-800">
                      {count} aluno(s)
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <h3 className="mt-5 font-display text-sm font-bold text-slate-900">
            Turmas ({schoolClasses.length})
          </h3>
          <div className="mt-2 space-y-1.5">
            {schoolClasses.length === 0 ? (
              <p className="text-xs text-slate-500">Nenhuma turma cadastrada.</p>
            ) : (
              schoolClasses.map((cl) => (
                <div
                  key={cl.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2 text-xs"
                >
                  <span className="font-semibold text-slate-800">{cl.name}</span>
                  <span className="font-mono text-[11px] text-slate-500">{cl.code}</span>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
              <Users className="h-4.5 w-4.5 text-blue-600" />
              <span>Alunos &amp; Remanejamento de Professor ({schoolStudents.length})</span>
            </h2>
            <button
              type="button"
              data-testid="toggle-allocation-history-btn"
              onClick={() => setShowAllocationHistory((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <History className="h-3.5 w-3.5 text-indigo-600" />
              <span>Histórico ({allocationHistory.length})</span>
            </button>
          </div>

          {onBulkReassignStudents && schoolStudents.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 p-2.5 text-xs">
              <span className="font-bold text-blue-900">
                Lote ({selectedStudentIds.length} sel.):
              </span>
              <select
                aria-label="Professor destino em lote"
                value={bulkTeacherId}
                onChange={(e) => setBulkTeacherId(e.target.value)}
                className="rounded-lg border border-blue-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
              >
                <option value="">Sem professor</option>
                {schoolTeachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    Prof. {t.name}
                  </option>
                ))}
              </select>
              <select
                aria-label="Turma destino em lote"
                value={bulkClassId}
                onChange={(e) => setBulkClassId(e.target.value)}
                className="rounded-lg border border-blue-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
              >
                <option value="">Manter/Sem turma</option>
                {schoolClasses.map((cl) => (
                  <option key={cl.id} value={cl.id}>
                    {cl.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                data-testid="bulk-reassign-btn"
                disabled={selectedStudentIds.length === 0}
                onClick={() => {
                  onBulkReassignStudents(
                    selectedStudentIds,
                    bulkTeacherId || undefined,
                    bulkClassId || undefined,
                  );
                  setFeedback(
                    `${selectedStudentIds.length} aluno(s) transferido(s) em lote com registro no histórico.`,
                  );
                  setSelectedStudentIds([]);
                }}
                className="rounded-lg bg-blue-600 px-3 py-1 text-xs font-bold text-white hover:bg-blue-700 disabled:opacity-40 cursor-pointer"
              >
                Transferir Selecionados
              </button>
            </div>
          )}

          <div className="mt-3 space-y-2">
            {schoolStudents.length === 0 ? (
              <p className="text-xs text-slate-500">Nenhum aluno matriculado nesta escola.</p>
            ) : (
              schoolStudents.map((st) => {
                const checked = selectedStudentIds.includes(st.id);
                return (
                  <div
                    key={st.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      {onBulkReassignStudents && (
                        <input
                          type="checkbox"
                          aria-label={`Selecionar ${st.name}`}
                          checked={checked}
                          onChange={(e) => {
                            setSelectedStudentIds((prev) =>
                              e.target.checked
                                ? [...prev, st.id]
                                : prev.filter((id) => id !== st.id),
                            );
                          }}
                          className="h-4 w-4 rounded border-slate-300 text-blue-600 cursor-pointer"
                        />
                      )}
                      <div>
                        <p className="font-bold text-slate-900">{st.name}</p>
                        <p className="text-[11px] text-slate-500">
                          {st.email} · {st.xp} XP
                        </p>
                      </div>
                    </div>
                    <select
                      aria-label={`Professor de ${st.name}`}
                      value={st.assignedTeacherId ?? ''}
                      onChange={(e) => {
                        const nextId = e.target.value || undefined;
                        if (nextId === st.assignedTeacherId) return;
                        const teacherName =
                          schoolTeachers.find((t) => t.id === nextId)?.name ?? 'Sem professor';
                        setPendingReassign({
                          student: st,
                          teacherId: nextId,
                          teacherName,
                        });
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      <option value="">Sem professor</option>
                      {schoolTeachers.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })
            )}
          </div>

          {showAllocationHistory && (
            <div
              data-testid="allocation-history-panel"
              className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                Histórico de Alocação ({allocationHistory.length})
              </p>
              {allocationHistory.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Nenhuma movimentação registrada ainda nesta escola.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {allocationHistory.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px]"
                    >
                      <span className="font-semibold text-slate-800">
                        {entry.studentName} → {entry.toTeacherName}
                        {entry.note ? ` · ${entry.note}` : ''}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        {new Date(entry.changedAt).toLocaleDateString('pt-BR')} ·{' '}
                        {entry.changedBy}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Mapa de Calor CEFR da Escola (B2B 4.0) */}
      <ClassCefrHeatmapTab
        state={scopedState}
        classes={schoolClasses}
        onOpenStudentReport={(studentId, languageCode) =>
          setReportTarget({ studentId, languageCode })
        }
      />

      {/* Painel Enterprise B2B (#74 SSO, #75 LTI 1.3, #88 Liga Nacional) */}
      <SchoolEnterprisePanel
        school={mySchool}
        canEdit={Boolean(onUpdateSchoolEnterpriseConfig)}
        onSaveEnterpriseConfig={onUpdateSchoolEnterpriseConfig}
      />

      <StudentIndividualReportModal
        open={Boolean(reportTarget)}
        state={scopedState}
        studentId={reportTarget?.studentId ?? null}
        languageCode={reportTarget?.languageCode}
        primaryColor={mySchool.primaryColor}
        onClose={() => setReportTarget(null)}
      />

      {showQrModal && (
        <CoordinatorQrDialog
          schoolName={mySchool.name}
          schoolSlug={mySchool.slug}
          portalUrl={portalUrl}
          onClose={() => setShowQrModal(false)}
        />
      )}

      <ConfirmDialog
        open={Boolean(pendingReassign)}
        title="Confirmar remanejamento de professor"
        description={
          pendingReassign
            ? `Deseja vincular "${pendingReassign.student.name}" ao professor "${pendingReassign.teacherName}" nesta escola?`
            : ''
        }
        confirmLabel="Confirmar troca"
        tone="primary"
        onCancel={() => setPendingReassign(null)}
        onConfirm={() => {
          if (pendingReassign) {
            onReassignStudentTeacher?.(
              pendingReassign.student.id,
              pendingReassign.teacherId,
            );
            setFeedback(
              `${pendingReassign.student.name} remanejado(a) para ${pendingReassign.teacherName}.`,
            );
          }
          setPendingReassign(null);
        }}
      />
    </div>
  );
}

function CoordinatorQrDialog({
  schoolName,
  schoolSlug,
  portalUrl,
  onClose,
}: {
  schoolName: string;
  schoolSlug: string;
  portalUrl: string;
  onClose: () => void;
}) {
  const { dialogRef } = useAccessibleModal<HTMLDivElement>({ open: true, onClose });
  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      data-testid="school-qr-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`QR Code ${schoolName}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
              QR Code · {schoolName}
            </h3>
            <p className="font-mono text-[11px] text-slate-500">{portalUrl}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar QR Code"
            className="inline-flex min-h-7 min-w-7 items-center justify-center rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 flex justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <img
            src={generateSchoolQrDataUrl(portalUrl, schoolName)}
            alt={`QR Code do portal da escola ${schoolName}`}
            className="h-auto max-w-[232px]"
          />
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Imprimir</span>
          </button>
          <button
            type="button"
            onClick={() => {
              const svg = generateSchoolQrSvg(portalUrl, schoolName);
              const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `qrcode-${schoolSlug}.svg`;
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Baixar SVG</span>
          </button>
        </div>
      </div>
    </div>
  );
}
