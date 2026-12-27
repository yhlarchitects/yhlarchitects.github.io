/* VIA budapest: 연결 없이 열리게 하는 서비스 워커. 범위는 /via/budapest/ 뿐이다. 한국어 index.html, 영어 en.html */
const V='bpv-2',SHELL=V+'-shell',IMG='bpv-1-img',FONT='bpv-1-font',TILE='bpv-1-tile',TILE_MAX=600;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(SHELL).then(c=>c.addAll([new Request('./',{cache:'reload'}),new Request('en.html',{cache:'reload'})].concat(APPF.map(f=>new Request(f,{cache:'reload'}))))).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>/^bpv-1-shell$|^bp1|^bp[346]|^budapest-plan/.test(k)).map(k=>caches.delete(k)));await self.clients.claim()})())});
async function gone(){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('bpv-')).map(k=>caches.delete(k)));await self.registration.unregister()}
/* 화면: 연결이 되면 늘 새 판. 6초 안에 답이 없으면 기기에 둔 판을 먼저 띄우되, 받던 새 판은 끝까지 받아 다음에 연다 */
async function page(req,key,ev){key=key||'./';const c=await caches.open(SHELL),old=await c.match(key);
  const net=fetch(req).then(async r=>{if(r.ok){await c.put(key,r.clone());await prune(c)}else if(r.status===404||r.status===410)await gone();return r});
  if(ev)ev.waitUntil(net.catch(()=>{}));if(!old)return net;
  try{return await Promise.race([net,new Promise((_,no)=>setTimeout(no,6000))])}catch(e){return old}}
/* 바깥 CSS·JS: 이름에 해시가 있어 내용이 바뀌면 이름도 바뀐다. 새 화면이 안 쓰는 예전 이름은 지운다 */
const APPF=['app3.445e18e335.js','app3.f99d4c7ddb.js','app.b861931740.css','app.b1878e487c.js','app.b4cd34ec00.css','app.e23805c237.js','app2.357efa07a0.css','app2.cba2bc1f2f.js','app2.4962a818f6.js'];
async function prune(c){try{const t=(await Promise.all(['./','en.html'].map(k=>c.match(k).then(x=>x?x.text():'')))).join(' '),ks=await c.keys();for(const k of ks){const n=new URL(k.url).pathname.split('/').pop();if(/^app\d*\.[0-9a-f]{10}\.(css|js)$/.test(n)&&t.indexOf(n)<0)await c.delete(k)}}catch(e){}}
async function first(name,req,cors){const c=await caches.open(name),m=await c.match(req.url);if(m)return m;
  const r=await fetch(cors?new Request(req.url,{mode:'cors',credentials:'omit'}):req);
  if(r.ok||r.type==='opaque'){await c.put(req.url,r.clone());if(name===TILE)trim(c)}return r}
let trimming=false;async function trim(c){if(trimming)return;trimming=true;try{const ks=await c.keys();for(let i=0;i<ks.length-TILE_MAX;i++)await c.delete(ks[i])}finally{trimming=false}}
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin===location.origin&&u.pathname.endsWith('/via/budapest/en.html')){e.respondWith(page(q,'en.html',e));return}
  if(u.origin===location.origin&&/\/app\d*\.[0-9a-f]{10}\.(css|js)$/.test(u.pathname)){e.respondWith(first(SHELL,q));return}
  if(q.mode==='navigate'){if(u.origin===location.origin&&u.pathname.startsWith(new URL('./',location.href).pathname))e.respondWith(page(q,u.pathname.endsWith('/en.html')?'en.html':'./',e));return}
  if(u.origin===location.origin&&(u.pathname.indexOf('/via/budapest/images/')>=0||u.pathname.indexOf('/via/budapest/pc/')>=0||/\/via\/budapest\/(icon-|manifest)/.test(u.pathname))){e.respondWith(first(IMG,q));return}
  if(u.hostname==='cdn.jsdelivr.net'){e.respondWith(first(FONT,q));return}
  if(u.hostname==='tile.openstreetmap.org'){e.respondWith(first(TILE,q,true).catch(()=>fetch(q)));return}});
/* 잠금화면 알림: 받은 내용을 띄우고, 누르면 열린 VIA 창을 앞으로(없으면 새로 연다) */
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'VIA',{body:d.body||'',icon:'icon-180.png',tag:d.tag||'via-plan',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws)if(w.url.startsWith(self.registration.scope)&&'focus' in w){w.postMessage({t:'via-pull'});return w.focus()}return clients.openWindow(u)}))});
