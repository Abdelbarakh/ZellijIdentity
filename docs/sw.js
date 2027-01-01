const CACHE="zellijidentity-v030";const ASSETS=["./","./index.html","./style.css","./app.mjs","./engine.mjs","./workspace.mjs","./cloud-plan.mjs","./i18n.mjs","./logo.svg","./manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k.startsWith("zellijidentity-")||["zi-v1","zi-v2"].includes(k))).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{if(e.request.method==="GET"&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
