/**
 * @file src/components/admin/AdminSchoolCodesCard.tsx
 * @description Cartão de gestão do Código de Cadastro de Professor exclusivo do Administrador Mestre.
 * @exports AdminSchoolCodesCard
 */
import { useState } from 'react';
import { Check, Copy, KeyRound, RefreshCw } from 'lucide-react';

function generateRandomTeacherCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(8);
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const chars = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
  return `PROF-${chars.slice(0, 4)}-${chars.slice(4)}`;
}

interface AdminSchoolCodesCardProps {
  activeTeacherCode: string;
  onUpdateTeacherAccessCode: (nextCode: string) => void;
}

export function AdminSchoolCodesCard({
  activeTeacherCode,
  onUpdateTeacherAccessCode,
}: AdminSchoolCodesCardProps) {
  const [codeDraft, setCodeDraft] = useState(activeTeacherCode);
  const [codeCopied, setCodeCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeTeacherCode);
      setCodeCopied(true);
      window.setTimeout(() => setCodeCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section className="rounded-3xl border border-amber-200 bg-white p-6 shadow-xs lg:col-span-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
          <KeyRound className="h-5 w-5 text-amber-600" />
          <span>Código de Cadastro de Professor</span>
        </h2>
        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
          Visível só p/ Admin
        </span>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
        Passe este código apenas para professores autorizados criarem conta docente na tela de cadastro. Você pode alterá-lo a qualquer momento.
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <div>
          <p className="text-[11px] font-bold text-amber-900 uppercase">
            Código Atual Ativo
          </p>
          <p className="mt-0.5 font-mono text-xl font-extrabold tracking-wider text-amber-950">
            {activeTeacherCode || 'Desativado (nenhum código ativo)'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleCopyCode()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-800 cursor-pointer"
        >
          {codeCopied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copiado!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copiar código</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={codeDraft}
          onChange={(e) => setCodeDraft(e.target.value.toUpperCase())}
          placeholder="Ex: PROF-ESCOLA-2026"
          className="flex-1 rounded-xl border border-slate-300 px-3 py-2 font-mono text-xs font-bold uppercase"
        />
        <button
          type="button"
          onClick={() => {
            if (codeDraft.trim().length >= 4) {
              onUpdateTeacherAccessCode(codeDraft.trim().toUpperCase());
            }
          }}
          className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
        >
          Salvar novo código
        </button>
        <button
          type="button"
          onClick={() => {
            const generated = generateRandomTeacherCode();
            setCodeDraft(generated);
            onUpdateTeacherAccessCode(generated);
          }}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Gerar código</span>
        </button>
      </div>
    </section>
  );
}
