/* Menyimpan aplikasi di HP agar bisa dibuka tanpa internet. */
const CACHE = 'dompet-v5.112.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest'], IKON = ['ikon/logo-kecil.png', 'ikon/logo-besar.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))).then(() => Promise.all(IKON.map(f => c.add(f).catch(() => {}))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dompet-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (/\/(masuk|pilih)\.html$|\.apk$/.test(new URL(e.request.url).pathname)) return;
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Berkas pembaca nota besar dan jarang berubah, jadi disimpan terpisah dan tidak diunduh ulang.
  if (/\/ocr-[a-z]+\.(js|json)$/.test(new URL(e.request.url).pathname)) return e.respondWith(nota(e.request));
  const fresh = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => { if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; } return fresh; }));
});

/* Berkas pembaca nota ada di folder ocr sejak versi 5.107. Simpanan dari letak lama dipakai lagi agar tidak diunduh ulang. */
async function nota(q) {
  const c = await caches.open('ocr-1'), lama = q.url.replace('/ocr/ocr-', '/ocr-'), h = await c.match(q); if (h) return h;
  const k = lama !== q.url && await c.match(lama); if (k) { await c.put(q, k.clone()); await c.delete(lama); return k; }
  let r = await fetch(q); if (!r.ok && lama !== q.url) r = await fetch(lama);
  if (r.ok) await c.put(q, r.clone()); return r;
}

/* Mengirim data yang tertunda saat internet tersambung kembali, selama izin Google masih berlaku. Kiriman ganda tidak berbahaya. */
self.addEventListener('sync', e => { if (e.tag === 'kirim') e.waitUntil(kirim()); });
async function kirim() {
  const db = await new Promise((ok, no) => { const r = indexedDB.open('dompet-berdua'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); r.onupgradeneeded = () => r.transaction.abort(); });
  try {
    const a = await new Promise((ok, no) => { const r = db.transaction('kv').objectStore('kv').get('antre'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
    if (!a || !a.list.length || a.exp < Date.now()) return;
    for (const x of a.list) { const r = await fetch(x.url, { method: 'POST', headers: { Authorization: 'Bearer ' + a.token, 'Content-Type': 'application/json' }, body: x.body }); if (!r.ok) { if (r.status === 401) return; throw new Error('gagal ' + r.status); } }
  } finally { db.close(); }
}

/* Mengetuk pemberitahuan membuka aplikasi. */
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./'))); });
