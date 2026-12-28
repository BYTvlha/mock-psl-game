/* Mock PSL: pictures and fonts come from the phone after the first visit; the page itself is always checked for updates */
const V = "mockpsl-aff03722";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("mockpsl-") && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { const r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin) return;
  if (/\/(assets|fonts)\//.test(u.pathname)) e.respondWith(caches.open(V).then(c => c.match(r).then(h => h || fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x; }))));
  else if (r.mode === "navigate") e.respondWith(fetch(r).then(x => { const k = x.clone(); caches.open(V).then(c => c.put("index", k)); return x; }).catch(() => caches.open(V).then(c => c.match("index")))); });
