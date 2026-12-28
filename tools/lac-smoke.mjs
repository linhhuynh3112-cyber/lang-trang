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
  const menu=page.locator('.fm-quests')
  assert.ok(await menu.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&[...el.children].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)))
  await page.locator('[data-fm=tempo]').click()
 }
 const button=(k,page=p)=>page.locator('[data-lc="'+k+'"]')
 const open=async(page=p)=>{
  await enter(page)
  await page.locator('[data-nh=lac]').click()
 }
 let tick=0
 const go=async(...keys)=>{
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const fly=async()=>{
  await go('fly')
  if(width!==768)await go('end')
 }
 const check=async name=>{
  const a=await p.locator('.lc').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight])),el.contains(document.activeElement)])
  assert.ok(a[0]<=0&&a[1]<=1&&a[2]>=44&&a[3],[width,name,...a].join(' '))
 }
 const note=()=>p.locator('.lc p').innerText()
 await open();await check('land')
 await go('g0');await check('entry');await snap('start')
 await go('help');assert.match(await note(),/1 phút = 60 giây/)
 await go('fly');assert.match(await note(),/chặng 1/)
 let tab
 if(width===390){
  tab=await ctx.newPage();await tab.goto(url);await open(tab);await button('g0',tab).click()
 }
 await go('v00','v10','v20')
 if(tab){
  await button('v01',tab).click()
  assert.match(await tab.locator('.lc p').innerText(),/Thẻ khác/)
  await tab.close()
 }
 await fly();assert.match(await note(),/sớm/)
 await go('v01');await fly()
 await check('wind');assert.match(await note(),/Gió/)
 await go('help');await check('wind help');assert.match(await note(),/trừ thời gian gió/)
 await p.reload();await open();await go('g0')
 await fly();assert.match(await note(),/muộn/)
 await go('v21');await fly();await check('pair')
 await go('fly');assert.match(await note(),/riêng/)
 assert.ok(await button('v21').isDisabled())
 await go('help');await check('pair help');assert.match(await note(),/35 \+ 40.*Đổi chặng 1/)
 await go('v02','help');await check('new path help')
 assert.match(await note(),/35 \+ 40.*45 giây.*bao nhiêu/)
 for(const k of ['v02','v10','v21'])assert.equal(await button(k).getAttribute('aria-pressed'),'true')
 await go('v12');await snap('pair')
 await button('fly').dblclick()
 await p.locator('.lc input').waitFor()
 assert.match(await note(),/35 \+ 40 = 45 \+ 30/)
 await check('win');await snap('done')
 const slider=p.locator('.lc input')
 const lights=p.locator('.lc-lights')
 const timeline=async(t,label)=>{
  assert.equal(await slider.inputValue(),String(t))
  assert.equal(await p.locator('.lc-phase').innerText(),label)
  // Chromium vẫn trả kích thước cho nhóm SVG có display:none.
  assert.equal(await lights.evaluate(n=>getComputedStyle(n).display!=='none'),t===120)
  if(t===120)assert.ok(await lights.isVisible())
  assert.equal(await p.locator('.lc-moon').evaluate(n=>getComputedStyle(n).opacity),t===120?'1':'0.2')
  assert.match(await note(),/35 \+ 40 = 45 \+ 30/)
 }
 await timeline(120,'Hai đàn cùng về!')
 await slider.press('Home');assert.match(await p.locator('.lc strong').innerText(),/^0 giây/)
 await timeline(0,'Đang tới trống')
 await slider.fill('74');await timeline(74,'Đang tới trống')
 await slider.press('ArrowRight');await timeline(75,'Đã qua trống')
 assert.match(await slider.getAttribute('aria-valuetext'),/Trống vang/)
 await slider.fill('119');await timeline(119,'Đã qua trống')
 await slider.press('End');assert.match(await p.locator('.lc strong').innerText(),/^120 giây/)
 await timeline(120,'Hai đàn cùng về!')
 await slider.press('ArrowLeft');await timeline(119,'Đã qua trống')
 await check('rewind')
 const trip=()=>p.evaluate(()=>localStorage.getItem('lang-canh-lac-v1-0'))
 const savedTrip=await trip()
 const view=async(k,sum,detail)=>{
  const t=await slider.inputValue()
  await go(k)
  assert.equal(await slider.inputValue(),t)
  assert.equal(await button(k).getAttribute('aria-pressed'),'true')
  assert.equal(await p.locator('.lc-sum').innerText(),sum+' = 75 giây.')
  assert.equal(await p.locator('.lc-phase').innerText(),detail)
  for(const [mode,trail] of [['blue','old'],['gold','new']]){
   assert.equal(await p.locator('.lc-map .lc-'+mode).isVisible(),mode===k||k==='both')
   assert.equal(await p.locator('.lc-'+trail).first().evaluate(n=>getComputedStyle(n).display!=='none'),mode===k||k==='both')
  }
  assert.equal(await trip(),savedTrip)
  await check(k)
 }
 await view('blue','35 + 40','Chặng 3 · 44/45 giây')
 await slider.fill('35')
 assert.match(await slider.getAttribute('aria-valuetext'),/Đàn xanh · Chặng 1 · 35\/35/)
 await slider.press('ArrowRight')
 await view('gold','45 + 30','Chặng 1 · 36/45 giây')
 await view('blue','35 + 40','Chặng 2 · 1/40 giây')
 await view('both','35 + 40 = 45 + 30','Đang tới trống')
 await timeline(36,'Đang tới trống')
 await slider.press('End')
 await timeline(120,'Hai đàn cùng về!')
 // Giữ một thẻ ở kết quả cũ, một thẻ ở đường sai của đề mới.
 if(width===390||width===768){
  tab=await ctx.newPage()
  await tab.goto(url);await open(tab);await button('g0',tab).click()
  await button('again',tab).press('Enter')
  for(const k of ['v02','v12','v22'])await button(k,tab).click()
  const changed=await trip()
  await slider.press('Home')
  assert.match(await note(),/Thẻ khác đã đổi/)
  assert.equal(await slider.count(),0)
  for(const k of ['v02','v12','v22'])assert.equal(await button(k).getAttribute('aria-pressed'),'true')
  assert.equal(await trip(),changed)
  await check('changed')
  const attempt=async()=>{
   await button('fly',tab).press('Enter')
   if(width!==768)await button('end',tab).press('Enter')
  }
  await button('v00',tab).click();await attempt()
  await button('v20',tab).click();await attempt()
  await button('v02',tab).click();await button('v10',tab).click();await attempt()
  await tab.locator('.lc input').waitFor()
  const finished=await trip()
  await button('fly').press('Enter')
  assert.match(await note(),/Thẻ khác đã hoàn thành/)
  assert.match(await note(),/60 \+ 30 = 50 \+ 40/)
  assert.equal(await slider.inputValue(),'150')
  assert.equal(await trip(),finished)
  await check('other result')
  if(width===390){
   await p.setViewportSize({width:844,height:390})
   await check('other result landscape')
   await p.setViewportSize({width,height})
  }
  await tab.close()
 }
 await go('play','menu')
 assert.match(await p.locator('.lc header').innerText(),/1\/4/)
 for(const [id,a,b,c,d,e,f] of [[1,0,2,1,2,1,1],[2,0,1,2,0,1,2],[3,0,2,0,2,2,1]]){
  await go('g'+id,'v0'+a,'v1'+b,'v2'+c);await fly()
  await go('v2'+d);await fly()
  await go('v0'+e,'v1'+f);await fly()
  assert.match(await note(),/cùng về/)
  await go('menu')
 }
 if(width===390)await p.setViewportSize({width:844,height:390})
 await check('book')
 await p.reload();await open()
 assert.match(await p.locator('.lc header').innerText(),/4\/4/)
 if(width===768)await button('g3').dblclick()
 else await go('g3')
 assert.match(await note(),/Đèn gấm/)
 // Phố đèn và Gió mới trùng vị trí. Chạm đúp phải giữ chuyến cũ.
 if(width===768){await p.waitForTimeout(420);await button('again').tap()}
 else await button('again').press('Enter')
 await check('new')
 await go('help');assert.match(await note(),/1 phút = 60 giây/)
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!document.querySelector('.lc')&&document.activeElement.dataset.nh==='lac')
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
