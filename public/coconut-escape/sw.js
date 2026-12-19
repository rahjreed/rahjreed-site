const PREFIX='r2g2-coconut-arcade-',CACHE=PREFIX+'__ARCADE_REVISION__';
const FILES=['./','./index.html','./game.css','./game.js','./gamepad.js','./engine.js','./maze.js','./render.js','./sprites.js','./scenery.js','./characters.js','./audio.js','./cabinet.woff','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./pwa.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const artwork=new URL('./resort-desktop.webp',self.registration.scope).href;
const allowed=new Set([...FILES.map(f=>new URL(f,self.registration.scope).href),artwork]);
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(!allowed.has(url.href)&&!(e.request.mode==='navigate'&&url.origin===self.location.origin&&url.pathname===new URL(self.registration.scope).pathname))return;e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;try{const response=await fetch(e.request);if(url.href===artwork&&response.ok)await c.put(e.request,response.clone());return response;}catch(error){if(e.request.mode==='navigate')return (await c.match(new URL('./',self.registration.scope)))||Response.error();throw error;}}));});

self.addEventListener('message',e=>{if(e.data?.type==='ACTIVATE_ARCADE_UPDATE')e.waitUntil(self.skipWaiting());});
