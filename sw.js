const CACHE='sanwith-shell-v1923';
const ASSETS=['./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sanwith-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
if(e.request.mode==='navigate'||u.pathname.endsWith('/index.html')){e.respondWith(fetch(new Request(e.request,{cache:'no-store'})).catch(()=>caches.match('./index.html')));return;}
if(u.pathname.endsWith('/sw.js'))return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
