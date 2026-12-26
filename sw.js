// רשת קודם (כדי שעדכוני גרסה יגיעו לכולם מאותו קישור), מטמון כגיבוי לעבודה בלי חיבור.
const CACHE = 'sm-shell-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;   // Firestore וחיצוניים: ישירות
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try { const res = await fetch(r, { cache: 'no-cache' }); if (res.ok) c.put(r, res.clone()); return res; }
    catch (err) { return (await c.match(r)) || (await c.match('./index.html')) || Response.error(); }
  })());
});
