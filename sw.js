// 한 번 열어 두면 인터넷이 느리거나 끊겨도 글과 사진이 열리게(지도 그림은 인터넷 필요)
const C='sh-v2',I='sh-img';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==I).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('page');
  const net=fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok)c.put('page',x.clone());return x});
  if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),4000))])})());return}
 if(u.origin===location.origin&&u.pathname.includes('/img/'))e.respondWith((async()=>{const c=await caches.open(I),old=await c.match(r);if(old)return old;const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x})())});
