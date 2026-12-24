/* Bro Plan Bana service worker (Batch E, 8 Dec 2026). Minimal: the app shell
   only. Data chunks, photos, the visits counter and trip codes always go to
   the network and are never cached here. Bump CACHE when the shell changes.
   Freshness rule: "/" and "/tools" are network-first (a new deploy must reach
   the user, not a stale cached page) with the cache as the offline fallback;
   the stable shell files are stale-while-revalidate. */
var CACHE = "bpb-shell-v1";
var SHELL = ["/", "/tools", "/data-core.js", "/manifest.json", "/favicon.png"];
self.addEventListener("install", function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) {
    return Promise.all(SHELL.map(function(u) { return c.add(u).catch(function() {}); }));
  }).then(function() { return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e) {
  e.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(k) { return k !== CACHE; }).map(function(k) { return caches.delete(k); }));
  }).then(function() { return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e) {
  if (e.request.method !== "GET") return;
  var u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return;
  if (u.search) return;
  if (SHELL.indexOf(u.pathname) < 0) return;
  if (u.pathname === "/" || u.pathname === "/tools") {
    e.respondWith(fetch(e.request).then(function(res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function() { return caches.match(e.request); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(hit) {
    var net = fetch(e.request).then(function(res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function(c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function() { return hit; });
    return hit || net;
  }));
});
