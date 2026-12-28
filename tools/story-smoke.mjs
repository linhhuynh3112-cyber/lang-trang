// node tools/story-smoke.mjs [dist|site]. A new child's first minutes, the end of a
// chapter, the last drumbeat, and a village from before the story.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave,questionFrom,STORAGE_KEY} from '../dist/store.js';
import {beginStory,book} from '../dist/story-rules.js';
const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path))return r.writeHead(404).end();r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));}).listen(0);await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{for(const [width,height] of [[390,844],[768,1024],[844,390],[320,568]]){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block'});ctx.setDefaultTimeout(20000);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.stack));p.on('response',r=>r.status()>=400&&errors.push(r.status()+' '+r.url()));
 await p.addInitScript(()=>{localStorage.setItem('lang-sound-asked','1');});
 const shot=async n=>{if(process.env.SHOTS){await p.waitForTimeout(380);await p.screenshot({path:`${process.env.SHOTS}/${width}-${n}.png`});}};
 const save=async()=>decodeSave(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));
 const seen=()=>p.evaluate(()=>[...new Set([...document.querySelectorAll('main.game button[data-act]')].filter(b=>b.offsetParent&&!b.closest('dialog,.map-actions')).map(b=>b.dataset.act))].sort());
 const scene=async(lines,name)=>{await p.waitForSelector('dialog.tale');
  for(let i=0;i<lines;i++){await p.waitForTimeout(390);const fit=await p.locator('dialog.tale').evaluate(d=>{const w=d.querySelector('.tale-words').getBoundingClientRect(),b=d.querySelector('[data-tale=next]').getBoundingClientRect();return w.top>=0&&b.bottom<=innerHeight+1&&b.height>=44&&d.scrollWidth<=d.clientWidth;});assert.ok(fit,name+' câu '+i);if(i===(name==='mo-dau'?3:lines-1))await shot(name);await p.locator('[data-tale=next]').tap();}
  await p.waitForSelector('dialog.tale',{state:'detached'});};
 const enter=async()=>{await p.waitForSelector('#scene');await p.waitForSelector('#chao',{state:'detached'});await p.waitForTimeout(500);const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.click();};
 const load=async s=>{await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);await p.reload();await enter();};
 const study=async()=>{
  await p.locator('.dock [data-act=learn]').tap();await p.locator('[data-act=study-subject][data-value=math]').tap();await p.waitForTimeout(250);
  const q=questionFrom(await save()),pick=p.locator('dialog [data-act=use-choices]');if(await pick.count())await pick.first().tap();
  await p.locator('dialog [data-act=pick-answer]').nth(q.options.indexOf(q.answer)).tap();await p.locator('dialog [data-act=check-answer]').tap();await p.waitForSelector('dialog .story-done');
 };
 // First minutes.
 await p.goto(url);await p.waitForSelector('.village-logo');await p.waitForSelector('#chao',{state:'detached'});
 await p.locator('[data-act=step]').first().tap();await p.locator('[data-act=step][data-value="2"]').tap();await p.locator('[data-act=start]').tap();
 await scene(book[0].open.length,'mo-dau');await p.waitForTimeout(400);
 assert.deepEqual(await seen(),['journal','learn','quest','settings']);assert.deepEqual((await save()).story.told,['mo-lua']);await shot('ban-do-dau');
 await p.locator('.dock [data-act=quest]').tap();assert.equal(await p.locator('dialog .task-list li').count(),4);assert.equal(await p.locator('dialog .task-list .button').count(),1);await shot('nhiem-vu');
 assert.ok(await p.locator('dialog.panel').evaluate(d=>d.scrollWidth<=d.clientWidth+1&&[...d.querySelectorAll('.task-list .button,.soon span')].every(b=>b.getBoundingClientRect().right<=innerWidth)));
 await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForTimeout(350);
 await p.locator('#goal .road-card').tap();await p.waitForSelector('dialog .study-routes');assert.equal(await p.locator('dialog .fest-picks').count(),0);await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForTimeout(350);
 await study();await shot('xong-nhiem-vu');await p.locator('[data-act=story-next]').tap();await p.waitForTimeout(700);
 assert.ok((await seen()).includes('road'));assert.ok(!(await seen()).includes('build'));let s=await save();assert.deepEqual(s.story.done,['hoc1']);
 // The end of a chapter: last word, the ring, the next page, new buttons.
 s=newGame('earth','valley','human','female',82);s.story={...beginStory(),told:['mo-lua'],done:['hoc1','hole','nha1']};s.counts={math:1,vi:1,en:1};s.road={solved:['hole'],passed:0,tries:0,home:false};s.dino={name:'',care:0,day:'',done:[]};
 await load(s);assert.ok((await seen()).includes('build'));assert.ok(!(await seen()).includes('village'));const money=(await save()).wallet.vi;
 await study();assert.match(await p.locator('.story-done').innerText(),/Xem truyện/);await p.locator('[data-act=story-next]').tap();
 await scene(book[0].close.length,'het-chuong');await p.waitForSelector('dialog.moment');assert.match(await p.locator('dialog.moment').innerText(),/Vành Lửa sáng lên/);assert.match(await p.locator('dialog.moment').innerText(),/Làng em/);await shot('vanh-sang');await p.waitForTimeout(500);await p.locator('dialog.moment button').tap();
 await scene(book[1].open.length,'chuong-hai');await p.waitForTimeout(500);s=await save();assert.equal(s.story.at,1);assert.equal(s.wallet.vi,money+13);assert.ok((await seen()).includes('village'));
 await p.reload();await enter();await p.waitForTimeout(1900);assert.equal(await p.locator('dialog.tale').count(),0,'không kể lại lần hai');assert.equal((await save()).wallet.vi,money+13);
 // Grown-ups can open everything, and close it again.
 await p.locator('[data-act=settings]').first().tap();const all=p.locator('#story-all');await all.scrollIntoViewIfNeeded();await all.evaluate(e=>e.click());await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).story.all===true,STORAGE_KEY);await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForTimeout(400);
 assert.ok((await seen()).includes('fest')&&(await seen()).includes('world'));
 // The last drumbeat.
 s=newGame('earth','valley','human','female',82);s.era=3;s.counts={math:90,vi:90,en:90};s.road={solved:['hole','jugs','orders','boat','tones','ferry','legs'],passed:3,tries:3,home:true};s.dino={name:'Bơ',care:9,day:'',done:[]};s.expeditions=1;
 s.story={at:13,done:['banlam'],told:book.flatMap(c=>c.n<13?['mo-'+c.id,'het-'+c.id]:['mo-'+c.id]),ready:true};s.worlds.earth.specialty='food';
 await load(s);await study();await p.locator('[data-act=story-next]').tap();await scene(book[13].close.length,'ket');await p.waitForSelector('dialog.moment');assert.match(await p.locator('dialog.moment').innerText(),/Người giữ trống/);await shot('nguoi-giu-trong');await p.waitForTimeout(500);await p.locator('dialog.moment button').tap();await p.waitForTimeout(700);
 await p.locator('.dock [data-act=quest]').tap();assert.match(await p.locator('dialog .story-top').innerText(),/Người giữ trống/);await shot('xong-truyen');
 // A village from before keeps every button and is never stopped by a scene.
 await load(newGame('earth','valley','human','female',82));await p.waitForTimeout(1800);assert.equal(await p.locator('dialog[open]').count(),0);
 const old=await seen();for(const a of ['village','build','learn','quest','world','fest','adviser','road'])assert.ok(old.includes(a),a);
 await p.locator('.dock [data-act=quest]').tap();await p.locator('dialog .story-top [data-act=tale]').tap();await scene(book[0].open.length,'ban-cu');
 assert.deepEqual(errors,[]);console.log(width,height,'OK',root);await ctx.close();
}}finally{await browser.close();server.close();}
