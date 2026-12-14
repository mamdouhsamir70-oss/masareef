const V='mv2-19';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
  const heavy=/\/vendor\//.test(r.url);
  e.respondWith(heavy?caches.match(r).then(c=>c||fetch(r).then(n=>{const cp=n.clone();caches.open(V).then(x=>x.put(r,cp));return n})):fetch(r,{cache:'no-store'}).then(n=>{const cp=n.clone();caches.open(V).then(x=>x.put(r,cp));return n}).catch(()=>caches.match(r,{ignoreSearch:true})))});
