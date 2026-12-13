'use strict';
const CACHE='deutsch-shell-journal-01';
const FILES=['index.html','app.js','journal.js','design.css','schwarzwald.webp','icon-180.png','icon-192.png','icon-512.png','app.webmanifest','newsreader.ttf','rs.js','rs-license.txt','OFL.txt'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let k of await caches.keys())if((k.startsWith('deutsch-shell-')&&k!==CACHE)||k==='deutsch-bilder-v1')await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',ev=>{
 const req=ev.request,url=new URL(req.url);
 if(req.method!=='GET'||!url.href.startsWith(self.registration.scope)||req.headers.has('Range'))return;
 const key=req.mode==='navigate'?new URL('index.html',self.registration.scope).href:req.url;
 ev.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(key,{ignoreSearch:true}))||fetch(req)})());
});
self.addEventListener('notificationclick',ev=>{ev.notification.close();ev.waitUntil((async()=>{
 for(const page of await self.clients.matchAll({type:'window'}))if(page.url.startsWith(self.registration.scope))return page.focus();
 return self.clients.openWindow(self.registration.scope);
})())});
