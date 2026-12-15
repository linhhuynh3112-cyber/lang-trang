// Serve dist on port 8000. Set BASELINE=1 on the original build.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {startPractice,encodeSave,STORAGE_KEY} from '../dist/store.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-webgl','--mute-audio']});
const url=process.env.URL||'http://127.0.0.1:8000/';
const baseline=process.env.BASELINE==='1';
try{
 for(const op of ['multiply','add'])for(const [width,height] of [[390,844],[768,1024]]){
  const multiply=op==='multiply',skill='m-fraction-'+op;
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1});
  ctx.setDefaultTimeout(10000);
  const p=await ctx.newPage(),act=a=>p.locator('[data-act="'+a+'"]:visible').first();
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const shot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+op+'-'+name+'.jpg',quality:80})};
  const close=async()=>{await p.keyboard.press('Escape');await p.waitForSelector('dialog[open]',{state:'hidden'})};
  const enter=async()=>{await p.reload();await act('learn').tap();await p.waitForSelector('.question h3')};
  const options=()=>p.locator('.answer strong').allTextContents();
  const state=newGame('earth','valley','human','female',3);state.era=2;
  startPractice(state,'math',skill,true,'standard');
  if(baseline)delete state.pending.fractionChoices;
  await p.goto(url);await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(state)]);
  await ctx.setOffline(true);
  await enter();
  for(const mode of ['standard','advanced']){
   if(mode==='advanced'){
    if(!await p.locator('#study-difficulty').isVisible())await p.locator('.study-settings summary').click();
    await p.selectOption('#study-difficulty',mode);
    await p.locator('.lesson-bounty').filter({hasText:'Nâng cao'}).waitFor();
    if(await p.locator('#study-difficulty').isVisible())await p.locator('.study-settings summary').click();
   }
   const prompt=await p.locator('.question h3').innerText();
   const [a,b,c,d]=prompt.match(/\d+/g).map(Number),right=multiply?a*c+'/'+(b*d):((mode==='advanced'?2:1)*a+c)+'/'+b;
   const choices=await options();
   assert.equal(choices.length,4);
   const sorted=[...choices].sort((x,y)=>parseInt(x)-parseInt(y));
   const guess=sorted[(multiply?0:1)+(mode==='advanced'?1:0)];
   assert.equal(guess===right,baseline);
   const pick=async val=>{
    await p.locator('.answer').nth(choices.indexOf(val)).tap();
    await act('check-answer').press('Enter');
    await p.waitForSelector('.reaction.'+(val===right?'good':'try'));
   };
   console.log(width,mode,prompt,choices,guess,right);
   await shot(mode);
   const before=await read();
   const wrong=guess===right?choices.find(x=>x!==right):guess;
   await pick(wrong);
   await act('hint').tap();
   await close();await enter();
   assert.deepEqual(await options(),choices);
   if(!baseline){
    assert.equal(await p.locator('.answer.active strong').innerText(),wrong);
    await p.waitForSelector('.reaction.try');
    assert.equal(await p.locator('.answer[aria-invalid=true] small').innerText(),'Thử lại');
   }
   assert.deepEqual((await read()).wallet,before.wallet);
   await pick(guess);
   await p.locator('.reaction-detail').scrollIntoViewIfNeeded();
   await shot(mode+'-rank');
   if(guess!==right){
    assert.deepEqual((await read()).wallet,before.wallet);
    await pick(right);
   }
   const done=await read();
   assert.equal(done.counts.math,before.counts.math+1);
   // Seed 3 carries 4% across payouts (12 then 18 + 1).
   assert.equal(done.wallet.math,before.wallet.math+(mode==='advanced'?19:12));
   console.log('paid',done.wallet,await p.locator('.reaction-detail p').innerText());
   await close();
   if(mode==='standard'){
    await act('learn').tap();await p.locator('[data-act=study-subject][data-value=math]').click();
    if(!await p.locator('#study-difficulty').isVisible())await p.locator('.study-settings summary').click();
    await p.selectOption('#study-skill',skill);
    await p.locator('.question-skill').filter({hasText:multiply?'Nhân phân số':'Cộng phân số'}).waitFor();
   }
  }
  await p.reload();await act('settings').tap();await act('parent').tap();
  await p.selectOption('#report-subject','math');await p.locator('.family-journal summary').press('Enter');
  assert.equal(await p.locator('.family-journal li').count(),2);
  await ctx.close();
 }
}finally{await browser.close()}
