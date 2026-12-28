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
 const route=[390,768,844,1280].indexOf(width)
 const {garden}=await import('../dist/gach-grade4.js')
 const {path}=await import('../dist/gach-game.js')
 const q=garden(route,0)
 const legacy=JSON.stringify({won:false,variant:0,a:2,b:6,pins:[],phase:0})
 const key='lang-cau-tre-v1-'+route
 await p.evaluate(([k,v])=>localStorage.setItem(k,v),[key,legacy])
 const layout=async(name,selector='.gh')=>{
  await snap(name)
  const problems=await p.locator(selector).evaluate(el=>{
   const buttons=Array.from(el.querySelectorAll('button,input'),b=>b.getBoundingClientRect())
   return [el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
    buttons.filter((b,i)=>b.width<44||b.height<44||b.bottom>innerHeight+1||b.top<0||
     buttons.slice(i+1).some(c=>b.left<c.right&&b.right>c.left&&b.top<c.bottom&&b.bottom>c.top)).length]
  })
  assert.ok(problems.every(n=>n===0),[width,name,...problems].join(' '))
 }
 const btn=(k,page=p)=>page.locator('[data-gh="'+k+'"]')
 const press=k=>btn(k).press('Enter')
 const entry=async(page=p)=>{
  await enter(page)
  await page.locator('[data-nh=tre]').tap()
  if(page===p)await layout('bridge','.tre')
  await page.locator('[data-tre=yard]').tap()
  await page.locator('[data-tre=y'+route+']').click()
 }
 await entry()
 await layout('measure')
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await entry(tab)
  await btn('n8').tap();await btn('n4',tab).click()
  assert.match(await tab.locator('.gh p').innerText(),/Thẻ khác/)
  await tab.close();await press('erase')
 }
 for(const [i,v] of [q.w,q.h,q.answer].entries()){
  await press('f'+i)
  for(const n of String(v))await btn('n'+n).tap()
 }
 await press('test')
 await layout('tiles')
 await press('k1')
 await press('c'+(q.w*q.h-1))
 assert.match(await p.locator('.gh p').innerText(),/vượt/)
 const [first,...rest]=path(q,[])
 const add=async([i,k])=>{await press('k'+k);await btn('c'+i).click()}
 await add(first)
 await p.keyboard.press('ArrowRight')
 assert.ok(await btn('c1').evaluate(e=>e===document.activeElement))
 await p.keyboard.press('Enter')
 assert.match(await p.locator('.gh h2').innerText(),/0 \//)
 await add(first)
 if(width===390||width===768){
  await p.setViewportSize({width:height,height:width})
  await layout('turned')
  await p.setViewportSize({width,height})
 }
 await p.reload();await entry()
 assert.match(await p.locator('.gh h2').innerText(),/2 \//)
 for(const t of rest)await add(t)
 await layout('full')
 await press('finish')
 await layout('party')
 assert.match(await p.locator('.gh header').innerText(),/1\/4/)
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!document.querySelector('.gh')&&document.activeElement?.dataset.tre==='yard')
 assert.match(await p.locator('[data-tre=yard]').innerText(),/1\/4/)
 await p.reload();await entry()
 await press('again')
 assert.match(await p.locator('.gh header').innerText(),/1\/4/)
 assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),legacy)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
