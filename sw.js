// Çevrimdışı çalışma: önce ağ (kısa süre), olmazsa önbellek
var V="ht-10.0.1", F=["./","index.html","app.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable.png","apple-touch-icon.png","games.js","gart.webp","art.webp","bgart.webp","petart.webp","three.min.js","pets.js","pets2.js","pets3.js","pets4.js","pets5.js","pets6.js","house.js","qr.js","petsnd.js","fonts/rubik-latin-400-normal.woff2","fonts/rubik-latin-500-normal.woff2","fonts/rubik-latin-600-normal.woff2","fonts/rubik-latin-700-normal.woff2","fonts/rubik-latin-ext-400-normal.woff2","fonts/rubik-latin-ext-500-normal.woff2","fonts/rubik-latin-ext-600-normal.woff2","fonts/rubik-latin-ext-700-normal.woff2"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin||/\/a\/(index\.html)?$/.test(new URL(e.request.url).pathname))return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    var net=fetch(e.request).then(function(r){if(r.ok){var c=r.clone();caches.open(V).then(function(k){k.put(e.request,c);});}return r;});
    if(hit){net.catch(function(){});return hit;} return net.catch(function(){return caches.match("index.html");});
  }));
});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:"window"}).then(function(l){return l[0]?l[0].focus():self.clients.openWindow("./");}));});
