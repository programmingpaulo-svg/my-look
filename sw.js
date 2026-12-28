/* My Look – cache do build 86900d51b400c6d0 */
const prefix='my-look-pwa:'+self.registration.scope+':';
const cacheName=prefix+'86900d51b400c6d0';
const assets=["./assets/background.worker-BsKLYOij.js","./assets/index-BZxjZSnN.js","./assets/index-DmaSGiLT.css","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./index.html","./manifest.webmanifest"];
const shell=new URL('./index.html',self.registration.scope).href;
const allowed=new Set(assets.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{if(event.data==='MY_LOOK_ACTIVATE')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),2500);try{const response=await fetch(req,{cache:'no-store',signal:controller.signal});if(response.ok)return response}catch{}finally{clearTimeout(timeout)}const cache=await caches.open(cacheName);return await cache.match(shell,{ignoreVary:true})||Response.error()})());return}
 if(allowed.has(url.href)){event.respondWith(caches.open(cacheName).then(cache=>cache.match(url.href,{ignoreVary:true})).then(response=>response||fetch(req)))}
});
