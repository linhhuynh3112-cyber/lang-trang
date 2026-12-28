// Serve dist at localhost:8000. Set CHROMIUM and optionally SHOTS.
import {chromium} from 'playwright-core'
import {newGame} from '../dist/world.js'
import {STORAGE_KEY as K,encodeSave} from '../dist/store.js'
import assert from 'node:assert/strict'
import {openGame} from './open-game.mjs';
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
  await page.locator('[data-fm=chart]').click()
 }
 const button=(k,page=p)=>page.locator('[data-chart="'+k+'"]')
 let i=0
 const go=async(...keys)=>{
  for(const k of keys){
   const el=button(k)
   if(++i%3===0)await el.press('Enter')
   else if(i%3===1)await el.tap()
   else await el.click()
  }
 }
 const check=async n=>{
  const layout=await p.locator('.hc').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(a=>[a.offsetHeight,a.offsetWidth]))])
  assert.ok(layout[0]<=0&&layout[1]<=1&&layout[2]>=44,[width,n,...layout].join(' '))
 }
 await enter();await snap('hub');await check('hub')
 for(let j=0;j<6;j++){
  await go('visit'+j)
  await p.getByRole('button',{name:'‹ Hải đồ',exact:true}).click()
  await p.waitForFunction(j=>document.querySelectorAll('dialog.hc ~ dialog').length===0&&document.activeElement.dataset.chart==='visit'+j,j)
 }
 await go('trip0')
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await enter(tab);await button('trip0',tab).click()
  await go('dock3');await button('dock1',tab).click()
  assert.match(await tab.locator('.hc').innerText(),/Thẻ khác/)
  await tab.close()
 }
 const status=()=>p.locator('.hc [role=status]').innerText()
 const routes=[[0,3,0,2,7,10],[1,2,0,2,9,19],[0,3,1,2,11,16],[1,2,1,3,13,18],[1,3,0,3,7,16]]
 for(const [j,[a,b,c,d,x,y]] of routes.entries()){
  await go('dock'+b,'dock'+(1-a),'sail')
  await check('wrong');assert.match(await status(),/^A ·/)
  await go('dock'+a,'sail');await check('return')
  if(width===768)assert.equal(await p.locator('.hc animateMotion').count(),0)
  if(!j){
   await go('sail');assert.match(await status(),/Vướng cầu/);await snap('bridge')
   await check('bridge')
   await p.setViewportSize({width:height,height:width});await p.waitForTimeout(220);await check('turn')
   await p.setViewportSize({width,height})
  }
  await go('dock'+c,'dock'+d,...String(x),'g1','3','sail')
  assert.match(await status(),/Trống cần/)
  if(!j){
   await p.reload();await enter();await go('trip0')
   assert.match(await button('g0').innerText(),/7 dm/)
  }
  await p.keyboard.press('Backspace')
  await go(...String(y),'sail')
  assert.match(await status(),new RegExp(Math.min(j+1,4)+'/4 cờ'))
  await check('done')
  if(j===3)await go('map','trip0','replay')
  else if(j<3)await go('next')
 }
 await go('map');await snap('flags');await go('exit')
 await p.waitForFunction(()=>document.activeElement.dataset.fm==='chart')
 await p.keyboard.press('Escape')
 await p.reload();await enter()
 assert.match(await p.locator('.hc header').innerText(),/4\/4/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
