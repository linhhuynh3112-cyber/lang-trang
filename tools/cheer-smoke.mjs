// node tools/cheer-smoke.mjs [dist|site]. Bé Tễu on the answer card, in a fair game, on
// the map and on a big day; silent when switched off, still when motion is reduced.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave,questionFrom,STORAGE_KEY} from '../dist/store.js';
import {beginStory} from '../dist/story-rules.js';
import {openGame} from './open-game.mjs';
const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path))return r.writeHead(404).end();r.writeHead(200,{'content-type':types[path.split('.').at(-1)]||'text/plain'}).end(readFileSync(path));});
await new Promise(ok=>server.listen(0,ok));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const sizes=process.env.WIDTH?[[+process.env.WIDTH,+process.env.HEIGHT]]:[[390,844],[768,1024],[844,390],[320,568]];
try{for(const [width,height] of sizes){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block'});ctx.setDefaultTimeout(20000);
 const p=await ctx.newPage(),errors=[],heard=[];p.on('pageerror',e=>errors.push(e.message+e.stack));p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());const m=r.url().match(/assets\/(giong|am\/tieng)\/([\w-]+)\.mp3/);if(m)heard.push(m[2]);});
 await p.addInitScript(()=>{localStorage.setItem('lang-sound-asked','1');for(const k of ['music','feedback','voice'])localStorage.setItem('lang-audio-'+k,'true');localStorage.setItem('lang-audio-muted','false');});
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${n}.png`});};
 const save=async()=>decodeSave(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));
 const enter=async()=>{await p.waitForSelector('#scene');await p.waitForSelector('#chao',{state:'detached'});await p.waitForTimeout(700);const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.tap();};
 const load=async s=>{await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);await p.reload();await enter();};
 const answer=async ok=>{await p.waitForSelector('dialog [data-act=check-answer]');await p.waitForTimeout(350);const q=questionFrom(await save()),pick=p.locator('dialog [data-act=use-choices]');if(await pick.count())await pick.first().tap();
  await p.locator('dialog [data-act=pick-answer]').nth(ok?q.options.indexOf(q.answer):q.options.findIndex(o=>o!==q.answer)).tap();await p.locator('dialog [data-act=check-answer]').tap();await p.waitForSelector('dialog .feedback.reaction');};
 const inside=sel=>p.locator(sel).last().evaluate(n=>{const r=n.getBoundingClientRect();return r.width>0&&r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1;});
 // The answer card: one joke, then a chain that grows.
 await p.goto(url);const s=newGame('earth','valley','human','female',82);s.story={...beginStory(),old:true};await load(s);
 await p.locator('.dock [data-act=learn]').tap();await p.locator('[data-act=study-subject][data-value=math]').tap();await p.waitForTimeout(300);
 await answer(false);assert.equal(await p.locator('.reaction.try .actor[data-who=teu]').count(),1);assert.equal(await p.locator('.chain').count(),0);await p.waitForTimeout(260);await shot('sai');
 for(let i=1;i<=3;i++){
  await answer(true);assert.equal(await p.locator('.chain').count(),i>1?1:0);
  if(i===3){assert.match(await p.locator('.reaction-speech strong').textContent(),/Ba câu liền/);assert.equal(await p.locator('canvas.juice').count(),1);await p.waitForTimeout(260);await shot('dung-3');}
  await p.waitForTimeout(500);if(i<3)await p.locator('dialog [data-act=next-question]').first().tap();
 }
 assert.ok(heard.some(f=>f.startsWith('teu-'))&&heard.some(f=>/^noi/.test(f)),heard.join());
 // Everything in the air comes down, and the canvas goes with it.
 await p.waitForFunction(()=>!document.querySelector('canvas.juice,.pop-word'),null,{timeout:12000});
 await p.locator('dialog.panel [data-act=close]').first().tap();await p.waitForTimeout(250);
 if(process.env.SHOTS){await p.waitForTimeout(250);await shot('dau-do');
  await p.waitForTimeout(3500);await p.evaluate(async()=>{const {moment}=await import('./moment.js'),{print}=await import('./folk-art.js');moment({kicker:'Đỗ thi Hương',title:'Cử nhân nhí',line:'Đúng ngay 9/10 câu.',art:print('exam0')});});await p.waitForTimeout(700);await shot('khoanh-khac');await p.locator('dialog.moment button').tap();await p.waitForTimeout(400);}
 // A finished task is signed with the red seal once the panel is closed.
 if(width===390)assert.ok(heard.includes('dau'),'chưa có tiếng đóng dấu');
 // A fair game: the wrong try gets a joke that stays on screen and takes no tap.
 await openGame(p,'market');await p.waitForTimeout(700);await p.evaluate(()=>document.querySelector('.teu-pop')?.remove());
 const box=p.locator('dialog.fm,dialog[open]').last();
 if(await box.locator('[data-fm^=port]').count()&&!await box.locator('[data-fm^=slot]').count())await box.locator('[data-fm^=port]').first().tap();
 const n=await box.locator('[data-fm^=slot]').count();await box.locator('[data-fm=slot0]').tap();
 for(let i=0;i<n;i++)await box.locator('[data-fm^=item]').nth(n-1-i).tap();
 await p.waitForTimeout(3600);await box.locator('[data-fm=send]').tap();await p.waitForSelector('.teu-pop');await p.waitForTimeout(500);
 assert.ok(await inside('.teu-pop'),'Tễu ra ngoài màn');
 assert.ok(await p.evaluate(()=>{const n=[...document.querySelectorAll('dialog[open] [role=status]')].filter(n=>n.textContent.trim()).at(-1)?.getBoundingClientRect(),t=document.querySelector('.teu-pop').getBoundingClientRect();return innerHeight<600||!n||t.bottom<=n.top+4||t.top>=n.bottom-4;}),'Tễu che lời sửa của trò');await shot('cho-noi');
 assert.equal(await p.evaluate(()=>{const r=document.querySelector('.teu-pop').getBoundingClientRect();return !!document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest('.teu-pop');}),false);
 await p.waitForSelector('.teu-pop',{state:'detached',timeout:9000});
 for(let i=0;i<6&&await p.locator('dialog[open]').count();i++){await p.keyboard.press('Escape');await p.waitForTimeout(400);}
 // Off means no Tễu anywhere.
 await p.evaluate(()=>localStorage.setItem('lang-teu','off'));await p.reload();await enter();
 await p.locator('.dock [data-act=learn]').tap();await p.locator('[data-act=study-subject][data-value=vi]').tap();await p.waitForTimeout(300);await answer(false);
 assert.equal(await p.locator('.actor[data-who=teu]').count(),0);
 // Reduced motion: words stay, nothing flies.
 await p.evaluate(()=>{localStorage.setItem('lang-teu','on');localStorage.setItem('lang-motion','reduce');});await p.reload();await enter();
 await p.locator('.dock [data-act=learn]').tap();await answer(true);
 assert.equal(await p.locator('canvas.juice').count(),0);assert.equal(await p.locator('.reaction .actor[data-who=teu]').count(),1);
 assert.ok(await p.locator('dialog.panel').evaluate(d=>d.scrollWidth<=d.clientWidth+1));
 assert.deepEqual(errors,[]);await ctx.close();console.log(width+'×'+height+' ok');
}}finally{await browser.close();server.close();}
