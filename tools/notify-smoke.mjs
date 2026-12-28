// node tools/notify-smoke.mjs [dist|site]. Phone notices from the switch to the tapped
// message. The push service itself is replaced: a real one needs a real phone.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY} from '../dist/store.js';
const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',webmanifest:'application/json',mp3:'audio/mpeg'},calls=[];
const server=http.createServer(async(q,r)=>{
 const u=q.url.split('?')[0];
 if(u.startsWith('/may/')){let b='';for await(const c of q)b+=c;calls.push([u.slice(4),b&&JSON.parse(b)]);return r.writeHead(200,{'content-type':'application/json'}).end(JSON.stringify(u==='/may/khoa'?{key:'BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8'}:{ok:true}));}
 const path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path))return r.writeHead(404).end();
 r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));
}).listen(0);await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const until=async(f,what)=>{for(let i=0;i<60;i++){if(await f())return;await new Promise(d=>setTimeout(d,250));}assert.fail(what);};
try{for(const [width,height] of [[390,844],[768,1024]]){
 calls.length=0;const s=newGame('earth','valley','human','female',82);for(const b of Object.values(s.worlds.earth.buildings))delete b.startedAt;
 const open=async(sender,agent)=>{
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,userAgent:agent});ctx.setDefaultTimeout(30000);
  await ctx.addInitScript(([k,v,sender])=>{
   if(sender)window.langBao=sender;if(!localStorage.getItem('thu')){localStorage.setItem('thu','1');localStorage.setItem(k,v);localStorage.setItem('lang-sound-asked','1');}
   // Fixed at ten in the morning, so quiet hours never decide the result.
   let sub=null;const fake={endpoint:'https://fcm.googleapis.com/fcm/send/thu',toJSON:()=>({endpoint:'https://fcm.googleapis.com/fcm/send/thu',keys:{p256dh:'x',auth:'y'}}),unsubscribe:async()=>{sub=null;return true;}};
   if('PushManager' in window){PushManager.prototype.getSubscription=async()=>sub;PushManager.prototype.subscribe=async o=>{window.asked=o;return sub=fake;};}
   let answer='default';Object.defineProperty(Notification,'permission',{get:()=>answer});Notification.requestPermission=async()=>answer='granted';
  },[STORAGE_KEY,encodeSave(s),sender]);
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.stack));
  await p.goto(url);await p.waitForSelector('#scene');await p.waitForSelector('#chao',{state:'detached'});await p.waitForTimeout(400);
  const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.click();
  await p.locator('[data-act=settings]').first().tap();await p.waitForSelector('dialog.panel .settings');return {ctx,p,errors};
 };
 // No sender yet: the game says nothing about it.
 let t=await open('');assert.equal(await t.p.locator('.notice-panel').count(),0);await t.ctx.close();
 // iPhone in Safari: how to put the game on the Home Screen, no dead button.
 t=await open(url+'may','Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1');
 assert.match(await t.p.locator('.notice-panel').innerText(),/Thêm vào MH chính/);assert.equal(await t.p.locator('[data-act=notice-on]').count(),0);
 if(process.env.SHOTS)await t.p.screenshot({path:`${process.env.SHOTS}/${width}-bao-iphone.png`});await t.ctx.close();
 t=await open(url+'may');const {ctx,p,errors}=t;
 if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-bao-tat.png`});
 await ctx.grantPermissions(['notifications']);await p.evaluate(()=>navigator.serviceWorker.ready);
 await p.locator('[data-act=notice-on]').tap();await p.waitForSelector('[data-act=notice-try]');
 await until(async()=>/Đã bật/.test(await p.locator('.notice-said').textContent()),'bật');
 assert.ok(await p.evaluate(()=>window.asked.userVisibleOnly&&window.asked.applicationServerKey.length===65));
 const put=()=>calls.filter(c=>c[0]==='/dat').at(-1)?.[1];
 await until(()=>put(),'đặt lịch');assert.deepEqual(put().nhac.map(n=>n.kind),['hoc0','hoc1','hoc2','hoc3']);
 assert.deepEqual(Object.keys(put()).sort(),['nhac','sub']);assert.ok(!JSON.stringify(put()).includes('Trạng'),'máy chủ không nhận chữ nào');
 if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-bao-bat.png`});
 const tall=await p.locator('.notice-panel').evaluate(e=>[...e.querySelectorAll('button')].every(b=>b.getBoundingClientRect().height>=44)&&e.scrollWidth<=e.clientWidth);assert.ok(tall);
 await p.locator('[data-bao=daily]').evaluate(e=>e.click());await until(()=>put().nhac.length===0,'tắt lời mời');
 await p.locator('[data-bao=daily]').evaluate(e=>e.click());await until(()=>put().nhac.length===4,'bật lại');
 await p.locator('[data-act=notice-try]').tap();await until(()=>calls.some(c=>c[0]==='/thu'),'gửi thử');
 await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForFunction(()=>!document.querySelector('dialog[open]'));
 // The worker shows words kept on the phone, plain ones for an empty knock.
 const cdp=await ctx.newCDPSession(p);let reg;cdp.on('ServiceWorker.workerRegistrationUpdated',e=>reg??=e.registrations[0]?.registrationId);await cdp.send('ServiceWorker.enable');await until(()=>reg,'service worker');
 const shown=()=>p.evaluate(async()=>(await (await navigator.serviceWorker.ready).getNotifications()).map(n=>({title:n.title,body:n.body,tag:n.tag,open:n.data.open,badge:n.badge})));
 await cdp.send('ServiceWorker.deliverPushMessage',{origin:url.slice(0,-1),registrationId:reg,data:'{"k":"hoc1"}'});await until(async()=>(await shown()).length===1,'hiện tin');
 const [n]=await shown();assert.equal(n.title,'Trạng Cóc có câu đố');assert.equal(n.open,'road');assert.equal(n.tag,'hoc');assert.equal((await p.request.get(n.badge)).status(),200);
 await cdp.send('ServiceWorker.deliverPushMessage',{origin:url.slice(0,-1),registrationId:reg,data:''});await p.waitForTimeout(500);assert.equal((await shown()).length,1,'cùng loại thì thay nhau');
 // A tap brings the child to the place the message named.
 await p.evaluate(()=>navigator.serviceWorker.dispatchEvent(new MessageEvent('message',{data:{type:'notice-open',open:'road'}})));await p.waitForSelector('dialog.road-page[open]');
 await p.evaluate(()=>{location.hash='mo=road';});await p.reload();await p.waitForSelector('dialog.road-page[open]');assert.equal(new URL(p.url()).hash,'');
 assert.deepEqual(errors,[]);console.log(width,height,'OK',root);await ctx.close();
}}finally{await browser.close();server.close();}
