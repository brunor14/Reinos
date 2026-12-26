// Guarda o jogo no aparelho. Abre sempre da cópia local e busca a versão nova em segundo plano.
const C = "reinos", FILES = ["./", "index.html", "manifest.json", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C), old = await c.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request.url, { cache: "no-cache" }).then(async r => { if (r.ok) await c.put(e.request.url.split("?")[0], r.clone()); return r; });
    if (!old) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return old;
  })());
});
