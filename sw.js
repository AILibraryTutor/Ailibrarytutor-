/* Minimal service worker: makes the app installable. It never caches, so updates always arrive fresh. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>new Response('You are offline. Connect to the internet and open the app again.',{status:503,headers:{'Content-Type':'text/plain'}})))});
