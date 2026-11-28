// Söz: keeps the whole app on the phone so it opens without internet.
const CACHE = 'soz-cc4600f29f';
const FILES = ["./", "bible.json", "content.json", "fonts/Newsreader-Italic.ttf", "fonts/Newsreader.ttf", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "img/b-musrif.jpg", "img/bg-coban.jpg", "img/bg-dag.jpg", "img/bg-dirilis.jpg", "img/bg-dogum.jpg", "img/bg-isik.jpg", "img/hero-isik.jpg", "img/p-avraham.jpg", "img/p-david.jpg", "img/p-mariyam.jpg", "img/p-mose.jpg", "img/p-pavlus.jpg", "img/p-yesua.jpg", "img/q-coban.jpg", "img/s1-yaratilis.jpg", "img/s10-kilise.jpg", "img/s2-atalar.jpg", "img/s3-cikis.jpg", "img/s4-krallar.jpg", "img/s5-peygamberler.jpg", "img/s6-dogum.jpg", "img/s7-ogretis.jpg", "img/s8-sofra.jpg", "img/s9-dirilis.jpg", "index.html", "manifest.webmanifest", "notes.json", "study.json"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match('./'))));
});
