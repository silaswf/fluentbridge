/**
 * @file src/components/live/LiveSessionSchedulerForm.tsx
 * @description Formulário em 2 etapas para agendamento de aulas ao vivo com data dinâmica, status Google Meet/Calendar API e geração em 1 clique.
 * @exports LiveSessionSchedulerForm
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Link2,
  Loader2,
  Plus,
  Sparkles,
  Unlink,
} from 'lucide-react';
import {
  createGoogleMeetCalendarEvent,
  disconnectGoogleMeet,
  fetchGoogleMeetStatus,
  getGoogleMeetAuthUrl,
  type GoogleMeetStatusResult,
} from '../../utils/googleMeetClient';
import { DEFAULT_BACKEND_API_URL } from '../../config/appConfig';
import type {
  ClassGroup,
  LanguageCode,
  LiveSessionRecord,
  UserProfile,
} from '../../types/learning';

type LiveProvider = NonNullable<LiveSessionRecord['provider']>;

interface LiveSessionSchedulerFormProps {
  currentUser: UserProfile;
  activeLanguage: LanguageCode;
  classes: ClassGroup[];
  students: UserProfile[];
  onCreateSession: (payload: Omit<LiveSessionRecord, 'id' | 'createdAt'>) => void;
  onUpdateGoogleCalendarLink?: (connected: boolean, email?: string) => void;
}

function getDefaultScheduledAt(): string {
  const d = new Date(Date.now() + 60 * 60_000);
  d.setMinutes(0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getConnStorageKey(email?: string): string {
  const clean = String(email || '').trim().toLowerCase();
  return clean ? `fb_google_meet_conn_v1:${clean}` : 'fb_google_meet_conn_v1';
}

interface StoredGoogleConn {
  connected?: boolean;
  email?: string;
  accessToken?: string;
  expiresAt?: number;
  /** `true` somente quando o Worker confirmou o refresh_token no R2. */
  persisted?: boolean;
}

function readStoredGoogleConn(email?: string): StoredGoogleConn {
  try {
    const raw = localStorage.getItem(getConnStorageKey(email));
    if (!raw) return {};
    return (JSON.parse(raw) as StoredGoogleConn) || {};
  } catch {
    return {};
  }
}

function writeStoredGoogleConn(email: string | undefined, data: StoredGoogleConn): void {
  try {
    localStorage.setItem(getConnStorageKey(email), JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

function clearStoredGoogleConn(email?: string): void {
  try {
    localStorage.removeItem(getConnStorageKey(email));
    sessionStorage.removeItem('fb_google_meet_token');
  } catch {
    // ignore storage errors
  }
}

export function LiveSessionSchedulerForm({
  currentUser,
  activeLanguage,
  classes,
  students,
  onCreateSession,
  onUpdateGoogleCalendarLink,
}: LiveSessionSchedulerFormProps) {
  const effectiveCalendarEmail = (
    currentUser.googleCalendarEmail ||
    currentUser.email ||
    ''
  ).trim();
  const [title, setTitle] = useState('');
  const [scheduledAt, setScheduledAt] = useState(getDefaultScheduledAt);
  const [durationMin, setDurationMin] = useState(50);
  const [targetType, setTargetType] = useState<'vip' | 'class'>('vip');
  const [targetId, setTargetId] = useState('');
  const [provider, setProvider] = useState<LiveProvider>('jitsi');
  const [meetingUrl, setMeetingUrl] = useState('');
  const [calendarEventUrl, setCalendarEventUrl] = useState('');

  const [meetStatus, setMeetStatus] = useState<GoogleMeetStatusResult | null>(() => {
    const cached = readStoredGoogleConn(effectiveCalendarEmail);
    if ((cached.connected && cached.persisted !== false) || currentUser.googleCalendarConnected) {
      return {
        ok: true,
        configured: true,
        connected: true,
        email: cached.email || effectiveCalendarEmail || undefined,
        fallbackRequired: false,
      };
    }
    return null;
  });
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [authRequired, setAuthRequired] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const [awaitingOAuth, setAwaitingOAuth] = useState(false);
  const [generatingMeet, setGeneratingMeet] = useState(false);
  const [googleAccessToken, setGoogleAccessToken] = useState<string>(() => {
    const cached = readStoredGoogleConn(effectiveCalendarEmail);
    if (cached.accessToken && (!cached.expiresAt || cached.expiresAt > Date.now())) {
      return cached.accessToken;
    }
    return '';
  });
  const [meetFeedback, setMeetFeedback] = useState<{
    type: 'success' | 'fallback' | 'error';
    message: string;
    quickUrl?: string;
  } | null>(null);
  const linkSyncedRef = useRef<string>('');
  // Refs evitam que o callback inline do pai (nova identidade a cada render) re-dispare
  // a consulta de status em loop (causa de 429 e perda do estado "conectado").
  const onUpdateLinkRef = useRef(onUpdateGoogleCalendarLink);
  const currentUserRef = useRef(currentUser);
  const meetStatusRef = useRef<GoogleMeetStatusResult | null>(null);
  const lastStatusFetchAtRef = useRef(0);
  const awaitingOAuthRef = useRef(false);
  const revalidatingRef = useRef(false);
  onUpdateLinkRef.current = onUpdateGoogleCalendarLink;
  currentUserRef.current = currentUser;
  meetStatusRef.current = meetStatus;

  const syncMeetStatusFromServer = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoadingStatus(true);
    lastStatusFetchAtRef.current = Date.now();
    try {
      const res = await fetchGoogleMeetStatus(undefined, effectiveCalendarEmail || undefined);
      if (!res.ok) {
        // Falha (sessão na nuvem ausente, 429, rede): nunca esconde o botão de conectar nem desconecta.
        setAuthRequired(res.reason === 'auth_required');
        if (!meetStatusRef.current?.ok) {
          setMeetStatus({ ok: true, configured: true, connected: false, fallbackRequired: false });
        }
        return Boolean(meetStatusRef.current?.ok && meetStatusRef.current.connected);
      }
      setAuthRequired(false);
      setMeetStatus(res);
      if (res.connected) {
        // Chave/localStorage = conta do painel (estável). Exibição = conta Google autorizada.
        const resolvedEmail = res.accountEmail || res.email || effectiveCalendarEmail;
        const displayEmail = res.googleEmail || res.email || resolvedEmail;
        const prev = readStoredGoogleConn(resolvedEmail);
        writeStoredGoogleConn(resolvedEmail, {
          ...prev,
          connected: true,
          persisted: true,
          email: displayEmail || undefined,
        });
        setAwaitingOAuth(false);
        const syncKey = `1:${resolvedEmail}`;
        const user = currentUserRef.current;
        const notifyLink = onUpdateLinkRef.current;
        if (
          notifyLink &&
          linkSyncedRef.current !== syncKey &&
          (!user.googleCalendarConnected ||
            (resolvedEmail && user.googleCalendarEmail !== resolvedEmail))
        ) {
          linkSyncedRef.current = syncKey;
          notifyLink(true, resolvedEmail || undefined);
        }
        return true;
      }
      const prev = readStoredGoogleConn(effectiveCalendarEmail);
      if (!prev.accessToken || (prev.expiresAt && prev.expiresAt <= Date.now())) {
        clearStoredGoogleConn(effectiveCalendarEmail);
        setGoogleAccessToken('');
      }
      return false;
    } finally {
      if (showSpinner) setLoadingStatus(false);
    }
  }, [effectiveCalendarEmail]);

  /**
   * Revalida o status no servidor tentando várias vezes (gravação do Worker pode levar 1–2s).
   * Usado no retorno do OAuth (Android/web) e após o callback, para nunca depender de postMessage.
   */
  const revalidateUntilConnected = useCallback(
    async (attempts = 6, delayMs = 1200): Promise<boolean> => {
      if (revalidatingRef.current) return Boolean(meetStatusRef.current?.ok && meetStatusRef.current.connected);
      revalidatingRef.current = true;
      try {
        for (let attempt = 0; attempt < attempts; attempt += 1) {
          const isConnected = await syncMeetStatusFromServer(false);
          if (isConnected) return true;
          if (attempt < attempts - 1) {
            await new Promise((resolve) => window.setTimeout(resolve, delayMs));
          }
        }
        return false;
      } finally {
        revalidatingRef.current = false;
      }
    },
    [syncMeetStatusFromServer],
  );

  // Consulta o servidor apenas quando o e-mail efetivo muda (não a cada render do pai).
  useEffect(() => {
    void syncMeetStatusFromServer(true);
  }, [syncMeetStatusFromServer]);

  // Ao voltar para o app (aba/janela/app nativo), revalida a conexão — com throttle de 4s.
  useEffect(() => {
    const revalidate = () => {
      if (document.visibilityState === 'hidden') return;
      if (Date.now() - lastStatusFetchAtRef.current < 4000) return;
      const wasAwaitingOAuth = awaitingOAuthRef.current;
      const check = wasAwaitingOAuth
        ? revalidateUntilConnected(4, 1200)
        : syncMeetStatusFromServer(false);
      void check.then((isConnected) => {
        if (isConnected && wasAwaitingOAuth) {
          setAwaitingOAuth(false);
          setMeetFeedback({
            type: 'success',
            message:
              'Conta Google conectada e salva permanentemente! Você não precisará reconectar até clicar em Desconectar.',
          });
        }
      });
    };
    window.addEventListener('focus', revalidate);
    document.addEventListener('visibilitychange', revalidate);
    return () => {
      window.removeEventListener('focus', revalidate);
      document.removeEventListener('visibilitychange', revalidate);
    };
  }, [revalidateUntilConnected, syncMeetStatusFromServer]);

  // Retorno do OAuth no Android (deep link com.fluentbridge.app://auth-callback?gcal=...): revalida na hora.
  useEffect(() => {
    const onReturn = (event: Event) => {
      const detail = (event as CustomEvent<{ ok?: boolean; error?: string }>).detail;
      if (detail?.ok === false) {
        setAwaitingOAuth(false);
        setMeetFeedback({
          type: 'error',
          message: detail.error
            ? `Falha na autorização Google: ${detail.error}`
            : 'Não foi possível concluir a autorização Google. Tente novamente.',
        });
        return;
      }
      void revalidateUntilConnected(6, 1200).then((isConnected) => {
        setAwaitingOAuth(false);
        if (isConnected) {
          setMeetFeedback({
            type: 'success',
            message:
              'Conta Google conectada e salva permanentemente! Você não precisará reconectar até clicar em Desconectar.',
          });
        } else {
          setMeetFeedback({
            type: 'error',
            message:
              'O Google autorizou, mas a conexão não foi salva no servidor. Toque em "Conectar Conta Google" novamente.',
          });
        }
      });
    };
    window.addEventListener('fb-gcal-auth-return', onReturn);
    return () => window.removeEventListener('fb-gcal-auth-return', onReturn);
  }, [revalidateUntilConnected]);

  // Enquanto aguarda o OAuth (popup/navegador), consulta a cada 3s por até 5 minutos.
  useEffect(() => {
    awaitingOAuthRef.current = awaitingOAuth;
    if (!awaitingOAuth) return;
    const pollId = window.setInterval(() => {
      void syncMeetStatusFromServer(false).then((isConnected) => {
        if (isConnected) {
          setMeetFeedback({
            type: 'success',
            message:
              'Conta Google conectada e salva permanentemente! Você não precisará reconectar até clicar em Desconectar.',
          });
        }
      });
    }, 3000);
    const timeoutId = window.setTimeout(() => setAwaitingOAuth(false), 300_000);
    return () => {
      window.clearInterval(pollId);
      window.clearTimeout(timeoutId);
    };
  }, [awaitingOAuth, syncMeetStatusFromServer]);

  useEffect(() => {
    let expectedWorkerOrigin = '';
    try {
      expectedWorkerOrigin = new URL(DEFAULT_BACKEND_API_URL).origin;
    } catch {
      expectedWorkerOrigin = '';
    }
    const onMessage = (event: MessageEvent) => {
      if (expectedWorkerOrigin && event.origin !== expectedWorkerOrigin) {
        return;
      }
      const payload = event.data as
        | {
            type?: string;
            ok?: boolean;
            accessToken?: string | null;
            expiresIn?: number;
            persisted?: boolean;
            email?: string | null;
            googleEmail?: string | null;
            error?: string;
          }
        | undefined;
      if (!payload || payload.type !== 'fb_google_meet_auth') return;

      if (payload.ok && (payload.persisted === true || payload.accessToken)) {
        // `persisted` é a única prova de que o refresh_token foi salvo no servidor.
        // Sem ele, a conexão dura apenas 1h (token efêmero) — nunca anunciar como permanente.
        const persisted = payload.persisted === true;
        const ttlMs = Math.max(60, Number(payload.expiresIn) || 3500) * 1000;
        const expiresAt = Date.now() + ttlMs;
        const resolvedEmail = payload.email || effectiveCalendarEmail;
        const displayEmail = payload.googleEmail || resolvedEmail;
        const markConnected = () => {
          setGoogleAccessToken('');
          writeStoredGoogleConn(resolvedEmail, {
            connected: true,
            persisted: true,
            email: displayEmail || undefined,
          });
          setMeetStatus({
            ok: true,
            configured: true,
            connected: true,
            email: displayEmail || undefined,
            fallbackRequired: false,
          });
          onUpdateGoogleCalendarLink?.(true, resolvedEmail || undefined);
        };

        if (persisted) {
          setAwaitingOAuth(false);
          markConnected();
          setMeetFeedback({
            type: 'success',
            message:
              'Conta Google conectada e salva permanentemente! Você não precisará reconectar até clicar em Desconectar.',
          });
          // Confirma no servidor em segundo plano (R2/CPU podem levar 1–2s).
          void revalidateUntilConnected(3, 900);
          return;
        }

        setGoogleAccessToken(payload.accessToken ?? '');
        writeStoredGoogleConn(resolvedEmail, {
          connected: true,
          persisted: false,
          email: displayEmail || undefined,
          accessToken: payload.accessToken ?? undefined,
          expiresAt,
        });
        setMeetStatus({
          ok: true,
          configured: true,
          connected: false,
          email: displayEmail || undefined,
          fallbackRequired: false,
        });
        void revalidateUntilConnected(3, 900).then((confirmed) => {
          setAwaitingOAuth(false);
          if (confirmed) {
            markConnected();
            setMeetFeedback({
              type: 'success',
              message:
                'Conta Google conectada e salva permanentemente! Você não precisará reconectar até clicar em Desconectar.',
            });
            return;
          }
          setMeetFeedback({
            type: 'fallback',
            message:
              'O Google autorizou, mas a conexão não foi salva no servidor. Você pode gerar o Meet agora (válido por ~1h); reconecte depois para salvar permanentemente.',
          });
        });
      } else {
        setAwaitingOAuth(false);
        setMeetFeedback({
          type: 'error',
          message: payload.error
            ? `Falha na autorização Google: ${payload.error}`
            : 'Não foi possível concluir a autorização Google.',
        });
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [effectiveCalendarEmail, onUpdateGoogleCalendarLink, revalidateUntilConnected]);

  const handleConnectGoogle = async () => {
    const authRes = await getGoogleMeetAuthUrl(undefined, effectiveCalendarEmail || undefined);
    if (authRes.ok) {
      setAwaitingOAuth(true);
      if (Capacitor.isNativePlatform()) {
        try {
          const handle = await Browser.addListener('browserFinished', () => {
            void revalidateUntilConnected(6, 1200).then((isConnected) => {
              setAwaitingOAuth(false);
              if (isConnected) {
                setMeetFeedback({
                  type: 'success',
                  message:
                    'Conta Google conectada e salva permanentemente! Você não precisará reconectar até clicar em Desconectar.',
                });
              }
            });
            void handle.remove();
          });
          await Browser.open({ url: authRes.authUrl });
          return;
        } catch {
          // Fallback to window.open below
        }
      }
      window.open(authRes.authUrl, 'fb_google_meet_oauth', 'width=540,height=680');
    } else if (authRes.reason === 'auth_required') {
      setMeetFeedback({
        type: 'error',
        message:
          'Faça login na nuvem (conta Supabase) para conectar sua conta Google Calendar com segurança.',
      });
    } else {
      setMeetFeedback({
        type: 'fallback',
        message:
          'OAuth do backend ainda não configurado. Use meet.google.com/new e cole o link abaixo.',
        quickUrl: authRes.quickMeetUrl,
      });
    }
  };

  const handleDisconnectGoogle = async () => {
    setDisconnecting(true);
    setAwaitingOAuth(false);
    await disconnectGoogleMeet(effectiveCalendarEmail);
    clearStoredGoogleConn(effectiveCalendarEmail);
    clearStoredGoogleConn(currentUser.email);
    setGoogleAccessToken('');
    linkSyncedRef.current = '';
    onUpdateGoogleCalendarLink?.(false);
    setMeetStatus({
      ok: true,
      configured: true,
      connected: false,
      fallbackRequired: false,
    });
    setDisconnecting(false);
    setMeetFeedback({
      type: 'success',
      message: 'Conta Google Calendar desconectada.',
    });
  };

  const handleAutoCreateMeet = async () => {
    if (meetStatus?.ok && meetStatus.configured && !meetStatus.connected && !googleAccessToken) {
      setMeetFeedback({
        type: 'fallback',
        message: 'Conecte sua Conta Google primeiro na janela de autorização para gerar o Meet automaticamente.',
      });
      await handleConnectGoogle();
      return;
    }

    setGeneratingMeet(true);
    setMeetFeedback(null);

    const parsedStart = new Date(scheduledAt);
    const startDate = Number.isNaN(parsedStart.getTime()) ? new Date() : parsedStart;
    const mins = Number.isFinite(durationMin) && durationMin > 0 ? durationMin : 50;
    const endDate = new Date(startDate.getTime() + mins * 60_000);

    const attendeeEmails =
      targetType === 'vip' && targetId
        ? students.filter((st) => st.id === targetId && st.email).map((st) => st.email)
        : targetType === 'class' && targetId
          ? students.filter((st) => st.classId === targetId && st.email).map((st) => st.email)
          : undefined;

    const result = await createGoogleMeetCalendarEvent({
      summary: title.trim() || `Aula ao Vivo FluentBridge (${activeLanguage.toUpperCase()})`,
      startIso: startDate.toISOString(),
      endIso: endDate.toISOString(),
      description: `Aula ao vivo agendada por ${currentUser.name} no FluentBridge.`,
      attendeeEmails: attendeeEmails?.length ? attendeeEmails : undefined,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      accessToken: googleAccessToken || undefined,
      userEmail: effectiveCalendarEmail || undefined,
    });

    setGeneratingMeet(false);

    if (result.ok) {
      setProvider('google_meet');
      setMeetingUrl(result.meetUrl);
      setCalendarEventUrl(result.htmlLink ?? '');
      setMeetFeedback({
        type: 'success',
        message: 'Sala Google Meet e evento no Google Calendar criados automaticamente!',
      });
      return;
    }

    if (result.fallbackRequired) {
      if (result.reason === 'token_revoked') {
        clearStoredGoogleConn(currentUser.email);
        setGoogleAccessToken('');
        setMeetStatus({
          ok: true,
          configured: true,
          connected: false,
          fallbackRequired: false,
        });
        setMeetFeedback({
          type: 'error',
          message: 'Sua autorização do Google Calendar expirou ou foi revogada. Clique em "Conectar Conta Google" novamente.',
        });
        return;
      }
      setProvider('google_meet');
      setMeetFeedback({
        type: 'fallback',
        message:
          'Integração automática indisponível no momento. Abra o Meet rápido abaixo, copie o link e cole no campo de reunião.',
        quickUrl: result.quickMeetUrl,
      });
      window.open(result.quickMeetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSchedule = () => {
    if (!title.trim()) return;
    const slug = `FB-${activeLanguage}-${Date.now().toString(36)}`;
    onCreateSession({
      languageCode: activeLanguage,
      teacherId: currentUser.id,
      teacherName: currentUser.name,
      studentId: targetType === 'vip' && targetId ? targetId : undefined,
      classId: targetType === 'class' && targetId ? targetId : undefined,
      title: title.trim(),
      scheduledAt,
      durationMin,
      roomSlug: slug,
      provider,
      meetingUrl: meetingUrl.trim() || undefined,
      calendarEventUrl: calendarEventUrl.trim() || undefined,
      status: 'scheduled',
      notes: '',
    });
    setTitle('');
    setMeetingUrl('');
    setCalendarEventUrl('');
    setMeetFeedback(null);
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
          <Plus className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>Agendar Nova Aula ao Vivo</span>
        </h2>

        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          {loadingStatus ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Verificando Google Meet API...</span>
            </span>
          ) : meetStatus?.ok && meetStatus.connected ? (
            <div className="inline-flex flex-wrap items-center gap-1.5">
              <span
                data-testid="google-meet-connected-badge"
                className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-3 w-3" />
                <span>Google Conectado{meetStatus.email ? ` (${meetStatus.email})` : ''}</span>
              </span>
              <button
                type="button"
                data-testid="disconnect-google-meet-btn"
                disabled={disconnecting}
                onClick={handleDisconnectGoogle}
                className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-60 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-900/50 cursor-pointer"
                title="Desconectar sua conta do Google Calendar"
              >
                <Unlink className="h-3 w-3" />
                <span>{disconnecting ? 'Desconectando...' : 'Desconectar'}</span>
              </button>
            </div>
          ) : meetStatus?.ok && Boolean(googleAccessToken) ? (
            <div className="inline-flex flex-wrap items-center gap-1.5">
              <span
                data-testid="google-meet-temporary-badge"
                className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
              >
                <AlertCircle className="h-3 w-3" />
                <span>Conexão temporária (~1h) — toque para salvar</span>
              </span>
              <button
                type="button"
                onClick={handleConnectGoogle}
                className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-bold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 cursor-pointer"
              >
                <Link2 className="h-3 w-3" />
                <span>Salvar conexão</span>
              </button>
            </div>
          ) : meetStatus?.ok && meetStatus.configured ? (
            <>
            <button
              type="button"
              onClick={handleConnectGoogle}
              className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-bold text-blue-700 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 cursor-pointer"
            >
              <Link2 className="h-3 w-3" />
              <span>Conectar Conta Google</span>
            </button>
            {authRequired && (
              <span className="text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                Sessão na nuvem não detectada — saia e entre novamente se a conexão não persistir.
              </span>
            )}
            </>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              <AlertCircle className="h-3 w-3" />
              <span>Modo Manual / Jitsi (OAuth opcional)</span>
            </span>
          )}
        </div>
      </div>

      {/* Etapa 1: Detalhes da Aula */}
      <div className="mt-4 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
          Etapa 1 — Detalhes, Horário e Público
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input
            type="text"
            data-testid="live-session-title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Mentoria Speaking CELPIP"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus:border-blue-500 lg:col-span-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <select
            value={targetType}
            onChange={(e) => {
              setTargetType(e.target.value === 'class' ? 'class' : 'vip');
              setTargetId('');
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="vip">Aluno VIP / Geral</option>
            <option value="class">Turma</option>
          </select>
          <select
            value={targetId}
            onChange={(e) => {
              const nextId = e.target.value;
              setTargetId(nextId);
              if (!nextId) return;
              const fixed =
                targetType === 'vip'
                  ? students.find((st) => st.id === nextId)?.fixedClassroom
                  : classes.find((cl) => cl.id === nextId)?.fixedClassroom;
              if (fixed?.meetingUrl) {
                setProvider(fixed.provider);
                setMeetingUrl(fixed.meetingUrl);
                setMeetFeedback({
                  type: 'success',
                  message: 'Link fixo da sala preenchido automaticamente!',
                });
              }
            }}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="">Todos / Aberta</option>
            {targetType === 'vip'
              ? students.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name}
                  </option>
                ))
              : classes.map((cl) => (
                  <option key={cl.id} value={cl.id}>
                    {cl.name}
                  </option>
                ))}
          </select>
          <label className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <span>Min:</span>
            <input
              type="number"
              min={15}
              max={180}
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value) || 50)}
              className="w-16 bg-transparent text-right font-mono text-xs text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-100"
            />
          </label>
        </div>
      </div>

      {/* Etapa 2: Plataforma & Link */}
      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">
          Etapa 2 — Plataforma de Vídeo &amp; Convite
        </p>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <div>
            <label className="mb-1 block text-[11px] font-bold text-slate-600 dark:text-slate-300">
              Plataforma de Vídeo
            </label>
            <select
              data-testid="live-provider-select"
              value={provider}
              onChange={(e) => setProvider(e.target.value as LiveProvider)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="jitsi">Jitsi Integrado — 1 clique, sem login</option>
              <option value="google_meet">Google Meet</option>
              <option value="ms_teams">Microsoft Teams</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                Link da Reunião (opcional para Jitsi)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {provider === 'google_meet' && (
                  <a
                    href="https://meet.google.com/new"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Criar sala rápida (meet.google.com/new)</span>
                  </a>
                )}
                {provider === 'ms_teams' && (
                  <a
                    href="https://teams.live.com/free"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Criar sala no MS Teams</span>
                  </a>
                )}
              </div>
            </div>
            <input
              type="url"
              data-testid="live-meeting-url-input"
              value={meetingUrl}
              onChange={(e) => setMeetingUrl(e.target.value)}
              placeholder={
                provider === 'google_meet'
                  ? 'https://meet.google.com/xxx-yyyy-zzz'
                  : provider === 'ms_teams'
                    ? 'https://teams.microsoft.com/l/meetup-join/...'
                    : 'Automático via Jitsi (ou cole um link personalizado)'
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        {meetFeedback && (
          <div
            className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
              meetFeedback.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                : 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200'
            }`}
          >
            <span>{meetFeedback.message}</span>
            {meetFeedback.quickUrl && (
              <a
                href={meetFeedback.quickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline"
              >
                <ExternalLink className="h-3 w-3" />
                <span>Abrir meet.google.com/new</span>
              </a>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          <button
            type="button"
            data-testid="live-auto-meet-btn"
            disabled={generatingMeet}
            onClick={handleAutoCreateMeet}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 hover:bg-blue-100 disabled:opacity-60 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/60 cursor-pointer"
          >
            {generatingMeet ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <CalendarCheck className="h-3.5 w-3.5" />
            )}
            <span>Gerar Meet + Calendar (1 clique)</span>
          </button>

          <button
            type="button"
            data-testid="schedule-live-session-btn"
            onClick={handleSchedule}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Agendar Aula</span>
          </button>
        </div>
      </div>
    </div>
  );
}
