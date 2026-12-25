// Offline support for the home-screen app: try the network first, fall back to the saved copy.
const CACHE='coin-v10';
const FILES=['./','index.html','manifest.webmanifest','img/icon-192.png','img/icon-512.png','img/apple-touch-icon.png','img/yabao.webp','img/fanshu.webp','img/luobo.webp','../fonts/huninn.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('coin-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-store'}):e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
