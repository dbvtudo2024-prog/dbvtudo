// Notification & Skip-Waiting handlers imported into VitePWA Workbox Service Worker
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      if (clientList.length > 0) {
        const client = clientList[0];
        client.focus();
        if (event.action === 'update') {
          client.postMessage({ type: 'FORCE_UPDATE_NOW' });
        }
        if (typeof client.navigate === 'function') {
          client.navigate(client.url);
        }
      } else {
        self.clients.openWindow('/?update_now=1');
      }
    })
  );
});
