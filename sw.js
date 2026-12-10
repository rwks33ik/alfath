/* منصة الفتح — Service Worker: يفتح الموقع بدون إنترنت */
const VERSION = 'alfath-v4';
const STORIES = ['Adam.txt', 'Idris.txt', 'Noah.txt', 'Hud.txt', 'Saleh.txt', 'Ibrahim.txt', 'Lut.txt', 'Ismail.txt', 'Ishaq.txt', 'Yaqub.txt', 'Yusuf.txt', 'Ayyub.txt', 'Shuayb.txt', 'Musa.txt', 'Harun.txt', 'Dawud.txt', 'Sulaiman.txt', 'Ilyas.txt', 'Alyasa.txt', 'Yunus.txt', 'DhulKifl.txt', 'Zakariya.txt', 'Yahya.txt', 'Isa.txt', 'Muhammad.txt', 'cave.txt', 'dhulqarnain.txt', 'sabbath.txt', 'ditch.txt', 'elephant.txt', 'qarun.txt', 'balqis.txt', 'garden.txt', 'rass.txt', 'aikah.txt', 'tubba.txt', 'village.txt', 'luqman.txt', 'uzair.txt', 'talut.txt'];
const CORE = ['./', 'index.html', 'script.js', 'features.js', 'style.css', 'manifest.json', 'favicon-48x48.png', 'favicon-96x96.png', 'favicon-192x192.png', 'apple-touch-icon.png', 'favicon.ico', 'app-icon-192.png', 'app-icon-512.png', 'app-icon-maskable-512.png', 'quran.json', 'audio/adhan.mp3', 'audio/adhan-fajr.mp3', ...STORIES];
const THIRD = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'api.alquran.cloud', 'everyayah.com', 'api.aladhan.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION && k.indexOf('alfath-audio') !== 0).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

function rangeFromCache(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m) return Promise.resolve(res);
  return res.arrayBuffer().then((buf) => {
    const size = buf.byteLength;
    const start = m[1] ? parseInt(m[1], 10) : 0;
    const end = m[2] ? Math.min(parseInt(m[2], 10), size - 1) : size - 1;
    return new Response(buf.slice(start, end + 1), {
      status: 206,
      headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + start + '-' + end + '/' + size, 'Content-Length': String(end - start + 1) }
    });
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  const third = THIRD.indexOf(url.hostname) > -1;
  if (!same && !third) return;

  if (req.headers.has('range')) {
    e.respondWith(caches.match(url.pathname.replace(/^\//, '') || req.url, { ignoreSearch: true }).then((hit) => hit ? rangeFromCache(req, hit) : fetch(req)).catch(() => fetch(req)));
    return;
  }

  if (third) {
    e.respondWith(caches.open(VERSION).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((r) => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }

  // نفس النطاق: الشبكة أولاً ثم الكاش
  e.respondWith(fetch(req).then((r) => {
    if (r && r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((cs) => cs.length ? cs[0].focus() : self.clients.openWindow('./')));
});