// node tools/region-smoke.mjs [dist|site]. The river region, a boat race, the end of a week.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave,STORAGE_KEY} from '../dist/store.js';
import {beginStory} from '../dist/story-rules.js';
const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path))return r.writeHead(404).end();r.writeHead(200,{'content-type':types[path.split('.').at(-1)]||'text/plain'}).end(readFileSync(path));});
await new Promise(ok=>server.listen(0,ok));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const sizes=process.env.WIDTH?[[+process.env.WIDTH,+process.env.HEIGHT]]:[[390,844],[768,1024],[844,390],[320,568]];
try{for(const [width,height] of sizes){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block'});ctx.setDefaultTimeout(20000);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message+e.stack));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
 await p.addInitScript(()=>{localStorage.setItem('lang-sound-asked','1');for(const k of ['music','feedback','voice'])localStorage.setItem('lang-audio-'+k,'true');localStorage.setItem('lang-audio-muted','false');});
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${n}.png`});};
 const save=async()=>decodeSave(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));
 const enter=async()=>{await p.waitForSelector('#scene');await p.waitForSelector('#chao',{state:'detached'});await p.waitForTimeout(700);const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.tap();};
 const load=async s=>{await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);await p.reload();await enter();};
 // The region: a table that moves, a village to visit, a race won, a race left, a week closed.
 await p.goto(url);const s=newGame('earth','valley','human','female',82);s.story={...beginStory(),old:true};s.counts={math:30,vi:26,en:12};await load(s);
 await p.waitForSelector('.region-flag');await p.locator('.region-flag').tap();await p.waitForSelector('.region-table li.ours');await p.waitForTimeout(500);assert.equal(await p.locator('.region-table li').count(),8);assert.equal(await p.locator('.region-spot').count(),8);
 const fits=async()=>assert.ok(await p.locator('dialog.panel').evaluate(d=>d.scrollWidth<=d.clientWidth+1),'tràn ngang');await fits();
 const inside=await p.locator('.region-map').evaluate(m=>{const o=m.getBoundingClientRect();return [...m.querySelectorAll('.region-spot')].filter(b=>{const r=b.getBoundingClientRect();return r.left<o.left-1||r.right>o.right+1||r.bottom>o.bottom+1;}).map(b=>b.textContent);});assert.deepEqual(inside,[]);
 await shot('vung');await p.locator('.region-news').scrollIntoViewIfNeeded();await p.waitForTimeout(200);await shot('tin');
 await p.locator('.region-spot').nth(3).tap();await p.waitForSelector('.rival-facts');await p.waitForTimeout(1600);await fits();await shot('lang-ban');
 await p.locator('[data-act=region-race]').tap();await p.waitForSelector('dialog.race');await p.waitForTimeout(400);await shot('dua-chao');await p.locator('[data-race=start]').tap();
 for(let n=0;n<6;n++){await p.waitForFunction(k=>document.querySelector('dialog.race')?.dataset.view!=='row'||!document.querySelector('.race-options .good'),n);
  if(await p.locator('dialog.race').getAttribute('data-view')!=='row')break;
  const count=await p.locator('.race-options button').count();for(let i=0;i<count;i++){await p.locator('.race-options button').nth(i).tap();await p.waitForTimeout(120);if(await p.locator('.race-options .good').count()||await p.locator('dialog.race').getAttribute('data-view')!=='row')break;}
  if(n===2){await p.waitForTimeout(500);await shot('dua');}
  await p.waitForFunction(()=>!document.querySelector('.race-options .good'),null,{timeout:6000});}
 await p.waitForSelector('dialog.race[data-view=end]',{timeout:90000});await p.waitForTimeout(700);await shot('dua-xong');
 const after=await save();assert.deepEqual(after.region.race.done,[3]);assert.ok([8,25].includes(after.region.extra));await p.locator('.race .go').tap();await p.waitForSelector('.region-table');
 await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForTimeout(400);
 // Last week closes with a flag, once.
 const t=await save();const old=new Date(Date.now()-7*86400000);old.setDate(old.getDate()-(old.getDay()+6)%7);t.region.week=[old.getFullYear(),String(old.getMonth()+1).padStart(2,'0'),String(old.getDate()).padStart(2,'0')].join('-');t.region.base=0;t.region.extra=900;
await p.evaluate(k=>localStorage.setItem(k,'2020-01-01'),'lang-chao-'+t.seed);await load(t);await p.waitForSelector('dialog.moment',{timeout:40000});assert.match(await p.locator('#moment-title').textContent(),/đứng đầu|về hạng/);await p.waitForTimeout(900);await shot('het-tuan');
 await p.locator('dialog.moment button').tap();await p.waitForTimeout(600);assert.equal((await save()).region.flags.vang,1);await p.waitForTimeout(1200);assert.equal(await p.locator('dialog.moment').count(),0);
 await p.waitForSelector('.region-note',{timeout:45000});await p.waitForTimeout(600);assert.match(await p.locator('.region-note').textContent(),/chào em trở lại! Các làng đang chờ em/);assert.equal(await p.locator('.region-flag span').textContent(),'Tám làng');await shot('thach');await p.locator('.region-note').tap();await p.waitForSelector('.region-table');
 assert.deepEqual(errors,[]);await ctx.close();console.log(width+'×'+height+' ok');
}}finally{await browser.close();server.close();}
