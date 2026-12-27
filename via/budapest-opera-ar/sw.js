/* 오페라 모형: 극장 안에서 연결이 약해도 열리게 한다. 범위는 /via/budapest-opera-ar/ 뿐이다 */
const V='bpoar-1',F=['./','app.js','section.jpg','plan.jpg','1894.jpg','stair.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bpoar-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin!==location.origin){if(u.host==='cdn.jsdelivr.net')e.respondWith(caches.open(V).then(async c=>{const m=await c.match(e.request.url);if(m)return m;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request.url,r.clone());return r}));return}
  if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(V);try{const t=new AbortController(),k=setTimeout(()=>t.abort(),4000),r=await fetch(e.request,{signal:t.signal});clearTimeout(k);if(r.ok)c.put('./',r.clone());return r}catch(x){const m=await c.match('./');if(m)return m;throw x}})());return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request)))});
