/**
 * @file cloudflare-worker/lib/alerting.js
 * @description Despachante não-bloqueante de alertas operacionais via webhook opcional (ALERT_WEBHOOK_URL) com rate limit por chave, timeout AbortController e sanitização anti-PII/segredos (INF-06 / INF-09 / v22.8.0).
 * @exports ALERT_COOLDOWN_MS, dispatchOperationalAlert, resetAlertCooldowns
 */
import { sanitizeWorkerLogText } from './telemetrySanitize.js';

export const ALERT_COOLDOWN_MS = 10 * 60_000;
const lastSentByKey = new Map();

export function resetAlertCooldowns() {
  lastSentByKey.clear();
}

export async function dispatchOperationalAlert(env, event) {
  const webhookUrl = String(env?.ALERT_WEBHOOK_URL || '').trim();
  const safeKey = sanitizeWorkerLogText(String(event?.key || event?.type || 'generic'), 80);
  const safeSeverity = event?.severity === 'critical' ? 'critical' : event?.severity === 'warning' ? 'warning' : 'info';
  const safeMessage = sanitizeWorkerLogText(String(event?.message || 'Operational alert'), 320);

  if (!webhookUrl) {
    return { sent: false, skippedReason: 'webhook_not_configured', key: safeKey };
  }

  let parsed;
  try {
    parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.hostname !== 'localhost' && parsed.hostname !== '127.0.0.1') {
      return { sent: false, skippedReason: 'insecure_webhook_url', key: safeKey };
    }
  } catch {
    return { sent: false, skippedReason: 'invalid_webhook_url', key: safeKey };
  }

  const now = Date.now();
  const lastAt = lastSentByKey.get(safeKey) || 0;
  if (now - lastAt < ALERT_COOLDOWN_MS) {
    return { sent: false, skippedReason: 'cooldown_active', key: safeKey };
  }
  lastSentByKey.set(safeKey, now);

  const payload = {
    service: 'fluentbridge-api',
    key: safeKey,
    severity: safeSeverity,
    route: sanitizeWorkerLogText(String(event?.route || ''), 120),
    message: safeMessage,
    timestamp: new Date(now).toISOString(),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return { sent: res.ok, status: res.status, key: safeKey };
  } catch {
    return { sent: false, skippedReason: 'network_error', key: safeKey };
  } finally {
    clearTimeout(timer);
  }
}
