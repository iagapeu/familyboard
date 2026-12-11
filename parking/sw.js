/* 주차 화면 파일만 저장 — 지하에서 신호가 없어도 열림 */
var CACHE='parking-v3';
var SHELL=['./','./manifest.json','./icon-192.png','./apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE&&n.indexOf('parking-')===0}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  // 저장본을 먼저 보여주고, 뒤에서 새 버전을 받아 둠
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(q,{ignoreSearch:true}).then(function(hit){
      var net=fetch(q).then(function(r){if(r.ok)c.put(q,r.clone());return r});
      if(hit){e.waitUntil(net.catch(function(){}));return hit}
      return net;
    });
  }));
});
