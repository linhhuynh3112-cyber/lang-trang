// Serve dist on :8000, set CHROMIUM and optionally SHOTS. Temporary profile only.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {initialTrip} from '../dist/cart-journey.js';
import {STORAGE_KEY,encodeSave} from '../dist/store.js';

const url='http://127.0.0.1:8000/';
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-gpu']});
try{
 const ctx=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
  reducedMotion:'reduce',timezoneId:'Asia/Ho_Chi_Minh'});
 ctx.setDefaultTimeout(30000);
 const errors=[];
 ctx.on('page',page=>{
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 });
 const p=await ctx.newPage(),get=s=>p.locator(s);
 const act=a=>get('[data-act="'+a+'"]:visible').first();
 const save=a=>get('.save-panel [data-op="'+a+'"]:visible').first();
 const op=(a,v='')=>get('[data-value$="|'+a+'|'+v+'"]');
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),STORAGE_KEY);
 const trip=async()=>(await read()).worlds.earth.cartTrip;
 const close=()=>p.keyboard.press('Escape');
 const open=async page=>{
  await page.locator('#goal [data-act=cart-open]').press('Enter');
  await page.locator('.yard').waitFor();
 };
 const book=async()=>{
  await act('settings').tap();await act('saves').tap();await get('.save-list h3').first().waitFor();
 };
 const report=async()=>{
  await act('settings').tap();await act('parent').tap();
  await get('.balance-report summary').press('Enter');
  await get('.balance-report').evaluate(el=>el.scrollIntoView());
  return get('.balance-report').innerText();
 };
 const place=async(i,side)=>{
  await get('[data-cart-basket="'+i+'"]').tap();
  await get('[data-cart-side="'+side+'"]').click();
  await get('[data-cart-basket="'+i+'"][aria-pressed=false]').waitFor();
 };
 const arrive=async()=>{
  await op('depart').press('Enter');await op('push','along').tap();await op('replay').waitFor();
 };
 const shot=async name=>{
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:90});
 };
 const old=newGame('earth','valley','human','female',82);
 old.worlds.earth.cartTrip={...initialTrip(),stage:'load',slots:[-1,0,0],rev:3};
 p.on('dialog',d=>d.accept());
 await p.goto(url);await get('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor();
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[STORAGE_KEY,encodeSave(old)]);
 await ctx.setOffline(true);await p.reload();await get('#scene').waitFor();
 assert.match(await report(),/Chưa có dữ liệu cân xe/);await close();
 await open(p);assert.deepEqual((await trip()).slots,[-1,0,0]);
 await place(1,-1);await place(2,1);await arrive();await op('replay').tap();
 await op('guess','0').waitFor();
 console.log('old load OK');
 const other=await ctx.newPage();await other.goto(url);await open(other);await p.bringToFront();
 await op('guess','0').evaluate(el=>{el.click();el.click();});
 await get('.yard-controls').waitFor();
 await other.bringToFront();await other.locator('.yard-controls').waitFor();
 await other.close();await p.bringToFront();
 assert.equal((await trip()).balance[0].guess,0);
 await place(0,-1);await close();await p.reload();await get('#scene').waitFor();
 const saved=await trip();
 assert.equal(saved.balance[0].tries,0);assert.deepEqual(saved.slots,[-1,0,0]);
 await book();await save('manual').tap();
 await get('.save-panel').getByText('Đã lưu mốc mới.').waitFor();
 await save('close').tap();await close();
 console.log('two tabs, reload and bookmark OK');
 await open(p);await place(1,1);await place(2,1);await arrive();
 await op('replay').tap();await op('guess','1').press('Enter');
 for(const text of ['trục xe','hai giỏ nhỏ',' = ']){
  await op('hint').tap();await get('.yard-status').filter({hasText:text}).waitFor();
 }
 await shot('hint');
 const row=(await trip()).balance.at(-1);
 for(const [i,n] of row.kg.entries())await place(i,n===Math.max(...row.kg)?1:-1);
 await arrive();await close();
 const result=await report();
 assert.match(result,/Đúng ngay khi thử xe/);assert.match(result,/Đúng sau khi xem cách xếp/);
 assert.deepEqual((await trip()).balance.map(r=>[r.tries,r.help,r.done]),[[1,0,true],[1,3,true]]);
 await shot('outcomes');console.log(result);
 await close();await book();
 await Promise.all([p.waitForEvent('load'),save('restore').click()]);
 await get('#scene').waitFor();
 assert.deepEqual(await trip(),saved);
 const back=await report();
 assert.match(back,/Đang xếp/);assert.doesNotMatch(back,/Đúng ngay khi thử xe/);
 const end=await read();
 assert.equal(end.worlds.earth.shipments[1].food,1);
 assert.deepEqual(end.wallet,old.wallet);assert.deepEqual(end.history,old.history);
 assert.deepEqual(errors,[]);
 console.log('restored pending attempt, wallet and project OK');
}finally{await b.close();}
