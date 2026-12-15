// Serve dist on port 8000. CHROMIUM=/path/to/chromium; optional SHOTS directory.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {STORAGE_KEY,encodeSave,startPractice,questionFrom} from '../dist/store.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
try{
 for(const [width,height] of [[390,844],[768,1024]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const p=await ctx.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const url=process.env.URL||'http://127.0.0.1:8000/', start=newGame('earth','valley','human','female',82);
  const act=a=>p.locator('[data-act="'+a+'"]:visible').first();
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const close=async()=>{await p.keyboard.press('Escape');await p.locator('dialog[open]').waitFor({state:'hidden'});};
  await p.goto(url);
  await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  for(const [subject,skill] of [['math','m-add'],['vi','vi-noun'],['en','en-present']]){
   const s=structuredClone(start);startPractice(s,subject,skill);const q=questionFrom(s);
   await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);
   await p.reload();await p.locator('#scene').waitFor();
   if(subject==='math'){
    const saved=await read();
    await act('settings').tap();await act('about').tap();
    const dialog=p.locator('dialog[open]');
    await dialog.getByRole('heading',{name:'Học liệu và nguồn'}).waitFor();
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+"/chi-muc-"+width+".jpg",quality:84});
    for(const [label,example] of [['Toán lớp 4','Cộng số tự nhiên'],['Tiếng Việt lớp 4','Danh từ'],['Tiếng Anh','Hiện tại đơn']]){
     await dialog.locator('summary').filter({hasText:label}).tap();
     assert.ok(await dialog.getByText(example,{exact:true}).isVisible());
    }
    assert.ok(!(await dialog.innerText()).includes('Lớp 5'));
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/hoc-lieu-'+width+'.jpg',quality:82});
    await close();assert.deepEqual(await read(),saved);
   }
   await act('learn').click();if(await act('use-choices').count())await act('use-choices').tap();
   const options=p.locator('[data-act=pick-answer]');
   await options.nth(q.options.findIndex(x=>x!==q.answer)).tap();await act('check-answer').tap();
   await p.locator('.reaction.try').waitFor();assert.deepEqual((await read()).wallet,s.wallet);
   await options.nth(q.options.indexOf(q.answer)).tap();await act('check-answer').tap();
   await p.waitForFunction(([k,sub,old])=>JSON.parse(localStorage.getItem(k)).wallet[sub]>old,[STORAGE_KEY,subject,s.wallet[subject]]);
   const corrected=await read();assert.ok(corrected.reviews[skill]);await close();
   await ctx.setOffline(true);await p.reload();await p.locator('#scene').waitFor();
   assert.deepEqual((await read()).wallet,corrected.wallet);assert.deepEqual((await read()).reviews,corrected.reviews);
   await ctx.setOffline(false);
  }
  // LT-017. Restore the submitted attempt, then finish it without retyping.
  {
   const s=structuredClone(start);startPractice(s,'en','en-present');
   await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);
   await p.reload();await p.locator('#scene').waitFor();await ctx.setOffline(true);
   await act('learn').click();
   const spell=async letters=>{for(const letter of letters)await p.locator('[data-act=piece]:enabled').filter({hasText:letter}).first().tap()};
   const line=p.locator('.work-line output');
   await spell('run');await act('check-answer').tap();await p.locator('.reaction.try').waitFor();
   await act('hint').tap();await close();await p.reload();await act('learn').tap();
   const restored=await line.innerText();
   assert.equal(restored,'run');
   await p.locator('.reaction.try').waitFor();
   assert.equal((await read()).wallet.en,8);
   await spell('s');await act('check-answer').press('Enter');
   await p.locator('.reaction.good').waitFor();assert.equal((await read()).wallet.en,16);
   await close();await p.reload();assert.equal((await read()).wallet.en,16);
   await ctx.setOffline(false);
  }
  // LT-015 / LT-002. The worked example must preserve the displayed story,
  // including after an offline reload. Never award for opening the solution.
  for(const index of [0,1,3,6])for(const level of ['standard','advanced']){
   const s=structuredClone(start);
   s.dynamic.index=index;
   assert.equal(startPractice(s,'math','m-add',true,level),'');
   const q=questionFrom(s);
   await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);
   await p.reload();await p.locator('#scene').waitFor();
   await ctx.setOffline(true);
   await act('learn').tap();
   const prompt=p.locator('dialog[open] .question h3');
   const original=await prompt.innerText();
   if(index===1||level==='advanced')assert.equal(original,q.prompt);
   else assert.ok(original.includes(['khung đèn','chậu cây','thẻ ngắm sao'][index/3]));
   await act('hint').click();await act('lesson-step').tap();
   const step=p.locator('[data-act=lesson-try]');
   await step.filter({hasText:'Trừ'}).tap();
   await step.filter({hasText:'Cộng'}).tap();
   await act('lesson-solution').press('Enter');
   await act('lesson-replace').waitFor();
   assert.equal(await prompt.innerText(),original);
   assert.equal(await p.evaluate(()=>document.activeElement.id),'panel-title');
   assert.ok((await p.locator('dialog[open]').innerText()).includes(q.explain));
   const worked=await read();
   assert.deepEqual(worked.wallet,s.wallet);
   assert.deepEqual(worked.counts,s.counts);
   assert.equal(worked.practiceLog['m-add'].outcome,'sample');
   await close();await p.reload();await act('learn').click();
   assert.equal(await prompt.innerText(),original);
   assert.deepEqual((await read()).practiceLog,worked.practiceLog);
   await act('lesson-replace').press('Enter');
   await act('check-answer').waitFor();
   assert.equal(await p.evaluate(()=>document.activeElement.id),'panel-title');
   const next=questionFrom(await read());
   assert.equal(next.skill,q.skill);
   assert.notEqual(next.id,q.id);
   assert.notEqual(await prompt.innerText(),original);
   await close();await ctx.setOffline(false);
  }
  console.log(width,'worked examples, focus and offline resume, 4 contexts × 2 levels');
  assert.deepEqual(errors,[]);console.log(width,'coverage, three retries, rewards, review and offline reload');
  await ctx.close();
 }
} finally{await browser.close();}
