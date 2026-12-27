// Ambil versi terbaru saat ada internet, pakai salinan tersimpan saat tidak ada
const C='jualan-1',F=['./','manifest.webmanifest','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const k=r.mode==='navigate'?'./':r;
 const net=fetch(r).then(async x=>{if(x.ok)await(await caches.open(C)).put(k,x.clone());return x});net.catch(()=>{});
 const lama=async()=>(await caches.match(k))||net;
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(lama))});
