const C='servicios-b9c80597';
const F=['./','index.html','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('servicios-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const completa=()=>caches.open(C).then(c=>Promise.all(F.map(f=>c.match(f).then(r=>r||c.add(f).catch(()=>{})))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;if(e.request.mode==='navigate')e.waitUntil(completa());e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>c.match('index.html')))))});
