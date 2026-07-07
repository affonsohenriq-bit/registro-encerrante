const CACHE_NAME = "encerrante-cache-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names.map((name) => {
          if (name !== CACHE_NAME) return caches.delete(name);
        })
      )
    )
  );
  self.clients.claim();
});

// App shell: cache-first. Everything else (ex: futuras chamadas de API): network-first,
// para nunca servir uma resposta de sincronização desatualizada do cache.
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  const isAppShell = event.request.method === "GET" && url.origin === location.origin;

  if (isAppShell) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        return (
          cached ||
          fetch(event.request)
            .then((response) => {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
              return response;
            })
            .catch(() => cached)
        );
      })
    );
  }
});
