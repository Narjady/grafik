const C='grafik-v12';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// мережа першою, кеш — коли немає інтернету
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok)caches.open(C).then(c=>c.put(u.pathname.endsWith('data.enc.json')?'data.enc.json':e.request,cp));return r})
    .catch(()=>caches.match(u.pathname.endsWith('data.enc.json')?'data.enc.json':e.request).then(r=>r||caches.match('index.html'))));
});
