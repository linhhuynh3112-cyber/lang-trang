// CHROMIUM=/path/to/chromium node tools/offline-smoke.mjs (requires playwright-core).
// A local server under a Pages-style subpath switches releases without changing dist.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {extname} from 'node:path';
import {chromium} from 'playwright-core';
import {releases} from '../dist/releases.js';
import {newGame} from '../dist/world.js';
import {STORAGE_KEY,encodeSave,questionFrom} from '../dist/store.js';

const root='/lang-trang/';
const types={'.txt':'text/plain','.woff2':'font/woff2','.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css',
 '.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp'};
const files=new Map();
for(const path of readdirSync('dist',{recursive:true})){
 if(types[extname(path)])files.set(root+path,readFileSync('dist/'+path));
}
const html=files.get(root+'index.html').toString();
const next=html.replace('<body>','<body data-updated="yes">');
const notes=files.get(root+'releases.js').toString();
const future={version:'99.0.0',date:'2099-01-01',title:'Bản thử',changes:['Đã đổi phiên bản.']};
const updatedNotes='export const releases='+JSON.stringify([future,...releases])+';';
const digest=s=>createHash('sha256').update(s).digest('base64');
const worker=files.get(root+'offline.js').toString().replace(digest(html),digest(next))
 .replace('const release='+JSON.stringify(releases[0]),'const release='+JSON.stringify(future))
 .replace(digest(notes),digest(updatedNotes))
 .replace(/const version='[^']+'/, "const version='test-update'");
let release;
const server=createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost').pathname;
 const path=url===root?root+'index.html':url;
 if(!files.has(path)){res.writeHead(404).end();return;}
 res.setHeader('Content-Type',types[extname(path)]);
 res.setHeader('Cache-Control','no-store');
 if(release!=='first'&&path===root+'offline.js')return res.end(worker);
 if(release==='next'&&path===root+'index.html')return res.end(next);
 if(release==='next'&&path===root+'releases.js')return res.end(updatedNotes);
 res.end(files.get(path));
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port+root;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']});
try{
 for(const [width,height] of [[390,844],[768,1024]]){
  release='first';
  const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,
   reducedMotion:width===768?'reduce':'no-preference'});
  context.setDefaultTimeout(15000);
  const errors=[];
  context.on('page',page=>{
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  });
  let p=await context.newPage();
  const tap=act=>p.locator('[data-act="'+act+'"]').first().tap();
  const status=text=>p.locator('[data-status]').filter({hasText:text}).waitFor();
  const history=async entries=>{
   const list=p.locator('.release-history'),summary=list.locator('summary');
   assert((await summary.innerText()).includes(entries[0].version));
   assert((await summary.boundingBox()).height>=44);
   await summary.press('Enter');
   assert.equal(await list.locator('ol>li').count(),entries.length);
   for(const [i,item] of entries.entries()){
    const row=list.locator('ol>li').nth(i);
    assert((await row.innerText()).includes(item.version));
    assert.equal(await row.locator('time').getAttribute('datetime'),item.date);
    assert.deepEqual(await row.locator('ul li').allTextContents(),item.changes);
   }
   assert(await list.evaluate(e=>e.scrollWidth<=e.clientWidth));
   assert(await summary.evaluate(e=>e===document.activeElement));
   await summary.tap();
   assert(await list.locator('ol').isHidden());
  };
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const capture=async name=>{
   if(!process.env.SHOTS)return;
   await p.waitForTimeout(400);
   await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+name+'.jpg',quality:88});
  };
  await p.goto(url);
  await p.locator('.sky .offline-panel summary').press('Enter');
  await status('Sẵn sàng');
  await p.locator('.sky .offline-panel summary').press('Enter');
  assert.equal(await p.title(),'Làng Trạng');
  await capture('lang-trang');
  if(width===390){
   await tap('step');await p.locator('[data-act=step][data-value="2"]').tap();await p.evaluate(()=>localStorage.setItem('lang-mo-het-tro-v1','1'));await tap('start');await p.locator('[data-tale=skip]').click();
  }else{
   const old=newGame('earth','valley','human','female',82);
   delete old.history;
   await p.evaluate(([k,s])=>localStorage.setItem(k,s),[STORAGE_KEY,encodeSave(old)]);
   await p.reload();
  }
  await p.waitForSelector('#scene');
  await context.setOffline(true);
  await p.close();
  p=await context.newPage();
  await p.goto(url+'?from=home');
  await tap('settings');await status('Đang chơi không cần mạng');
  await history(releases);
  await p.locator('.offline-panel summary').press('Enter');
  assert(await p.locator('[data-act=check-update]').isDisabled());
  await capture('choi-ngoai-tuyen');
  await p.keyboard.press('Escape');
  assert.deepEqual(await p.evaluate(async()=>{
   const r=await fetch('./assets/guest-left.mp3',{headers:{Range:'bytes=10-19'}});
   return [r.status,(await r.arrayBuffer()).byteLength];
  }),[206,10]);
  await tap('learn');await p.locator('[data-act=study-subject][data-value=math]').tap();
  await p.waitForSelector('#lesson-number');
  const initial=await read();
  const answer=questionFrom(initial).answer;
  await p.locator('#lesson-number').fill(String(Number(answer)-1));
  await p.keyboard.press('Enter');await p.waitForSelector('.reaction');
  assert.equal((await read()).wallet.math,initial.wallet.math);
  await p.locator('#lesson-number').fill(answer);
  await p.keyboard.press('Enter');await p.waitForSelector('.reaction.good');
  await tap('review-skill');
  await p.waitForSelector('[data-act=check-answer]');
  let saved=await read();
  assert.equal(saved.wallet.math,initial.wallet.math+(saved.story.old?12:15));
  assert(saved.pending);
  await p.keyboard.press('Escape');
  await tap('settings');await p.locator('.offline-panel summary').click();
  const other=await context.newPage();
  await other.goto(url+'index.html');
  assert.equal(await other.locator('body').getAttribute('data-updated'),null);
  await other.locator('.dock [data-act=learn]').click();
  await other.waitForSelector('[data-act=check-answer]');
  // Simulate a rollout where the new worker arrives before its HTML.
  release='mixed';
  await context.setOffline(false);
  await p.locator('[data-info]').filter({hasText:'Chưa cập nhật được'}).waitFor();
  assert.equal((await p.evaluate(()=>caches.keys())).length,1);
  release='next';
  if(width===390)await tap('check-update');
  else await p.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
  await status('Đã tải bản mới');
  await history(releases);
  await capture('ban-cap-nhat');
  assert.deepEqual(await read(),saved);
  const prompt=p.locator('dialog.game-update[open]');
  await tap('open-update');await prompt.locator('summary').press('Enter');
  assert.equal(await prompt.locator('li').first().innerText(),future.changes[0]);
  await capture('xem-thay-doi');
  await prompt.locator('.secondary').tap();
  await tap('open-update');await prompt.locator('.primary').click();
  await prompt.getByText(/cửa sổ khác/).waitFor();
  await capture('nhieu-the');
  assert.deepEqual(await read(),saved);
  assert(await other.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting));
  assert(await other.locator('[data-act=check-answer]').isVisible());
  await other.close();
  await context.setOffline(true);
  if(width===390){
   await prompt.locator('.primary').press('Enter');
  }else{
   // A saved question blocks the timer even on the map. Allow the next idle
   // prompt by starting another visit, then finish the question through the UI.
   await p.reload();await p.waitForSelector('#scene');
   await p.waitForTimeout(6500);assert.equal(await prompt.count(),0);
   await tap('learn');
   await p.locator('#lesson-number').fill(questionFrom(saved).answer);
   await p.waitForTimeout(5500);assert.equal(await prompt.count(),0);
   await p.keyboard.press('Enter');await p.waitForSelector('.reaction.good');
   saved=await read();assert.equal(saved.pending,null);
   await p.keyboard.press('Escape');
   await prompt.waitFor();
   await capture('tu-dong');
  }
  await p.waitForSelector('body[data-updated] #scene',{timeout:35000});
  await p.waitForSelector('.game-update[open]');
  assert.match(await p.locator('dialog.game-update h2').innerText(),/99\.0\.0/);
  await capture('da-cap-nhat');
  await p.locator('dialog.game-update .primary').tap();
  await tap('settings');
  await history([future,...releases]);
  await p.keyboard.press('Escape');
  if(saved.pending){await tap('learn');await p.waitForSelector('[data-act=check-answer]');}
  await p.reload();await p.waitForSelector('body[data-updated] #scene');
  assert.equal(await prompt.count(),0);
  assert.deepEqual(await read(),saved);
  assert.equal((await p.evaluate(()=>caches.keys())).length,1);
  assert.deepEqual(errors,[]);
  console.log(width,height,'OK',saved.wallet,saved.pending?.serial);
  await context.close();
 }
}finally{await browser.close();server.close();}
