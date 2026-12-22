/* Quran page scope owner.
   Registered only for /quran/ so the site's root service worker never handles
   this page (it caches every navigation as the other app's shell).
   No fetch handler on purpose: everything loads from the network. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
