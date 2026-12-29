// Vehicles in the real game: tap one, read its card, ride it, step off, drag to stop.
// npm run build && CHROMIUM=… [SHOTS=dir] node tools/xe-smoke.mjs
import assert from 'node:assert/strict';import http from 'node:http';import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';import {encodeSave,STORAGE_KEY} from '../dist/store.js';
const kinds={js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'};
const server=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/')u='/index.html';if(!existsSync('site'+u))return r.writeHead(404).end();r.writeHead(200,{'content-type':kinds[u.split('.').pop()]||'application/octet-stream'}).end(readFileSync('site'+u));});await new Promise(k=>server.listen(0,k));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
try{for(const [w,h,planet,mode] of [[390,844,'earth'],[768,1024,'moon'],[390,844,'earth','eco']]){
 const s=newGame(planet,'valley','human','female',82);s.history.floor=4;const save=encodeSave(s);
 const c=await browser.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(45000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([k,v,mode])=>{if(!localStorage.getItem(k))localStorage.setItem(k,v);if(mode)localStorage.setItem('lang-map-mode',mode);},[STORAGE_KEY,save,mode]);
 await p.goto('http://127.0.0.1:'+server.address().port+'/');await p.waitForSelector('#scene[data-renderer='+(mode?'canvas':'webgl')+']');await p.waitForTimeout(3500);
 for(const t of ['Tiếp tục chơi','Để im']){const x=p.getByText(t,{exact:true}).first();if(await x.isVisible().catch(()=>false))await x.tap();await p.waitForTimeout(400);}
 const canvas=p.locator('#scene'),box=await canvas.boundingBox(),before=await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY);
 // Tap each vehicle where it is; people and markers in front keep their own tap.
 const hit=()=>p.evaluate(async()=>{const el=document.querySelector('#scene'),r=el.getBoundingClientRect();el.setPointerCapture=()=>{};for(const c of el.vehicleSpots()){if(c.x<20||c.y<200||c.x>r.width-20||c.y>r.height-110)continue;const now=el.vehicleSpots().find(o=>o.name===c.name);for(const t of ['pointerdown','pointerup'])el.dispatchEvent(new PointerEvent(t,{pointerId:1,clientX:r.left+now.x,clientY:r.top+now.y,bubbles:true}));if(document.querySelector('.vehicle-card'))return document.querySelector('.vehicle-card h2').textContent;const d=document.querySelector('dialog[open]');if(d){d.querySelector('[data-act=close]').click();await new Promise(k=>setTimeout(k,900));}}return '';});
 let found='';for(let i=0;i<8&&!found;i++){found=await hit();if(!found)await p.waitForTimeout(700);}
 assert.ok(found,w+' '+planet+' '+found);
 const card=p.locator('.vehicle-card');assert.ok((await card.locator('p').nth(1).textContent()).length>30);
 const r=await card.boundingBox();assert.ok(r.x>=0&&r.x+r.width<=w+1&&r.y+r.height<=h+1);
 if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/xe-${w}-${mode||planet}.png`});
 await p.locator('[data-act=car-ride]').tap();await p.locator('[data-act=car-off]').waitFor();await p.waitForTimeout(2500);
 if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/xe-${w}-${mode||planet}-di.png`});
 // A drag gives the camera back.
 await p.mouse.move(box.x+w*.5,box.y+h*.3);await p.mouse.down();await p.mouse.move(box.x+w*.5+60,box.y+h*.3+30,{steps:5});await p.mouse.up();await p.locator('[data-act=car-ride]').waitFor();
 await p.locator('[data-act=car-close]').tap();await card.waitFor({state:'detached'});
 const strip=t=>{const {rev,checksum,...x}=JSON.parse(t);void rev;void checksum;return x.worlds;};assert.deepEqual(strip(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY)),strip(before));
 assert.deepEqual(errors,[]);console.log(w,mode||planet,found,'đạt');await c.close();}
}finally{await browser.close();server.close();}
