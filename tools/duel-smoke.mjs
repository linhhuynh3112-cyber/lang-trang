// node tools/duel-smoke.mjs [dist|site]. A whole tug of war by touch: bets, a slip that
// comes back as a debt, the belt, and the rope at every size.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {bakery} from '../dist/st-math.js';
import {newDuel,question,pull,over} from '../dist/station-duel.js';
const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path))return r.writeHead(404).end();r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));}).listen(0);
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM});
const sizes=process.env.WIDTH?[[+process.env.WIDTH,+(process.env.HEIGHT||844)]]:[[390,844],[768,1024],[844,390],[320,568]];
try{for(const [width,height] of sizes){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,serviceWorkers:'block'});ctx.setDefaultTimeout(20000);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.stack));
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-keo-${n}.png`});};
 await p.addInitScript(()=>{localStorage.setItem('lang-mo-het-tro-v1','1');localStorage.setItem('lang-sound-asked','1');});
 await p.goto(url);await p.waitForSelector('#chao',{state:'detached'});await p.locator('[data-act=fest]').first().tap();await p.waitForSelector('dialog.ft');
 await p.locator('dialog.ft button',{hasText:'Bếp bánh phân số'}).first().tap();await p.waitForSelector('dialog.st .kc-card');await shot('trang');
 await p.locator('dialog.st .kc-card').tap();await p.waitForSelector('.kc-bets');await p.waitForTimeout(900);await shot('bat-dau');
 const read=()=>p.evaluate(()=>document.querySelector('.kc-arena:not(.small)').getAttribute('aria-label'));
 assert.match(await read(),/chính giữa/);
 let n=0,debt=false;
 while(await p.locator('.kc-bets').count()){
  const owed=await p.locator('[data-st=bet-debt]').count();debt||=!!owed;
  await p.locator(owed?'[data-st=bet-debt]':n<2?'[data-st=bet-safe]':'[data-st=bet-bold]').tap();await p.waitForSelector('[data-st=check]');
  const fit=await p.evaluate(()=>{const b=document.querySelector('[data-st=check]').getBoundingClientRect();return b.bottom<=innerHeight&&b.height>=44&&document.querySelector('dialog.st').scrollWidth<=innerWidth;});assert.ok(fit,'nút Kiểm tra lọt màn hình');
  if(n===1)await shot('cau-hoi');

  // Three hints show the worked answer. That is never a clean win, so the frog pulls.
  for(let i=0;i<3;i++)await p.locator('[data-st=help]').tap();await p.locator('[data-st=check]').tap();
  await p.waitForSelector('[data-st=next]');await p.locator('[data-st=next]').tap();await p.waitForTimeout(500);n++;if(n===2)await shot('giua-van');assert.ok(n<13);
 }
 assert.ok(debt||n<4,'câu lỡ phải quay lại');assert.match(await p.locator('.st-end h2').innerText(),/Trạng Cóc thắng/);await shot('ket');
 // The second match is won. The same rules, run here, tell which answer to touch.
 await p.locator('.st-end ~ footer [data-st=duel]').tap();const d=newDuel(0,1);
 while(!over(d)){
  await p.waitForSelector('.kc-bets');await p.locator('[data-st=bet-safe]').tap();const q=question(bakery,[],d,false),s=q.s;await p.waitForSelector('[data-st=check]');
  if(s.type==='choice')await p.locator('[data-st=pick-'+s.answer+']').tap();
  else if(s.type==='input')await p.locator('[data-st-input]').fill(String([].concat(s.answer)[0]));
  else for(let i=0;i<3;i++)await p.locator('[data-st=help]').tap();
  await p.locator('[data-st=check]').tap();await p.locator('[data-st=next]').tap();pull(d,q,'safe',['choice','input'].includes(s.type));
 }
 assert.equal(over(d),'won');await p.waitForSelector('.st-end');assert.match(await p.locator('.st-end h2').innerText(),/Khăn tre/);await p.waitForTimeout(1200);await shot('thang');
 assert.equal(await p.locator('dialog.st .kc-belts i.on').count(),1);await p.locator('.st-end ~ footer [data-st=duel]').tap();await p.waitForSelector('.kc-bets');await p.locator('header [data-st=home]').tap();await p.waitForSelector('dialog.st .kc-card');assert.equal(await p.locator('dialog.st .kc-card .kc-belts i.on').count(),1);
 // From the hall: any game can be a court, and the way back leads to the list.
 await p.locator('dialog.st [data-st=exit]').tap();await p.waitForSelector('dialog.st',{state:'detached'});await p.locator('[data-ft=courts]').tap();await p.waitForSelector('[data-ft=san-puppet]');await p.waitForTimeout(400);await shot('cac-san');
 for(const id of ['puppet','market','lion']){await p.locator('[data-ft=san-'+id+']').tap();await p.waitForSelector('dialog.st .kc-bets');await p.locator('[data-st=bet-bold]').tap();await p.waitForSelector('[data-st=check]');await p.waitForTimeout(500);await shot('san-'+id);await p.locator('dialog.st header [data-st=home]').tap();await p.waitForSelector('dialog.st',{state:'detached'});assert.ok(await p.locator('[data-ft=san-'+id+']').isVisible());}
 await p.locator('[data-ft=hub]').tap();await p.waitForSelector('[data-ft=courts]');
 assert.deepEqual(errors,[]);console.log(width,height,'OK',root,n,'lượt');await ctx.close();
}}finally{await browser.close();server.close();}
