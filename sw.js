var CACHE='tocfl418-v2';
var CORE=["./index.html","./manifest.webmanifest","./icon.png","./icon512.png","./wildlife411/0-1.webp","./wildlife411/0-2.webp","./wildlife411/0-3.webp","./wildlife411/1-1.webp","./wildlife411/1-2.webp","./wildlife411/1-3.webp","./wildlife411/10-1.webp","./wildlife411/10-2.webp","./wildlife411/10-3.webp","./wildlife411/11-1.webp","./wildlife411/11-2.webp","./wildlife411/11-3.webp","./wildlife411/12-1.webp","./wildlife411/12-2.webp","./wildlife411/12-3.webp","./wildlife411/13-1.webp","./wildlife411/13-2.webp","./wildlife411/13-3.webp","./wildlife411/14-1.webp","./wildlife411/14-2.webp","./wildlife411/14-3.webp","./wildlife411/15-1.webp","./wildlife411/15-2.webp","./wildlife411/15-3.webp","./wildlife411/16-1.webp","./wildlife411/16-2.webp","./wildlife411/16-3.webp","./wildlife411/17-1.webp","./wildlife411/17-2.webp","./wildlife411/17-3.webp","./wildlife411/2-1.webp","./wildlife411/2-2.webp","./wildlife411/2-3.webp","./wildlife411/3-1.webp","./wildlife411/3-2.webp","./wildlife411/3-3.webp","./wildlife411/4-1.webp","./wildlife411/4-2.webp","./wildlife411/4-3.webp","./wildlife411/5-1.webp","./wildlife411/5-2.webp","./wildlife411/5-3.webp","./wildlife411/6-1.webp","./wildlife411/6-2.webp","./wildlife411/6-3.webp","./wildlife411/7-1.webp","./wildlife411/7-2.webp","./wildlife411/7-3.webp","./wildlife411/8-1.webp","./wildlife411/8-2.webp","./wildlife411/8-3.webp","./wildlife411/9-1.webp","./wildlife411/9-2.webp","./wildlife411/9-3.webp","./wildlife411/egg.webp"];
var OLD_AUDIO=["100.mp3", "101.mp3", "102.mp3", "121.mp3", "122.mp3", "123.mp3", "124.mp3", "125.mp3", "126.mp3", "145.mp3", "146.mp3", "147.mp3", "148.mp3", "149.mp3", "150.mp3", "169.mp3", "170.mp3", "171.mp3", "172.mp3", "173.mp3", "174.mp3", "193.mp3", "194.mp3", "195.mp3", "196.mp3", "197.mp3", "198.mp3", "217.mp3", "218.mp3", "219.mp3", "220.mp3", "221.mp3", "222.mp3", "241.mp3", "242.mp3", "243.mp3", "244.mp3", "245.mp3", "246.mp3", "265.mp3", "266.mp3", "267.mp3", "268.mp3", "269.mp3", "270.mp3", "289.mp3", "290.mp3", "291.mp3", "292.mp3", "293.mp3", "294.mp3", "521.mp3", "522.mp3", "523.mp3", "524.mp3", "525.mp3", "526.mp3", "527.mp3", "528.mp3", "529.mp3", "530.mp3", "531.mp3", "532.mp3", "533.mp3", "534.mp3", "535.mp3", "536.mp3", "537.mp3", "538.mp3", "539.mp3", "540.mp3", "541.mp3", "542.mp3", "543.mp3", "544.mp3", "545.mp3", "546.mp3", "547.mp3", "548.mp3", "549.mp3", "550.mp3", "73.mp3", "74.mp3", "75.mp3", "76.mp3", "77.mp3", "78.mp3", "861.mp3", "862.mp3", "863.mp3", "864.mp3", "865.mp3", "866.mp3", "867.mp3", "868.mp3", "869.mp3", "870.mp3", "871.mp3", "872.mp3", "873.mp3", "874.mp3", "875.mp3", "876.mp3", "877.mp3", "878.mp3", "879.mp3", "880.mp3", "881.mp3", "882.mp3", "883.mp3", "884.mp3", "885.mp3", "886.mp3", "887.mp3", "888.mp3", "889.mp3", "890.mp3", "891.mp3", "892.mp3", "893.mp3", "894.mp3", "895.mp3", "896.mp3", "897.mp3", "898.mp3", "899.mp3", "900.mp3", "97.mp3", "98.mp3", "99.mp3"];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(async function(cache){
  await cache.addAll(CORE);
  var pending=Array.from({length:25},function(_,i){return 'tw417-'+('0'+(i+1)).slice(-2)+'.js';}).concat(OLD_AUDIO.map(function(n){return 'audio/'+n+'?v=40';}));
  async function populate(){
   while(pending.length){
    var url=pending.shift(),prior=await caches.match(url);
    try{if(prior)await cache.put(url,prior);else await cache.add(url);}
    catch(err){if(url.indexOf('tw417-')===0){try{await cache.add('audio417/'+url);}catch(ignored){}}}
   }
  }
  await Promise.all([populate(),populate(),populate()]);await self.skipWaiting();
 }));
});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(async function(keys){await Promise.all(keys.filter(function(k){return /^tocfl4[0-9]+-/.test(k)&&k!==CACHE;}).map(function(k){return caches.delete(k);}));await self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 var req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){e.respondWith(fetch(req).catch(function(){return caches.match('./index.html');}));return;}
 var range=req.headers.get('range');
 if(range&&!/\/audio\/\d+\.mp3$/.test(url.pathname))return;
 e.respondWith(caches.open(CACHE).then(async function(cache){
  var full=await cache.match(req.url);
  if(!full){
   var response=await fetch(req);
   if(response.status===200&&(/\/audio\/\d+\.mp3$/.test(url.pathname)||/tw417-\d+\.js$/.test(url.pathname))){try{await cache.put(req.url,response.clone());}catch(ignored){}}
   return response;
  }
  if(!range)return full;
  var m=/^bytes=(\d*)-(\d*)$/i.exec(range);
  if(!m||(!m[1]&&!m[2]))return fetch(req);
  var bytes=await full.arrayBuffer(),size=bytes.byteLength;
  var start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
  var end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
  if(start>=size||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1)}});
 }));
});
