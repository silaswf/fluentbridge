/**
 * @file public/sw.js
 * @description Service Worker auxiliar para eventos de Background Fetch (sucesso e falha) de pacotes CEFR offline, notificando clientes via postMessage.
 * @exports backgroundfetchsuccess, backgroundfetchfail
 */

async function notifyClientsBackgroundFetch(payload) {
  if (typeof self === 'undefined' || !self.clients || typeof self.clients.matchAll !== 'function') {
    return;
  }
  try {
    const clients = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: true,
    });
    for (const client of clients) {
      if (client && typeof client.postMessage === 'function') {
        client.postMessage(payload);
      }
    }
  } catch {
    // Ignore client notification errors
  }
}

if (typeof self !== 'undefined' && typeof self.addEventListener === 'function') {
  self.addEventListener('backgroundfetchsuccess', (event) => {
    const id = event && event.registration ? event.registration.id : null;
    if (event && typeof event.waitUntil === 'function') {
      event.waitUntil(
        notifyClientsBackgroundFetch({
          type: 'BACKGROUND_FETCH_COMPLETE',
          ok: true,
          id,
        }),
      );
    }
  });

  self.addEventListener('backgroundfetchfail', (event) => {
    const id = event && event.registration ? event.registration.id : null;
    if (event && typeof event.waitUntil === 'function') {
      event.waitUntil(
        notifyClientsBackgroundFetch({
          type: 'BACKGROUND_FETCH_COMPLETE',
          ok: false,
          id,
        }),
      );
    }
  });
}
