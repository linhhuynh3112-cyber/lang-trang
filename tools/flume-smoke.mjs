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
  await page.locator('[data-chart=flume]').click()
 }
 const button=(key,page=p)=>page.locator('[data-mt="'+key+'"]')
 let tick=0
 async function go(...keys){
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const check=async stage=>{
  const box=await p.locator('.mt').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight]))])
  assert.ok(box[0]<=0&&box[1]<=1&&box[2]>=44,[width,stage,...box].join(' '))
 }
 const status=()=>p.locator('.mt [role=status]').innerText()
 await enter();await check('menu');await snap('menu')
 await go('go0');await check('start');await snap('start')
 if(width===390){
  const t=await ctx.newPage();await t.goto(url);await enter(t)
  await button('go0',t).click();await go('n0');await button('n1',t).tap()
  assert.match(await t.locator('.mt').innerText(),/Thẻ khác/);await t.close()
  await go('undo')
 }
 await go('n6');assert.match(await status(),/chéo/)
 await go('n0','n2','n5','n9','water');await check('short')
 assert.match(await status(),/Ngắn hơn 3 m/)
 await go('n2','n6','n9','water','1','9','check');await check('predict');await snap('wrong')
 assert.match(await status(),/19 \+ 16 = 35/)
 await p.setViewportSize({width:height,height:width});await p.waitForTimeout(280);await check('rotated')
 await p.setViewportSize({width,height})
 await p.reload();await enter();await go('go0')
 assert.match(await p.locator('.mt strong').innerText(),/19 m/)
 if(width===390){
  const stale=await ctx.newPage();await stale.goto(url);await enter(stale)
  await button('go0',stale).click()
  await p.keyboard.press('Backspace');await go('erase','2','0','check')
  await stale.keyboard.press('3')
  assert.match(await stale.locator('.mt').innerText(),/Thẻ khác/)
  assert.equal(await button('check',stale).count(),0)
  await stale.close()
 }else{
  await p.keyboard.press('Backspace');await go('erase','2','0','check')
 }
 await check('second');await go('n1','n4','n7','n10','water')
 assert.match(await status(),/Dài hơn 10 m/)
 await go('reset','n0','n3','n7','n10','water')
 await check('done');await snap('done')
 if(width===768)assert.equal(await p.locator('.mt').evaluate(n=>n.getAnimations({subtree:true}).length),0)
 assert.match(await status(),/1\/8/)
 await go('other','n0','n3','n7','n10','water','1','2','check','n0','n2','n6','n9','water')
 assert.match(await status(),/2\/8/)
 await go('again','n1','n3','n7','n10','water','1','0','check','n1','n3','n6','n9','water')
 assert.match(await status(),/Đã có dấu này · 2\/8/)
 await go('list','exit')
 await p.waitForFunction(()=>!document.querySelector('.mt')&&document.activeElement.dataset.chart==='flume')
 await p.reload();await openGame(p,'market');await p.locator('[data-fm=chart]').click()
 assert.match(await p.locator('[data-chart=flume]').innerText(),/2\/8/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
