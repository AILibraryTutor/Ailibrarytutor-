/* Service worker: network first (so updates always arrive), cached copy when offline. */
const CACHE='alt-cache-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  e.respondWith((async()=>{
    try{
      const res=await fetch(r,{cache:'no-cache'});
      if(res&&res.ok&&res.type==='basic'){const c=await caches.open(CACHE);c.put(r,res.clone()).catch(()=>{})}
      return res;
    }catch(err){
      const c=await caches.open(CACHE);
      const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?(await c.match('index.html',{ignoreSearch:true})||await c.match('./',{ignoreSearch:true})):null);
      return hit||new Response('You are offline. Open the app once with internet, then it works offline.',{status:503,headers:{'Content-Type':'text/plain'}});
    }
  })());
});
