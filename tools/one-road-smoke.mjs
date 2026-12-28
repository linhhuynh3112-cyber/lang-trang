// node tools/one-road-smoke.mjs [dist|site]. The map, the mayor's book and the
// study page must name the same next step, and a new star must bring the exam closer.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {dice,solution} from '../dist/station-rules.js';
import {hash} from '../dist/question-bank.js';
import {bakery} from '../dist/st-math.js';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave,STORAGE_KEY} from '../dist/store.js';

const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',woff2:'font/woff2',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path)){r.writeHead(404).end();return;}r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));}).listen(0,'127.0.0.1');
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const won=list=>JSON.stringify({won:list,turns:{},draft:null,best:{}});
try{for(const [width,height] of [[390,844],[768,1024],[320,568],[844,390]]){
 const s=newGame('earth','valley','human','female',82);s.counts.vi=2;s.counts.en=2;s.road={solved:['hole','jugs'],passed:0,tries:0,home:false};s.dino={name:'Bông',care:0,day:'',done:[]};
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block'});ctx.setDefaultTimeout(25000);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.stack));
 // Two stars from an earlier village must not count for this one.
 await p.addInitScript(([k,v,w])=>{if(!localStorage.getItem('thu')){localStorage.setItem('thu','1');localStorage.setItem(k,v);localStorage.setItem('lang-sound-asked','1');localStorage.setItem('lang-tram-bakery-v1',w);}},[STORAGE_KEY,encodeSave(s),won([1,2])]);
 await p.goto(url);await p.waitForSelector('#scene');await p.waitForTimeout(1200);const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.click();
 const shot=async n=>{if(process.env.SHOTS){await p.waitForTimeout(400);await p.screenshot({path:`${process.env.SHOTS}/${width}-${n}.png`});}};
 const save=async()=>decodeSave(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));
 // Panels grow into place for a fifth of a second, so measure after that.
 const fits=async()=>(await p.waitForTimeout(280),assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#goal button,.road-lead button,.study-route')].filter(b=>{const r=b.getBoundingClientRect();return r.width&&(r.height<43.5||r.right>innerWidth+1||b.scrollWidth>b.clientWidth+3);}).map(b=>b.textContent)),[]));
 // A new level or a new age may open its own screen first.
 const agree=async (text,n)=>{
  await p.waitForTimeout(700);while(await p.locator('dialog.moment[open] button').count()){await p.locator('dialog.moment[open] button').click();await p.waitForTimeout(700);}
  assert.ok((await p.locator('#goal .road-card strong').innerText()).includes(text),'bản đồ');await fits();await shot(n+'-ban-do');
  for(const [act,name] of [['quest','so'],['learn','luyen-tap']]){
   await p.locator(`[data-act=${act}]:visible`).first().click();assert.ok((await p.locator('dialog .road-lead h3').innerText()).includes(text),name);await fits();await shot(n+'-'+name);
   await p.locator('dialog.panel [data-act=close]').click();
  }
 };
 await agree('Còn 2 bài Toán','1');
 await p.locator('[data-act=learn]:visible').first().click();assert.match(await p.locator('dialog .study-route.math').innerText(),/Còn 2 bài/);assert.match(await p.locator('dialog .study-route.vi').innerText(),/Đủ bài thi/);
 assert.equal(await p.locator('dialog .fest-picks .fest-row').first().getAttribute('data-value'),'bakery');
 // Win one new star, then play the same stage again.
 for(let turn=0;turn<2;turn++){
  await p.locator('dialog .fest-row[data-value=bakery]').click();await p.waitForSelector('.st [data-st=stage-0]');await p.click('.st [data-st=stage-0]');
  for(const step of bakery.stages[0].build(dice(hash(['bakery','0',turn].join('|'))))){
   const v=solution(step),tap=k=>p.locator(`.st [data-st="${k}"]`).first().click();
   if(step.type==='choice')await tap('pick-'+v);else if(step.type==='input')await p.fill('.st [data-st-input]',v);else if(step.type==='cut'){for(const [i,[,d]] of step.bars.entries())for(let k=d;k<v[i];k+=d)await tap('more-'+i);}else throw Error(step.type);
   await tap('check');await tap('next');
  }
  await p.waitForSelector('.st-end');await p.click('.st [data-st=home]');await p.click('.st [data-st=exit]');
  await p.waitForFunction(()=>/Còn 1 bài Toán/.test(document.querySelector('dialog .road-lead h3')?.textContent));
  const now=await save();assert.equal(now.starred.math,1);assert.equal(now.counts.math,0);
 }
 await p.locator('dialog.panel [data-act=close]').click();await agree('Còn 1 bài Toán','2');
 await p.click('.fest-invite');await p.waitForSelector('.ft-road p');assert.match(await p.locator('.ft-road').innerText(),/Còn 1 bài Toán để thi Hương/);await shot('dai-hoi');await p.locator('.ft header button').first().click();
 // A trip half done stays on the map as the smaller button.
 const mid=await save();mid.worlds.earth.promise=Object.keys(mid.worlds.earth.buildings).find(k=>mid.worlds.earth.buildings[k].type==='school');
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(mid)]);await p.reload();await p.waitForSelector('#goal .map-side');
 assert.match(await p.locator('#goal .road-card').innerText(),/Còn 1 bài Toán/);assert.match(await p.locator('#goal .map-side').innerText(),/Đang dở/);await fits();await shot('dang-do');
 await p.click('#goal .road-card');assert.equal(await p.locator('dialog .road-line').count(),1);await p.keyboard.press('Escape');
 await p.click('.mayor-open');assert.match(await p.locator('dialog .hero-id').innerText(),/Học trò|Thị trưởng/);
 assert.deepEqual(errors,[]);console.log(width,height,'OK',root);await ctx.close();
}}finally{await browser.close();server.close();}
