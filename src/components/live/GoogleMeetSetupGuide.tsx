/**
 * @file src/components/live/GoogleMeetSetupGuide.tsx
 * @description Guia colapsável em 2 modos para uso imediato (Jitsi, Meet, Teams) e configuração OAuth da integração automática Google Meet + Calendar API.
 * @exports GoogleMeetSetupGuide
 */
import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  HelpCircle,
  KeyRound,
  Zap,
} from 'lucide-react';

const WORKER_CALLBACK_URI =
  'https://fluentbridge-api.silaswf.workers.dev/api/google-meet/callback';

export function GoogleMeetSetupGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<'instant' | 'oauth'>('instant');
  const [copiedUri, setCopiedUri] = useState(false);

  const handleCopyUri = async () => {
    try {
      await navigator.clipboard.writeText(WORKER_CALLBACK_URI);
      setCopiedUri(true);
      setTimeout(() => setCopiedUri(false), 2000);
    } catch {
      // Clipboard API indisponível no contexto atual
    }
  };

  return (
    <div
      data-testid="google-meet-setup-guide"
      className="rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-700 dark:bg-slate-900"
    >
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-2 rounded-2xl px-5 py-3.5 text-left text-xs font-bold text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-800/70 cursor-pointer"
      >
        <span className="inline-flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>
            Guia de Plataformas: Uso Imediato (Zero Config) &amp; Integração Google Meet 1 Clique
          </span>
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-slate-600 dark:text-slate-300" />
        ) : (
          <ChevronDown className="h-4 w-4 text-slate-600 dark:text-slate-300" />
        )}
      </button>

      {isOpen && (
        <div className="space-y-4 border-t border-slate-200 p-5 text-xs dark:border-slate-700">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveMode('instant')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                activeMode === 'instant'
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              <span>Modo A — Uso Imediato (Zero Configuração)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveMode('oauth')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                activeMode === 'oauth'
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              <span>Modo B — Integração Automática Google Meet + Calendar API (1 Clique)</span>
            </button>
          </div>

          {activeMode === 'instant' ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-800/60 dark:bg-emerald-950/30">
                <p className="font-bold text-emerald-900 dark:text-emerald-300">
                  1. Jitsi Integrado (1 clique)
                </p>
                <ol className="mt-1.5 list-inside list-decimal space-y-1 text-slate-700 dark:text-slate-300">
                  <li>Selecione <strong>Jitsi Integrado</strong> na plataforma.</li>
                  <li>Clique em <strong>Agendar Aula</strong> (sem link externo necessário).</li>
                  <li>Clique em <strong>Entrar na Sala</strong> para abrir o vídeo dentro do FluentBridge.</li>
                </ol>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 dark:border-blue-800/60 dark:bg-blue-950/30">
                <p className="font-bold text-blue-900 dark:text-blue-300">
                  2. Google Meet (Link + Agenda)
                </p>
                <ol className="mt-1.5 list-inside list-decimal space-y-1 text-slate-700 dark:text-slate-300">
                  <li>
                    Acesse{' '}
                    <a
                      href="https://meet.google.com/new"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono font-bold text-blue-700 underline dark:text-blue-300"
                    >
                      meet.google.com/new
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    .
                  </li>
                  <li>Cole o link gerado no campo <strong>Link da Reunião</strong> e agende.</li>
                  <li>Use os botões <strong>Google Calendar</strong> ou <strong>Baixar .ics</strong> para enviar o convite.</li>
                </ol>
              </div>

              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 dark:border-indigo-800/60 dark:bg-indigo-950/30">
                <p className="font-bold text-indigo-900 dark:text-indigo-300">
                  3. Microsoft Teams (Escolas/Empresas)
                </p>
                <ol className="mt-1.5 list-inside list-decimal space-y-1 text-slate-700 dark:text-slate-300">
                  <li>Crie a reunião no Microsoft Teams ou Teams Free.</li>
                  <li>Cole o link <code className="font-mono">teams.microsoft.com/l/meetup-join/...</code>.</li>
                  <li>Exporte o convite <strong>.ics</strong> para Outlook ou Google Calendar.</li>
                </ol>
              </div>
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-800/60 dark:bg-blue-950/20">
              <p className="font-bold text-blue-900 dark:text-blue-200">
                Passo a passo no Google Cloud Console + Cloudflare Worker
              </p>
              <ol className="list-inside list-decimal space-y-2 text-slate-700 dark:text-slate-300">
                <li>
                  No <strong>Google Cloud Console</strong>, selecione seu projeto e ative a{' '}
                  <strong>Google Calendar API</strong> em <em>APIs &amp; Services &gt; Library</em>.
                </li>
                <li>
                  Em <em>APIs &amp; Services &gt; Credentials</em>, crie um{' '}
                  <strong>OAuth Client ID</strong> do tipo <strong>Web application</strong>.
                </li>
                <li>
                  Adicione exatamente esta <strong>Authorized redirect URI</strong>:
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <code className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                      {WORKER_CALLBACK_URI}
                    </code>
                    <button
                      type="button"
                      onClick={handleCopyUri}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {copiedUri ? (
                        <>
                          <CheckCircle2 className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copiar URI</span>
                        </>
                      )}
                    </button>
                  </div>
                </li>
                <li>
                  Configure os secrets no Worker via terminal:
                  <pre className="mt-1.5 overflow-x-auto rounded-lg border border-slate-300 bg-slate-900 p-2.5 font-mono text-[11px] text-slate-100 dark:border-slate-700">
                    {`wrangler secret put GOOGLE_CLIENT_ID\nwrangler secret put GOOGLE_CLIENT_SECRET\n# Opcional (para conta fixa do professor):\nwrangler secret put GOOGLE_REFRESH_TOKEN`}
                  </pre>
                </li>
                <li>
                  Volte ao agendador abaixo, selecione <strong>Google Meet</strong> e conecte sua conta Google. Depois disso, o botão{' '}
                  <strong>Gerar Meet + Calendar (1 clique)</strong> criará o evento e o link automaticamente.
                </li>
              </ol>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
