// node tools/hero-smoke.mjs [dist|site]. The mayor's page, a craft, a matter under the
// banyan tree and a new level.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave,questionFrom,STORAGE_KEY} from '../dist/store.js';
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
 const fits=async()=>assert.ok(await p.locator('dialog.panel').evaluate(d=>d.scrollWidth<=d.clientWidth+1&&[...d.querySelectorAll('button,input')].every(b=>{const r=b.getBoundingClientRect();return !r.width||r.right<=innerWidth+1&&r.height>=43;})),'tràn ngang hoặc nút nhỏ');
 // An old village walks in at its own level. A name, a craft, a matter under the tree.
 await p.goto(url);const s=newGame('earth','valley','human','female',82);s.story={...beginStory(),old:true};s.counts={math:30,vi:26,en:12};s.starred={seen:{market:3,river:3},math:0,vi:0,en:0};s.helps={day:'2026-12-01',done:[],total:4};s.closet={batch:0,owned:[0,1,2],worn:[0,1,2]};await load(s);
 const lv=Number(await p.locator('.mayor-level').textContent());assert.ok(lv>5);assert.equal(await p.locator('.mayor-open.waiting').count(),1);await shot('ban-do');
 await p.locator('.mayor-open').tap();await p.waitForSelector('.hero-card');await p.waitForTimeout(400);await fits();
 await p.locator('#hero-name').fill('Sóc Nâu 9!');await p.locator('[data-act=hero-name]').tap();await p.waitForSelector('.hero-id h3');assert.match(await p.locator('.hero-id h3').textContent(),/Sóc Nâu/);
 await p.locator('[data-act=hero-learn][data-value=tri]').tap();await p.waitForFunction(()=>document.querySelector('[data-act=hero-learn][data-value=tri]').textContent.includes('2 điểm'));assert.equal((await save()).hero.skills.tri,1);
 await p.waitForTimeout(1500);await p.locator('.panel-body').evaluate(n=>n.scrollTop=0);await shot('thi-truong');await p.locator('.hero-crafts').scrollIntoViewIfNeeded();await p.waitForTimeout(200);await shot('nghe');
 await p.locator('[data-act=hero-case]').tap();await p.waitForSelector('.case-choices');await p.waitForTimeout(400);await fits();await shot('goc-da');
 await p.locator('[data-act=hero-settle]').nth(1).tap();await p.waitForSelector('.case-end');await p.waitForTimeout(900);await shot('phan-xu');assert.equal((await save()).hero.cases.n,1);
 await p.locator('.case-page [data-act=hero]').tap();await p.waitForSelector('.hero-quiet');
 await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForTimeout(600);assert.equal(await p.locator('dialog.moment').count(),0);
 // One right answer from the next level: the moment comes on the map, once.
 const t=newGame('earth','valley','human','male',7);t.story={...beginStory(),old:true};t.counts={math:3,vi:0,en:0};await load(t);
 await p.locator('.dock [data-act=learn]').tap();await p.locator('[data-act=study-subject][data-value=math]').tap();await p.waitForSelector('dialog [data-act=check-answer]');await p.waitForTimeout(400);
 const q=questionFrom(await save()),pick=p.locator('dialog [data-act=use-choices]');if(await pick.count())await pick.first().tap();
 await p.locator('dialog [data-act=pick-answer]').nth(q.options.indexOf(q.answer)).tap();await p.locator('dialog [data-act=check-answer]').tap();await p.waitForSelector('dialog .feedback.reaction');await p.waitForTimeout(700);
 if(await p.locator('dialog.moment').count()){await p.locator('dialog.moment button').tap();await p.waitForTimeout(500);} // A new age may come first.
 await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForSelector('dialog.moment');assert.match(await p.locator('#moment-title').textContent(),/Lên cấp/);await p.waitForTimeout(900);await shot('len-cap');
 await p.locator('dialog.moment button').tap();await p.waitForTimeout(900);assert.equal(await p.locator('dialog.moment').count(),0);
 assert.deepEqual(errors,[]);await ctx.close();console.log(width+'×'+height+' ok');
}}finally{await browser.close();server.close();}
