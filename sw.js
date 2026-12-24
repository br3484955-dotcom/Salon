// Chhota service worker: sirf app "install" ho sake isliye. Kuch cache nahi karta, isliye purana version nahi atakta.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
