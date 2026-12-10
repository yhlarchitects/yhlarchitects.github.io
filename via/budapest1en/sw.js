/* VIA budapest1en: 연결 없이 열리게 하는 서비스 워커. 범위는 /via/budapest1en/ 뿐이다. */
const V='bp1e-v1',SHELL=V+'-shell',IMG=V+'-img',FONT=V+'-font',TILE=V+'-tile',TILE_MAX=600;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SHELL).then(c=>c.add(new Request('./',{cache:'reload'}))).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('bp1e-')&&!k.startsWith(V)).map(k=>caches.delete(k)));await self.clients.claim()})())});
async function gone(){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('bp1e-')).map(k=>caches.delete(k)));await self.registration.unregister()}
/* 화면: 연결이 되면 늘 새 판, 4초 안에 답이 없거나 끊겼으면 기기에 둔 판 */
async function page(req){const c=await caches.open(SHELL);
  try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),4000);const r=await fetch(req,{signal:ctl.signal});clearTimeout(to);
    if(r.ok)c.put('./',r.clone());else if(r.status===404||r.status===410)await gone();return r}
  catch(e){const m=await c.match('./');if(m)return m;throw e}}
async function first(name,req,cors){const c=await caches.open(name),m=await c.match(req.url);if(m)return m;
  const r=await fetch(cors?new Request(req.url,{mode:'cors',credentials:'omit'}):req);
  if(r.ok||r.type==='opaque'){await c.put(req.url,r.clone());if(name===TILE)trim(c)}return r}
let trimming=false;async function trim(c){if(trimming)return;trimming=true;try{const ks=await c.keys();for(let i=0;i<ks.length-TILE_MAX;i++)await c.delete(ks[i])}finally{trimming=false}}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(q.mode==='navigate'){if(u.origin===location.origin&&u.pathname.startsWith(new URL('./',location.href).pathname))e.respondWith(page(q));return}
  if(u.origin===location.origin&&(u.pathname.indexOf('/via/budapest/images/')>=0||/\/via\/budapest1en\/(icon-|manifest)/.test(u.pathname))){e.respondWith(first(IMG,q));return}
  if(u.hostname==='cdn.jsdelivr.net'){e.respondWith(first(FONT,q));return}
  if(u.hostname==='tile.openstreetmap.org'){e.respondWith(first(TILE,q,true).catch(()=>fetch(q)));return}});
