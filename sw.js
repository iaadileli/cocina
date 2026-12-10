// Primero la red y, si falla o tarda, la copia guardada.
// Todas las webs de iaadileli.github.io comparten las cachés: aquí solo se tocan las de esta web
// («cocina-cuaderno-»; y las «cocina-app-» de la versión anterior, que se borran).
const PRE = "cocina-cuaderno-", CACHE = PRE + "v1";
const FILES = ["./", "index.html", "app.js", "nube.js", "sincro.js", "medios.js", "paginas-base.js", "manifest.json", "icon.svg", "apple-touch-icon.png", "vendor/firebase.js"];
const load = () => caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: "no-cache" }))));

self.addEventListener("install", e => e.waitUntil(load().then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => (k.startsWith(PRE) && k !== CACHE) || k.startsWith("cocina-app-")).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin) return;
  const nav = r.mode === "navigate";
  const saved = () => caches.open(CACHE).then(c => c.match(nav ? "./" : r, { ignoreSearch: true }));
  const net = fetch(r);
  if (nav) e.waitUntil(net.then(() => load()).catch(() => {}));
  const slow = new Promise(ok => setTimeout(ok, 3000)).then(saved).then(m => m || net);
  e.respondWith(Promise.race([net, slow]).catch(() => saved().then(m => m || Response.error())));
});
