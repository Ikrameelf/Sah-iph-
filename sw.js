const CACHE="serie-au-hasard-v260";
const FILES=["./","./index.html","./styles.css?v=219","./app.js?v=147","./ui.js?v=5","./diag.js?v=2","./manifest.webmanifest","./icon.svg"];
self.addEventListener("install",e=>{
  e.waitUntil(
    caches.open(CACHE).then(c=>Promise.all(
      FILES.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{}))
    )).then(()=>self.skipWaiting())
  );
});
self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
      .then(()=>self.clients.matchAll({type:"window"}))
      .then(clients=>Promise.all(clients.map(c=>c.navigate(c.url).catch(()=>{}))))
  );
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin!==self.location.origin)return;
  e.respondWith((async()=>{
    try{
      const r=await fetch(e.request,e.request.mode==="navigate"?{cache:"no-store"}:{cache:"no-cache"});
      if(r&&r.ok){
        const cp=r.clone();
        caches.open(CACHE).then(c=>c.put(e.request,cp)).catch(()=>{});
      }
      return r;
    }catch(error){
      const exact=await caches.match(e.request);
      if(exact)return exact;
      if(e.request.mode==="navigate"){
        const index=await caches.match("./index.html");
        if(index)return index;
      }
      return new Response("Ressource indisponible hors ligne.",{
        status:503,statusText:"Service Unavailable",
        headers:{"Content-Type":"text/plain; charset=utf-8"}
      });
    }
  })());
});
