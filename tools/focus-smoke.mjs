// Serve dist on :8000. Set CHROMIUM, optional SHOTS directory and BASELINE=1.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY} from '../dist/store.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
const baseline=process.env.BASELINE==='1';
try{
 for(const [width,height] of [[390,844],[768,1024]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1,reducedMotion:width===768?'reduce':'no-preference'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(90000);
  const act=name=>p.locator('[data-act="'+name+'"]').first();
  const goal=p.locator('#goal [data-act=cart-open]');
  const key=k=>p.keyboard.press(k);
  const paint=()=>p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true)))));
  const shot=async name=>{
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+name+'.jpg',quality:87});
  };
  await p.goto('http://127.0.0.1:8000/');
  await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
  const save=encodeSave(newGame('earth','valley','human','female',82));
  await p.evaluate(([k,s])=>localStorage.setItem(k,s),[STORAGE_KEY,save]);
  // Observe the active scene. Freeze the sample day and set identical camera fixtures.
  await p.addInitScript(()=>{
   Date.now=()=>1797105600000;
   import('./scene.js').then(({Scene})=>{
    const draw=Scene.prototype.draw;
    Scene.prototype.draw=function(t){
     if(this.canvas.id==='scene'){window.mapScene=this;this.skyPreset='sun';}
     draw.call(this,t);window.drawn=true;
    };
   });
  });
  await p.context().setOffline(true);await p.reload();
  await p.waitForFunction(()=>window.mapScene?.peopleOnScreen.some(a=>a.p.mam?.phase==='wait'));
  const camera=()=>p.evaluate(()=>{const {cx,cy,yaw,zoom,selected,visit,residentId}=window.mapScene;return [cx,cy,yaw,zoom,selected?.x,selected?.y,visit?.walker.id,residentId];});
  const setup=async(zoom,yaw=0,x=-1.04,y=-2.02)=>{
   await p.evaluate(([zoom,yaw,cx,cy])=>{window.drawn=false;Object.assign(window.mapScene,{zoom,yaw,cx,cy});},[zoom,yaw,x,y]);
   await p.waitForFunction(()=>window.drawn);await paint();
  };
  const tapMam=async(double=false)=>{
   const xy=await p.evaluate(()=>{
    const s=window.mapScene,a=s.peopleOnScreen.find(a=>a.p.mam);
    return [a.x,a.y-s.unit()*.36];
   });
   await p.touchscreen.tap(...xy);if(double)await p.touchscreen.tap(...xy);
  };
  await setup(2.7,Math.PI/2);await shot('turn');
  await setup(1.06);await shot('start');await tapMam();
  if(baseline){
   await p.waitForSelector('.cart-panel');await shot('panel');
   console.log(width,'map tap opens dialog',await camera());
   await key('Escape');await p.close();continue;
  }

  const settle=()=>p.waitForFunction(()=>window.mapScene.mamFocus?.start===null);
  await settle();await paint();await shot('focus');
  await act('mam-help').tap();await shot('tip');await act('mam-help').tap();
  const sizes=await p.locator('.mam-actions button').evaluateAll(bs=>bs.map(b=>{const r=b.getBoundingClientRect();return [r.x,r.y,r.width,r.height];}));
  console.log(width,'targets',sizes);assert(sizes.every(([x,y,w,h])=>w>=44&&h>=44&&x>=0&&y>=0&&x+w<=width&&y+h<=height));
  await act('mam-back').tap();await paint();await shot('return');
  assert.deepEqual((await camera()).slice(0,4),[-1.04,-2.02,0,1.06]);
  const selected=async sel=>p.evaluate(q=>document.activeElement?.matches(q),sel);
  const back=async()=>{await key('Escape');await p.waitForSelector('.with-mam',{state:'detached'});};
  const map=p.locator('#scene');
  for(const z of [.52,1.06,2.7])for(let j=0;j<3;j++){
   await setup(z,j*Math.PI/2,j===2?8:-1.04,j===2?-8:-2.02);
   const saved=await camera();
   await goal.press('Enter');await settle();
   assert(await selected('[data-act=mam-start]'));
   if(j===0){
    await key('Tab');assert(await selected('[data-act=mam-help]'));
    await key('Shift+Tab');await key('Enter');
    await p.waitForSelector('.cart-panel');
    const paused=await camera();
    await p.touchscreen.tap(12,12);
    if(await p.locator('dialog[open]').count())await key('Escape');
    await p.waitForSelector('.with-mam',{state:'detached'});
    assert.equal(paused[3],2.7);
   }else if(j===1){
    await act('turn-world').tap();
    await map.press('e');await map.press('ArrowLeft');
    await back();
   }else await act('mam-back').click();
   assert.deepEqual(await camera(),saved);
   assert(await selected('#goal [data-act=cart-open]'));
   console.log(width,'restored',JSON.stringify(saved.slice(0,4)));
  }
  await setup(1.06);
  await shot('preDouble');
  await tapMam(true);
  await settle();assert.equal(await p.locator('dialog[open]').count(),0);
  const beforeDrag=await camera();
  await p.mouse.move(140,350);await p.mouse.down();await p.mouse.move(212,350,{steps:4});await p.mouse.up();
  const dragged=await camera();assert.notEqual(dragged[0],beforeDrag[0]);
  await paint();assert.deepEqual(await camera(),dragged);
  const session=await p.context().newCDPSession(p);
  const send=(type,d)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:d?[-1,1].map((sign,id)=>({id,x:width/2+d*sign,y:height/2})):[]});
  await send('touchStart',82);await send('touchMove',60);await send('touchMove',40);await send('touchEnd');
  assert((await camera())[3]<dragged[3]);
  await p.setViewportSize({width:height,height:width});await paint();await shot('landscape');
  await act('mam-back').tap();assert.deepEqual((await camera()).slice(0,4),[-1.04,-2.02,0,1.06]);
  await p.setViewportSize({width,height});await paint();
  await goal.press('Enter');await back();await paint();
  assert.deepEqual((await camera()).slice(0,4),[-1.04,-2.02,0,1.06]);
  // Move Mầm to the inside edge of the toolbar, still clear of its buttons.
  const adjust=await p.evaluate(()=>{
   const s=window.mapScene,a=s.peopleOnScreen.find(a=>a.p.mam);
   const edge=document.querySelector('.map-actions').getBoundingClientRect().left-12;
   const d=(edge-a.x)/s.unit();return [s.cx-d,s.cy+d];
  });
  await setup(1.06,0,...adjust);await tapMam();await settle();await back();
  assert.deepEqual((await camera()).slice(0,2),adjust);
  await act('village').tap();await act('villagers').tap();await act('talk-resident').tap();
  await act('resident-follow').tap();await p.waitForSelector('.route-watch');
  const walker=(await camera())[6];assert.notEqual(walker,undefined);
  await goal.press('Enter');await settle();await back();
  assert.equal((await camera())[6],walker);await act('visit-stop').tap();
  await act('settings').tap();await p.locator('.map-performance > summary').click();
  await p.selectOption('#map-mode','eco');await key('Escape');
  await p.waitForSelector('#scene[data-renderer=canvas]');
  await goal.press('Enter');await settle();await paint();await shot('eco');await back();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),STORAGE_KEY),save);
  console.log(width,'drag, pinch, rotation, resize, edge, follow, offline, 2D passed');
  assert.deepEqual(errors,[]);await p.close();
 }
}finally{await browser.close();}
