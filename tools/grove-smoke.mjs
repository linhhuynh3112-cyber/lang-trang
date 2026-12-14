// Node 22 + playwright-core. Serve dist on 8000, or set URL and BASELINE=1 for 0.6.0.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {STORAGE_KEY,encodeSave} from '../dist/store.js';
const base=!!process.env.BASELINE, url=process.env.URL||'http://127.0.0.1:8000/';
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--mute-audio',...process.env.FLAT?['--disable-webgl']:['--enable-unsafe-swiftshader','--use-angle=swiftshader']]});
try{
 for(const width of [390,768]){
 const original=newGame('earth','valley','human','female',82);
 if(width===768)original.counts.math=4;
 for(const garden of [true,false]){
 const ctx=await b.newContext({viewport:{width,height:width===390?844:1024},isMobile:true,hasTouch:true,reducedMotion:width===768?'reduce':'no-preference'});
 const errors=[];
 ctx.on('page',page=>page.on('console',m=>{if(m.type()==='error')errors.push(m.text())}));
 ctx.on('weberror',e=>errors.push(e.error().message));
 const p=await ctx.newPage();p.setDefaultTimeout(14000);
 const el=s=>p.locator(s),act=(a,v)=>el('[data-act="'+a+'"]'+(v===undefined?'':'[data-value="'+v+'"]')+':visible').first();
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
 const quit=async()=>{await p.keyboard.press('Escape');await el('dialog[open]').waitFor({state:'hidden'})};
 const shot=async name=>{if(process.env.SHOTS){await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOTS+'/'+width+name+'.jpg',quality:90})}};
 const coords=async(x,y)=>{await act('coordinates').click();await el('#coord-x').fill(String(x));await el('#coord-y').fill(String(y));await act('coordinate-confirm').press('Enter')};
 await p.goto(url);await el('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
 await p.evaluate(([k,s])=>localStorage.setItem(k,s),[STORAGE_KEY,encodeSave(original)]);
 await ctx.setOffline(true);await p.reload();
 await act('settings').tap();await p.selectOption('#sky-preset','sun');
 await act('build').tap();await shot('menu');
 if(!base){await act('grove').click();assert.match(await el('.grove-options').innerText(),/Thu\s+4/);await shot('fork')}
 if(garden){
 const start=async()=>{
  if(base){await act('build-pick','garden').click();await coords(-4,1)}
  else await act('grove-plan').tap();
 };
 await start();await shot('plan');
 await coords(5,1);assert.ok(await act('commit-build').isDisabled());
 await act('cancel-build').click();assert.equal((await read()).rev,0);
 await act('build').press('Enter');if(!base)await act('grove').click();await start();
 await act('commit-build').press('Enter');await el('.planner').waitFor({state:'hidden'});
 await shot('built');await quit();
 }else{
 if(base){await quit();await act('quest').tap();await act('nature').tap();await act('survey',1).tap()}
 else await act('grove-find').click();
 await act('observe').press('Enter');await el('#wild-hour').waitFor();await shot('watch');await quit();
 }
 await p.reload();await act('build').tap();await shot(garden?'result':'return');
 const before=await read();
 assert.deepEqual(before.wallet,garden?{math:10,vi:14,en:8}:original.wallet);
 if(!garden)assert.deepEqual(before.worlds.earth.foundSites,[1]);
 if(!base){await act('grove').click();await shot(garden?'harvest':'note');await act('grove-serve').click()}else await act('economy').click();await act('plan-shift','kind/craft').click();
 assert.equal(await act('serve-town').count(),0);
 await act('plan-shift','kind/food').click();await act('plan-shift','size/one').tap();
 await act('serve-town').dblclick();await el('.shift-report').waitFor();await shot(garden?'shift':'save');
 await p.reload();await act('build').tap();await act('economy').tap();
 if(width===390)assert.equal(await act('serve-town').count(),0);
 const after=await read();
 assert.equal(after.worlds.earth.service.runs,1);assert.equal(after.worlds.earth.service.served.food,1);
 assert.deepEqual(after.wallet,before.wallet);assert.equal(after.supplies.food,garden?3:1);
 console.log(width,garden?'garden':'observe',after.wallet,after.supplies,errors);
 if(!base){
  await quit();await act('build').tap();await act('grove').click();
  await el('.grove summary').press('Enter');
  assert.match(await el('.grove details').innerText(),width===390?/Lều|Bãi hái quả/:/Ruộng hạt giống/);
  await shot(garden?'era':'stock');
  await act('grove-activity').tap();
  const goal=act('history-celebrate',width===390?0:1);
  if(width===768&&!garden)assert.ok(await goal.isDisabled());
  else{
   await goal.dblclick();await goal.waitFor({state:'hidden'});
   const result=await read();
   assert.equal(result.supplies.food,after.supplies.food-(width===390?1:2));
   assert.equal(result.wallet.math,after.wallet.math+(width===390?0:4));
   assert.equal(result.wallet.en,after.wallet.en+(width===390?2:0));
   console.log('community',result.wallet,result.supplies);
  }
 }
 assert.deepEqual(errors,[]);await ctx.close();
 }
 }
} finally {await b.close()}
