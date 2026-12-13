/**
 * @file src/components/LegalDocumentModal.tsx
 * @description Modal acessível e offline-first para leitura da Política de Privacidade e Termos de Serviço em todas as plataformas (Web, PWA, Windows Electron, Android Capacitor e iOS).
 * @exports LegalDocumentModal
 */
import { useEffect, useRef } from 'react';
import {
  ExternalLink,
  FileText,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  getLegalDocument,
  resolveExternalLegalUrl,
  type LegalDocumentType,
} from '../data/legalDocuments';

interface LegalDocumentModalProps {
  docType: LegalDocumentType | null;
  onChangeDocType: (next: LegalDocumentType) => void;
  onClose: () => void;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement,
  );
}

export function LegalDocumentModal({
  docType,
  onChangeDocType,
  onClose,
}: LegalDocumentModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!docType) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (dialog) {
      const focusables = getFocusableElements(dialog);
      focusables[0]?.focus();
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [docType, onClose]);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [docType]);

  if (!docType) return null;

  const doc = getLegalDocument(docType);
  const externalUrl = resolveExternalLegalUrl(docType);

  const handleJumpToSection = (sectionId: string) => {
    const target = scrollBodyRef.current?.querySelector<HTMLElement>(
      `[data-legal-section="${sectionId}"]`,
    );
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="safe-top safe-bottom fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-xs sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        data-testid="legal-document-modal"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
      >
        <header className="shrink-0 border-b border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-700 dark:bg-slate-800/80 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-blue-800 dark:bg-blue-900/60 dark:text-blue-200">
                  {docType === 'privacy' ? (
                    <ShieldCheck className="h-3.5 w-3.5" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  <span>Versão {doc.version}</span>
                </span>
                <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  Vigência: {doc.effectiveDate}
                </span>
              </div>
              <h2
                id="legal-modal-title"
                className="mt-1.5 font-display text-lg font-extrabold leading-tight text-slate-900 dark:text-slate-100 sm:text-xl"
              >
                {doc.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {doc.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar documento legal"
              data-testid="legal-modal-close-btn"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Documentos legais"
            className="mt-3 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={docType === 'privacy'}
              data-testid="legal-tab-privacy"
              onClick={() => onChangeDocType('privacy')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 cursor-pointer ${
                docType === 'privacy'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Política de Privacidade</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={docType === 'terms'}
              data-testid="legal-tab-terms"
              onClick={() => onChangeDocType('terms')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 cursor-pointer ${
                docType === 'terms'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Termos de Serviço</span>
            </button>
          </div>
        </header>

        <div
          ref={scrollBodyRef}
          className="flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5"
        >
          <nav
            aria-label="Seções do documento"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-700 dark:bg-slate-800/50"
          >
            {doc.sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleJumpToSection(sec.id)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-950/60 dark:hover:text-blue-200 cursor-pointer"
              >
                {sec.number}. {sec.title.split('(')[0].trim()}
              </button>
            ))}
          </nav>

          <div className="space-y-5">
            {doc.sections.map((section) => (
              <section
                key={section.id}
                data-legal-section={section.id}
                className="min-w-0 scroll-mt-4 rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-700/80 dark:bg-slate-900/70"
              >
                <h3 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 sm:text-base">
                  {section.number}. {section.title}
                </h3>
                <div className="mt-2 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[13px]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="break-words">
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-1.5 pl-5">
                      {section.bullets.map((b, idx) => (
                        <li key={idx} className="break-words">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.table && (
                    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                      <table className="w-full min-w-[320px] border-collapse text-left text-xs">
                        <thead className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th key={header} className="px-3 py-2 font-bold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                          {section.table.rows.map((row) => (
                            <tr key={row.category}>
                              <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                                {row.category}
                              </td>
                              <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                                {row.retention}
                              </td>
                              <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                                {row.notes}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {section.callout && (
                    <div className="mt-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
                      {section.callout}
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs dark:border-slate-700 dark:bg-slate-800/80 sm:px-6">
          <div className="min-w-0 text-[11px] text-slate-600 dark:text-slate-300">
            Contato:{' '}
            <a
              href={`mailto:${doc.contactEmail}`}
              className="font-semibold text-blue-700 hover:underline dark:text-blue-300"
            >
              {doc.contactEmail}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Imprimir / PDF</span>
            </button>
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="legal-external-link"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Abrir página externa</span>
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
