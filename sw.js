const V='guindo-v1',U=['/','/update.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(U.map(u=>fetch(new Request(u,{mode:u[0]==='/'?'same-origin':'no-cors'})).then(r=>c.put(u,r)).catch(()=>{}))).then(()=>self.skipWaiting())))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.indexOf('/health')>0)return;
e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(m=>{const f=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>m||(r.mode==='navigate'?c.match('/'):Response.error()));e.waitUntil(f.catch(()=>{}));return m||f})))});
