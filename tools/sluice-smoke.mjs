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
  await page.locator('[data-chart=locks]').click()
 }
 const button=(key,page=p)=>page.locator('[data-lock="'+key+'"]')
 let tick=0
 async function go(...keys){
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const check=async stage=>{
  const box=await p.locator('.sl').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight]))])
  assert.ok(box[0]<=0&&box[1]<=1&&box[2]>=44,[width,stage,...box].join(' '))
 }
 const status=()=>p.locator('.sl [role=status]').innerText()
 await enter();await check('menu');await snap('menu')
 await go('go0')
 if(width===390){
  const t=await ctx.newPage();await t.goto(url);await enter(t)
  await button('go0',t).click();await go('size3');await button('01',t).tap()
  assert.match(await t.locator('.sl').innerText(),/Thẻ khác/);await t.close()
 }
 await go('size3','10','21','test');await check('wrong')
 assert.match(await status(),/Ruộng thiếu 1 dm/)
 await go('size1','12','test');await check('guess')
 await go('5','set1','1','2','check');await check('error');await snap('error')
 assert.match(await status(),/12 \+ 2 = 14/)
 const marker=p.locator('.sl [data-prediction]')
 assert.match(await marker.textContent(),/Tràn/)
 assert.equal(await marker.getAttribute('data-prediction'),'14')
 await p.setViewportSize({width:height,height:width});await p.waitForTimeout(280);await check('rotated')
 await p.setViewportSize({width,height})
 await p.reload();await enter();await go('go0')
 assert.match(await button('set0').innerText(),/5 dm/)
 await p.keyboard.press('Backspace');await go('erase','8','check')
 assert.equal(await marker.count(),0)
 await check('pump');await go('size3','01','12','size1','01','12','test')
 await check('done');await snap('done')
 if(width===768)assert.equal(await p.locator('.sl animateTransform').count(),0)
 assert.match(await status(),/1\/8/)
 await go('other','01','01','size3','12','test','set1','5','set0','1','check')
 assert.match(await marker.textContent(),/Cạn/)
 assert.match(await status(),/không đủ rút/)
 await snap('empty')
 await go('erase','7','check')
 assert.match(await marker.textContent(),/Dự tính 5/)
 await snap('within')
 await go('erase','8','check','size3','21','10','size1','21','10','test')
 assert.match(await status(),/2\/8/)
 await go('again','size3','01','12','size1','12','test','9','set1','6','check','size3','21','10','size1','21','10','10','test')
 assert.match(await status(),/Đã có dấu này · 2\/8/)
 await go('list','exit')
 await p.waitForFunction(()=>!document.querySelector('.sl')&&document.activeElement.dataset.chart==='locks')
 await p.reload();await openGame(p,'market');await p.locator('[data-fm=chart]').click()
 assert.match(await p.locator('[data-chart=locks]').innerText(),/2\/8/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
