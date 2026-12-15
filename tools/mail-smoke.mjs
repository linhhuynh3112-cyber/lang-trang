// Serve either dist on :8000. BASELINE=1 for 0.4.0. Optional SHOTS directory.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {STORAGE_KEY,encodeSave,startPractice,questionFrom} from '../dist/store.js';
import {initialTrip} from '../dist/cart-journey.js';
const old=!!process.env.BASELINE;
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
try{
 for(const width of [390,768]){
 const ctx=await b.newContext({viewport:{width,height:width===390?844:1024},hasTouch:true,isMobile:true,reducedMotion:width===768?'reduce':'no-preference'});
 ctx.setDefaultTimeout(35000);
 const errors=[];
 ctx.on('page',tab=>{tab.on('pageerror',e=>errors.push(e.message));tab.on('console',m=>{if(m.type()==='error')errors.push(m.text())})});
 const p=await ctx.newPage(),url='http://127.0.0.1:8000/';
 const save=newGame('earth','valley','human','female',82);
 const v=save.worlds.earth;
 v.cartTrip={...initialTrip(),stage:'arrived',delivered:true,steps:3,dish:0,promise:'basket'};
 v.shipments={1:{food:1}};
 startPractice(save,'en','en-present');
 const q=questionFrom(save);
 await p.goto(url);
 await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
 await p.evaluate(([k,s])=>localStorage.setItem(k,s),[STORAGE_KEY,encodeSave(save)]);
 await p.reload();
 const act=(a,page=p)=>page.locator('[data-act="'+a+'"]:visible').first();
 const op=(a,v='',page=p)=>page.locator('[data-value$="|'+a+'|'+v+'"]').first();
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
 const shot=async name=>{await p.waitForTimeout(1200);if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+name+'.jpg',quality:84})};
 const open=async(tab=p)=>{await tab.locator('#goal [data-act="cart-open"]').click();await tab.locator('dialog[open]').waitFor()};
 const quit=async()=>{await p.keyboard.press('Escape');await p.locator('dialog[open]').waitFor({state:'hidden'})};
 console.log(width,q.passage,q.options);
 await act('learn').tap();
 if(await act('use-choices').count())await act('use-choices').click();
 const wrong=q.options.findIndex(o=>o!==q.answer);
 await p.locator('[data-act=pick-answer]').nth(wrong).click();
 await act('check-answer').tap();
 await p.locator('.reaction.try').waitFor();
  if(!old&&await act('lesson-step').count())assert.ok((await read()).pending.usedHint);
 await act('hint').click();await act('lesson-step').waitFor();
 await quit();await ctx.setOffline(true);await p.reload();
 await act('learn').tap();
 console.log('resume',await p.locator('.answer.active').count(),await p.locator('.reaction.try').count());
 if(!old){
  await p.locator('.reaction.try').waitFor();
  if(!old&&await act('lesson-step').count())assert.ok((await read()).pending.usedHint);
  assert.equal(await p.locator('.answer.active strong').innerText(),q.options[wrong]);
  await p.locator('[data-act=pick-answer]').nth(q.options.indexOf(q.answer)).click();
  await act('check-answer').tap();await p.locator('.reaction.good').waitFor();
 }
 await quit();await open();
 const wallet=(await read()).wallet;
 await op('activity','shelf').click();
 if(!old){await op('mark',1).click();await op('mark',4).click();}
 await op('piece',3).press('Enter');
 await op('piece',3).waitFor({state:'visible'});await p.waitForTimeout(200);console.log('focus',await p.evaluate(()=>document.activeElement.dataset.value));
 if(!old){
  assert.match(await p.evaluate(()=>document.activeElement.dataset.value),/piece[|]3$/);
  await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');
  assert.match(await p.evaluate(()=>document.activeElement.dataset.value),/piece[|]3$/);
 }
 await op('check').click();
 await op('activity','message').tap();
 const move=async(a,v='',tab=p,method='tap')=>{
  const button=op(a,v,tab),key=await button.getAttribute('data-value');
  if(method==='press')await button.press('Enter');else await button[method]();
  await tab.locator('[data-value="'+key+'"]').first().waitFor({state:'detached'});
 };
 const put=async i=>move('piece',i,p,'press');
 await put(2);await move('check','',p,'click');
 console.log('partial',await p.locator('[role=status]:visible').allTextContents());
 await shot('partial');await move('hint');
 await move('undo');await put(0);await put(1);await put(3);await move('check');
 if(!old){
  const stage=p.locator('.mail-stage');
  console.log('renderer',await stage.getAttribute('data-renderer'));
  assert.equal(await stage.getAttribute('data-renderer'),'webgl');
  if(width===390){
   await p.locator('[data-phase=walking]').waitFor();
   await shotMid();
  }
  await p.locator('[data-phase=stopped]').waitFor();
  assert.match(await p.locator('.mail-note').innerText(),/dừng bên bờ ao/);
 }
 async function shotMid(){
  await p.waitForTimeout(300);
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'move.jpg',quality:84});
 }
 await shot('wrong');
 await quit();await p.reload();await open();
 if(old){await move('undo');await put(2);await op('check').press('Enter');}
 else{
  await p.locator('[data-phase=stopped]').waitFor();
  const other=await ctx.newPage();await other.goto(url);await open(other);
  await other.locator('[data-phase=stopped]').waitFor();
  await move('piece',2,other);
  await p.locator('.mail-line').filter({hasText:'cạnh cây bàng'}).waitFor();
  await move('check','',other,'press');
  await p.locator('[data-phase=given]').waitFor();
  await other.locator('[data-phase=given]').waitFor();await other.close();
 }
 await shot('right');
 if(!old)assert.equal(await p.locator('.mail-stage').getAttribute('data-phase'),'given');
 assert.ok((await read()).worlds.earth.cartTrip.done.includes('message'));console.log('done',(await read()).worlds.earth.cartTrip.done,errors);
 if(!old){
  const next=()=>move('activity','message');
  await next();
  await put(2);await put(0);await put(1);await move('check');
  await p.locator('[data-phase=stopped]').waitFor();
  await shot('transfer');
  await move('piece',3);
  await move('check');await p.locator('[data-phase=given]').waitFor();
  await shot('given');
  await next();
  await put(2);await put(0);await put(1);
  await move('check');await p.locator('[data-phase=given]').waitFor();
  await next();
  await p.locator('.mail-stage canvas').evaluate(c=>c.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext());
  await p.locator('[data-renderer=canvas].mail-stage').waitFor();
  await put(2);await put(0);await put(1);await move('check');
  await p.locator('[data-phase=given]').waitFor();
  await shot('fallback');
  await move('mail-close');await quit();await p.reload();
  await p.locator('.hud [data-act=settings]').click();await act('parent').tap();
  await p.locator('.family-report').waitFor();
  const report=await p.locator('dialog').innerText();
  for(const text of ['có gợi ý bước 1','tự sửa đúng','tự làm đúng ngay'])assert.ok(report.includes(text),text);
  const final=await read(),trip=final.worlds.earth.cartTrip;
  assert.equal(trip.done.filter(k=>k==='message').length,1);
  assert.deepEqual(final.wallet,wallet);
  assert.deepEqual(final.worlds.earth.shipments,v.shipments);
  assert.deepEqual(trip.mail.history.map(r=>[r.tries,r.help]),[[3,1],[2,0],[1,0],[1,0]]);
  console.log('returned, two tabs, new clues, report, one stamp',wallet);
 }
 assert.deepEqual(errors,[]);
 await ctx.close();
 }
}finally{await b.close()}
