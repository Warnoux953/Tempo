const cacheName="tempo-lists-ea0370ce629887d";
const files=["./","./index.html","./app.webmanifest","./tempo-180.png","./tempo-192.png","./tempo-512.png"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const store=await caches.open(cacheName);
 await store.addAll(files.map(file=>new Request(new URL(file,self.registration.scope),{cache:"reload"})));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 for(const item of await caches.keys())if(item.startsWith("tempo-lists-")&&item!==cacheName)await caches.delete(item);
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
  const store=await caches.open(cacheName);
  if(e.request.mode==="navigate"){
   try{const response=await fetch(e.request,{cache:"no-cache"});if(response.ok)return response}catch{}
   return await store.match(new URL("./index.html",self.registration.scope)) || Response.error();
  }
  return (await store.match(e.request))||fetch(e.request);
 })());
});
