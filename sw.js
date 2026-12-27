/* Δείχνει τις ειδοποιήσεις και ανοίγει το σωστό σημείο. Δεν κρατάει τίποτα άλλο. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  e.waitUntil(self.registration.showNotification(d.t || 'Ώρες και υπερωρίες', { body: d.b || 'Έχεις κάτι καινούριο. Άνοιξε για να το δεις.', tag: d.g || 'new', renotify: true, icon: 'icon-192.png', badge: 'badge.png', lang: 'el', data: { go: d.go || '' } }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close(); const go = (e.notification.data || {}).go || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (L) {
    const c = L.filter(function (x) { return x.url.indexOf(self.registration.scope) === 0; })[0];
    if (c) { c.postMessage({ go: go }); return c.focus(); }
    return self.clients.openWindow('./' + (go ? '?go=' + go : ''));
  }));
});
