// Serve dist on :8000. Set CHROMIUM, optionally SHOTS. Use a private offline village.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY} from '../dist/store.js';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
try {
 for(const [width,height] of [[390,844],[768,1024]]){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,deviceScaleFactor:1,reducedMotion:width===768?'reduce':'no-preference'});
 p.setDefaultTimeout(90000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const act=n=>p.locator('[data-act="'+n+'"]').first(), shot=n=>process.env.SHOTS&&p.screenshot({path:process.env.SHOTS+'/'+width+'-'+n+'.jpg',quality:91});
 await p.goto('http://127.0.0.1:8000/');
 await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
 const save=encodeSave(newGame('earth','valley','human','female',82));
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,save]);
 await p.addInitScript(()=>{
  Date.now=()=>1797105600000;
  import('./scene.js').then(({Scene})=>{
   const draw=Scene.prototype.draw;
   Scene.prototype.draw=function(t){
    if(this.canvas.id==='scene'&&window.testMap!==this){
     window.testMap=this;Object.assign(this,{skyPreset:'sun',cx:-1.04,cy:-2.02,yaw:0,zoom:1.06,nextEvent:Infinity});
    }
    draw.call(this,t);
   };
  });
 });
 await p.context().setOffline(true);await p.reload();
 await p.waitForFunction(()=>window.testMap?.peopleOnScreen?.some(a=>a.p.mam?.phase==='wait'));
 await p.evaluate(()=>Object.assign(window.testMap,{cx:-1.04,cy:-2.02,yaw:0,zoom:1.06,nextEvent:Infinity}));
 await p.waitForTimeout(900);
 // Project the centre of the orange root in the 106% fixture, independently
 // of the hit test. These are local mesh coordinates from world-actors.
 const carrot=await p.evaluate(()=>{
  const a=testMap.peopleOnScreen.find(a=>a.p.mam),r=a.p.mam.carrot;
  const theta=Math.atan2(-a.p.dx,a.p.dy),c=Math.cos(theta),d=Math.sin(theta);
  const x=r.x+.104,y=r.y-.063,u=testMap.unit()*1.24;
  const dx=c*x-d*y,dy=d*x+c*y;
  return [a.x+(dx-dy)*u*.5,a.y+(dx+dy)*u*.25-(r.z-.05)*u*Math.sqrt(.375)];
 });
 const mam=await p.evaluate(()=>{let a=testMap.peopleOnScreen.find(a=>a.p.mam);return [a.x,a.y-testMap.unit()*.36]});
 await shot('home');
 const invite=async()=>p.evaluate(async()=>{
  const {skits}=await import('./square-comedy.js');
  const now=testMap.eventTime/1000;
  testMap.event={id:'kite',start:now,end:now+90,seed:1,joined:false,skit:true,words:skits.kite.words};
  testMap.eventChanged(testMap.event);
 });
 const visit=async xy=>{
  await p.touchscreen.tap(...xy);
  await p.waitForSelector('.with-mam');
  await act('mam-back').tap();
  await p.waitForFunction(()=>!testMap.mamFocus&&testMap.peopleOnScreen?.some(a=>a.p.mam?.phase==='wait'));
  await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true)))));
 };
 await visit(carrot);await visit(mam);
 await invite();await shot('invite');
 console.log(width,'Mầm',mam,'carrot',carrot,'invite',await act('join-event').boundingBox());
 for(const xy of [mam,carrot]){
  assert(await p.evaluate(([x,y])=>document.elementFromPoint(x,y).id==='scene',xy));
  await visit(xy);assert.equal(await p.evaluate(()=>testMap.event.joined),false);
 }
 await act('join-event').click();assert(await p.evaluate(()=>testMap.event.joined));
 assert.equal(await act('join-event').count(),0);
 const compass=p.locator('.map-compass');
 await compass.press('Enter');await shot('compass');
 for(let i=0;i<4;i++)await act('turn-world').tap();
 await act('zoom-in').click();await act('zoom-out').press('Enter');
 await act('zoom-out').press('Escape');assert(await compass.evaluate(b=>b===document.activeElement));
 await p.setViewportSize({width:height,height:width});
 await p.locator('.map-scale').waitFor({state:'visible'});await shot('landscape');
 await p.setViewportSize({width,height});
 await p.locator('#goal [data-act=cart-open]').press('Enter');await act('mam-start').tap();
 if(await p.locator('[data-value$="|start|"]').count())await p.locator('[data-value$="|start|"]').first().tap();
 await p.locator('.yard').waitFor();
 const put=async(i,side)=>{await p.locator('[data-cart-basket="'+i+'"]').tap();await p.locator('[data-cart-side="'+side+'"]').click()};
 await put(0,-1);await put(1,1);await put(2,1);
 await p.locator('[data-op=depart]').tap();
 await p.locator('.yard-status').filter({hasText:'Dây buộc'}).waitFor();
 console.log('wrong',await p.locator('.yard-status').innerText());
 await p.keyboard.press('Escape');await p.reload();
 await p.locator('#goal [data-act=cart-open]').press('Enter');
 await put(1,-1);
 await p.waitForFunction(()=>document.querySelector(".cart-scene")?.getAttribute("aria-label").includes("Xe đã cân"));
 console.log('fixed',await p.locator('.cart-scene').getAttribute('aria-label'));
 await p.locator('[data-op=depart]').press('Enter');await p.locator('[data-value$="|push|along"]').waitFor();
 const state=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
 console.log(state.wallet,state.worlds.earth.cartTrip.stage,errors);
 assert.equal(state.worlds.earth.cartTrip.stage,"road");
 assert.deepEqual(state.supplies,JSON.parse(save).supplies);
 assert.deepEqual(state.wallet,JSON.parse(save).wallet);assert.deepEqual(errors,[]);
 await p.close();
 }
}finally{await browser.close()}
