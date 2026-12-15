// Port 8000 by default. BASELINE=1 for 0.7.0, BASELINE=2 for the old 0.8.0 draft.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY,startPractice} from '../dist/store.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-webgl','--mute-audio']});
const baseline=Number(process.env.BASELINE||0);
try{
 for(const seed of [53,56])for(const [width,height] of [[768,1024],[390,844]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1,timezoneId:'Asia/Ho_Chi_Minh'});
  ctx.setDefaultTimeout(12000);
  const p=await ctx.newPage(),act=a=>p.locator('[data-act="'+a+'"]:visible').first();
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const close=async()=>{await p.keyboard.press('Escape');await p.waitForSelector('dialog[open]',{state:'hidden'})};
  const shot=async name=>{if(seed===53&&process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+name+'.jpg',quality:80})};
  const s=newGame('earth','valley','human','female',seed),skill='m-fraction-multiply';
  s.era=2;startPractice(s,'math',skill,true,'standard');
  if(baseline===1)delete s.pending.fractionChoices;
  await p.clock.setFixedTime(new Date('2026-12-15T10:00:00+07:00'));
  await p.goto(process.env.URL||'http://127.0.0.1:8000/');
  await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);
  await ctx.setOffline(true);await p.reload();
  await act('settings').tap();await act('about').click();
  if(baseline===1)await shot('math');
  else for(const [subject,name,reference] of [['math','Nhân phân số','Bài 63'],['vi','Câu chủ đề','Bài 1']]){
   const panel=p.locator('.learn-coverage').nth(subject==='math'?0:1);
   await panel.locator('summary').press('Enter');
   const row=panel.locator('li').filter({hasText:name}).first();
   await row.evaluate(el=>el.scrollIntoView({block:'center'}));
   if(!baseline){
    assert.ok((await row.innerText()).includes(reference));
    assert.equal(await panel.locator('li small').count(),subject==='math'?18:16);
    assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   }
   await shot(subject);
  }
  await close();await act('learn').tap();
  const prompt=()=>p.locator('.question h3').innerText();
  const first=await prompt();
  await p.locator('.study-settings summary').tap();
  if(!baseline)assert.match(await p.locator('.book-page').innerText(),/Tập 2 · Bài 63 · trang 86/);
  await shot('lesson');
  await p.locator('.study-settings summary').tap();
  await act('hint').click();await act('lesson-step').tap();
  const step=p.locator('[data-act=lesson-try]');
  await step.filter({hasText:'Cộng'}).tap();await step.filter({hasText:'Nhân'}).tap();
  await act('lesson-solution').press('Enter');await act('lesson-replace').waitFor();
  assert.equal(await prompt(),first);assert.deepEqual((await read()).wallet,s.wallet);
  await act('lesson-replace').tap();const second=await prompt();assert.notEqual(second,first);
  async function submit(correct,repeat){
   const [a,b,c,d]=(await prompt()).match(/\d+/g).map(Number);
   const choices=await p.locator('.answer strong').allTextContents();
   const index=repeat??choices.findIndex(v=>(v===a*c+'/'+(b*d))===correct);
   assert.ok(index>=0);
   assert.equal(choices[index]===a*c+'/'+(b*d),correct);
   await p.locator('.answer').nth(index).tap();await act('check-answer').press('Enter');
   await p.waitForSelector(correct?'.reaction.good':'.reaction.try');
   console.log(seed,width,await prompt(),choices[index],index,(await read()).wallet.math);
   return index;
  }
  await submit(false);assert.deepEqual((await read()).wallet,s.wallet);
  await close();await p.reload();await act('learn').tap();assert.equal(await prompt(),second);
  if(baseline!==1)await p.waitForSelector('.answer[aria-invalid=true]');
  const prior=await submit(true);const paid=await read();assert.equal(paid.wallet.math,40);
  await close();await p.clock.setFixedTime(new Date(paid.reviews[skill].due+1000));await p.reload();
  await act('learn').tap();await p.locator('.review-row').filter({hasText:'Ôn ngay'}).press('Enter');
  assert.notEqual(await prompt(),second);assert.equal((await read()).pending.skill,skill);
  if(seed===56){
   await submit(false,prior);
   assert.deepEqual((await read()).wallet,paid.wallet);
  }
  await submit(true);await close();await p.reload();
  assert.equal((await read()).counts.math,2);
  await act('settings').tap();await act('parent').tap();await p.locator('.family-journal summary').press('Enter');
  assert.equal(await p.locator('.family-journal li').count(),3);
  await ctx.close();
 }
}finally{await browser.close()}
