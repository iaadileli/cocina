// La portada ya no usa service worker: este borra las cachés de la versión anterior y se da de baja.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("cocina-cuaderno-") || k.startsWith("cocina-app-")).map(k => caches.delete(k))))
    .then(() => self.registration.unregister())));
