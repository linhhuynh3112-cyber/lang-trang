// Serve dist on port 8000. CHROMIUM=/path/to/chromium node tools/mam-visit.mjs
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';
import {encodeSave,STORAGE_KEY} from '../dist/store.js';

const browser=await chromium.launch({executablePath:process.env.CHROMIUM,
 args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
 const tab=await ctx.newPage(),page=await ctx.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const url='http://127.0.0.1:8000/';
 await page.goto(url);
 await page.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
 const save=encodeSave(newGame('earth','valley','human','female',82));
 await page.evaluate(([k,s])=>localStorage.setItem(k,s),[STORAGE_KEY,save]);
 // Observe the real render loop without setting poses or altering simulation time.
 await page.addInitScript(()=>{
  window.phases=[];
  import('./scene.js').then(({Scene})=>{
   const draw=Scene.prototype.draw;
   Scene.prototype.draw=function(t){
    draw.call(this,t);
    const actor=this.peopleOnScreen?.find(a=>a.p.mam);
    if(actor){
     const phase=actor.p.mam.phase;
     if(phase!==window.phases.at(-1))window.phases.push(phase);
     window.mamTap=[actor.x,actor.y-this.unit()*.36];
    }
   };
  });
 });
 await ctx.setOffline(true);
 await page.reload();
 const wait=phase=>page.waitForFunction(name=>window.phases.includes(name),phase);
 const unchanged=async()=>assert.equal(await page.evaluate(k=>localStorage.getItem(k),STORAGE_KEY),save);
 await wait('drop');
 await tab.bringToFront();await tab.goto(url);await tab.waitForSelector('#scene');
 await page.bringToFront();
 await page.locator('#goal [data-act=cart-open]').press('Enter');
 await page.locator('[data-act=mam-start]').press('Enter');
 await page.waitForSelector('.cart-panel');
 await page.keyboard.press('Escape');
 await wait('reply');await unchanged();
 await page.waitForFunction(()=>window.phases.at(-1)==='wait');
 console.log('First visit',await page.evaluate(()=>window.phases));
 await page.reload();await wait('wait');
 assert.deepEqual(await page.evaluate(()=>window.phases),['wait']);
 await page.touchscreen.tap(...await page.evaluate(()=>window.mamTap));
 await page.locator('[data-act=mam-start]').tap();
 await page.waitForSelector('.cart-panel');
 await page.keyboard.press('Escape');await unchanged();
 assert.deepEqual(errors,[]);
 console.log('Offline reload, tap and close passed, save unchanged.');
}finally{await browser.close();}
