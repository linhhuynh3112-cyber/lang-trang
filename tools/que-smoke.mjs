// node tools/que-smoke.mjs [dist|site]. Chuyện quê: a saying, the band, feast squares.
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
 const p=await ctx.newPage(),errors=[],heard=new Set();p.on('pageerror',e=>errors.push(e.message+e.stack));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());const m=r.url().match(/nhaccu\/(\w+)\.mp3/);if(m)heard.add(m[1]);});
 await p.addInitScript(()=>{localStorage.setItem('lang-sound-asked','1');for(const k of ['music','feedback','voice'])localStorage.setItem('lang-audio-'+k,'true');localStorage.setItem('lang-audio-muted','false');});
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${n}.png`});};
 const save=async()=>decodeSave(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));
 const enter=async()=>{await p.waitForSelector('#scene');await p.waitForSelector('#chao',{state:'detached'});await p.waitForTimeout(700);const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.tap();};
 const load=async s=>{await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);await p.reload();await enter();};
 // The lunar day, a saying, the picture book, the band, and the square dressed for a feast.
 await p.goto(url);const s=newGame('earth','valley','human','female',82);s.story={...beginStory(),old:true};s.counts={math:30,vi:26,en:12};await load(s);
 const fits=async()=>assert.ok(await p.locator('dialog.panel').evaluate(d=>d.scrollWidth<=d.clientWidth+1),'tràn ngang');
 const open=async()=>{await p.locator('.dock [data-act=village]').tap();await p.locator('.village-spot[data-act=que]').tap();await p.waitForSelector('.que-day');await p.waitForTimeout(400);};
 await shot('lang');await open();await fits();await shot('que');
 const right=await p.evaluate(async k=>{const [{decodeSave},{sayingNow}]=await Promise.all([import('./store.js'),import('./que.js')]);return sayingNow(decodeSave(localStorage.getItem(k))).right;},STORAGE_KEY);
 await p.locator('[data-act=que-word]').nth((right+1)%3).tap();await p.waitForTimeout(300);assert.equal(await p.locator('[data-act=que-word]:disabled').count(),1);await p.locator('[data-act=que-word]').nth(right).tap();await p.waitForSelector('.que-new');await p.waitForTimeout(700);await p.locator('.que-saying').scrollIntoViewIfNeeded();await shot('tuc-ngu');assert.equal((await save()).que.cards.length,1);
 await p.locator('[data-act=que-card]').first().scrollIntoViewIfNeeded();await p.waitForTimeout(200);await shot('so-que');
 await p.locator('[data-act=que-music]').tap();await p.waitForSelector('.band-pads');await fits();
 for(const [i,b] of ['tranh','bau','sao','trung','com','chieng'].entries()){await p.locator('[data-act=que-inst][data-value='+b+']').tap();await p.waitForTimeout(140);await p.locator('[data-note="'+i+'"]').tap();}
 assert.equal(heard.size,6,[...heard].join());await p.locator('[data-act=que-echo]').tap();await p.waitForTimeout(900);await shot('dan-nhac');await p.waitForFunction(()=>/Tới lượt em/.test(document.querySelector('.band-say').textContent));
 // A finger sliding over the pads plays each one it meets.
 await p.locator('[data-act=que-inst][data-value=tranh]').tap();await p.locator('.band-pads').scrollIntoViewIfNeeded();await p.waitForTimeout(300);const a=await p.locator('[data-note="0"]').boundingBox(),z=await p.locator('[data-note="7"]').boundingBox();
 await p.evaluate(()=>{window.__hit=new Set();new MutationObserver(l=>l.forEach(m=>m.target.classList.contains('hit')&&window.__hit.add(m.target.dataset.note))).observe(document.querySelector('.band-pads'),{subtree:true,attributes:true});});
 await p.mouse.move(a.x+a.width/2,a.y+a.height*.8);await p.mouse.down();await p.mouse.move(z.x+z.width/2,a.y+a.height*.8,{steps:24});await p.mouse.up();assert.equal(await p.evaluate(()=>window.__hit.size),8);
 for(const look of ['tet','den']){await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForTimeout(500);await open();await p.locator('[data-act=que-look][data-value='+look+']').tap();await p.waitForSelector('dialog.panel[open]',{state:'detached'});await p.locator('#scene').focus();for(let i=0;i<4;i++){await p.keyboard.press('+');await p.waitForTimeout(120);}await p.waitForTimeout(3300);await shot('san-'+look);await p.locator('.dock [data-act=village]').tap();await p.waitForTimeout(300);}
 assert.deepEqual(errors,[]);await ctx.close();console.log(width+'×'+height+' ok');
}}finally{await browser.close();server.close();}
