// node tools/touch-smoke.mjs [dist|site]. Opening scene on a slow line, panels that
// come and go from the finger, taps that answer, and a page that stays put.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',woff2:'font/woff2',webmanifest:'application/json'};
let slow=0,broken=false;
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u),ext=path.split('.').pop();if(path.includes('..')||!existsSync(path)||broken&&u==='/app.js'){r.writeHead(404).end();return;}
 setTimeout(()=>r.writeHead(200,{'content-type':types[ext]||'text/plain'}).end(readFileSync(path)),u==='/'||/chao/.test(u)?0:slow);}).listen(0,'127.0.0.1');
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [width,height,calm] of [[390,844],[768,1024],[844,390],[390,844,true]]){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block',reducedMotion:calm?'reduce':'no-preference'});ctx.setDefaultTimeout(25000);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.stack));
 await p.addInitScript(()=>{window.buzzed=[];Navigator.prototype.vibrate=function(x){window.buzzed.push(x);return true;};window.tones=0;const o=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(...a){window.tones++;return o.apply(this,a);};});
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}${calm?'-tinh':''}-${n}.png`});};
 slow=root==='site'?1200:60;await p.goto(url,{waitUntil:'commit'});
 await p.waitForFunction(()=>performance.getEntriesByName('first-contentful-paint').length);
 const painted=await p.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0].startTime);
 assert.ok(painted<1100,'màn chào phải hiện trước tệp giao diện, đo '+Math.round(painted));await shot('chao');
 await p.waitForSelector('#chao',{state:'detached'});slow=0;await shot('mo-dau');
 // The first picture must be complete, not arriving in strips.
 assert.ok(await p.evaluate(()=>performance.getEntriesByType('resource').some(r=>/hoi\/(tall|day)\.webp/.test(r.name)&&r.responseEnd>0)));
 await p.click('[data-act=sound-on]');assert.equal(await p.locator('[data-act=sound-on]').count(),0);
 await p.waitForFunction(()=>window.tones>8);
 await p.click('[data-act=step]');await p.click('[data-act=step][data-value="2"]');await p.evaluate(()=>localStorage.setItem('lang-mo-het-tro-v1','1'));await p.click('[data-act=start]');await p.click('[data-tale=skip]');await p.waitForSelector('#scene');await p.waitForTimeout(500);
 assert.equal(await p.locator('.sound-ask').count(),0);
 const look=await p.evaluate(()=>{const c=getComputedStyle(document.body),h=getComputedStyle(document.documentElement);return [c.userSelect,h.overscrollBehaviorY,h.webkitTapHighlightColor,document.documentElement.scrollHeight<=innerHeight];});
 assert.deepEqual(look,['none','none','rgba(0, 0, 0, 0)',true]);
 for(const act of ['village','build','learn','quest','settings']){
  const n=await p.evaluate(()=>window.buzzed.length);await p.locator(`[data-act=${act}]:visible`).first().tap();
  assert.ok(await p.evaluate(()=>window.buzzed.length)>n,'rung '+act);
  if(!calm)assert.ok(await p.evaluate(()=>document.querySelector('dialog.panel').getAnimations().length)<=1);
  await p.waitForTimeout(300);
  await p.locator('dialog.panel [data-act=close]').tap();
  const ghost=await p.evaluate(()=>{const g=document.querySelector('.leaving');return g&&{ids:g.querySelectorAll('[id],[data-act],[role]').length,inert:g.inert,hidden:g.getAttribute('aria-hidden')};});
  if(calm)assert.equal(ghost,null);else if(ghost)assert.deepEqual(ghost,{ids:0,inert:true,hidden:'true'});
  assert.equal(await p.locator('dialog.panel[open]').count(),0);await p.waitForSelector('.leaving',{state:'detached'});
 }
 // Escape, a quick reopen and a game on top of a panel leave nothing behind.
 await p.locator('[data-act=learn]:visible').first().tap();await p.keyboard.press('Escape');await p.locator('[data-act=learn]:visible').first().tap();
 await p.locator('.fest-row').first().tap();await p.waitForSelector('dialog.st');await p.waitForTimeout(350);await shot('tro');
 await p.locator('dialog.st [data-st=exit]').tap();await p.waitForSelector('dialog.st',{state:'detached'});assert.equal(await p.locator('dialog.panel[open]').count(),1);await p.locator('dialog.panel [data-act=close]').tap();
 await p.waitForSelector('.leaving',{state:'detached'});assert.equal(await p.evaluate(()=>document.querySelectorAll('dialog').length),1);
 await p.locator('[data-act=settings]').first().tap();const box=p.locator('#buzz');await box.uncheck();await p.evaluate(()=>{window.buzzed=[];});await p.locator('dialog.panel [data-act=close]').tap();assert.equal(await p.evaluate(()=>window.buzzed.length),0,'tắt rung');
 assert.deepEqual(errors,[]);
 broken=true;await p.reload();await p.waitForSelector('#chao button');await shot('loi');broken=false;await p.click('#chao button');await p.waitForSelector('#scene');await p.waitForSelector('#chao',{state:'detached'});
 console.log(width,height,calm?'giảm chuyển động':'','OK',root,'màn chào sau',Math.round(painted)+' ms');await ctx.close();
}}finally{await browser.close();server.close();}
