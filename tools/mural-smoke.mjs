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
  await page.locator('[data-chart=mural]').click()
 }
 const button=(k,page=p)=>page.locator('[data-mu="'+k+'"]')
 let tick=0
 async function go(...keys){
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const check=async name=>{
  const a=await p.locator('.mu').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight])),el.contains(document.activeElement)])
  assert.ok(a[0]<=0&&a[1]<=1&&a[2]>=44&&a[3],[width,name,...a].join(' '))
 }
 const status=()=>p.locator('.mu [role=status]').innerText()
 const caption=()=>p.locator('.mu .mt-hill b').innerText()
 await enter();await check('hub');await go('go3','cut2','check');await check('cut')
 assert.match(await status(),/bỏ sót/)
 let tab
 if(width===390){
  tab=await ctx.newPage();await tab.goto(url);await enter(tab);await button('go3',tab).click()
 }
 await go('cut5','check')
 assert.match(await status(),/kể việc/)
 if(tab){
  await button('cut1',tab).tap()
  assert.match(await tab.locator('.mu [role=status]').innerText(),/Thẻ khác/)
  await tab.close()
 }
 await go('cut4','check','n1','v1','check')
 await check('edit');await snap('edit')
 assert.match(await status(),/Người phải/)
 await go('n3','check','n2','v2','check')
 assert.match(await status(),/Việc phải/)
 await p.setViewportSize({width:height,height:width});await check('rotate')
 await p.setViewportSize({width,height});await p.reload();await enter();await go('go3')
 assert.match(await caption(),/Bạn áo xanh thả diều/)
 await go('v1','check','check')
 assert.match(await status(),/kể tiếp/)
 await go('v3','check');await check('won');await snap('won')
 assert.match(await caption(),/Bạn áo xanh múa quạt/)
 await go('page','page','page','page','edit','n0','v2','check','again')
 await check('again')
 assert.match(await caption(),/Mầm múa quạt/)
 await go('cut1','check','n1','check','v2','check','v0','check','list')
 assert.match(await p.locator('.mu header').innerText(),/1\/4/)
 await go('go0','cut1','check','n1','check','v3','check','v1','check','list')
 assert.match(await p.locator('.mu header').innerText(),/2\/4/)
 await go('exit')
 await p.waitForFunction(()=>!document.querySelector('.mu')&&document.activeElement.dataset.chart==='mural')
 assert.match(await p.locator('[data-chart=mural]').innerText(),/2\/4/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
