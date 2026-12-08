/* Minik İngilizce 2 çevrimdışı önbelleği.
   Uygulama bir kez internetle açıldığında her şey telefona kaydedilir; sonra internetsiz de çalışır.
   Yeni sürüm yayımlanınca SURUM'u artır: eski önbellek silinir. */
const SURUM = 'ingilizce2-v1.2.2';
const ONEK = 'ingilizce2-v';
const CEKIRDEK = [
  './', 'index.html', 'cumleler.js', 'ayi.js', 'manifest.webmanifest', 'ses/ses.json',
  'simge/simge-192.png', 'simge/simge-512.png', 'simge/apple-touch-icon.png', 'simge/favicon-64.png',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SURUM);
    await c.addAll(CEKIRDEK);
    // Ses dosyası, dizindeki sürüm parmak iziyle (oyunun istediği adresle) önbelleğe alınır.
    const j = await (await fetch('ses/ses.json', { cache: 'no-cache' })).json();
    await c.add('ses/ses.mp3?v=' + encodeURIComponent(j.surum || ''));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // Aynı sitede başka Minik uygulamaları da olabilir: yalnız bu uygulamanın eski önbelleklerini sil.
    for (const k of await caches.keys()) if (k.startsWith(ONEK) && k !== SURUM) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const yerel = url.origin === location.origin;
  const yaziTipi = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!yerel && !yaziTipi) return;

  // Sayfa ve ses dizini: önce internet (güncel kalsın), yoksa önbellek.
  if (yerel && (req.mode === 'navigate' || url.pathname.endsWith('/ses/ses.json') || url.pathname.endsWith('/index.html'))) {
    e.respondWith((async () => {
      const c = await caches.open(SURUM);
      try {
        const r = await fetch(req, { cache: 'no-cache' });
        if (r.ok) c.put(req.mode === 'navigate' ? './' : req, r.clone());
        return r;
      } catch (err) {
        return (await c.match(req, { ignoreSearch: req.mode === 'navigate' })) || (await c.match('./')) || Response.error();
      }
    })());
    return;
  }

  // Geri kalanı (ses, simgeler, betik, yazı tipleri): önce önbellek, yoksa internetten alıp kaydet.
  e.respondWith((async () => {
    const c = await caches.open(SURUM);
    const hit = await c.match(req);
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') c.put(req, r.clone());
    return r;
  })());
});
