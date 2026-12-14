// Serve dist on :8000. Set CHROMIUM and optionally SHOTS. All changes use
// private browser contexts, game controls and the current offline cache.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY} from '../dist/store.js';
const url='http://127.0.0.1:8000/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,
 args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
try{
 for(const [width,height,eco] of [[390,844,false],[768,1024,false],[390,844,true]]){
  const id=width+(eco?'-eco':'');
  const ctx=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,
   deviceScaleFactor:1,reducedMotion:width===768?'reduce':'no-preference'});
  ctx.setDefaultTimeout(60000);
  const errors=[];
  ctx.on('page',page=>{
   page.on('pageerror',e=>errors.push(e.message));
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  });
  const p=await ctx.newPage(),cdp=await ctx.newCDPSession(p);
  const raw=()=>p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY);
  const read=async()=>JSON.parse(await raw());
  const cart=async()=>(await read()).worlds.earth.cartTrip;
  const get=sel=>p.locator(sel),basket=i=>get('[data-cart-basket="'+i+'"]'),side=k=>get('[data-cart-side="'+k+'"]');
  const enter=el=>el.press('Enter'),key=k=>p.keyboard.press(k);
  const depart=get('[data-op=depart]');
  const image=get('.cart-scene');
  const shot=async name=>{
   await p.waitForTimeout(470);
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+id+'-'+name+'.jpg',quality:90});
  };
  const show=async page=>{
   await page.locator('#goal [data-act=cart-open]').press('Enter');
   if(await page.locator('.with-mam').count()){
    await page.locator('[data-act=mam-start]').tap();
    await page.locator('[data-value$="|start|"]').first().tap();
   }
   await page.locator('.yard').waitFor();
  };
  const check=async slots=>{
   await p.waitForFunction(([k,a])=>String(JSON.parse(localStorage.getItem(k)).worlds.earth.cartTrip.slots)===String(a),[STORAGE_KEY,slots]);
   assert.deepEqual((await cart()).slots,slots);
  };
  const center=async el=>{const b=await el.boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2};};
  const send=(type,...touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  async function drag(from,to,end){
   const a=await center(from);
   await send('touchStart',a);
   for(let i=1;i<=10;i++){
    await send('touchMove',{x:a.x+(to.x-a.x)*i/10,y:a.y+(to.y-a.y)*i/10});
    await p.waitForTimeout(40);
   }
   if(end==='second'){
    await send('touchStart',to,{x:6,y:8});await send('touchEnd');
   }else{
    if(end==='preview')await shot('preview');
    await send(end==='cancel'?'touchCancel':'touchEnd');
   }
   await p.waitForTimeout(160);
  }
  await p.goto(url);
  await get('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  const initial=newGame('earth','valley','human','female',82);
  await p.evaluate(([k,v,mode])=>{
   localStorage.setItem(k,v);localStorage.setItem('lang-map-mode',mode);
  },[STORAGE_KEY,encodeSave(initial),eco?'eco':'detail']);
  await ctx.setOffline(true);await p.reload();await show(p);
  assert.equal(await image.getAttribute('data-renderer'),eco?'canvas':'webgl');
  console.log(id,'initial',await image.getAttribute('aria-label'));
  await shot('empty');
  await depart.tap();await get('.yard-status').filter({hasText:'Còn giỏ'}).waitFor();
  const saved=await raw();
  await p.evaluate(()=>{
   window.mapTouches=0;
   document.querySelector('#scene').addEventListener('pointerdown',()=>window.mapTouches++);
  });
  await drag(basket(0),{x:4,y:4},'out');
  await drag(basket(0),await center(side(-1)),'cancel');
  await drag(basket(0),await center(side(-1)),'second');
  assert.equal(await raw(),saved);assert.equal(await p.evaluate(()=>window.mapTouches),0);
  await drag(basket(0),await center(side(-1)),'preview');await check([-1,0,0]);
  assert.equal((await cart()).rev,3);
  await basket(1).tap();await side(1).tap();await check([-1,1,0]);
  await depart.tap();await get('.yard-status').filter({hasText:'Còn giỏ'}).waitFor();
  assert.equal((await cart()).stage,'load');
  await enter(basket(2));await key('Tab');await key('Tab');await key('Enter');
  await check([-1,1,1]);
  assert(await side(1).evaluate(b=>document.activeElement===b));
  assert.match(await image.getAttribute('aria-label'),/Trái 1 kg, phải 5 kg. Phải/);
  await shot('right');console.log(id,'keyboard',await side(1).innerText());
  await depart.click();await get('.yard-status').filter({hasText:'Dây buộc'}).waitFor();
  const before=await raw();
  await key('Escape');await get('dialog[open]').waitFor({state:'detached'});
  await p.reload();await show(p);assert.equal(await raw(),before);
  console.log(id,'restored',JSON.stringify(await cart()));
  await enter(basket(1));await key('Tab');await key('Tab');await key('Enter');
  await check([-1,-1,1]);assert(await side(-1).evaluate(b=>document.activeElement===b));
  await shot('balanced');assert.match(await image.getAttribute('aria-label'),/Xe đã cân/);
  if(!eco){
   // The first tab has an old selection while the second moves a basket.
   const tab=await ctx.newPage();await tab.goto(url);await show(tab);
   await enter(basket(1));
   await tab.locator('[data-cart-basket="0"]').tap();await tab.locator('[data-cart-side="1"]').tap();
   await p.bringToFront();await check([1,-1,1]);
   await get('[data-cart-basket="1"][aria-pressed=false]').waitFor();
   const other=await raw();await side(1).tap();assert.equal(await raw(),other);
   await tab.close();console.log(id,'two tabs safe');
  }else{await basket(0).tap();await side(1).tap();}
  await get('.yard-turn').tap();await shot('angle');
  await basket(2).dragTo(side(-1));await check([1,-1,-1]);
  await shot('left');assert.match(await image.getAttribute('aria-label'),/Trái nặng/);
  await get('.yard-turn').tap();await shot('angle2');
  const r=await image.boundingBox();
  await drag(get('[data-label="1"]'),{x:r.x+r.width*.79,y:r.y+r.height*.39},'tray');
  await check([1,1,-1]);assert.equal((await cart()).stage,'load');
  await p.setViewportSize({width:height,height:width});await shot('landscape');
  await p.setViewportSize({width,height});await shot('return');
  const heights=await get('[data-label]').evaluateAll(tags=>tags.map(t=>t.getBoundingClientRect().top));
  assert(Math.max(...heights)-Math.min(...heights)<1,'level at oblique view');
  if(!eco){
   await image.evaluate(c=>c.getContext('webgl').getExtension('WEBGL_lose_context').loseContext());
   await get('.cart-scene[data-renderer=canvas]').waitFor();await shot('fallback');
  }
  const current=await read();
  assert.deepEqual(current.wallet,initial.wallet);assert.deepEqual(current.supplies,initial.supplies);
  assert.deepEqual(current.worlds.earth.shipments,initial.worlds.earth.shipments);
  const rev=(await cart()).rev;
  await depart.evaluate(b=>{b.click();b.click();});
  await get('[data-value$="|push|along"]').waitFor();
  assert.equal((await cart()).rev,rev+1);assert.equal((await cart()).stage,'road');
  await shot('road');
  assert.deepEqual(errors,[]);console.log(id,'road, no extra stock',rev+1);
  await ctx.close();
 }
}finally{await browser.close();}
