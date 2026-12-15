// Start with a separate test profile already assigned the first reading task.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY,startPractice,questionFrom} from '../dist/store.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-webgl','--mute-audio']});
const baseline=!!process.env.BASELINE;
try{
 for(const level of ['standard','advanced'])for(const [width,height] of [[390,844],[768,1024]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1,timezoneId:'Asia/Ho_Chi_Minh'});
  ctx.setDefaultTimeout(10000);
  const p=await ctx.newPage(),act=a=>p.locator('[data-act="'+a+'"]:visible').first();
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const close=async()=>{await p.keyboard.press('Escape');await p.waitForSelector('dialog[open]',{state:'hidden'})};
  const shot=async name=>{
   await p.locator('.question h3').evaluate(el=>el.closest('.question').scrollIntoView({block:'start'}));
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+level+'-'+name+'.jpg',quality:78});
  };
  const s=newGame('earth','valley','human','female',7),skill='vi-reading';
  s.era=1;startPractice(s,'vi',skill,true,level);
  if(baseline)delete s.pending.readingVersion;
  await p.clock.setFixedTime(new Date('2026-12-15T10:00:00+07:00'));
  await p.goto(process.env.URL||'http://127.0.0.1:8000/');
  await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(s)]);
  await ctx.setOffline(true);await p.reload();await act('learn').tap();
  // Seed 7. Decide from the text on screen, independently of the answer key.
  async function readClues(){
   const text=await p.locator('.question blockquote').innerText();
   const prompt=await p.locator('.question h3').innerText();
   if(level==='standard'){
    assert.match(prompt,/đến đâu/);
    if(text.includes('đến nhà văn hóa'))return 'nhà văn hóa';
    if(text.includes('đến sân trường'))return 'sân trường';
   }else{
    if(text.includes('không thấm nước'))return 'Bạn muốn bảo vệ tranh khi thời tiết thay đổi.';
    if(text.includes('kí tên'))return 'Để khách biết ai đã vẽ tranh.';
    if(text.includes('giọt nước'))return 'Để tranh không bị ướt.';
   }
   assert.fail(text);
  }
  const first=questionFrom(await read());
  assert.equal(await readClues(),first.answer);
  console.log(width,level,first.passage,first.answer,s.wallet.vi);
  await shot('first');
  async function submit(choice,correct){
   const choices=await p.locator('.answer strong').allTextContents();
   const i=choices.indexOf(choice);
   assert.ok(i>=0,JSON.stringify(choices));
   await p.locator('.answer').nth(i).tap();await act('check-answer').press('Enter');
   await p.waitForSelector(correct?'.reaction.good':'.reaction.try');
   console.log(i,choice,correct,(await read()).wallet.vi);
  }
  const wrong=first.options.find(v=>v!==first.answer);
  await submit(wrong,false);
  assert.deepEqual((await read()).wallet,s.wallet);
  await act('hint').click();
  await close();await p.reload();await act('learn').tap();
  assert.deepEqual(questionFrom(await read()),first);
  if(!baseline)assert.equal(await p.locator('.answer[aria-invalid=true] strong').innerText(),wrong);
  await shot('retry');
  const word=p.locator('[data-act=mark-word]').last();
  await word.tap();assert.equal(await word.getAttribute('aria-pressed'),'true');
  await word.press('Enter');assert.equal(await word.getAttribute('aria-pressed'),'false');
  if(!baseline&&level==='advanced'){
   await act('lesson-step').tap();
   const step=p.locator('[data-act=lesson-try]');
   await step.filter({hasText:'Tên của người kể'}).tap();
   await step.filter({hasText:'Việc đó giúp ích gì'}).press('Enter');
   await act('lesson-solution').waitFor();
   assert.deepEqual((await read()).wallet,s.wallet);
  }
  await submit(first.answer,true);const paid=await read();assert.ok(paid.wallet.vi>s.wallet.vi);
  await close();await p.clock.setFixedTime(new Date(paid.reviews[skill].due+1000));await p.reload();
  await act('learn').tap();await p.locator('.review-row').filter({hasText:'Ôn ngay'}).press('Enter');
  await p.waitForSelector('.question h3');
  const next=questionFrom(await read());assert.equal(next.skill,skill);
  assert.equal(await readClues(),next.answer);
  console.log(next.passage,next.answer);
  assert.notEqual(next.passage,first.passage);
  await shot('review');
  if(level==='advanced'){
   assert.equal(first.answer===next.answer,baseline);
   if(!baseline){
    const oldSlot=first.options.indexOf(first.answer),sameSlot=next.options[oldSlot];
    if(sameSlot!==next.answer&&sameSlot!==first.answer)await submit(sameSlot,false);
    await submit(first.answer,false);
    assert.deepEqual((await read()).wallet,paid.wallet);
   }
  }
  await submit(next.answer,true);await close();await p.reload();
  assert.equal((await read()).counts.vi,2);
  await act('settings').tap();await act('parent').tap();await p.locator('.family-journal summary').press('Enter');
  const journal=await p.locator('.family-journal li').allTextContents();
  assert.equal(journal.length,2);
  for(const q of [first,next])assert.ok(journal.some(row=>row.includes(q.passage)));
  await ctx.close();
 }
}finally{await browser.close()}
