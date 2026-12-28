var CACHE='tocfl426-v1';
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./index.html','./manifest.webmanifest','./icon.png','./icon512.png']);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
 e.waitUntil((async function(){
  var cache=await caches.open(CACHE);
  var old=(await caches.keys()).filter(function(k){return /^tocfl4[0-9]+-/.test(k)&&k!==CACHE;});
  for(var name of old){
   var past=await caches.open(name);
   for(var req of await past.keys()){
    if(/\/wildlife(?:411|419)\/|\/audio\/\d+\.mp3|\/tw417-\d+\.js/.test(req.url)&&!(await cache.match(req))){
     var saved=await past.match(req);if(saved)await cache.put(req,saved);
    }
   }
   await caches.delete(name);
  }
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',function(e){
 var req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==location.origin)return;
 if(req.mode==='navigate'){e.respondWith(fetch(req).catch(function(){return caches.match('./index.html');}));return;}
 var range=req.headers.get('Range');
 if(range&&u.pathname.endsWith('/pictures-425.bin')){
  var key=new Request(req.url+'?piece='+encodeURIComponent(range));
  e.respondWith((async function(){
   var cache=await caches.open(CACHE),hit=await cache.match(key);
   if(hit)return new Response(hit.body,{status:206,headers:hit.headers});
   var res=await fetch(req);
   if(res.status===206){var copy=res.clone();await cache.put(key,new Response(copy.body,{headers:copy.headers}));}
   return res;
  })());return;
 }
 if(range){
  if(!/\/tw417-\d+\.js$/.test(u.pathname))return;
  e.respondWith((async function(){
   var cached=await caches.match(req.url),match=/^bytes=(\d+)-(\d+)$/.exec(range);
   if(!cached||!match)return fetch(req);
   var b=await cached.blob(),lo=Number(match[1]),hi=Number(match[2]);
   if(hi>=b.size||lo>hi)return fetch(req);
   return new Response(b.slice(lo,hi+1),{status:206,headers:{'Content-Range':'bytes '+lo+'-'+hi+'/'+b.size,'Content-Type':'application/octet-stream'}});
  })());return;
 }
 e.respondWith((async function(){
  var c=await caches.open(CACHE),cached=await c.match(req);
  if(cached)return cached;
  var res=await fetch(req);
  if(res.ok&&/\/(?:wildlife(?:411|419)\/|art424-[123]\/|forest424\/|b1-424\.js$)/.test(u.pathname))await c.put(req,res.clone());
  return res;
 })());
});
