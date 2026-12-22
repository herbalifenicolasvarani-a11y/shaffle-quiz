const V='shaffle-quiz-v12',F=['./','index.html','shaffle-quiz.html','produttore-prove.html','manifest.json','icon-192.png','icon-512.png','data/domande_a-d.json','data/domande_aperte.json','data/domande_si_no.json','data/domande_vero_falso.json','data/prove_1.json','data/prove_2.json','data/prove_3.json','data/prove_4.json','data/prove_5.json','data/prove_6.json','data/prove_7.json','data/prove_8.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(location.origin))return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
