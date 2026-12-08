/* Minik Şarkılar çevrimdışı önbelleği.
   Uygulama bir kez internetle açıldığında her şey telefona kaydedilir (şarkı sesleri dahil); sonra internetsiz de çalışır.
   Yeni sürüm yayımlanınca SURUM'u artır: eski önbellek silinir. */
const SURUM = 'sarkilar-v2.1.1';
const ONEK = 'sarkilar-v';
const CEKIRDEK = [
  './', 'index.html', 'sarkilar.js', 'manifest.webmanifest', 'ses/ses.json', 'sarki/liste.json',
  'simge/simge-192.png', 'simge/simge-512.png', 'simge/apple-touch-icon.png', 'simge/favicon-64.png',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SURUM);
    await c.addAll(CEKIRDEK);
    // Ses dosyaları, dizinlerindeki sürüm parmak iziyle (oyunun istediği adresle) önbelleğe alınır.
    const j = await (await fetch('ses/ses.json', { cache: 'no-cache' })).json();
    await c.add('ses/ses.mp3?v=' + encodeURIComponent(j.surum || ''));
    const l = await (await fetch('sarki/liste.json', { cache: 'no-cache' })).json();
    const v = '?v=' + encodeURIComponent(l.surum || '');
    await Promise.all(l.dosyalar.map(ad => c.add('sarki/' + ad + v)));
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

  // Sayfa ve dizinler: önce internet (güncel kalsın), yoksa önbellek.
  if (yerel && (req.mode === 'navigate' || /\/(ses\/ses|sarki\/liste)\.json$/.test(url.pathname) || url.pathname.endsWith('/index.html'))) {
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

  // Geri kalanı (sesler, simgeler, betik, yazı tipleri): önce önbellek, yoksa internetten alıp kaydet.
  e.respondWith((async () => {
    const c = await caches.open(SURUM);
    const hit = await c.match(req);
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') c.put(req, r.clone());
    return r;
  })());
});
