const CACHE="bichinhos-v2";
const ARQ=["./","index.html","manifest.json","icon-192.png","icon-512.png","img/cachorro.jpg","img/coelho.jpg","img/elefante.jpg","img/gato.jpg","img/girafa.jpg","img/golfinho.jpg","img/hipopotamo.jpg","img/leao.jpg","img/macaco.jpg","img/panda.jpg","img/pinguim.jpg","img/porco.jpg","img/raposa.jpg","img/tigre.jpg","img/vaca.jpg","img/zebra.jpg","img/tartaruga.jpg","img/papagaio.jpg","img/sapo.jpg","img/cavalo.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
