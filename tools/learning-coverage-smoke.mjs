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
  const url='http://127.0.0.1:8000/', start=newGame('earth','valley','human','female',82);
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
  assert.deepEqual(errors,[]);console.log(width,'coverage, three retries, rewards, review and offline reload');
  await ctx.close();
 }
} finally{await browser.close();}
