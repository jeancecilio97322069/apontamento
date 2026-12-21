// Service worker: guarda o app no celular para abrir sem internet.
// Arquivos do próprio app: tenta a rede (pega atualização) e cai no cache se estiver sem sinal.
var CACHE = 'apontamento-v13';
var ARQS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ARQS); })); self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  if(e.request.method!=='GET' || u.origin!==location.origin) return;   // chamadas ao Apps Script passam direto
  e.respondWith(fetch(e.request).then(function(r){ var c=r.clone(); caches.open(CACHE).then(function(cc){ cc.put(e.request, c); }); return r; })
    .catch(function(){ return caches.match(e.request).then(function(m){ return m || caches.match('index.html'); }); }));
});
