// Online-only public preview. Replace old workers at the same scope without
// downloading any resources, navigating open boards or touching user storage.
'use strict';
const scope = self.registration.scope;
const bundlePrefix = 'gewu-offline-bundle:' + encodeURIComponent(scope) + ':';

async function retireProgramCaches() {
  for (const key of await caches.keys()) {
    if (key.startsWith(bundlePrefix)) {
      await caches.delete(key);
    } else if (key.startsWith('gewu-mobile-')) {
      // Legacy shell names were shared across paths on the same host.
      const cache = await caches.open(key);
      for (const request of await cache.keys()) {
        if (request.url.startsWith(scope)) await cache.delete(request);
      }
    }
  }
}
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  await retireProgramCaches().catch(() => console.warn('旧程序缓存清理未完成'));
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const path = request.url.slice(scope.length).split('?')[0];
  // Never fall back to stale application code or an earlier simulation page.
  if (request.mode === 'navigate' || !path || path.endsWith('.html') ||
      /^(?:mobile-shim\.js|(?:ready-)?version\.json|core\/(?:app|board|input|physshapes|mathshapes|material-catalog|material-adapters|material-center|shape-thumbs|objects|authorworks|courseware)\.js)$/.test(path)) {
    event.respondWith(fetch(request, {cache:'no-store'}).catch(() => new Response(
      '数理无限画布公开预览需要联网，请恢复网络后重新打开。', {
        status:503, headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}
      })));
  }
});
self.addEventListener('message', event => {
  if (event.data === 'shuli-public-mode' && event.ports[0])
    event.ports[0].postMessage('online-only');
});
