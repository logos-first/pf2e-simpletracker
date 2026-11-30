// Офлайн-кэш листа. Версия меняется при каждой сборке, старый кэш удаляется.
const V = 'pf2t-f861980be2';
const ASSETS = ["./", "index.html", "alch-en.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fira-sans-latin-400-normal.woff2", "fira-sans-cyrillic-400-normal.woff2", "fira-sans-latin-500-normal.woff2", "fira-sans-cyrillic-500-normal.woff2", "fira-sans-latin-600-normal.woff2", "fira-sans-cyrillic-600-normal.woff2", "fira-sans-condensed-latin-500-normal.woff2", "fira-sans-condensed-cyrillic-500-normal.woff2", "fira-sans-condensed-latin-600-normal.woff2", "fira-sans-condensed-cyrillic-600-normal.woff2", "fira-sans-condensed-latin-700-normal.woff2", "fira-sans-condensed-cyrillic-700-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put('index.html', cp)); return res; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })));
});
