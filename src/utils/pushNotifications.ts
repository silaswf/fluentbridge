/**
 * @file src/utils/pushNotifications.ts
 * @description Cliente Web Push VAPID: consulta chave pública, converte VAPID key, gerencia inscrição PushManager no Service Worker e dispara notificações de teste.
 * @exports isWebPushSupported, urlBase64ToUint8Array, fetchVapidPublicKey, subscribeToWebPush, unsubscribeFromWebPush, sendWebPushNotification
 */
import { DEFAULT_BACKEND_API_URL } from '../config/appConfig';
import { getSupabaseAccessToken } from './supabaseAuth';

function normalizeBaseUrl(apiBaseUrl?: string): string {
  return (apiBaseUrl || DEFAULT_BACKEND_API_URL || '').replace(/\/+$/, '');
}

async function buildAuthHeaders(extra: Record<string, string> = {}): Promise<Record<string, string>> {
  let token: string | null = null;
  try {
    token = await getSupabaseAccessToken();
  } catch {
    token = null;
  }
  return token ? { ...extra, Authorization: `Bearer ${token}` } : { ...extra };
}

export function isWebPushSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    'Notification' in window
  );
}

export function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function fetchVapidPublicKey(apiBaseUrl?: string): Promise<string | null> {
  const base = normalizeBaseUrl(apiBaseUrl);
  if (!base) return null;
  try {
    const res = await fetch(`${base}/api/push/vapid-public-key`);
    if (!res.ok) return null;
    const data = (await res.json()) as { ok?: boolean; publicKey?: string };
    return data?.ok && data.publicKey ? data.publicKey.trim() : null;
  } catch {
    return null;
  }
}

export async function subscribeToWebPush(options?: {
  apiBaseUrl?: string;
  userId?: string;
  email?: string;
}): Promise<{ ok: boolean; subscription?: PushSubscription; error?: string }> {
  if (!isWebPushSupported()) {
    return { ok: false, error: 'Web Push não é suportado neste navegador.' };
  }

  try {
    const perm = await window.Notification.requestPermission();
    if (perm !== 'granted') {
      return { ok: false, error: 'Permissão de notificação negada pelo usuário.' };
    }

    const publicKey = await fetchVapidPublicKey(options?.apiBaseUrl);
    if (!publicKey) {
      return { ok: false, error: 'Chave pública VAPID não configurada no servidor.' };
    }

    const registration =
      (await navigator.serviceWorker.getRegistration('/sw.js')) ||
      (await navigator.serviceWorker.register('/sw.js'));
    await navigator.serviceWorker.ready;

    const existing = await registration.pushManager.getSubscription();
    const applicationServerKey = urlBase64ToUint8Array(publicKey);
    const subscription =
      existing ||
      (await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: applicationServerKey.buffer as ArrayBuffer,
      }));

    const base = normalizeBaseUrl(options?.apiBaseUrl);
    const res = await fetch(`${base}/api/push/subscribe`, {
      method: 'POST',
      headers: await buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        subscription: subscription.toJSON(),
        // Server derives ownership from verified Supabase JWT; no client identity is trusted.
      }),
    });

    if (!res.ok) {
      return { ok: false, error: 'Falha ao registrar inscrição Web Push no servidor.' };
    }

    return { ok: true, subscription };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao ativar Web Push.',
    };
  }
}

export async function unsubscribeFromWebPush(
  apiBaseUrl?: string,
): Promise<{ ok: boolean; error?: string }> {
  if (!isWebPushSupported()) {
    return { ok: true };
  }

  try {
    const registration = await navigator.serviceWorker.getRegistration('/sw.js');
    const subscription = registration
      ? await registration.pushManager.getSubscription()
      : null;

    if (!subscription) {
      return { ok: true };
    }

    const endpoint = subscription.endpoint;
    await subscription.unsubscribe();

    const base = normalizeBaseUrl(apiBaseUrl);
    if (base) {
      await fetch(`${base}/api/push/subscribe`, {
        method: 'DELETE',
        headers: await buildAuthHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ endpoint }),
      }).catch(() => {});
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao desativar Web Push.',
    };
  }
}

export async function sendWebPushNotification(
  payload: {
    title: string;
    body: string;
    url?: string;
    dedupeKey?: string;
    endpoint?: string;
    userId?: string;
  },
  apiBaseUrl?: string,
): Promise<{ ok: boolean; sent?: number; error?: string }> {
  const base = normalizeBaseUrl(apiBaseUrl);
  if (!base) {
    return { ok: false, error: 'URL do backend não configurada.' };
  }

  try {
    const res = await fetch(`${base}/api/push/send`, {
      method: 'POST',
      headers: await buildAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as { ok?: boolean; sent?: number; error?: string };
    if (!res.ok || !data?.ok) {
      return { ok: false, error: data?.error || 'Falha ao enviar notificação push.' };
    }
    return { ok: true, sent: data.sent ?? 0 };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Erro ao enviar notificação push.',
    };
  }
}
