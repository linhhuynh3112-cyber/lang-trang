// Serve dist on :8000. Set CHROMIUM and optionally SHOTS. Never use a player profile.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame,makeVillage} from '../dist/world.js';
import {encodeSave,STORAGE_KEY} from '../dist/store.js';
import {cartMove,trip} from '../dist/cart-journey.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,
 args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
try{
 for(const [route,steps,width,full] of [['bridge',[2,3],390,false],['bank',[1,2,3],768,false],
  ['along',[3],390,false],['store',[3],768,true]]){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:1024},isMobile:true,hasTouch:true,
   deviceScaleFactor:1,reducedMotion:route==='bank'?'reduce':'no-preference'});
  ctx.setDefaultTimeout(45000);
  const errors=[];
  ctx.on('page',tab=>{
   tab.on('pageerror',e=>errors.push(e.message));
   tab.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  });
  const p=await ctx.newPage(),url='http://127.0.0.1:8000/';
  const get=sel=>p.locator(sel),op=(verb,arg='')=>get('[data-value$="|'+verb+'|'+arg+'"]');
  const raw=()=>p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY);
  const read=async()=>JSON.parse(await raw());
  const wait=async n=>p.waitForFunction(([k,n])=>JSON.parse(localStorage.getItem(k)).worlds.earth.cartTrip.steps===n,[STORAGE_KEY,n]);
  const shot=async name=>{
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+route+'-'+name+'.jpg',quality:89});
  };
  const open=async page=>{
   if(!await page.locator('#goal [data-act=cart-open]').count())await page.locator('[data-act=quest]').first().press('Enter');
   await page.locator('[data-act=cart-open]:visible').first().press('Enter');
   await page.locator('.cart-scene').waitFor();
  };
  const reload=async()=>{
   const before=await raw();await p.reload();await get('#scene').waitFor();assert.equal(await raw(),before);await open(p);
  };
  const state=newGame('earth','valley','human','female',82);
  if(full){
   state.era=3;state.worlds.moon=makeVillage('moon','coast',25);
   state.supplies={food:2,craft:1,books:1};
  }
  // Restore a pre-existing balanced cart. UI drives every road and meal choice.
  const move=(v,a='')=>assert.equal(cartMove(state,'earth',trip(state).rev,v,a),'');
  move('start');for(const slot of ['0,-1','1,-1','2,1'])move('place',slot);
  await p.goto(url);await get('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  await p.evaluate(([k,v,r])=>{
   localStorage.setItem(k,v);
   localStorage.setItem('lang-audio-feedback','true');
   localStorage.setItem('lang-audio-muted',String(r==='bank'));
   if(r==='store')localStorage.setItem('lang-map-mode','eco');
  },[STORAGE_KEY,encodeSave(state),route]);
  await ctx.setOffline(true);await reload();await op('depart').tap();
  const scene=get('.meal-view'),skip=get('.meal-skip');
  await scene.waitFor();
  if(route==='bank'){
   await op('path','1').click();
   await get('[data-value$="|path|1"][aria-pressed=true]').waitFor();
   assert.match(await get('.cart-controls h3').innerText(),/Men bờ/);
  }
  if(full)assert.equal(await get('.meal-view canvas').getAttribute('data-renderer'),'canvas');
  const stock=async()=>{
   const s=await read();
   assert.deepEqual(s.wallet,state.wallet);
   return [s.worlds.earth.shipments?.[1]?.food||0,s.supplies?.food||0];
  };
  const before=await stock(),after=full?[0,3]:[1,0];
  let tab;
  if(route==='along'){
   tab=await ctx.newPage();await tab.goto(url);await open(tab);await p.bringToFront();
  }
  for(const n of steps){
   const btn=op('push',steps.length===1?'along':'');
   if(tab)await btn.evaluate(b=>{b.click();b.click();});
   else await btn.press('Enter');
   await wait(n);
   assert.deepEqual(await stock(),n===3?after:before);
   console.log(route,n,...await stock());
   if(n<3){
    await get('[data-phase=stop]').waitFor();await shot('step'+n);
    if(n===steps[0])await reload();
   }
  }
  if(route==='bridge'){
   await get('[data-phase=carry]').waitFor();await shot('carry');
   await reload();assert.deepEqual(await stock(),after);
   assert.match(await get('#goal').innerText(),/Đặt tên món/);
   await get('[data-phase=meal]').waitFor();await skip.click();
   await get('[data-phase=meet]').waitFor();await shot('meet');
   await get('[data-phase=serve]').waitFor();await shot('serve');
   await get('[data-phase=meal]').waitFor();await shot('meal');
  }else if(route==='bank'){
   assert(await skip.isHidden());assert.equal(await scene.getAttribute('data-phase'),'meal');
  }else{
   await skip.tap();await get('[data-phase=meal]').waitFor();
  }
  if(tab){
   await tab.bringToFront();await tab.locator('.meal-view[data-phase=meal]').waitFor();
   assert.equal(await tab.locator('[data-value$="|push|along"]').count(),0);
   await tab.close();await p.bringToFront();
  }
  assert.deepEqual(await stock(),after);
  const k=width===390?'basket':'table';
  await op('dish','1').tap();
  await get('[data-value$="|dish|1"][aria-pressed=true]').waitFor();
  await op('promise',k).tap();
  await op('keep',k).waitFor();await shot('before');
  await reload();await op('keep',k).waitFor();await shot('after');
  assert.match(await get('.meal-promise').innerText(),/Súp nắng/);
  await op('replay').click();await op('guess','1').tap();await get('[data-cart-basket="0"]').tap();
  await get('[data-cart-side="1"]').tap();
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).worlds.earth.cartTrip.slots[0]===1,STORAGE_KEY);
  await reload();await op('keep',k).press('Enter');
  await op('keep',k).waitFor({state:'detached'});
  const t=trip(await read());assert.deepEqual(t.keepsakes,[k]);assert.deepEqual(t.slots,[1,0,0]);
  assert.equal(t.dish,1);assert.equal(t.promise,'');assert.deepEqual(await stock(),after);
  if(full){
   await p.keyboard.press('Escape');
   for(const world of ['moon','earth']){
    await get('[data-act=world]').first().tap();
    await get('[data-act=switch-world][data-value='+world+']').tap();
    await p.waitForFunction(([k,id])=>JSON.parse(localStorage.getItem(k)).active===id,[STORAGE_KEY,world]);
   }
   assert.deepEqual(trip(await read()),t);assert.deepEqual(await stock(),after);
  }
  assert.deepEqual(errors,[]);console.log(route,'OK',k);await ctx.close();
 }
}finally{await browser.close();}
