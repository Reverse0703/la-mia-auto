// Apre dalla copia salvata (anche senza internet) e la aggiorna in sottofondo.
const C='la-mia-auto-1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','saira-500.woff2','saira-600.woff2','saira-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('la-mia-auto-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const k=r.mode=='navigate'?'./':r,h=await c.match(k),n=fetch(r).then(x=>{if(x.ok)return c.put(k,x.clone()).then(()=>x);return x});
  if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
