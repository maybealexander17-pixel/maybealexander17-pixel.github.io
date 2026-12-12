'use strict';
const CACHE='deutsch-shell-01',PHOTOS='deutsch-bilder-v1';
const FILES=['./index.html','./content.js','./app.js','./design.css','./icon-180.png','./icon-192.png','./icon-512.png','./app.webmanifest','./newsreader.ttf','./rs.js','./rs-license.txt','./OFL.txt'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(let k of await caches.keys())if(k.startsWith('deutsch-shell-')&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',ev=>{
 const req=ev.request,url=new URL(req.url);
 if(req.method!=='GET'||req.headers.has('Range'))return;
 if(url.hostname==='upload.wikimedia.org'&&req.destination==='image'){
   ev.respondWith((async()=>{const c=await caches.open(PHOTOS),hit=await c.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok||r.type==='opaque')await c.put(req,r.clone()).catch(()=>{});return r})());return
 }
 if(!url.href.startsWith(self.registration.scope))return;
 let key=req.mode==='navigate'?new URL('index.html',self.registration.scope).href:req.url;
 ev.respondWith((async()=>{let c=await caches.open(CACHE);return (await c.match(key,{ignoreSearch:true}))||fetch(req)})())
});
self.addEventListener('notificationclick',ev=>{ev.notification.close();ev.waitUntil((async()=>{let list=await self.clients.matchAll({type:'window'});for(let c of list)if(c.url.startsWith(self.registration.scope))return c.focus();return self.clients.openWindow(self.registration.scope)})())});

