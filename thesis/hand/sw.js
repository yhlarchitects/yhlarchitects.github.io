// 한 번 받은 뒤에는 인터넷 없이도 열리게 한다. 화면은 새 판을 먼저 찾고, 이름에 해시가 붙은 파일은 저장본을 쓴다
const C = 'gsw-bcedc0', FILES = ["app.c69fdfebbd.js","app.8fcb5ffcec.css","font500.4672b0e643.woff2","font600.b56f6cd3aa.woff2","font700.a0d1e3c819.woff2","vision.cbd6f47e45.js","loader.67b4ad6794.js","vision.19a52123f1.wasm","hand.fbc2a30080.task","worker.13832ebdf2.js"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', ...FILES]))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gsw-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match('./')));
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
