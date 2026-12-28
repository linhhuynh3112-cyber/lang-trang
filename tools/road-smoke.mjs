// node tools/road-smoke.mjs [dist|site]. Walks the whole road to Trạng with
// real taps at each size: riddles, exams, the three-horn, a craft, the parade.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {hash} from '../dist/question-bank.js';
import {dice,solution} from '../dist/station-rules.js';
import {riddles,marks} from '../dist/riddle-rules.js';
import {paper,careSteps} from '../dist/exam.js';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY,decodeSave} from '../dist/store.js';
import {stops,exams,nextStop,dinoName} from '../dist/road-rules.js';

const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',woff2:'font/woff2',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const path=root+(q.url.split('?')[0]==='/'?'/index.html':q.url.split('?')[0]);if(path.includes('..')||!existsSync(path)){r.writeHead(404).end();return;}r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));}).listen(0,'127.0.0.1');
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
function taps(id,seed,hard){
 const r=riddles[id],c=r.make(dice(hash(['do',id,seed,hard].join('|'))),hard);
 if(id==='boat'){let left=c.weight;return ['lead','mark','lead',...c.stones.flatMap((kg,i)=>{const n=Math.floor(left/kg);left-=n*kg;return Array(n).fill('stone|'+i+'|1');}),'='+c.weight,'tell'];}
 if(id==='orders')return [...Object.entries(c.want).flatMap(([t,p])=>['toy-'+t,'place-'+p]),'whistle'];
 if(id==='legs'){const n=(c.legs-c.heads*2)/2,five=c.heads>12?Math.floor(n/5):0;return [...Array(five).fill('dogs|5'),...Array(n-five*5).fill('dogs|1'),'shout'];}
 const ops={hole:['small','big','lift'],jugs:['fill','empty','pour','pot'].flatMap(o=>[o+'-a',o+'-b']),ferry:[...(c.who||[]).map(w=>'who-'+w),'row'],tones:[...marks.map(m=>'mark-'+m[0]),'hang']}[id];
 const first=r.start(c),seen=new Set(),queue=[[first,[]]],key=s=>JSON.stringify({...s,n:0,trips:0});
 for(const [st,path] of queue){if(r.won(c,st))return path;for(const op of ops){const n=r.move(c,st,op).st,k=key(n);if(!seen.has(k)){seen.add(k);queue.push([n,[...path,op]]);}}}
}
try{for(const [width,height] of [[390,844],[768,1024],[844,390],[1280,800]].filter(([w])=>!process.env.WIDTH||+process.env.WIDTH===w)){
 const ctx=await browser.newContext({viewport:{width,height},hasTouch:width<1000,reducedMotion:width===768?'reduce':'no-preference'});ctx.setDefaultTimeout(45000);
 const p=await ctx.newPage(),errors=[],odd=new Set();p.on('pageerror',e=>errors.push(e.stack));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 const s0=newGame('earth','valley','human','female',82);for(const k of ['math','vi','en'])s0.counts[k]=9;
 await p.goto(url);await p.waitForSelector('[data-act=fest]');await p.evaluate(([k,v])=>{localStorage.setItem(k,v);localStorage.setItem('lang-sound-asked','1');},[STORAGE_KEY,encodeSave(s0)]);await p.reload();await p.waitForSelector('#scene');
 if(width===390){await p.waitForFunction(async()=>!!(await navigator.serviceWorker.getRegistration())?.active);await p.reload();for(let i=0;i<4&&!await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:6000}).catch(()=>0);i++)await p.reload();assert.ok(await p.evaluate(()=>!!navigator.serviceWorker.controller),'chưa có bộ ngoại tuyến');await p.waitForSelector('#scene');await p.waitForTimeout(800);await ctx.setOffline(true);}
 const save=async()=>decodeSave(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY));
 const shot=async n=>{if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${n}.png`});};
 const look=async(box,name)=>{for(const x of await p.locator(box).last().evaluate(el=>{const out=[];for(const b of [el,...el.querySelectorAll('.rd-body,.panel-body,.st-body')])if(b.scrollWidth>b.clientWidth+1)out.push('tràn ngang '+b.className);for(const b of el.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.width<43.5||r.height<43.5))out.push('nút nhỏ '+b.textContent.slice(0,16));if(b.scrollWidth>b.clientWidth+3)out.push('chữ tràn '+b.textContent.slice(0,16));}return out;}))odd.add(name+': '+x);};
 const act=(a,v)=>p.locator(`dialog[open] [data-act="${a}"]${v===undefined?'':`[data-value="${v}"]`}`).first().click();
 async function riddle(id,seed,hard,name){
  await p.waitForSelector('dialog.rd');await look('dialog.rd',name);await shot(name);
  for(const op of taps(id,seed,hard)){if(op[0]==='=')await p.fill('dialog.rd [data-rd-input]',op.slice(1));else await p.locator(`dialog.rd [data-rd="${op}"]`).click();}
  await p.waitForSelector('dialog.rd [data-rd=end]');await look('dialog.rd',name+' xong');await shot(name+'-xong');await p.locator('dialog.rd [data-rd=end]').click();
 }
 async function station(steps){
  await p.waitForSelector('dialog.st');const tap=k=>p.locator(`dialog.st [data-st="${k}"]`).first().click(),on=async k=>{if(await p.locator(`dialog.st [data-st="${k}"]`).first().getAttribute('aria-pressed')!=='true')await tap(k);};
  for(const s of steps){const v=solution(s);await look('dialog.st','bước '+s.type);
   if(s.type==='choice')await tap('pick-'+v);else if(s.type==='input')await p.fill('dialog.st [data-st-input]',v);else if(s.type==='order')for(const i of v)await tap('add-'+i);
   else if(s.type==='multi')for(const i of v)await tap((s.scene?'spot-':'tick-')+i);else if(s.type==='sort')for(const [i,b] of Object.entries(v)){await on('hold-'+i);await tap((s.scene?'spot-':'bin-')+b);}
   else if(s.type==='chart')for(const [i,n] of v.entries())for(let k=0;k<n/(s.step||1);k++)await tap('up-'+i);else if(s.type==='cut')for(const [i,[,d]] of s.bars.entries())for(let k=d;k<v[i];k+=d)await tap('more-'+i);else throw Error(s.type);
   await tap('check');await tap('next');}
 }
 async function care(kind){const s=await save();await act('dino-care',kind);await station(careSteps(s,kind,dinoName(s)));for(let i=0;i<50&&(await save()).dino.care===s.dino.care;i++)await p.waitForTimeout(100);await p.waitForTimeout(150);if(await p.locator('dialog.moment').count())await p.locator('dialog.moment button').click();}
 await p.waitForTimeout(700);await shot('lang-dau');await p.locator('#goal [data-act=road]').click();await p.waitForSelector('.road-page');await look('.panel','đường');await shot('duong');
 for(const x of stops){
  for(let i=0;i<50&&nextStop(await save()).id!==x.id;i++)await p.waitForTimeout(100);
  assert.equal(nextStop(await save()).id,x.id);await p.waitForTimeout(150);
  if(x.kind==='riddle'){
   await act('road-go',x.id);
   if(x.id==='hole'){await p.waitForSelector('dialog.rd');await p.locator('dialog.rd [data-rd=stone]').click();assert.match(await p.locator('dialog.rd [role=status]').innerText(),/vỡ/);await p.locator('dialog.rd [data-rd=small]').click();await p.locator('dialog.rd [data-rd=undo]').click();await p.locator('dialog.rd [data-rd=exit]').click();assert.equal((await save()).road,undefined);await act('road-go','hole');}
   await riddle(x.id,82,false,x.id);
   if(x.id==='hole'||x.id==='jugs'){
    await p.waitForSelector('dialog.moment');await p.waitForTimeout(700);await look('dialog.moment','khoảnh khắc '+x.id);await shot('khoanh-khac-'+x.id);await p.locator('dialog.moment button').click();await p.waitForSelector('.dino-page');await p.waitForTimeout(250);await look('.panel','Ba sừng');await shot('ba-sung-'+x.id);
    if(x.id==='jugs'){await p.fill('#dino-name','Bông');await act('dino-name');await p.waitForFunction(()=>/Bông/.test(document.querySelector('#panel-title').textContent));for(const k of ['feed','read','train'])await care(k);assert.equal((await save()).dino.care,3);}
    await act('close');await p.waitForTimeout(900);await shot('lang-'+x.id);await p.locator('#goal [data-act=road]').click();
   }
  }else if(x.kind==='exam'){
   // The daily limit is real. Tomorrow comes early for this check.
   if(x.n===2){assert.equal(await p.locator('[data-act=road-go]').count(),0);const s=await save();s.dino.care=5;await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);await p.reload();await p.waitForSelector('#scene');await p.locator('#goal [data-act=road]').click();}
   const s=await save();await act('road-go',x.id);await p.waitForSelector('dialog.st');await shot('thi-'+x.n);await station(paper(s,x.n));
   await riddle(exams[x.n].final,82+x.n*101+(s.road?.tries||0),true,'cuối '+x.id);
   await p.waitForSelector('dialog.moment');await p.waitForTimeout(700);await look('dialog.moment','đỗ '+x.id);await shot('khoanh-khac-'+x.id);await p.locator('dialog.moment button').click();await p.waitForFunction(()=>/Đỗ rồi/.test(document.querySelector('.panel-toast')?.textContent||''));assert.equal((await save()).road.passed,x.n+1);
  }else{
   await shot('truoc-vinh-quy');await act('road-go','home');await p.waitForSelector('.show-bar');await p.waitForTimeout(5200);await shot('vinh-quy');
   if(await p.locator('.show-bar button:not(.go)').count())await p.locator('.show-bar button').first().click();
   await p.waitForSelector('.show-bar .go');assert.equal((await save()).road.home,true);await p.locator('.show-bar .go').click();
  }
 }
 await p.locator('.dock [data-act=village]').click();await look('.panel','làng em');await shot('lang-em');await act('guild');await look('.panel','nghề');await shot('nghe');await act('guild-pick','lua');await p.waitForFunction(()=>document.querySelector('[data-value=lua]')?.getAttribute('aria-pressed')==='true');assert.equal((await save()).worlds.earth.guild,'lua');
 await act('close');await p.waitForTimeout(900);await shot('lang-lua');
 await p.locator('.fest-invite').click();await p.waitForSelector('.ft');assert.equal(await p.locator('.ft-coming img').count(),2);await look('.ft','Đại hội');await shot('dai-hoi');await p.locator('[data-ft=all]').click();assert.equal(await p.locator('.ft-coming').count(),0);await p.locator('[data-ft=exit]').click();
 assert.deepEqual([...odd],[]);assert.deepEqual(errors.filter(e=>!/ERR_INTERNET|Failed to load/.test(e)),[]);console.log(width,height,'OK',root);await ctx.close();
}}catch(e){if(process.env.SHOTS)for(const c of browser.contexts())for(const q of c.pages())await q.screenshot({path:process.env.SHOTS+'/loi.png'});throw e;
}finally{await browser.close();server.close();}
