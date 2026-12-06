var C="expenses-v1";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET")return;
  var u=new URL(r.url);
  if(u.hostname.indexOf("googleapis.com")>-1||u.hostname.indexOf("firestore")>-1)return;
  e.respondWith(fetch(r).then(function(res){
    if(res&&res.status===200&&(u.origin===location.origin||u.hostname==="cdnjs.cloudflare.com"||u.hostname==="www.gstatic.com")){var c=res.clone();caches.open(C).then(function(ch){ch.put(r,c)})}
    return res;
  }).catch(function(){return caches.match(r)}));
});
