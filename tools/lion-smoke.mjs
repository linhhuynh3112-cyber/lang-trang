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
  await page.locator('[data-chart=lion]').click()
 }
 const button=(k,page=p)=>page.locator('[data-lan="'+k+'"]')
 let tick=0
 async function go(...keys){
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const check=async name=>{
  const a=await p.locator('.lan').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight])),el.contains(document.activeElement)])
  assert.ok(a[0]<=0&&a[1]<=1&&a[2]>=44&&a[3],[width,name,...a].join(' '))
 }
 const status=()=>p.locator('.lan [role=status]').innerText()
 await enter();await check('menu');await go('go0');await check('open')
 let tab
 if(width===390){
  tab=await ctx.newPage();await tab.goto(url);await enter(tab);await button('go0',tab).click()
 }
 await go('pick0')
 if(tab){
  await button('pick1',tab).click()
  assert.match(await tab.locator('.lan [role=status]').innerText(),/Thẻ khác/)
  await tab.close()
 }
 await go('pick1','pick0','check');await check('hint')
 assert.match(await status(),/Thiếu 1/)
 await go('pick1','try');await check('preview');await snap('preview')
 await go('stop','check',1,6,'play')
 assert.match(await status(),/Còn 3/)
 await check('count');await snap('count')
 await p.setViewportSize({width:height,height:width});await check('rotate')
 await p.setViewportSize({width,height})
 await go('erase');await p.reload();await enter();await go('go0')
 assert.match(await p.locator('.lan .mt-panel b').innerText(),/= 1 /)
 await go(9,'play');await check('dance')
 await go('stop','replay','stop');await check('win')
 assert.match(await status(),/19 nhịp/)
 await go('again','pick0','pick1','pick2','check',2,9,'play','stop')
 assert.match(await status(),/29 nhịp/)
 assert.match(await p.locator('.lan header').innerText(),/1\/4/)
 await go('list','exit')
 await p.waitForFunction(()=>!document.querySelector('.lan')&&document.activeElement.dataset.chart==='lion')
 assert.match(await p.locator('[data-chart=lion]').innerText(),/1\/4/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
