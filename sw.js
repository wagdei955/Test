const CACHE = "prime-fragrances-v11";
const ASSETS = ["./manifest.json"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Always bypass cache for cloud API and worker calls
  if (url.hostname.includes("jsonbin.io") || url.hostname.includes("workers.dev")) return;

  // Network-First for HTML/navigation and same-origin files so updates appear immediately
  const isNav = req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname === "/";
  if (isNav || url.origin === self.location.origin) {
    e.respondWith(
      fetch(req, { cache: "no-store" })
        .then(res => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE).then(c => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }
});
