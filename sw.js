/**
 * A P JEWELLERS — Service Worker
 * Caches the app shell so the site opens instantly on repeat visits
 * and shows a branded offline page with no signal (common in showroom
 * basements / rural connectivity).
 *
 * Bump CACHE_NAME whenever you deploy changed CSS/JS/HTML so old
 * caches are cleared automatically.
 */
const CACHE_NAME = "apjewellers-shell-v4";
const OFFLINE_URL = "offline.html";

const APP_SHELL = [
  "index.html",
  "collections.html",
  "offers.html",
  "about.html",
  "testimonials.html",
  "contact.html",
  "privacy.html",
  "terms.html",
  "sitemap.html",
  "offline.html",
  "css/styles.css",
  "js/app.js",
  "js/offers-data.js",
  "manifest.json",
  "assets/logo.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  // Navigation requests: network-first, fall back to cache, then offline page
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() =>
        caches.match(event.request).then((cached) => cached || caches.match(OFFLINE_URL))
      )
    );
    return;
  }

  // Static assets: cache-first, fall back to network
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok && event.request.url.startsWith(self.location.origin)) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
    })
  );
});
