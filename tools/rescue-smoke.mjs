// Serve dist at localhost:8000. Set CHROMIUM and optionally SHOTS.
import {chromium} from 'playwright-core'
import {newGame} from '../dist/world.js'
import {STORAGE_KEY as K,encodeSave} from '../dist/store.js'
import assert from 'node:assert/strict'
import {openGame,village} from './open-game.mjs';
const url=process.argv[2]||'http://127.0.0.1:8000/'
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-webgl','--mute-audio']})
try{
for(const [width,height] of [[390,844],[768,1024],[844,390],[1280,800]]){
 const ctx=await b.newContext({viewport:{width,height},hasTouch:true,isMobile:width!==1280,timezoneId:'Asia/Ho_Chi_Minh',reducedMotion:width===768?'reduce':'no-preference'})
 const p=await ctx.newPage(),errors=[]
 ctx.setDefaultTimeout(15000)
 ctx.on('page',a=>a.on('pageerror',e=>errors.push(e.message)))
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await ctx.addInitScript(()=>{Date.now=()=>1797105600000})
 await p.goto(url);await p.locator('[data-status]').filter({hasText:'Sẵn sàng'}).waitFor({state:'attached',timeout:45000})
 if(width===390){
  await p.locator('[data-act=step]').first().tap()
  await p.locator('[data-act=step][data-value="2"]').tap()
  await p.evaluate(()=>localStorage.setItem('lang-mo-het-tro-v1','1'));await p.locator('[data-act=start]').first().tap();await p.locator('[data-tale=skip]').click()
  await p.waitForSelector('#scene')
 }else{
  const s=newGame('earth','valley','human','female',82)
  if(width===768)delete s.history
  s.supplies={books:3,craft:2,food:4}
  await p.evaluate(([k,v])=>{localStorage.setItem(k,v);localStorage.setItem('lang-motion','full')},[K,encodeSave(s)])
 }
 await ctx.setOffline(true);await p.reload()
 const save=()=>p.evaluate(k=>localStorage.getItem(k),K)
 const act=(k,page=p)=>page.locator('[data-act='+k+']').first().click()
 await act('settings');await p.selectOption('#sky-preset','sun');await p.keyboard.press('Escape')
 const orig=await save()
 const snap=async n=>{
  if(!process.env.SHOTS)return;
  await p.waitForTimeout(315);
  await p.screenshot({path:process.env.SHOTS+'/'+width+n+'.jpg',quality:83});
 }
 const enter=async(page=p)=>{
  await openGame(page,'market')
  await page.locator('[data-fm=pilot]').click()
  await page.locator('[data-pilot=light]').click()
  await page.locator('[data-lt=rescue]').click()
 }
 await enter()
 const button=(k,page=p)=>page.locator('[data-sea="'+k+'"]')
 let i=0
 const go=async(...keys)=>{
  for(const k of keys){
   const el=button(k);i++
   if(i%3===0)await el.press('Enter')
   else if(i%3===1)await el.tap()
   else await el.click()
  }
 }
 const check=async n=>{
  const layout=await p.locator('.duo').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(a=>[a.offsetHeight,a.offsetWidth]))])
  assert.ok(layout[0]<=0&&layout[1]<=1&&layout[2]>=44,[width,n,...layout].join(' '))
 }
 const status=()=>p.locator('.duo [role=status]').innerText()
 await check('open')
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await enter(tab)
  await go('0+');await button('1-',tab).click()
  assert.match(await tab.locator('.duo').innerText(),/Thẻ khác/)
  await tab.close()
 }
 if(width===390)await go('0-')
 const rows=[
  ['-','+',60,120],['+','-',30,150],['-','-',150,60],['+','+',120,30],
  ['-','+',60,60],['+','-',30,30],['-','-',30,60],['+','+',60,30],
  ['+','-',120,60]
 ]
 for(const [index,[a,b,x,y]] of rows.entries()){
  await check('start')
  await go('0'+a,'find')
  assert.match(await status(),/Giữ tia A/)
  await go('1'+b)
  if(index===4)await snap('sea')
  await go('find')
  await check('report')
  if(index===0){
   await p.setViewportSize({width:height,height:width})
   await p.waitForTimeout(350);await check('turn')
   await p.setViewportSize({width,height})
   await p.waitForTimeout(350)
  }
  if(width===768)assert.equal(await p.locator('.duo animateTransform').count(),0)
  await go(...String(x),'B',...String(180-y),'send')
  assert.match(await status(),/Tháp B · Đọc ngược/)
  await check('bad')
  if(index===0){
   await snap('wrong')
   await p.keyboard.press('Escape');await p.reload();await enter()
   assert.match(await button('A').innerText(),/60°/)
  }
  for(const d of String(180-y))await p.keyboard.press('Backspace')
  await go(...String(y),'send')
  assert.match(await status(),new RegExp(Math.min(8,index+1)+'/8 huy hiệu'))
  await check('done')
  if(index===2)await snap('done')
  if(index<7)await go('next')
  if(index===7){
   await go('list');await check('book');await snap('book')
   await go('go0','swap')
  }
 }
 await go('exit')
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.lt),'rescue')
 await p.reload();await enter();await go('list')
 assert.equal(await p.locator('.duo-book button').filter({hasText:'★'}).count(),8)
 assert.deepEqual(village(await save()),village(orig));assert.deepEqual(errors,[])
 console.log('OK',width);await ctx.close()
}
}finally{await b.close()}
