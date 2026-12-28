// 인터넷이 되면 새 판을 받고, 끊기면 받아 둔 판을 연다
const N='silver-school';
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(['./','icon-180.png','icon-512.png','app.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
