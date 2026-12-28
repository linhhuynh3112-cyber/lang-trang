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
 }
 const button=(k,page=p)=>page.locator('[data-fy="'+k+'"]')
 let tick=0
 async function go(...keys){
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const check=async name=>{
  const a=await p.locator('.fy').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight])),el.contains(document.activeElement)])
  assert.ok(a[0]<=0&&a[1]<=1&&a[2]>=44&&a[3],[width,name,...a].join(' '))
 }
 const status=()=>p.locator('.fy [role=status]').innerText()
 const caption=()=>p.locator('.fy .mt-hill b').innerText()
 await enter();await check('hub');await go('go2','c0','t0','p0','check')
 assert.match(await status(),/Khi nào/)
 await check('wrong')
 let tab
 if(width===390){
  tab=await ctx.newPage();await tab.goto(url);await enter(tab);await button('go2',tab).click()
 }
 await go('c1','check')
 assert.match(await status(),/Đúng giờ/)
 if(tab){
  await button('p1',tab).tap()
  assert.match(await tab.locator('.fy [role=status]').innerText(),/Thẻ khác/)
  await tab.close()
 }
 await go('p1','check','c0','t3','p2','check')
 assert.match(await status(),/Đúng bến/)
 await p.setViewportSize({width:height,height:width});await check('rotate')
 await p.setViewportSize({width,height});await p.reload();await enter();await go('go2')
 assert.match(await caption(),/Tối · Sân đình · 1\/2/)
 await go('t1','check','c1','t2','p0','check')
 await check('change');await snap('change')
 assert.match(await p.locator('.fy h2').innerText(),/đổi bến/)
 await go('c1','t3','p2','check')
 assert.match(await status(),/Giữ giờ/)
 await go('t2','check','w1','w2','check')
 await check('recall');await snap('recall')
 assert.match(await status(),/lần đón bạn khác/)
 await go('w3')
 if(width===768)await button('check').dblclick()
 else await go('check')
 await check('won');await snap('won')
 assert.match(await caption(),/Chiều · Sân đình · 2\/2/)
 await go('page','page','page','page','page','again','c1','t0','p0','check','c0','t1','p1','check',
  'c1','t2','p2','check','c1','p1','check','w0','w1','check','shelf')
 assert.match(await p.locator('.fy header').innerText(),/1\/4/)
 await go('go3','c1','t0','p2','check','c0','t1','p0','check','c1','t2','p1','check')
 assert.match(await p.locator('.fy h2').innerText(),/lùi giờ/)
 await go('c0','t3','check','w2','w3','check','shelf')
 assert.match(await p.locator('.fy header').innerText(),/2\/4/)
 await go('exit')
 await p.waitForFunction(()=>!document.querySelector('.fy')&&document.activeElement.dataset.mu==='ferry')
 assert.match(await p.locator('[data-mu=ferry]').innerText(),/2\/4/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
