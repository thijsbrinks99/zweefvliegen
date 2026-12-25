const VAK = "zweef-6e02b79300c8", BESTANDEN = ["./", "manifest.webmanifest", "icoon-180.png", "icoon-192.png", "icoon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(VAK).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("zweef-") && n !== VAK).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
