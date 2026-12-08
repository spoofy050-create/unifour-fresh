/* Offline support. Bump VERSION whenever you upload changed files so phones pick up the new copy. */
var VERSION = "unifour-fresh-1";
var SHELL = ["./", "index.html", "app.js", "data.js", "config.js", "manifest.webmanifest", "vendor/leaflet.js", "vendor/leaflet.css", "vendor/leaflet.markercluster.js", "vendor/MarkerCluster.css", "fonts/bricolage.woff2", "fonts/figtree.woff2", "icons/icon-192.png"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return; // map tiles and sign-in go straight to the network
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var fresh = fetch(e.request).then(function (res) { if (res && res.ok) cache.put(e.request, res.clone()); return res; }).catch(function () { return hit; });
      return hit || fresh;
    });
  }));
});
