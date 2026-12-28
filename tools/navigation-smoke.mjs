// Optional browser test. Serve dist on port 8000, install playwright-core locally,
// then run CHROMIUM=/path/to/chromium node tools/navigation-smoke.mjs
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,questionFrom,STORAGE_KEY} from '../dist/store.js';
import {plan} from '../dist/field.js';

const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']});
const url='http://127.0.0.1:8000/';
try{
 for(const [width,height] of [[390,844],[768,1024]]){
  const context=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true,
   reducedMotion:width===768?'reduce':'no-preference'});
  const errors=[];
  context.on('page',page=>{
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  });
  const p=await context.newPage();
  p.setDefaultTimeout(6000);
  const key=k=>p.keyboard.press(k);
  const tap=selector=>p.locator(selector).first().tap();
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const focused=selector=>p.evaluate(s=>document.activeElement.matches(s),selector);
  const tabTo=async selector=>{
   for(let i=0;i<24;i++){
    if(await focused(selector))return;
    await key('Tab');
   }
   throw Error('Unreachable by Tab: '+selector);
  };
  // Simulate a panned visual viewport while keeping the layout viewport intact.
  const keyboard=async open=>p.evaluate(open=>{
   const v=window.visualViewport;
   if(open){
    Object.defineProperty(v,'height',{configurable:true,value:390});
    Object.defineProperty(v,'offsetTop',{configurable:true,value:52});
   }else{delete v.height;delete v.offsetTop;}
   v.dispatchEvent(new Event('resize'));
   v.dispatchEvent(new Event('scroll'));
  },open);
  const visible=async selector=>{
   const box=await p.locator(selector).first().boundingBox();
   assert(box&&box.y>=52&&box.y+box.height<=442&&box.x>=0&&box.x+box.width<=width,selector+' '+JSON.stringify(box));
  };
  await p.goto(url);
  if(width===390){
   await tap('[data-act=step][data-value="1"]');await tap('[data-act=step][data-value="2"]');await p.evaluate(()=>localStorage.setItem('lang-mo-het-tro-v1','1'));await tap('[data-act=start]');await p.locator('[data-tale=skip]').click();await p.waitForTimeout(400);
  }else{
   const old=newGame('earth','valley','human','female',82);
   delete old.history;
   await p.evaluate(([key,raw])=>localStorage.setItem(key,raw),[STORAGE_KEY,encodeSave(old)]);
   await p.reload();
  }
  await p.waitForSelector('#scene');
  assert(await focused('#scene'));
  const compass=p.locator('.map-compass');
  assert.equal(await compass.getAttribute('aria-expanded'),'false');
  await compass.tap();
  assert(await p.locator('[data-act=zoom-in]').isVisible());
  const small=await p.locator('.dock-button,.map-actions button,.hud button').evaluateAll(buttons=>buttons.filter(b=>{
   const r=b.getBoundingClientRect();
   return r.width<44||r.height<44||r.left<0||r.right>innerWidth||r.bottom>innerHeight;
  }).map(b=>b.dataset.act));
  assert.deepEqual(small,[]);
  await p.locator('[data-act=zoom-in]').press('Escape');
  assert(await focused('.map-compass'));
  assert(await p.locator('[data-act=zoom-in]').isHidden());
  await compass.click();
  await tap('[data-act=overview]');
  await p.locator('.map-scale').filter({hasText:'52%'}).waitFor();
  await tap('[data-act=overview]');
  await tap('[data-act=centre]');
  const full=p.locator('.map-actions [data-act=fullscreen]');
  for(const value of ['true','false']){
   if(!await full.isVisible())await compass.tap();
   await full.tap();
   await p.waitForFunction(v=>document.querySelector('.map-actions [data-act=fullscreen]').getAttribute('aria-pressed')===v,value);
  }
  await p.locator('#scene').focus();
  await key('Tab');
  assert(await focused('.dock [data-act=village]'));
  await key('End');assert(await focused('.dock [data-act=world]'));
  await key('Home');assert(await focused('.dock [data-act=village]'));
  await key('End');await key('ArrowRight');await key('Enter');
  await tabTo('.village-spot[data-act=coordinates]');await key('Enter');
  await tabTo('#coord-x');await keyboard(true);
  await visible('#coord-x');await visible('[data-act=coordinate-confirm]');
  await p.locator('#coord-x').fill('1');await key('Enter');
  assert(await focused('#coord-y'));
  await p.locator('#coord-y').fill('99');await key('Enter');
  await p.waitForSelector('.panel-toast.error');
  await p.locator('#coord-y').fill('1');await tap('[data-act=change-sign][data-value=y]');
  await tap('[data-act=coordinate-confirm]');await keyboard(false);
  await p.waitForSelector('[data-act=room]');
  await p.locator('[data-act=cancel-build]').click();

  await key('Tab');await key('ArrowRight');await key('ArrowRight');await key('Enter');
  await tabTo('[data-act=study-subject][data-value=math]');await key('Enter');
  await p.waitForSelector('#lesson-number');
  const initial=await read(),q=questionFrom(initial);
  await tabTo('#lesson-number');await keyboard(true);
  await visible('#lesson-number');await visible('[data-act=check-answer]');
  await p.keyboard.type('1a');
  assert(await p.locator('[data-act=check-answer]').isDisabled());
  await p.locator('#lesson-number').fill('0');await key('Enter');
  await p.waitForSelector('.reaction.try');await keyboard(false);
  await key('Escape');
  await p.waitForSelector('.dock-button.pending');
  assert(await focused('.dock-button.pending'));
  const resume=p.getByRole('button',{name:'Học tiếp · Toán',exact:true});
  assert.equal(await resume.innerText(),'Học tiếp');
  console.log(width,q.skill,q.prompt,q.answer);
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-resume.jpg'});
  await p.reload();await tap('.dock [data-act=learn]');
  assert.equal(questionFrom(await read()).id,q.id);
  const second=await context.newPage();
  await second.goto(url);
  await second.locator('.dock [data-act=learn]').tap();
  await second.locator('#lesson-number').fill(q.answer);
  await tap('#lesson-number');await keyboard(true);
  await p.keyboard.type(q.answer);
  assert.equal(await p.locator('.lantern-wire').textContent(),q.answer);
  await visible('#lesson-number');await visible('[data-act=check-answer]');
  if(width===390)await tap('[data-act=check-answer]');
  else await key('Enter');
  await keyboard(false);
  await p.waitForSelector('.reaction.good');
  await second.waitForSelector('#lesson-number',{state:'detached'});
  // The first right answer also finishes the first task of a new story, worth 3.
  {const now=await read();assert.equal(now.wallet.math,initial.wallet.math+(now.story.old?12:15));}
  await second.close();
  await tap('.learn-actions [data-act=close]');
  await tap('.dock [data-act=quest]');await tap('dialog [data-act=field-go][data-value=garden]');
  const water=plan(await read());
  await p.locator('#valve-0').fill(String(water.a));await keyboard(true);await key('Enter');
  assert(await focused('#valve-1'));
  await p.locator('#valve-1').fill(String(water.b));
  await visible('#valve-1');await key('Enter');await keyboard(false);
  await p.waitForSelector('[data-value^="seed-proof:"]');
  const final=await read();
  assert.equal(final.fieldwork.garden,1);
  assert.equal(final.counts.math,2);
  await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
  await context.setOffline(true);
  await p.reload();await tap('.dock [data-act=village]');await tap('.village-spot[data-act=commons]');
  await tap('.panel-heading [data-act=village]');
  await p.waitForSelector('.village-spot');await key('Escape');
  assert.deepEqual(await read(),final);
  assert.deepEqual(errors,[]);
  console.log(width+' × '+height+' OK',final.wallet);
  await context.close();
 }
}finally{await browser.close();}
