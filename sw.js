'use strict';
// Network-only successor: remove cached Pages files only inside this app's scope.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
const scope=self.registration.scope;
for(const name of await caches.keys()){const cache=await caches.open(name);for(const request of await cache.keys()){if(request.url.startsWith(scope))await cache.delete(request)}}
await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{if(event.request.url.startsWith(self.registration.scope))event.respondWith(fetch(event.request,{cache:'no-store'}))});
