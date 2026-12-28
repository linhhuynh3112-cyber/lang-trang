import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {runInNewContext} from 'node:vm';
import {offlineStatus} from '../dist/pwa.js';

const scope='https://example.org/game/';
const source=readFileSync('dist/offline.js','utf8');
function worker(){
 const events={},stores=new Map();
 const self={registration:{scope},clients:{claim(){}},addEventListener:(type,fn)=>events[type]=fn};
 const caches={
  keys:async()=>[...stores.keys()],delete:key=>stores.delete(key),
  open:async key=>{
   if(!stores.has(key))stores.set(key,new Map());
   const map=stores.get(key);
   return {
    addAll:async requests=>{
     for(const request of requests){
      assert.match(request.integrity,/^sha256-/);
      if(request.url===self.reject)throw Error('incomplete');
      map.set(request.url,request.url);
     }
    },
    keys:async()=>[...map.keys()].map(url=>({url}))
   };
  },
  match:async(url,{cacheName})=>new Response(stores.get(cacheName).get(url))
 };
 runInNewContext(source,{self,caches,URL,Request,Response});
 const call=(type,data={})=>{
  let result;
  const accept=p=>result=p;
  events[type]({...data,waitUntil:accept,respondWith:accept});
  return result;
 };
 const get=(url,options)=>call('fetch',{request:new Request(url,options)});
 const status=async repair=>{
  let reply;
  await call('message',{data:{type:'offline-status',repair},ports:[{postMessage:r=>reply=r}]});
  return reply.ready;
 };
 return {self,stores,call,get,status};
}

test('offline index includes the current worker policy and each file in dist',()=>{
 execFileSync(process.execPath,['checks/offline.mjs','--check']);
 const manifest=JSON.parse(readFileSync('dist/manifest.webmanifest'));
 assert.equal(manifest.name,'Làng Trạng');
 assert.equal(manifest.short_name,manifest.name);
 for(const k of ['scope','id','start_url'])assert.equal(new URL(manifest[k],scope).href,scope);
});

test('home screen and browser icons are opaque RGB PNGs at their declared sizes',()=>{
 const html=readFileSync('dist/index.html','utf8');
 const manifest=JSON.parse(readFileSync('dist/manifest.webmanifest'));
 function checkIcon(src,size){
  const png=readFileSync('dist/'+src);
  assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16),size);
  assert.equal(png.readUInt32BE(20),size);
  assert.equal(png[25],2); // Truecolour without an alpha channel.
  assert.ok(!png.includes('tRNS'));
 }
 for(const [rel,size] of [['apple-touch-icon',180],['icon',32]]){
  const link=html.match(new RegExp('<link [^>]*rel="'+rel+'"[^>]*>'))?.[0];
  assert.ok(link?.includes(`sizes="${size}x${size}"`),rel);
  checkIcon(link.match(/href="([^"]+)"/)[1],size);
 }
 for(const size of [192,512]){
  const icon=manifest.icons.find(i=>i.sizes===`${size}x${size}`);
  assert.equal(icon.type,'image/png');
  checkIcon(icon.src,size);
 }
});

test('a partial deployment cannot replace a working game',async()=>{
 const {self,stores,call}=worker();
 const old='lang-trang:'+scope+':old';
 stores.set(old,new Map());
 self.reject=scope+'world.js';
 await assert.rejects(call('install'),/incomplete/);
 assert.deepEqual([...stores.keys()],[old]);
});

test('activation cleans only game caches owned by this scope',async()=>{
 const {stores,call}=worker();
 const legacy='lang-ba-hanh-tinh-123456789abcde',other='lang-ba-hanh-tinh-123456789abcdf';
 stores.set(legacy,new Map([[scope,'old']]));
 stores.set(other,new Map([['https://example.org/other/','keep']]));
 stores.set('lang-trang:'+scope+':old',new Map());
 stores.set('lang-trang:'+scope+'demo/:current',new Map());
 await call('install');await call('activate');
 assert.equal(stores.size,3);
 assert(stores.has(other)&&stores.has('lang-trang:'+scope+'demo/:current'));
 assert(!stores.has(legacy)&&!stores.has('lang-trang:'+scope+':old'));
});

test('missing files prevent a ready signal and can be repaired',async()=>{
 const {call,stores,status}=worker();
 await call('install');
 assert(await status(false));
 stores.values().next().value.delete(scope+'app.js');
 assert.equal(await status(false),false);
 assert(await status(true));
 assert(await status(false));
});

test('nhạc và giọng tải sau, thiếu chúng game vẫn sẵn sàng khi mất mạng',async()=>{
 const {self,call,stores,status}=worker();
 self.reject=scope+'assets/am/nhac/que.mp3';
 await call('install');
 const cache=[...stores.values()][0];
 assert(cache.has(scope+'assets/am/tieng/dung.mp3')&&!cache.has(scope+'assets/giong/lua-mo-0.mp3'));
 assert(await status(false));
});

test('the home screen and known files work with a query string, unrelated requests pass through',async()=>{
 const {call,get}=worker();
 await call('install');
 for(const path of ['','?from=home','index.html?v=5'])assert.equal(await (await get(scope+path)).text(),scope+'index.html');
 assert.equal(await (await get(scope+'app.js?v=2')).text(),scope+'app.js');
 for(const path of ['missing.js','offline.js','other/'])assert.equal(get(scope+path),undefined);
 assert.equal(get('https://example.org/other/app.js'),undefined);
 assert.equal(get(scope,{method:'POST'}),undefined);
});

test('cached voices support bounded, open, suffix and unsatisfiable byte ranges',async()=>{
 const {call,get}=worker();
 await call('install');
 const url=scope+'assets/guest-left.mp3';
 for(const [range,expected] of [['0-5',url.slice(0,6)],['9-',url.slice(9)],['-5',url.slice(-5)],['6-999',url.slice(6)]]){
  const r=await get(url,{headers:{range:'bytes='+range}});
  assert.equal(r.status,206);
  assert.equal(Number(r.headers.get('content-length')),expected.length);
  assert.equal(await r.text(),expected);
 }
 const r=await get(url,{headers:{range:'bytes=999-'}});
 assert.equal(r.status,416);assert.equal(r.headers.get('content-range'),'bytes */'+url.length);
});

test('network status alone never indicates readiness and failed updates preserve the offline option',()=>{
 const base={supported:true,online:true};
 assert.match(offlineStatus(base)[0],/chuẩn bị/);
 assert.match(offlineStatus({...base,online:false})[0],/Chưa tải đủ/);
 assert.match(offlineStatus({...base,ready:true,error:true})[1],/bản hiện tại/);
 assert.match(offlineStatus({...base,ready:true,online:false})[0],/không cần mạng/);
 assert.match(offlineStatus({...base,waiting:true})[1],/đóng các thẻ Làng Trạng khác/);
 assert.match(offlineStatus({supported:false})[0],/trình duyệt/);
});

test('Only the last game window may activate a complete waiting version',async()=>{
 const {self,stores,call}=worker();
 const client={id:'village',url:scope+'?from=home'};
 const windows=[client,{id:'lesson',url:scope+'index.html'},{id:'other',url:'https://example.org/elsewhere/'}];
 self.clients.matchAll=async options=>{
  assert.equal(options.includeUncontrolled,true);
  assert.equal(options.type,'window');
  return windows;
 };
 let switches=0;
 self.skipWaiting=async()=>{switches++;};
 const send=async(type,version,source=client)=>{
  let reply;
  await call('message',{source,data:{type,version},ports:[{postMessage:value=>reply=value}]});
  return reply;
 };
 await call('install');
 const {release}=await send('update-info');
 assert.equal(release.version,JSON.parse(readFileSync('package.json')).version);
 assert.ok(release.changes.length);
 const apply=()=>send('apply-update',release.version);
 assert.equal((await apply()).error,'changed');
 self.registration.waiting={};
 assert.equal((await send('apply-update',release.version,windows[2])).error,'scope');
 assert.equal((await send('apply-update','obsolete')).error,'changed');
 assert.equal((await apply()).error,'windows');
 windows.splice(1,1);
 assert.equal(switches,0);
 assert.equal((await apply()).activating,true);
 assert.equal(switches,1);
 const cache=[...stores.values()][0];
 cache.delete(scope+'app.js');
 assert.equal((await apply()).error,'incomplete');
 assert.equal(switches,1);
});

test('foreground, restored page and 30 minute checks skip a background app',async()=>{
 const {onResume}=await import('../dist/game-update.js');
 const page=new EventTarget(),host=new EventTarget();
 let tick,checks=0;
 host.setInterval=(callback,delay)=>{assert.equal(delay,1800000);tick=callback;};
 onResume(()=>checks++,page,host);
 const restored=Object.assign(new Event('pageshow'),{persisted:true});
 host.dispatchEvent(new Event('pageshow'));
 page.hidden=true;page.dispatchEvent(new Event('visibilitychange'));tick();
 host.dispatchEvent(restored);assert.equal(checks,0);
 page.hidden=false;page.dispatchEvent(new Event('visibilitychange'));assert.equal(checks,1);
 host.dispatchEvent(restored);assert.equal(checks,2);
 tick();assert.equal(checks,3);
});
