// Serve dist on port 8000. URL, CHROMIUM, SHOTS and BASELINE=1 are optional overrides.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY,questionFrom,startPractice} from '../dist/store.js';

const url=process.env.URL||'http://127.0.0.1:8000/',baseline=process.env.BASELINE==='1';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-webgl','--mute-audio']});
const act=(p,a)=>p.locator('[data-act="'+a+'"]:visible').first();
const close=async p=>{
 await p.keyboard.press('Escape');
 await p.locator('dialog[open]').waitFor({state:'hidden'});
};
const shot=async(p,name)=>{
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:85});
};
async function submit(p,q,right){
 if(await act(p,'use-choices').count())await act(p,'use-choices').tap();
 const index=q.options.findIndex(o=>(o===q.answer)===right);
 await p.locator('[data-act=pick-answer]').nth(index).tap();
 await act(p,'check-answer').press('Enter');
 await p.waitForSelector(right?'.reaction.good':'.reaction.try');
}
async function scenario(width,height,subject,skill,award){
 const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,
  deviceScaleFactor:1,timezoneId:'Asia/Ho_Chi_Minh',reducedMotion:width===768?'reduce':'no-preference'});
 const errors=[];
 ctx.on('weberror',e=>errors.push(e.error().message));
 ctx.setDefaultTimeout(14000);
 const p=await ctx.newPage();
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
 const tap=a=>act(p,a).tap();
 const prompt=()=>p.locator('.question h3').innerText();
 const initial=newGame('earth','valley','human','female',82);
 startPractice(initial,subject,skill);
 const q=questionFrom(initial);
 const start=new Date('2026-12-15T08:00:00+07:00');
 await p.clock.setFixedTime(start);
 await p.goto(url);
 await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(initial)]);
 await p.reload();await p.waitForSelector('#scene');
 const other=await ctx.newPage();
 await other.clock.setFixedTime(start);
 await other.goto(url);await other.waitForSelector('#scene');
 await ctx.setOffline(true);
 await tap('learn');
 const first=await prompt();
 await act(other,'learn').click();
 if(subject==='en'){
  const spell=async letters=>{
   for(const letter of letters)await p.locator('[data-act=piece]:enabled').filter({hasText:letter}).first().tap();
  };
  assert.equal(q.answer,'runs');
  await spell('run');await tap('check-answer');await p.waitForSelector('.reaction.try');
  await tap('hint');await close(p);
  const checkpoint=await read();
  const open=async()=>{
   await tap('settings');await tap('saves');await p.locator('.save-list h3').first().waitFor();
  };
  const restore=p.locator('.save-list article').filter({hasText:'Anh 82'}).locator('[data-op=restore]');
  await open();await p.fill('.save-panel input[type=text]','Anh 82');
  await p.locator('[data-op=manual]').click();await restore.waitFor();
  await p.locator('[data-op=close]').click();await close(p);
  await p.reload();await tap('learn');
  await submit(p,q,true);await close(p);
  assert.equal((await read()).wallet.en,16);
  await open();p.once('dialog',d=>d.accept());
  await Promise.all([p.waitForEvent('load'),restore.click()]);
  await act(p,'settings').waitFor();
  const restored=await read();
  for(const field of ['wallet','reviews','pending','practiceHistory'])assert.deepEqual(restored[field],checkpoint[field]);
  await tap('learn');
  const typed=await p.locator('.work-line output').innerText();
  console.log(width,'restore',typed,await p.locator('.reaction.try').count());
  if(!baseline){assert.equal(typed,'run');assert.equal(await p.locator('.reaction.try').count(),1)}
  await spell(typed==='run'?'s':'runs');await tap('check-answer');await p.waitForSelector('.reaction.good');
 }else{
  await submit(p,q,false);assert.deepEqual((await read()).wallet,initial.wallet);
  await close(p);await p.reload();await tap('learn');
  assert.equal(await prompt(),first);
  await submit(p,q,true);
 }
 const done=await read();
 assert.equal(done.wallet[subject],initial.wallet[subject]+award);
 assert.equal(done.counts[subject],1);
 await act(other,'study-subject').waitFor();
 assert.deepEqual(await read(),done);
 await other.close();await close(p);
 await p.clock.setFixedTime(new Date(done.reviews[skill].due+1000));
 await p.reload();await tap('learn');
 const review=p.locator('.review-row').filter({hasText:'Ôn ngay'});
 await review.press('Enter');
 const next=questionFrom(await read()),second=await prompt();
 if(subject==='en'){
  if(!baseline)assert.notEqual(next.answer,q.answer);
  if(await act(p,'use-choices').count())await tap('use-choices');
  await shot(p,'review-'+width);
 }
 assert.equal(next.skill,skill);
 assert.notDeepEqual([next.passage,next.prompt,next.answer],[q.passage,q.prompt,q.answer]);
 await submit(p,next,true);await close(p);
 const after=await read();
 // The starter village's Vietnamese bonus crosses one whole point on review.
 assert.equal(after.wallet[subject],initial.wallet[subject]+2*award+(subject==='vi'?1:0));
 assert.equal(after.counts[subject],2);
 await p.reload();await tap('settings');await tap('parent');
 await p.selectOption('#report-subject',subject);
 await p.locator('.family-journal summary').press('Enter');
 const rows=p.locator('.family-journal li');
 assert.equal(await rows.count(),2);
 const journal=await rows.allInnerTexts();
 console.log(width,subject,q.answer,'=>',next.answer,after.wallet,journal);
 if(subject==='math'){
  await p.locator('.family-journal').evaluate(el=>el.scrollIntoView());
  await shot(p,'report-'+width);
 }
 if(!baseline){
  assert.ok(journal[1].includes(first));
  assert.ok(journal[0].includes(second));
 }
 assert.match(journal[0],/Đúng ngay/);
 assert.match(journal[1],subject==='en'?/Đúng sau gợi ý/:/Tự sửa đúng/);
 assert.deepEqual(await read(),after);
 assert.deepEqual(errors,[]);
 await ctx.close();
}
try{
 for(const [width,height] of [[768,1024],[390,844]]){
  for(const [subject,id,reward] of [['math','m-add',12],['en','en-present',8],['vi','vi-noun',10]])
   await scenario(width,height,subject,id,reward);
 }
}finally{await browser.close()}
