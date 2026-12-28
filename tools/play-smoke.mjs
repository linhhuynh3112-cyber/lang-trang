// node tools/play-smoke.mjs [dist|site]. Build tray, own question box, own lists and
// switches, a house that is finished, and a new age that fills the screen.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame,BUILDINGS} from '../dist/world.js';
import {encodeSave,decodeSave,STORAGE_KEY} from '../dist/store.js';
const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',woff2:'font/woff2',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path)){r.writeHead(404).end();return;}r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));}).listen(0,'127.0.0.1');
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [width,height,touch] of [[390,844,true],[768,1024,true],[844,390,true],[320,568,true],[1280,800,false]]){
 const s=newGame('earth','valley','human','female',82);s.wallet={math:30,vi:30,en:30};
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:touch,serviceWorkers:'block'});ctx.setDefaultTimeout(20000);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.stack));p.on('dialog',d=>{errors.push('hộp trình duyệt '+d.message());d.dismiss();});
 await p.addInitScript(([k,v])=>{if(!localStorage.getItem('thu')){localStorage.setItem('thu','1');localStorage.setItem(k,v);localStorage.setItem('lang-sound-asked','1');}},[STORAGE_KEY,encodeSave(s)]);
 const ready=async()=>{await p.waitForSelector('#scene');await p.waitForSelector('#chao',{state:'detached'});await p.waitForTimeout(500);const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.click();};
 await p.goto(url);await ready();
 const shot=async n=>{if(process.env.SHOTS){await p.waitForTimeout(450);await p.screenshot({path:`${process.env.SHOTS}/${width}-${n}.png`});}};
 const save=async()=>decodeSave(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));
 const hit=l=>touch?l.tap():l.click();
 const neat=async(box,name)=>assert.deepEqual(await p.locator(box).evaluate(el=>{const out=[];const all=el.getBoundingClientRect();if(all.right>innerWidth+1||all.bottom>innerHeight+1)out.push('tràn màn hình');for(const b of el.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.5||r.width<43.5))out.push('nhỏ '+b.textContent.slice(0,14)+' '+Math.round(r.width)+'x'+Math.round(r.height));if(b.scrollWidth>b.clientWidth+3&&!b.matches('.grove-link'))out.push('chữ tràn '+b.textContent.slice(0,14));}return out;}),[],name);
 const tray=()=>hit(p.locator('.dock [data-act=build]'));
 await tray();await p.waitForTimeout(300);if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-khay.png`});await neat('dialog.build-tray','khay');
 const room=await p.locator('dialog.build-tray').evaluate(d=>d.getBoundingClientRect().top/innerHeight);assert.ok(height<600||room>.4,'còn thấy bản đồ '+room);
 assert.equal(await p.locator('dialog .tray-item').count(),Object.keys(BUILDINGS).length);await shot('khay');
 const cta=await p.locator('dialog .tray-detail [data-act=build-pick]').first().boundingBox();assert.ok(cta.y+cta.height<=height,'nút đặt phải thấy ngay '+Math.round(cta.y+cta.height));
 await hit(p.locator('dialog .tray-item[data-value=garden]'));assert.equal(await p.locator('dialog .tray-item[aria-pressed=true]').getAttribute('data-value'),'garden');
 // Going through the list with the last, locked one shows why it waits.
 const last=p.locator('dialog .tray-item').last();await last.scrollIntoViewIfNeeded();await hit(last);assert.equal(await p.locator('dialog .tray-detail [data-act=build-pick]').count(),0);assert.ok(await p.locator('dialog .tray-detail .lock-label').count());
 if(height>600){await p.mouse.click(width/2,120);await p.waitForFunction(()=>!document.querySelector('dialog.panel[open]'));await tray();}
 await hit(p.locator('dialog .tray-item[data-value=garden]'));await hit(p.locator('dialog .tray-detail [data-act=build-pick]'));
 await p.waitForFunction(()=>!document.querySelector('dialog.panel[open]'));assert.ok(await p.locator('#build-callout').innerText());
 // The list of ornaments opens as our own sheet and still changes the plan.
 if(await p.locator('#plan-ornament').count()){
  await hit(p.locator('#plan-ornament'));await p.waitForSelector('dialog.picker');await p.waitForTimeout(260);await neat('dialog.picker','danh sách');await shot('danh-sach');await hit(p.locator('dialog.picker [data-pick]').nth(2));await p.waitForSelector('dialog.picker',{state:'detached'});
  assert.equal(await p.locator('#plan-ornament').evaluate(e=>e.selectedIndex),1);
 }
 await p.keyboard.press('Escape');if(await p.locator('[data-act=cancel-build]:visible').count())await p.locator('[data-act=cancel-build]:visible').first().click();
 // Settings: a switch and a list.
 await hit(p.locator('[data-act=settings]').first());await p.waitForTimeout(260);const sw=p.locator('dialog #reduce-field');await sw.scrollIntoViewIfNeeded();await sw.focus();await p.keyboard.press('Space');assert.ok(await p.evaluate(()=>document.documentElement.classList.contains('low-motion')));await p.keyboard.press('Space');await shot('cai-dat');
 const sky=p.locator('dialog #sky-preset');await sky.scrollIntoViewIfNeeded();await sky.focus();await p.keyboard.press('Enter');await p.waitForSelector('dialog.picker');await p.keyboard.press('Escape');await p.waitForSelector('dialog.picker',{state:'detached'});assert.equal(await p.locator('dialog.panel[open]').count(),1);
 // The question box: no keeps everything, yes removes the marker.
 await hit(p.locator('dialog [data-act=saves]'));await p.locator('.save-list h3').first().waitFor();await p.waitForTimeout(200);await hit(p.locator('.save-panel [data-op=manual]'));const rm=p.locator('dialog.save-panel [data-op=remove]');await rm.waitFor();await p.waitForTimeout(200);
 await hit(rm);await p.waitForSelector('dialog.ask');await p.waitForTimeout(260);await neat('dialog.ask','bảng hỏi');await shot('hoi');await hit(p.locator('dialog.ask [data-ask=no]'));await p.waitForSelector('dialog.ask',{state:'detached'});assert.equal(await rm.count(),1);
 await hit(rm);await hit(p.locator('dialog.ask [data-ask=yes]'));await p.waitForFunction(()=>!document.querySelector('dialog.save-panel [data-op=remove]'));
 await hit(p.locator('dialog.save-panel [data-op=close]'));await p.locator('dialog.panel [data-act=close]').first().click();
 // A house whose work ends while we watch.
 const w=await save(),v=w.worlds.earth,k=Object.keys(v.buildings).find(k=>v.buildings[k].type==='house');v.buildings[k].startedAt=Date.now()-(1000*(30+10*v.buildings[k].level)-7000);
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(w)]);await p.reload();await ready();
 await p.waitForFunction(()=>/đã xây xong/.test(document.querySelector('.toast')?.textContent||''),null,{timeout:15000});const wallet=(await save()).wallet;assert.deepEqual(wallet,w.wallet);await p.screenshot({path:(process.env.SHOTS||'/tmp')+`/${width}-xay-xong.png`});
 assert.deepEqual(errors,[]);console.log(width,height,'OK',root);await ctx.close();
}}finally{await browser.close();server.close();}
