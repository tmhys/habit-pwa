/**
 * habit-pwa は廃止した（2026-12-01、tmhys/my-apps #18。習慣は日々と栞アプリで記録する）。
 * この Service Worker は、自分のキャッシュを消して登録を外し、開いている画面を廃止の案内に読み直すだけ。
 * （すでに入っている端末に「消す版」を配るためにファイルは残しておく）
 *
 * 消すのは habit-pwa のキャッシュ（habit-pwa- で始まるもの）だけ。同じ tmhys.github.io には
 * マイツール（my-apps）なども同居していて、キャッシュの置き場を共有しているため。
 * localStorage にも触らない（技術士の中継の設定 habitRelayUrl / habitRelayToken を共有している）。
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('habit-pwa-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
