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
 const button=(k,page=p)=>page.locator('[data-nh="'+k+'"]')
 let tick=0
 async function go(...keys){
  for(const k of keys){
   if(++tick%3===0)await button(k).press('Enter')
   else if(tick%3===1)await button(k).tap()
   else await button(k).click()
  }
 }
 const check=async name=>{
  const a=await p.locator('.nh').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(n=>[n.offsetWidth,n.offsetHeight])),el.contains(document.activeElement)])
  assert.ok(a[0]<=0&&a[1]<=1&&a[2]>=44&&a[3],[width,name,...a].join(' '))
 }
 const status=()=>p.locator('.nh [role=status]').innerText()
 const fill=async(a,c)=>{
  for(const [i,v] of [a,c].entries()){
   await go('b'+i,...String(v).split('').map(n=>'n'+n))
  }
 }
 const pair=async(a,c)=>{await fill(a,c);await go('test')}
 const caption=()=>p.locator('.nh strong').innerText()
 await enter();await check('menu');await go('g2','l0')
 await check('entry');await snap('start')
 let tab
 if(width===390){
  tab=await ctx.newPage();await tab.goto(url);await enter(tab);await button('g2',tab).click()
 }
 await pair(60,120)
 assert.match(await status(),/sớm 15/)
 await check('miss')
 if(tab){
  await button('n7',tab).click()
  assert.match(await tab.locator('.nh [role=status]').innerText(),/Thẻ khác/)
  await tab.close()
 }
 await go('n8','n0','test')
 assert.match(await status(),/muộn 5/)
 await p.keyboard.press('7');await p.keyboard.press('5')
 await button('test').dblclick()
 assert.match(await p.locator('.nh h2').innerText(),/20 giây hoa/)
 await check('extra')
 await go('n9','n5')
 await p.reload();await enter();await go('g2')
 assert.match(await button('b0').innerText(),/95/)
 await go('b1','n1','n3','n0','test')
 assert.match(await caption(),/Hạ màn sớm/)
 await check('short');await snap('short')
 await go('n1','n4','n0','test')
 await pair(2,80);assert.match(await status(),/60 giây/)
 await go('n2','n0')
 await button('test').dblclick()
 await check('show')
 const slider=p.locator('.nh input')
 await slider.press('Home')
 assert.match(await caption(),/Lan/)
 await slider.press('End')
 assert.match(await caption(),/chào/)
 await snap('done')
 await go('swap')
 await pair(45,120);await pair(65,140);await pair(2,20)
 assert.match(await status(),/^Mầm/)
 await go('again','l1');await pair(80,135);await pair(105,160);await pair(2,40)
 await go('list')
 assert.match(await p.locator('.nh header').innerText(),/1\/4/)
 for(const [id,a,c,d] of [[0,60,90,15],[1,65,115,20],[3,85,150,30]]){
  await go('g'+id,'l0')
  await pair(a,c);await pair(a+d,c+d);await pair(Math.floor((c+d)/60),(c+d)%60)
  await go('list')
 }
 if(width===390)await p.setViewportSize({width:844,height:390})
 await check('book')
 await p.reload();await enter()
 assert.match(await p.locator('.nh header').innerText(),/4\/4/)
 await go('g3');await check('saved')
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!document.querySelector('.nh')&&document.activeElement.dataset.fm==='tempo')
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
