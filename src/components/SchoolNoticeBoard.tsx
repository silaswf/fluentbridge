/**
 * @file src/components/SchoolNoticeBoard.tsx
 * @description Mural de avisos escolares isolado por schoolId (fixados primeiro), com modo de gestão para professores e coordenadores publicarem ou removerem comunicados.
 * @exports SchoolNoticeBoard
 */
import { useMemo, useState, type FormEvent } from 'react';
import { Megaphone, Pin, Plus, Trash2 } from 'lucide-react';
import type { SchoolNotice } from '../types/learning';

interface SchoolNoticeBoardProps {
  schoolId: string;
  notices: SchoolNotice[];
  canManage?: boolean;
  authorName?: string;
  onCreateNotice?: (notice: Omit<SchoolNotice, 'id' | 'createdAt'>) => void;
  onDeleteNotice?: (noticeId: string) => void;
  className?: string;
}

export function SchoolNoticeBoard({
  schoolId,
  notices,
  canManage = false,
  authorName = 'Coordenação',
  onCreateNotice,
  onDeleteNotice,
  className = '',
}: SchoolNoticeBoardProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [pinned, setPinned] = useState(false);

  const visibleNotices = useMemo(() => {
    const nowMs = Date.now();
    return notices
      .filter((n) => n.schoolId === schoolId)
      .filter((n) => {
        if (!n.expiresAt) return true;
        const exp = Date.parse(n.expiresAt);
        return Number.isNaN(exp) || exp > nowMs;
      })
      .slice()
      .sort((a, b) => {
        const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
        if (pinDiff !== 0) return pinDiff;
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [notices, schoolId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanTitle || !cleanBody || !onCreateNotice) return;
    onCreateNotice({
      schoolId,
      authorName,
      title: cleanTitle,
      body: cleanBody,
      pinned,
    });
    setTitle('');
    setBody('');
    setPinned(false);
  };

  return (
    <section
      data-testid="school-notice-board"
      aria-label="Mural de avisos da escola"
      className={`rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Megaphone className="h-4.5 w-4.5" />
          </span>
          <div>
            <h3 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
              Mural de Avisos da Escola
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Comunicados oficiais da sua unidade escolar
            </p>
          </div>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {visibleNotices.length} aviso(s)
        </span>
      </div>

      {canManage && onCreateNotice && (
        <form
          onSubmit={handleSubmit}
          data-testid="school-notice-form"
          className="mt-4 space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-700 dark:bg-slate-800/60"
        >
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título do comunicado..."
              aria-label="Título do comunicado"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={pinned}
                onChange={(e) => setPinned(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <Pin className="h-3.5 w-3.5 text-amber-500" />
              <span>Fixar</span>
            </label>
          </div>

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={2}
            placeholder="Escreva a mensagem para alunos e professores..."
            aria-label="Mensagem do comunicado"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!title.trim() || !body.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-indigo-500 dark:hover:bg-indigo-600 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Publicar aviso</span>
            </button>
          </div>
        </form>
      )}

      {visibleNotices.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-400">
          Nenhum aviso publicado para esta escola no momento.
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {visibleNotices.map((notice) => (
            <li
              key={notice.id}
              data-testid={`school-notice-item-${notice.id}`}
              className={`rounded-2xl border p-3.5 transition-colors ${
                notice.pinned
                  ? 'border-amber-200 bg-amber-50/70 dark:border-amber-800/80 dark:bg-amber-950/30'
                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-800/60'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {notice.pinned && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-900/70 dark:text-amber-200">
                        <Pin className="h-3 w-3" />
                        Fixado
                      </span>
                    )}
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                      {notice.title}
                    </h4>
                  </div>
                  <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {notice.body}
                  </p>
                  <p className="mt-2 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    Por {notice.authorName}
                  </p>
                </div>

                {canManage && onDeleteNotice && (
                  <button
                    type="button"
                    onClick={() => onDeleteNotice(notice.id)}
                    aria-label={`Remover aviso ${notice.title}`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-rose-200 bg-white text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:bg-slate-900 dark:text-rose-400 dark:hover:bg-rose-950/60 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
