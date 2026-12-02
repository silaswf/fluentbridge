/**
 * @file public/sw.js
 * @description Service Worker auxiliar para Background Fetch de pacotes CEFR offline e eventos Web Push (VAPID) com clique em notificação.
 * @exports backgroundfetchsuccess, backgroundfetchfail, push, notificationclick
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

  self.addEventListener('push', (event) => {
    let payload = {
      title: 'FluentBridge',
      body: 'Você tem um novo lembrete de estudo ou aula ao vivo.',
      url: '/',
    };
    try {
      if (event && event.data) {
        const parsed = event.data.json();
        if (parsed && typeof parsed === 'object') {
          payload = {
            title: parsed.title || payload.title,
            body: parsed.body || payload.body,
            url: parsed.url || payload.url,
          };
        }
      }
    } catch {
      try {
        if (event && event.data && typeof event.data.text === 'function') {
          const text = event.data.text();
          if (text) payload.body = text;
        }
      } catch {
        // Ignore malformed push payload
      }
    }

    if (event && typeof event.waitUntil === 'function' && self.registration?.showNotification) {
      event.waitUntil(
        self.registration.showNotification(payload.title, {
          body: payload.body,
          icon: '/icon-192.png',
          badge: '/icon-192.png',
          data: { url: payload.url },
        }),
      );
    }
  });

  self.addEventListener('notificationclick', (event) => {
    if (event && event.notification && typeof event.notification.close === 'function') {
      event.notification.close();
    }
    const targetUrl = (event && event.notification && event.notification.data && event.notification.data.url) || '/';
    if (event && typeof event.waitUntil === 'function' && self.clients) {
      event.waitUntil(
        (async () => {
          const clients = await self.clients.matchAll({
            type: 'window',
            includeUncontrolled: true,
          });
          for (const client of clients) {
            if (client && 'focus' in client && typeof client.focus === 'function') {
              await client.focus();
              return;
            }
          }
          if (typeof self.clients.openWindow === 'function') {
            await self.clients.openWindow(targetUrl);
          }
        })(),
      );
    }
  });
}
