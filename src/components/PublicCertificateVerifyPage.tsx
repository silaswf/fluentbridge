/**
 * @file src/components/PublicCertificateVerifyPage.tsx
 * @description Portal público sem login para verificação de autenticidade de certificados CEFR por código ou hash SHA-256.
 * @exports PublicCertificateVerifyPage
 */
import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Fingerprint,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { UserProfile } from '../types/learning';
import {
  verifyCertificateOnline,
  type CertificateVerificationResult,
} from '../utils/certificateVerification';
import { buildQrCodeDataUrl } from '../utils/qrCodeSvg';

interface PublicCertificateVerifyPageProps {
  initialCert?: string;
  localUsers?: UserProfile[];
  onBackToApp: () => void;
}

export function PublicCertificateVerifyPage({
  initialCert,
  localUsers = [],
  onBackToApp,
}: PublicCertificateVerifyPageProps) {
  const [query, setQuery] = useState<string>(() => {
    if (initialCert) return initialCert;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('cert') ?? '';
    }
    return '';
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CertificateVerificationResult | null>(null);

  const runVerification = async (target: string) => {
    const trimmed = target.trim();
    if (!trimmed) {
      setResult({
        valid: false,
        source: 'none',
        error: 'Informe o código do certificado ou hash SHA-256.',
      });
      return;
    }
    setLoading(true);
    try {
      const res = await verifyCertificateOnline(trimmed, localUsers);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query.trim()) {
      void runVerification(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runVerification(query);
  };

  return (
    <div
      data-testid="public-cert-page"
      className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xs">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-slate-900">
                FluentBridge · Verificação Pública
              </p>
              <p className="text-xs text-slate-500">
                Validação criptográfica de certificados CEFR (SHA-256)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToApp}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-100 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Voltar para o FluentBridge</span>
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4"
        >
          <div>
            <label
              htmlFor="public-cert-input"
              className="block text-xs font-bold uppercase tracking-wide text-slate-500"
            >
              Código de Verificação ou Hash SHA-256
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="public-cert-input"
                data-testid="public-cert-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex.: FB-A1-2026-XYZ ou hash SHA-256 de 64 caracteres"
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-blue-500 focus:bg-white dark:bg-slate-900 focus:outline-none"
              />
              <button
                type="submit"
                data-testid="public-cert-verify-btn"
                disabled={loading}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>{loading ? 'Verificando...' : 'Verificar'}</span>
              </button>
            </div>
          </div>
        </form>

        {result && result.valid && result.certificate && (
          <section
            data-testid="public-cert-valid-card"
            className="rounded-3xl border border-emerald-300 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                Certificado Autêntico e Válido
              </span>
              <span className="font-mono text-xs font-bold text-slate-500">
                Fonte: {result.source === 'worker' ? 'Registro Oficial Cloud' : 'Registro Local'}
              </span>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Titular da Certificação
                </p>
                <h2 className="font-display text-2xl font-extrabold text-slate-900">
                  {result.certificate.studentName}
                </h2>
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  <Award className="h-4 w-4" />
                  Nível CEFR {result.certificate.level} · Idioma:{' '}
                  {result.certificate.languageCode.toUpperCase()}
                </p>
              </div>

              <img
                src={buildQrCodeDataUrl(
                  typeof window !== 'undefined'
                    ? `${window.location.origin}/verificar?cert=${encodeURIComponent(result.certificate.verificationCode)}`
                    : result.certificate.verificationCode,
                  92,
                )}
                alt="QR Code do certificado"
                className="h-24 w-24 rounded-xl border border-slate-200 bg-white dark:bg-slate-900 p-1"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-3.5">
                <p className="text-[11px] font-bold uppercase text-slate-400">Instituição</p>
                <p className="mt-0.5 text-sm font-bold text-slate-800">
                  {result.certificate.schoolName || 'FluentBridge'}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5">
                <p className="text-[11px] font-bold uppercase text-slate-400">Emitido por</p>
                <p className="mt-0.5 text-sm font-bold text-slate-800">
                  {result.certificate.issuedBy}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5">
                <p className="text-[11px] font-bold uppercase text-slate-400">Data de Emissão</p>
                <p className="mt-0.5 text-sm font-bold text-slate-800">
                  {new Date(result.certificate.issuedAt).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3.5">
                <p className="text-[11px] font-bold uppercase text-slate-400">
                  Desempenho &amp; Carga
                </p>
                <p className="mt-0.5 text-sm font-bold text-slate-800">
                  {result.certificate.avgScore}% média · {result.certificate.totalHours}h
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-slate-500">
                <Fingerprint className="h-3.5 w-3.5 text-blue-600" />
                <span>Impressão Digital SHA-256</span>
              </div>
              <p className="mt-1 break-all font-mono text-xs text-slate-700">
                {result.certificate.sha256Hash}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-500">
                Código: {result.certificate.verificationCode}
              </p>
            </div>
          </section>
        )}

        {result && !result.valid && (
          <section
            data-testid="public-cert-invalid-card"
            className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-900"
          >
            <div className="flex items-center gap-2 font-bold">
              <AlertTriangle className="h-5 w-5 text-rose-600" />
              <span>Certificado não encontrado ou inválido</span>
            </div>
            <p className="mt-1.5 text-xs text-rose-800">
              {result.error ||
                'Não localizamos nenhum certificado correspondente ao código ou hash informado. Verifique os caracteres e tente novamente.'}
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
