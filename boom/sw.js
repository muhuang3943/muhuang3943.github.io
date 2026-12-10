// Offline support for the home-screen app: try the network first, fall back to the saved copy.
const CACHE='dogbomb-v43';
const FILES=['./','index.html','manifest.webmanifest','img/me.png','img/husband.png','img/dog1.png','img/dog2.png','img/dog3.png','img/sis.png','img/bil.png','img/icon-192.png','img/icon-512.png','img/apple-touch-icon.png','../fonts/huninn.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
