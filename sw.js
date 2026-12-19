const CACHE='moy-progress-fullbody-v4.4';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('moy-progress-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(e.request.mode==='navigate'?fetch(e.request,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();let clone=r.clone();return caches.open(CACHE).then(c=>c.put('./index.html',clone)).then(()=>r)}).catch(()=>caches.match('./index.html')):caches.match(e.request).then(r=>r||fetch(e.request)));});
