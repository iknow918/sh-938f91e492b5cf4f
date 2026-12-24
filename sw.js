// 한 번 열어 두면 인터넷이 느리거나 끊겨도 페이지가 열리게(지도 그림은 인터넷 필요)
const C='sh-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.mode!=='navigate')return;
 e.respondWith((async()=>{const c=await caches.open(C);const old=await c.match('page');
  const net=fetch(r).then(x=>{if(x.ok)c.put('page',x.clone());return x});
  if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),4000))])})())});
self.addEventListener('message',()=>{});
