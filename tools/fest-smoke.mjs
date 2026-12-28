// Run from the repository: node tools/fest-smoke.mjs [dist|site]
// Needs playwright-core and CHROMIUM. SHOTS=folder keeps pictures.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,usable,STORAGE_KEY} from '../dist/store.js';
import {choices,closing,shares,nights} from '../dist/march-game.js';

const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',woff2:'font/woff2',mp3:'audio/mpeg',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{
 const path=root+(q.url.split('?')[0]==='/'?'/index.html':q.url.split('?')[0]);
 if(path.includes('..')||!existsSync(path)){r.writeHead(404).end();return;}
 r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));
}).listen(0,'127.0.0.1');
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const [width,height,reduce] of [[390,844],[768,1024,true],[844,390],[1280,800]]){
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:width<1000,reducedMotion:reduce?'reduce':'no-preference'});
  ctx.setDefaultTimeout(60000);
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+n+'.jpg',quality:84,type:'jpeg'});};
  const save=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const fits=async box=>assert.deepEqual(await p.locator(box).evaluate(el=>{
   const wide=el.scrollWidth>el.clientWidth+1?['tràn ngang']:[];
   return wide.concat([...el.querySelectorAll('button')].filter(b=>b.offsetParent&&(b.offsetWidth<44||b.offsetHeight<44)).map(b=>b.innerText));
  }),[]);
  // A village saved by 0.40 with stars already earned in the browser.
  const old=newGame('earth','valley','human','female',82),before={...old.wallet};
  await p.goto(url);await p.waitForSelector('[data-act=fest]');
  await p.evaluate(([k,v])=>{
   localStorage.setItem(k,v);
   for(const x of ['lang-mo-het-tro-v1','lang-hoi-den-v1-0','lang-hoi-den-v1-1','lang-hoi-den-v1-2','lang-hoi-den-v1-3','lang-chonoi-v1-flag0','lang-roinuoc-v1-seal1'])localStorage.setItem(x,'1');
  },[STORAGE_KEY,encodeSave(old)]);
  await p.reload();await p.waitForSelector('#scene');
  assert.equal((await save()).fest,undefined);
  if(width===390){
   // The whole fair has to work from the offline copy.
   await p.waitForFunction(async()=>{const r=await navigator.serviceWorker.getRegistration();return !!r?.active;});
   await p.reload();await p.waitForSelector('#scene');await ctx.setOffline(true);
  }
  const camera=()=>p.locator('.map-scale').textContent();
  await p.waitForTimeout(500);const zoom=await camera();
  await p.locator('.fest-invite').click();await p.waitForSelector('.ft-gift');await fits('.ft');await shot('hub');
  assert.equal(await p.locator('.ft-today .ft-card').count(),4);
  await p.locator('[data-ft=claim]').click();await p.waitForSelector('.ft-gift.got');
  let s=await save();
  assert.deepEqual(s.wallet,{math:before.math+12,vi:before.vi+4,en:before.en+4});
  assert.equal(await p.locator('[data-ft=claim]').count(),0);
  // Every tab, and a game that comes back to its own card.
  await p.locator('[data-ft=tab-math]').focus();await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator('[data-ft=tab-vi]').getAttribute('aria-selected'),'true');
  await p.locator('.ft-grid [data-ft=play-mural]').click();await p.waitForSelector('.mu.from-fest');
  assert.match(await p.locator('.mu header button').first().innerText(),/Đại hội/);
  await p.locator('.mu header button').first().click();
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.ft),'play-mural');
  // Hold one evening, with a mistake first.
  await p.locator('[data-ft=march]').click();await fits('.mg');await shot('dem');
  const n=width===390?3:1;
  await p.locator('[data-mg=night'+n+']').click();
  const draft=()=>p.evaluate(n=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('lang-dem-ruoc-v1-')&&k.endsWith('-'+n)))),n);
  await p.waitForFunction(n=>Object.keys(localStorage).some(k=>k.startsWith('lang-dem-ruoc-v1-')&&k.endsWith('-'+n)),n);let d=await draft();
  const {slots,gap}=nights[n],right=choices(d.pool,slots,gap,d.target)[0];
  await p.locator('[data-mg="t-'+right[0]+'"]').click();await p.locator('[data-mg=go]').click();
  assert.match(await p.locator('.mg [role=status]').innerText(),/chỗ trống/);
  await p.keyboard.press('Escape');await p.locator('[data-ft=march]').click();await p.locator('[data-mg=night'+n+']').click();
  for(const id of right.slice(1))await p.locator('[data-mg="t-'+id+'"]').click();
  await fits('.mg');await shot('xep');await p.locator('[data-mg=go]').click();
  const [h,m]=closing(d);
  await p.keyboard.type(String(h));await p.locator('[data-mg=slot1]').click();
  await p.keyboard.type(String((m+1)%60));await p.locator('[data-mg=go]').click();
  assert.match(await p.locator('.mg [role=status]').innerText(),/Phút|phút/);
  await p.keyboard.type(String(m));await fits('.mg');await shot('gio');await p.locator('[data-mg=go]').click();
  const [each,left]=shares(d);
  await p.keyboard.type(String(each));await p.locator('[data-mg=slot1]').click();await p.keyboard.type(String(left));
  await p.locator('[data-mg=go]').click();await p.locator('[data-mg=show]').click();
    await p.waitForSelector('.show-bar');await p.waitForTimeout(5000);await shot('ruoc');
  await p.locator('.show-bar button').first().click();await p.waitForSelector('.show-bar .go');await p.waitForTimeout(2600);await shot('phao');
  s=await save();
  assert.ok(usable(s));assert.deepEqual(s.fest.nights,[n]);assert.deepEqual(s.fest.lineup,right);
  assert.equal(s.wallet.math,before.math+27);
  await p.locator('.show-bar .go').click();await p.waitForTimeout(600);
  assert.equal(await p.locator('.show-on,.show-bar').count(),0);assert.equal(await camera(),zoom);
  await shot('lang');
  // Reloading keeps everything and pays nothing twice.
  await p.reload();await p.waitForSelector('#scene');
  assert.deepEqual((await save()).wallet,s.wallet);
  assert.equal(await p.locator('.fest-invite b').count(),0);
  if(width===390){
   // A second tab that claimed first must stop this one from paying again.
   await p.evaluate(()=>localStorage.setItem('lang-chonoi-v1-flag1','1'));
   for(let i=2;i<8;i++)await p.evaluate(i=>localStorage.setItem('lang-chonoi-v1-flag'+i,'1'),i);
   const q=await ctx.newPage();q.setDefaultTimeout(60000);await q.goto(url);await q.waitForSelector('#scene');
   await p.locator('.fest-invite').click();await q.locator('.fest-invite').click();
   await q.locator('[data-ft=claim]').click();await q.waitForSelector('.ft-gift.got');
   if(await p.locator('[data-ft=claim]').count())await p.locator('[data-ft=claim]').click();
   await p.waitForTimeout(500);
   assert.equal((await save()).wallet.en,before.en+12);
  }
  assert.deepEqual(errors.filter(e=>!/ERR_INTERNET_DISCONNECTED/.test(e)),[]);
  console.log(width,height,'OK',root);await ctx.close();
 }
}finally{await browser.close();server.close();}
