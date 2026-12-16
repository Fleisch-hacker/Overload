const C="treino-v2", G="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
const FILES=["./","index.html","firebase-config.js","manifest.json","icon-192.png","icon-512.png",G+"app.js",G+"auth.js",G+"firestore.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=e.request.url, lib=u.startsWith(G);
  if(e.request.method!=="GET"||!(lib||u.startsWith(self.registration.scope)))return;
  const net=()=>fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  // responde do cache na hora (sinal fraco não trava) e atualiza em segundo plano
  const hit=caches.match(e.request,{ignoreSearch:!lib});
  if(lib){e.respondWith(hit.then(h=>h||net()));return}
  const fresh=net();
  e.waitUntil(fresh.catch(()=>{}));
  e.respondWith(hit.then(h=>h||fresh));
});
