/* Minik Şarkılar çevrimdışı önbelleği.
   Uygulama bir kez internetle açıldığında her şey telefona kaydedilir (şarkı sesleri dahil); sonra internetsiz de çalışır.
   Yeni sürüm yayımlanınca SURUM'u artır: eski önbellek silinir. */
const SURUM = 'sarkilar-v2.3.2';
const ONEK = 'sarkilar-v';
const CEKIRDEK = [
  './', 'index.html', 'sarkilar.js', 'manifest.webmanifest', 'ses/ses.json', 'sarki/liste.json',
  'simge/simge-192.png', 'simge/simge-512.png', 'simge/apple-touch-icon.png', 'simge/favicon-64.png',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SURUM);
    await c.addAll(CEKIRDEK.map(u => new Request(u, { cache: 'reload' })));   // tarayıcının HTTP önbelleğindeki eski kopya değil, sunucudaki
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

/* Önce internet, en çok 3 sn bekle; gelmezse ya da internet yoksa önbellekteki kopya.
   Sayfa, betikler ve dizinler böyle gelir: yeni sürümde sayfa ile betik hep birlikte yenilenir
   (önceden betik önbellekten eski gelip yeni sayfayla karışabiliyordu, oyun bozulabiliyordu). */
function onceInternet(e, anahtar, secenek) {
  const ag = fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(SURUM).then(c => c.put(anahtar, k))); }
    return r;
  });
  e.waitUntil(ag.catch(() => {}));
  const sure = new Promise(ok => setTimeout(ok, 3000, null));
  return Promise.race([ag.catch(() => null), sure])
    .then(async r => r || (await (await caches.open(SURUM)).match(anahtar, secenek)) || ag);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const yerel = url.origin === location.origin;
  const yaziTipi = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!yerel && !yaziTipi) return;

  // Sayfa, betikler, dizinler, manifest (sürüm parmak izi olmayan küçük dosyalar): önce internet.
  if (yerel && (req.mode === 'navigate' || (!url.searchParams.has('v') && /(\/|\.(html|js|json|webmanifest|css))$/.test(url.pathname)))) {
    e.respondWith(req.mode === 'navigate' ? onceInternet(e, './', { ignoreSearch: true }) : onceInternet(e, req));
    return;
  }

  // Geri kalanı (sürüm parmak izli sesler, simgeler, yazı tipleri): önce önbellek, yoksa internetten alıp kaydet.
  e.respondWith((async () => {
    const c = await caches.open(SURUM);
    const hit = await c.match(req);
    if (hit) return hit;
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') c.put(req, r.clone());
    return r;
  })());
});
