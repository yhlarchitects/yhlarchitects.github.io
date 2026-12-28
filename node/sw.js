/* tools/build-nodes.py 가 만든다. 인터넷이 있으면 새 판을, 없으면 저장해 둔 판을 연다 */
const C = 'yhla-nodes-ebe5eda502';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-180.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yhla-nodes-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && [location.origin, 'https://cdn.jsdelivr.net'].includes(new URL(e.request.url).origin)) e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, {ignoreSearch: true}))); });
