// Notification, Skip-Waiting & Bulletproof Navigation Fallback handlers imported into VitePWA Workbox SW

const APP_SHELL_BACKUP_CACHE = 'dbv-app-shell-v1';

const OFFLINE_FALLBACK_HTML = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover" />
  <title>DBV Tudo</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;background:#0f172a;color:#f8fafc;margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center}
    .card{max-width:360px;background:#1e293b;border:1px solid #334155;border-radius:24px;padding:28px 22px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
    h1{margin:0 0 8px;font-size:20px;font-weight:800}
    p{margin:0 0 18px;font-size:13px;line-height:1.55;color:#cbd5e1}
    button{background:#2563eb;color:#fff;border:0;border-radius:14px;padding:12px 18px;font-size:13px;font-weight:700;cursor:pointer;width:100%}
  </style>
</head>
<body>
  <div class="card">
    <h1>DBV Tudo Offline</h1>
    <p>O aplicativo ainda não concluiu o salvamento inicial neste aparelho. Conecte-se à internet uma vez, abra o app e aguarde alguns segundos (ou baixe em Ajustes &gt; Modo Offline).</p>
    <button onclick="location.reload()">Tentar Abrir Novamente</button>
  </div>
</body>
</html>`;

async function findPrecachedIndexHtml(request) {
  try {
    const cacheNames = await caches.keys();
    const precacheNames = cacheNames.filter((name) => name.startsWith('workbox-precache'));
    for (const name of precacheNames) {
      const cache = await caches.open(name);
      const match =
        (await cache.match('/index.html', { ignoreSearch: true })) ||
        (await cache.match('index.html', { ignoreSearch: true })) ||
        (request ? await cache.match(request, { ignoreSearch: true }) : null);
      if (match) return match;
    }
  } catch {}
  return null;
}

async function ensureAppShellBackup() {
  try {
    const precached = await findPrecachedIndexHtml();
    if (precached) {
      const shellCache = await caches.open(APP_SHELL_BACKUP_CACHE);
      await shellCache.put('/index.html', precached.clone());
    }
  } catch {}
}

self.addEventListener('activate', (event) => {
  event.waitUntil(ensureAppShellBackup());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.mode !== 'navigate') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.includes('version.json')) return;

  event.respondWith(
    (async () => {
      try {
        // 1. Sempre prioriza o index.html oficial do precache do Workbox
        const precached = await findPrecachedIndexHtml(req);
        if (precached) return precached;

        // 2. Se o precache ainda não existir (ex: dev mode ou cache limpo), tenta rede e salva backup local
        try {
          const networkResp = await fetch(req);
          if (networkResp && networkResp.ok) {
            const shellCache = await caches.open(APP_SHELL_BACKUP_CACHE);
            shellCache.put('/index.html', networkResp.clone()).catch(() => {});
            return networkResp;
          }
        } catch {}

        // 3. Offline sem precache: tenta o cache de backup do App Shell
        try {
          const shellCache = await caches.open(APP_SHELL_BACKUP_CACHE);
          const shellMatch =
            (await shellCache.match('/index.html', { ignoreSearch: true })) ||
            (await shellCache.match(req, { ignoreSearch: true }));
          if (shellMatch) return shellMatch;
        } catch {}

        // 4. Procura em qualquer outro cache disponível
        const anyMatch =
          (await caches.match('/index.html', { ignoreSearch: true })) ||
          (await caches.match('/', { ignoreSearch: true }));
        if (anyMatch) return anyMatch;
      } catch {}

      // 5. Fallback seguro: nunca deixa o navegador exibir ERR_FAILED
      return new Response(OFFLINE_FALLBACK_HTML, {
        status: 200,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      });
    })()
  );
});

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
