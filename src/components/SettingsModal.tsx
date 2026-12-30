/**
 * @file src/components/SettingsModal.tsx
 * @description Modal unificado de Configurações: sotaque regional, tema (Claro/Escuro/Sistema), idioma da interface, fonte, fila offline e logout.
 * @exports SettingsModal
 */
import { useEffect, useState } from 'react';
import {
  Bell,
  Download,
  Globe2,
  HardDrive,
  LogOut,
  Monitor,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sun,
  Wifi,
  X,
} from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';
import { recordProductMetric } from '../utils/productAnalytics';
import type { LegalDocumentType } from '../data/legalDocuments';
import { getRegionalAccents } from '../data/regionalAccents';
import { formatAccentOptionLabel } from '../utils/accentPreference';
import type {
  CEFRLevel,
  LanguageCode,
  LanguageCourse,
  Topic,
  UserProfile,
} from '../types/learning';
import { tUi, type UiLocale } from '../utils/i18n';
import type { ThemeMode } from '../utils/theme';
import {
  applyHighContrast,
  loadStoredHighContrast,
  saveHighContrast,
  type FontScale,
} from '../utils/accessibility';
import {
  clearTtsAudioCache,
  getAudioCompressionStats,
  getPreferredAudioRecordingMimeType,
  getTtsCacheStats,
  type AudioCompressionStats,
} from '../utils/audioDb';
import {
  detectNetworkMeteredState,
  downloadCefrPackInBackground,
  getWifiOnlyOfflinePref,
  setWifiOnlyOfflinePref,
} from '../utils/offlineUnitPack';
import {
  isWebPushSupported,
  sendWebPushNotification,
  subscribeToWebPush,
  unsubscribeFromWebPush,
} from '../utils/pushNotifications';

interface SettingsModalProps {
  open: boolean;
  user: UserProfile;
  activeCourse: LanguageCourse;
  activeDialect: string;
  activeLevel?: CEFRLevel;
  activeTopics?: Topic[];
  themeMode: ThemeMode;
  uiLocale: UiLocale;
  fontScale: FontScale;
  highContrast?: boolean;
  pendingOutboxCount?: number;
  hasAppUpdate?: boolean;
  latestAppVersion?: string | null;
  onClose: () => void;
  onChangeDialect: (langCode: LanguageCode, dialectCode: string) => void;
  onCycleTheme: () => void;
  onChangeUiLocale: (locale: UiLocale) => void;
  onChangeFontScale: (scale: FontScale) => void;
  onToggleHighContrast?: () => void;
  onFlushOutbox?: () => void;
  onOpenUpdateModal?: () => void;
  onOpenPrivacyLgpd?: () => void;
  onOpenLegal?: (doc: LegalDocumentType) => void;
  onOpenDownloadModal?: () => void;
  onLogout: () => void;
}

export function SettingsModal({
  open,
  user,
  activeCourse,
  activeDialect,
  activeLevel = 'A1',
  activeTopics = [],
  themeMode,
  uiLocale,
  fontScale,
  highContrast,
  pendingOutboxCount = 0,
  hasAppUpdate = false,
  latestAppVersion = null,
  onClose,
  onChangeDialect,
  onCycleTheme,
  onChangeUiLocale,
  onChangeFontScale,
  onToggleHighContrast,
  onFlushOutbox,
  onOpenUpdateModal,
  onOpenPrivacyLgpd,
  onOpenLegal,
  onOpenDownloadModal,
  onLogout,
}: SettingsModalProps) {
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [activeTab, setActiveTab] = useState<'voice' | 'offline' | 'account'>('voice');
  const [localHighContrast, setLocalHighContrast] = useState<boolean>(() =>
    loadStoredHighContrast(),
  );
  const [wifiOnlyOffline, setWifiOnlyOffline] = useState<boolean>(() =>
    getWifiOnlyOfflinePref(),
  );
  const [bgPackStatus, setBgPackStatus] = useState<string | null>(null);
  const [bgPackDownloading, setBgPackDownloading] = useState(false);
  const [audioStats, setAudioStats] = useState<AudioCompressionStats | null>(null);
  const [ttsStats, setTtsStats] = useState<{ clipCount: number; totalBytes: number } | null>(null);
  const [ttsCacheMsg, setTtsCacheMsg] = useState<string | null>(null);
  const [webPushEnabled, setWebPushEnabled] = useState(false);
  const [webPushLoading, setWebPushLoading] = useState(false);
  const [webPushStatus, setWebPushStatus] = useState<string | null>(null);
  const effectiveHighContrast = highContrast ?? localHighContrast;

  useEffect(() => {
    if (!open) return;
    setActiveTab('voice');
    setConfirmLogout(false);
    let cancelled = false;
    void getAudioCompressionStats().then((stats) => {
      if (!cancelled) setAudioStats(stats);
    });
    void getTtsCacheStats().then((stats) => {
      if (!cancelled) setTtsStats(stats);
    });
    if (isWebPushSupported()) {
      void navigator.serviceWorker
        .getRegistration('/sw.js')
        .then((reg) => reg?.pushManager?.getSubscription() ?? null)
        .then((sub) => {
          if (!cancelled) setWebPushEnabled(Boolean(sub));
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, [open]);

  const { dialogRef, dialogProps } = useAccessibleModal({ open, onClose });

  const handleToggleWebPush = async () => {
    if (webPushLoading) return;
    setWebPushLoading(true);
    setWebPushStatus(null);
    try {
      if (webPushEnabled) {
        const res = await unsubscribeFromWebPush();
        if (res.ok) {
          setWebPushEnabled(false);
          setWebPushStatus('Notificações Web Push desativadas.');
        } else {
          setWebPushStatus(res.error || 'Não foi possível desativar o Web Push.');
        }
      } else {
        const res = await subscribeToWebPush({ userId: user.id, email: user.email });
        if (res.ok) {
          setWebPushEnabled(true);
          recordProductMetric({ type: 'push_opt_in' });
          setWebPushStatus('Web Push VAPID ativado neste navegador!');
        } else {
          setWebPushStatus(res.error || 'Não foi possível ativar o Web Push.');
        }
      }
    } finally {
      setWebPushLoading(false);
    }
  };

  const handleTestWebPush = async () => {
    if (webPushLoading) return;
    setWebPushLoading(true);
    setWebPushStatus(null);
    try {
      const res = await sendWebPushNotification({
        title: 'FluentBridge · Teste Web Push 🔔',
        body: 'Suas notificações VAPID estão funcionando!',
        userId: user.id,
      });
      if (res.ok) {
        setWebPushStatus(`Notificação enviada (${res.sent ?? 0} dispositivo(s)).`);
      } else {
        setWebPushStatus(res.error || 'Falha ao enviar teste Web Push.');
      }
    } finally {
      setWebPushLoading(false);
    }
  };

  const handleToggleWifiOnly = () => {
    const next = !wifiOnlyOffline;
    setWifiOnlyOffline(next);
    setWifiOnlyOfflinePref(next);
  };

  const handleDownloadBgPack = async () => {
    if (bgPackDownloading) return;
    setBgPackDownloading(true);
    setBgPackStatus('Iniciando pacote offline...');
    try {
      const res = await downloadCefrPackInBackground({
        languageCode: activeCourse.code,
        level: activeLevel,
        topics: activeTopics,
        wifiOnly: wifiOnlyOffline,
        dialectCode: activeDialect,
        onProgress: (p) => {
          if (p.pausedForCellular) {
            setBgPackStatus('Pausado: aguardando Wi-Fi (rede móvel detectada).');
          } else {
            setBgPackStatus(
              `Baixando (${p.mode === 'background-fetch' ? 'Background Fetch' : 'Fila'}): ${p.completed}/${p.total}`,
            );
          }
        },
      });
      if (!res.ok && res.reason === 'wifi-required') {
        setBgPackStatus('Pausado: conecte-se ao Wi-Fi para baixar este pacote.');
      } else if (res.ok && (res.count ?? 0) === 0) {
        setBgPackStatus('Nenhuma unidade disponível para download offline neste nível.');
      } else if (res.ok) {
        setBgPackStatus(
          `Pacote ${activeCourse.code.toUpperCase()} ${activeLevel} pronto (${res.count ?? 0} unidades · ${res.mode}).`,
        );
      } else {
        setBgPackStatus('Não foi possível concluir o download offline agora.');
      }
    } finally {
      setBgPackDownloading(false);
    }
  };

  const handleToggleHighContrast = () => {
    if (onToggleHighContrast) {
      onToggleHighContrast();
      return;
    }
    const next = !localHighContrast;
    setLocalHighContrast(next);
    applyHighContrast(next);
    saveHighContrast(next);
  };

  if (!open) return null;

  const regionalAccents = getRegionalAccents(activeCourse.code);
  const ThemeIcon =
    themeMode === 'dark' ? Moon : themeMode === 'light' ? Sun : Monitor;
  const themeLabel =
    themeMode === 'dark' ? 'Escuro' : themeMode === 'light' ? 'Claro' : 'Sistema';

  return (
    <div
      data-testid="settings-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        aria-labelledby="settings-modal-title"
        className="fb-card-primary max-h-[90vh] w-full max-w-lg overflow-y-auto p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="settings-modal-title"
              className="font-display text-lg font-extrabold text-slate-900"
            >
              {tUi(uiLocale, 'settings.title')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {tUi(uiLocale, 'settings.subtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tUi(uiLocale, 'common.close')}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Categorias de configurações"
          className="mt-4 grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800"
        >
          {(
            [
              { id: 'voice', label: 'Voz & Aparência' },
              { id: 'offline', label: 'Offline & Push' },
              { id: 'account', label: 'Conta & Legal' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`settings-tab-${tab.id}`}
                data-testid={`settings-tab-${tab.id}`}
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-2 py-2 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer ${
                  active
                    ? 'bg-white text-blue-700 shadow-2xs dark:bg-slate-900 dark:text-blue-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-4">
          {activeTab === 'voice' && (
            <div role="tabpanel" aria-labelledby="settings-tab-voice" className="space-y-4">
          {/* 1. Voz & Sotaque Regional */}
          <section className="fb-card-secondary p-4 space-y-2">
            <div className="flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-indigo-600" />
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                {tUi(uiLocale, 'settings.voiceSection')} · {activeCourse.namePt}
              </h3>
            </div>
            <p className="text-[11px] text-slate-500">
              {tUi(uiLocale, 'settings.voiceHelp')}
            </p>
            <select
              data-testid="settings-accent-select"
              aria-label={`Sotaque regional de ${activeCourse.namePt}`}
              value={activeDialect}
              onChange={(e) => onChangeDialect(activeCourse.code, e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-800"
            >
              {regionalAccents.map((acc) => (
                <option key={acc.code} value={acc.code}>
                  {formatAccentOptionLabel(acc)}
                </option>
              ))}
            </select>
          </section>

          {/* 2. Aparência & Acessibilidade */}
          <section className="fb-card-secondary p-4 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {tUi(uiLocale, 'settings.appearanceSection')}
            </h3>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                {tUi(uiLocale, 'settings.themeLabel')}
              </span>
              <button
                type="button"
                data-testid="settings-theme-btn"
                onClick={onCycleTheme}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ThemeIcon className="h-3.5 w-3.5 text-blue-600" />
                <span>{themeLabel}</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                {tUi(uiLocale, 'a11y.uiLang')}
              </span>
              <div className="flex gap-1">
                {(['pt', 'en', 'es'] as const).map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    data-testid={`ui-locale-${loc}`}
                    onClick={() => onChangeUiLocale(loc)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase cursor-pointer ${
                      uiLocale === loc
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                {tUi(uiLocale, 'a11y.fontScale')}
              </span>
              <div className="flex gap-1">
                {(
                  [
                    { id: 'sm', label: 'A-' },
                    { id: 'md', label: 'A' },
                    { id: 'lg', label: 'A+' },
                    { id: 'xl', label: 'A++' },
                  ] as const
                ).map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    data-testid={`font-scale-${sc.id}`}
                    onClick={() => onChangeFontScale(sc.id)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-bold cursor-pointer ${
                      fontScale === sc.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-600 ring-1 ring-slate-200'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                Alto Contraste AAA
              </span>
              <button
                type="button"
                data-testid="toggle-high-contrast-aaa"
                aria-pressed={effectiveHighContrast}
                onClick={handleToggleHighContrast}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  effectiveHighContrast
                    ? 'bg-slate-950 text-amber-300 ring-2 ring-amber-400'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {effectiveHighContrast ? 'Ativado (AAA)' : 'Desativado'}
              </button>
            </div>
          </section>
            </div>
          )}

          {activeTab === 'account' && (
            <div role="tabpanel" aria-labelledby="settings-tab-account" className="space-y-4">
          {/* 3. App, Offline & Privacidade */}
          <section className="fb-card-secondary p-4 space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {tUi(uiLocale, 'settings.appSection')}
            </h3>

            {pendingOutboxCount > 0 && onFlushOutbox && (
              <button
                type="button"
                data-testid="sidebar-flush-outbox-btn"
                onClick={onFlushOutbox}
                className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
              >
                <span>{tUi(uiLocale, 'settings.syncOffline')}</span>
                <span className="rounded-full bg-amber-600 px-2 py-0.5 font-mono text-[10px] text-white">
                  {pendingOutboxCount}
                </span>
              </button>
            )}

            {onOpenUpdateModal && (
              <button
                type="button"
                data-testid="sidebar-update-app-btn"
                onClick={() => {
                  onClose();
                  onOpenUpdateModal();
                }}
                className="flex w-full items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{tUi(uiLocale, 'nav.updateApp')}</span>
                </span>
                {hasAppUpdate && latestAppVersion && (
                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] text-white">
                    v{latestAppVersion}
                  </span>
                )}
              </button>
            )}

            {onOpenPrivacyLgpd && (
              <button
                type="button"
                data-testid="sidebar-privacy-lgpd-btn"
                onClick={() => {
                  onClose();
                  onOpenPrivacyLgpd();
                }}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{tUi(uiLocale, 'settings.lgpd')}</span>
                </span>
              </button>
            )}

            {onOpenDownloadModal && (
              <button
                type="button"
                data-testid="sidebar-download-app-btn"
                onClick={() => {
                  onClose();
                  onOpenDownloadModal();
                }}
                className="flex w-full items-center justify-between rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2.5 text-xs font-bold text-blue-700 hover:bg-blue-100 cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Download className="h-3.5 w-3.5" />
                  <span>{tUi(uiLocale, 'nav.downloadApp')}</span>
                </span>
              </button>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <a
                href="./privacidade.html"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="settings-privacy-link"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('privacy');
                  }
                }}
                className="inline-flex min-h-[24px] items-center font-semibold text-blue-700 underline-offset-2 hover:underline dark:text-blue-300"
              >
                Política de Privacidade
              </a>
              <a
                href="./termos.html"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="settings-terms-link"
                onClick={(e) => {
                  if (onOpenLegal) {
                    e.preventDefault();
                    onOpenLegal('terms');
                  }
                }}
                className="inline-flex min-h-[24px] items-center font-semibold text-blue-700 underline-offset-2 hover:underline dark:text-blue-300"
              >
                Termos de Serviço
              </a>
            </div>
          </section>
            </div>
          )}

          {activeTab === 'offline' && (
            <div role="tabpanel" aria-labelledby="settings-tab-offline" className="space-y-4">
          {pendingOutboxCount > 0 && onFlushOutbox && (
            <button
              type="button"
              data-testid="settings-flush-outbox-btn"
              onClick={onFlushOutbox}
              className="flex w-full items-center justify-between rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
            >
              <span>{tUi(uiLocale, 'settings.syncOffline')}</span>
              <span className="rounded-full bg-amber-600 px-2 py-0.5 font-mono text-[10px] text-white">
                {pendingOutboxCount}
              </span>
            </button>
          )}
          {/* 3b. Pacotes Offline CEFR & Compressão de Áudio */}
          <section className="fb-card-secondary p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HardDrive className="h-4 w-4 text-emerald-600" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Pacotes Offline CEFR &amp; Compressão de Áudio
                </h3>
              </div>
              <span className="font-mono text-[10px] font-bold text-slate-500">
                {detectNetworkMeteredState().isWifiLikely ? 'Wi-Fi / Livre' : 'Rede Móvel'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                <Wifi className="h-3.5 w-3.5 text-blue-600" />
                <span>Baixar pacotes apenas no Wi-Fi</span>
              </span>
              <button
                type="button"
                data-testid="offline-wifi-only-toggle"
                aria-pressed={wifiOnlyOffline}
                onClick={handleToggleWifiOnly}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  wifiOnlyOffline
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {wifiOnlyOffline ? 'Somente Wi-Fi' : 'Qualquer rede'}
              </button>
            </div>

            <button
              type="button"
              data-testid="offline-bg-pack-btn"
              disabled={bgPackDownloading}
              onClick={() => void handleDownloadBgPack()}
              className="flex w-full items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs font-bold text-indigo-800 hover:bg-indigo-100 disabled:opacity-60 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Download className="h-3.5 w-3.5" />
                <span>
                  {bgPackDownloading
                    ? 'Baixando pacote em segundo plano...'
                    : `Baixar pacote ${activeCourse.code.toUpperCase()} (${activeLevel}) em segundo plano`}
                </span>
              </span>
            </button>

            {bgPackStatus && (
              <p className="text-[11px] font-medium text-slate-600">{bgPackStatus}</p>
            )}

            <div className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-[11px] text-slate-600">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700">Cache de Áudio (gzip / Opus)</span>
                <span className="font-mono text-[10px] text-slate-500">
                  {getPreferredAudioRecordingMimeType()}
                </span>
              </div>
              {audioStats ? (
                <p className="mt-1">
                  {audioStats.count} clipes ·{' '}
                  {Math.round(audioStats.compressedBytes / 1024)} KB (de{' '}
                  {Math.round(audioStats.originalBytes / 1024)} KB) ·{' '}
                  <strong className="text-emerald-700">
                    {audioStats.savedPercent}% economizado
                  </strong>
                </p>
              ) : (
                <p className="mt-1 text-slate-400">Calculando estatísticas...</p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-[11px] text-slate-600">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-700">Cache de Vozes TTS (tts-v7)</span>
                <button
                  type="button"
                  data-testid="clear-tts-cache-btn"
                  onClick={() => {
                    void clearTtsAudioCache().then((removed) => {
                      setTtsStats({ clipCount: 0, totalBytes: 0 });
                      setTtsCacheMsg(
                        removed > 0
                          ? `${removed} áudio(s) TTS removidos (gravações de Speaking preservadas).`
                          : 'Cache TTS já está vazio.',
                      );
                    });
                  }}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-[10px] font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  Limpar cache TTS
                </button>
              </div>
              <p className="mt-1">
                {ttsStats
                  ? `${ttsStats.clipCount} áudio(s) · ${Math.round(ttsStats.totalBytes / 1024)} KB`
                  : 'Calculando...'}
              </p>
              {ttsCacheMsg && (
                <p className="mt-1 font-medium text-emerald-700">{ttsCacheMsg}</p>
              )}
            </div>
          </section>

          {/* 3c. Notificações Web Push (VAPID) */}
          <section className="fb-card-secondary p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-amber-600" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                  Notificações Web Push (VAPID)
                </h3>
              </div>
              <button
                type="button"
                data-testid="web-push-toggle"
                aria-pressed={webPushEnabled}
                disabled={webPushLoading}
                onClick={() => void handleToggleWebPush()}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer disabled:opacity-60 ${
                  webPushEnabled
                    ? 'bg-emerald-600 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {webPushEnabled ? 'Ativado' : 'Ativar Push'}
              </button>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-600">
                Receba lembretes de aulas ao vivo e ofensiva mesmo com a aba fechada.
              </span>
              <button
                type="button"
                data-testid="web-push-test-btn"
                disabled={webPushLoading}
                onClick={() => void handleTestWebPush()}
                className="shrink-0 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 disabled:opacity-60 cursor-pointer"
              >
                Testar Push
              </button>
            </div>
            {webPushStatus && (
              <p className="text-[11px] font-medium text-slate-600">{webPushStatus}</p>
            )}
            <p
              data-testid="web-push-reminder-status"
              className="text-[11px] text-slate-500"
            >
              {webPushEnabled
                ? 'Sincronização automática ativa: aulas ao vivo (T-15m) e revisões SRS pendentes.'
                : 'Ative o Push para receber lembretes automáticos de aulas (T-15m) e revisão SRS.'}
            </p>
          </section>
            </div>
          )}

          {activeTab === 'account' && (
          <>
          {/* 4. Conta (confirmação em 2 cliques para evitar saída acidental) */}
          <section className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <div>
              <p className="text-xs font-bold text-slate-800">{user.name}</p>
              <p className="text-[11px] text-slate-500">{user.email}</p>
            </div>
            {confirmLogout ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setConfirmLogout(false)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {tUi(uiLocale, 'common.cancel')}
                </button>
                <button
                  type="button"
                  data-testid="settings-confirm-logout-btn"
                  onClick={() => {
                    onClose();
                    onLogout();
                  }}
                  className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-rose-700 cursor-pointer"
                >
                  {tUi(uiLocale, 'settings.logoutConfirm')}
                </button>
              </div>
            ) : (
              <button
                type="button"
                data-testid="settings-logout-btn"
                onClick={() => setConfirmLogout(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{tUi(uiLocale, 'settings.logout')}</span>
              </button>
            )}
          </section>
          </>
          )}
        </div>
      </div>
    </div>
  );
}
