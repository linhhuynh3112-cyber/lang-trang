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
  if(width===768){
   s.wallet={math:0,vi:0,en:0}
   s.supplies={books:0,craft:0,food:0}
  }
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
  await page.locator('[data-mu=ferry]').click()
  await page.locator("[data-fy=rescue]").click()
 }
 const button=(k,page=p)=>page.locator('[data-rs="'+k+'"]')
 let tick=0
 async function go(...keys){
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const check=async name=>{
  const a=await p.locator('.rs').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight])),el.contains(document.activeElement)])
  assert.ok(a[0]<=0&&a[1]<=1&&a[2]>=44&&a[3],[width,name,...a].join(' '))
 }
 const status=()=>p.locator('.rs [role=status]').innerText()
 await enter();await check('hub');await go('go1','s0','a1')
 assert.match(await status(),/điều đã xảy ra/)
 await check('wrong')
 let tab
 if(width===390){
  tab=await ctx.newPage();await tab.goto(url);await enter(tab);await button('go1',tab).click()
 }
 await go('a0','a1')
 assert.match(await status(),/chưa giải quyết/)
 if(tab){
  await button('s1',tab).tap()
  assert.match(await tab.locator('.rs [role=status]').innerText(),/Thẻ khác/)
  await tab.close()
 }
 await go('a0');await check('roof');await snap('roof')
 await go('s1','a2','a1','s0','a1')
 await p.reload();await enter();await go('go1','s1')
 assert.match(await status(),/ngay ngắn/)
 await go('a3','w1','w2','check')
 assert.match(await status(),/chuyện khác/)
 await check('fix');await snap('fix')
 await go('w0');await button('check').dblclick()
 assert.match(await p.locator('.rs h2').innerText(),/Na nổi trống/)
 await check('won');await snap('won')
 await go('again','s1','a4','a2','a5','s0','a6','a3','a7','w0','w1','check')
 assert.match(await p.locator('.rs h2').innerText(),/Lan đưa/)
 await go('replay','s0','a6','a3','a7','s1','a4','a2','a5','w0','w1','check')
 assert.match(await p.locator('.rs h2').innerText(),/Mầm mở màn/)
 await check('switch');await go('list')
 assert.match(await p.locator('.rs header').innerText(),/1\/4/)
 await go('go2','s0','a4','a2','a5','s1','a2','a1','a3','w0','w1','check','list')
 await go('go3','s0','a6','a3','a7','s1','a2','a1','a3','w1','w0','check','list')
 await go('go0','s1','a6','a3','a7','s0','a0','a0','a1','w0','w1','check','list')
 if(width===390)await p.setViewportSize({width:844,height:390})
 await check('shelf')
 await p.reload();await enter()
 assert.match(await p.locator('.rs header').innerText(),/4\/4/)
 await go('exit')
 await p.waitForFunction(()=>!document.querySelector('.rs')&&document.activeElement.dataset.fy==='rescue')
 assert.match(await p.locator('[data-fy=rescue]').innerText(),/4\/4/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
