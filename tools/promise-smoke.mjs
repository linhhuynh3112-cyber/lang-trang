// Serve the game on port 8000. BASELINE=1 for 0.5.0, optional SHOTS directory.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame,makeVillage} from '../dist/world.js';
import {STORAGE_KEY,encodeSave} from '../dist/store.js';
import {initialTrip} from '../dist/cart-journey.js';
const baseline=!!process.env.BASELINE;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--mute-audio']});
try{
 for(const width of [390,768]){
  const ctx=await browser.newContext({viewport:{width,height:width===390?844:1024},isMobile:true,hasTouch:true,reducedMotion:width===768?'reduce':'no-preference'});
  const errors=[];
  ctx.on('page',tab=>{
   tab.on('pageerror',e=>errors.push(e.message));
   tab.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  });
  const p=await ctx.newPage(),url='http://127.0.0.1:8000/';
  const save=newGame('earth','valley','human','female',82);
  save.era=3;save.worlds.moon=makeVillage('moon','coast',25);
  save.worlds.earth.cartTrip={...initialTrip(),stage:'arrived',steps:3,delivered:true};
  save.worlds.earth.shipments={1:{food:1}};
  const el=s=>p.locator(s),act=a=>el('[data-act="'+a+'"]:visible').first();
  const op=(verb,arg='',tab=p)=>tab.locator('[data-value$="|'+verb+'|'+arg+'"]').first();
  const move=async(verb,arg,how='tap')=>{
   const btn=op(verb,arg),v=await btn.getAttribute('data-value');
   if(how==='key')await btn.press('Enter');else await btn[how]();
   await el('[data-value="'+v+'"]').waitFor({state:'detached'});
  };
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
  const quit=async()=>{await p.keyboard.press('Escape');await el('dialog[open]').waitFor({state:'hidden'})};
  const open=async()=>{
   if(!await el('#goal [data-act=cart-open]').count())await act('quest').press('Enter');
   await act('cart-open').click();await el('[data-phase=meal]').waitFor();
  };
  const shot=async name=>{
   await p.waitForTimeout(550);
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+name+'.jpg',quality:91});
  };
  await p.goto(url);await el('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  await p.evaluate(([k,s])=>localStorage.setItem(k,s),[STORAGE_KEY,encodeSave(save)]);
  await ctx.setOffline(true);await p.reload();
  const first=width===390?'basket':'table',second=width===390?'table':'basket';
  await open();await move('dish',1);await shot('start');
  await move('promise',first,'key');await quit();await shot('map');await p.reload();await open();
  if(!baseline){
   assert.match(await el('.meal-promise').innerText(),first==='basket'?/Mầm đợi/:/Vừng đợi/);
   assert.match(await el('.supper').innerText(),first==='basket'?/Quai giỏ/:/thiếu chân/);
  }
  await shot('promise');await move('keep',first,'click');await shot('kept');
  const result=first==='basket'?/thuyền giấy/:/ăn cùng làng/;
  if(!baseline){
   const wrong=first==='basket'?'0':'1',correct=first==='basket'?'1':'0';
   for(const btn of await el('.supper button').all()){
    const box=await btn.boundingBox();assert.ok(box.width>=44&&box.height>=44);
   }
   await move('supper',wrong);
   await el('.supper-hint').waitFor();assert.ok(await el('.supper:focus').count());await shot('wrong');
   await quit();await p.reload();await open();
   assert.match(await el('.supper-hint').innerText(),first==='basket'?/buổi chiều/:/vẫn bận/);
   const tab=await ctx.newPage();await tab.goto(url);
   await tab.locator('#goal [data-act=cart-open]').tap();await op('supper',correct,tab).press('Enter');
   await tab.locator('.supper').filter({hasText:result}).waitFor();
   await tab.close();await p.bringToFront();
   await el('.supper').filter({hasText:result}).waitFor();await shot('shared');
   if(width===390){
    const prev=await read();
    await el('.meal-skip').tap();await el('[data-phase=roll]').waitFor();
    await el('.meal-skip').click();await el('[data-phase=meal]').waitFor();
    assert.deepEqual(await read(),prev);
   }
   await quit();
   for(const world of ['moon','earth']){
    await act('world').tap();
    await el('[data-act=switch-world][data-value='+world+']').tap();
    await p.waitForFunction(([k,id])=>JSON.parse(localStorage.getItem(k)).active===id,[STORAGE_KEY,world]);
    if(world==='moon'){
     await act('quest').tap();assert.equal(await el('.supper-log').count(),0);await quit();
    }
   }
   await open();assert.match(await el('.supper').innerText(),result);
  }
  await quit();await act('quest').tap();await shot('book');
  if(!baseline)assert.match(await el('.supper-log').innerText(),result);
  console.log('book',await el('.shift-status').allTextContents());
  await act('cart-open').click();
  await move('promise',second);await move('keep',second,'key');
  await quit();await p.reload();await open();await shot('both');
  if(!baseline){
   assert.match(await el('.supper').innerText(),result);
   assert.equal(await op('supper',0).count(),0);
   await quit();await act('quest').tap();await el('.supper-log').scrollIntoViewIfNeeded();await shot('end');
   console.log(await el('.supper-log').innerText());
   await quit();await act('village').tap();await act('villagers').tap();
   console.log('Neighbours',await el('.folk-person strong').allTextContents());
   const friend=el('.folk-person').filter({hasText:first==='basket'?/^Mầm/:/^Vừng/}).first();
   await friend.tap();
   assert.match(await el('.folk-intro').innerText(),first==='basket'?/thuyền/:/Mực đã ăn/);
   await shot('friend');
  }
  const s=await read();
  assert.deepEqual(s.worlds.earth.cartTrip.keepsakes,[first,second]);
  assert.deepEqual(s.wallet,save.wallet);assert.deepEqual(s.supplies,save.supplies);
  assert.deepEqual(s.worlds.earth.shipments,save.worlds.earth.shipments);
  assert.deepEqual(errors,[]);console.log(width,'OK',first,second,s.wallet);await ctx.close();
 }
 // Repeat the previous button positions after the message changes.
 if(!baseline)for(const first of ['basket','table']){
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
  const p=await ctx.newPage();
  const s=newGame('earth','valley','human','female',83);
  s.worlds.earth.cartTrip={...initialTrip(),stage:'arrived',steps:3,delivered:true,dish:1,keepsakes:[first]};
  await p.goto('http://127.0.0.1:8000/');
  await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  await p.evaluate(([k,v])=>{localStorage.setItem(k,v);localStorage.setItem('lang-map-mode','eco')},[STORAGE_KEY,encodeSave(s)]);
  await ctx.setOffline(true);await p.reload();await p.locator('#goal [data-act=cart-open]').tap();
  await p.locator('.meal-view canvas[data-renderer=canvas]').waitFor();
  const pos=first==='basket'?1:0;
  const options=p.locator('[data-value*="|supper|"]');
  await options.nth(pos).tap();await p.locator('.supper-hint').waitFor();
  await options.nth(1-pos).press('Enter');
  await p.locator('.supper').filter({hasText:'Mực đã có phần cơm'}).waitFor();
  assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).wallet,STORAGE_KEY),s.wallet);
  console.log('83',first,'changed target OK');await ctx.close();
 }
}finally{await browser.close()}
