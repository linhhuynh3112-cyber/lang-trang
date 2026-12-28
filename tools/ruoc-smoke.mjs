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
 const layout=async(name,selector='.rr')=>{
  await snap(name)
  const problems=await p.locator(selector).evaluate(el=>{
   const buttons=Array.from(el.querySelectorAll('button,input'),b=>b.getBoundingClientRect())
   return [el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
    buttons.filter((b,i)=>b.width<44||b.height<44||b.bottom>innerHeight+1||b.top<0||
     buttons.slice(i+1).some(c=>b.left<c.right&&b.right>c.left&&b.top<c.bottom&&b.bottom>c.top)).length]
  })
  assert.ok(problems.every(n=>n===0),[width,name,...problems].join(' '))
 }
 const btn=(k,page=p)=>page.locator('[data-rr="'+k+'"]')
 const {night}=await import('../dist/ruoc-grade4.js')
 const {solve,lengths}=await import('../dist/ruoc-game.js')
 const entry=async(page=p)=>{
  await enter(page)
  if(page===p)await layout('festival','.nh')
  await page.locator('[data-nh=ruoc]').tap()
  if(page===p)await layout('dragon')
  await btn('y'+route,page).click()
 }
 await entry()
 await layout('gate')
 const q=night(route,0),path=solve(q,[q.start])
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await entry(tab)
  await btn('c'+path[1]).tap()
  await btn('c'+path[1],tab).click()
  assert.match(await tab.locator('.rr p').innerText(),/Thẻ khác/)
  await tab.close();await btn('undo').click()
 }
 for(let j=0;j<2;j++){
  const board=night(route,j),plan=solve(board,[board.start])
  const walk=async i=>{
   const d=plan[i]-plan[i-1],name='c'+plan[i]
   if(i%3===0)await btn(name).click()
   else if(i%3===1)await btn(name).tap()
   else await p.keyboard.press('Arrow'+({1:'Right','-1':'Left',5:'Down','-5':'Up'}[d]))
  }
  await walk(1);await walk(2)
  await p.reload();await entry()
  assert.match(await btn('c'+plan[2]).getAttribute('aria-label'),/đầu rồng/)
  for(let i=3;i<plan.length;i++)await walk(i)
  await layout('length'+j)
  if(width===390||width===768){
   await p.setViewportSize({width:height,height:width})
   await layout('turn'+j)
   await p.setViewportSize({width,height})
  }
  await btn('n9').click();await btn('test').press('Enter')
  assert.match(await p.locator('.rr p').innerText(),/Dây m/)
  await layout('mistake'+j)
  await btn('erase').tap()
  for(const [i,v] of lengths(board,plan).entries()){
   await btn('f'+i).press('Enter')
   for(const digit of String(v))await p.keyboard.press(digit)
  }
  await btn('test').tap()
  await btn('show').waitFor()
  await layout('gift'+j)
  await btn('show').click()
  await btn('show').waitFor()
  assert.match(await p.locator('.rr header').innerText(),/1\/4/)
  if(!j)await btn('swap').press('Enter')
 }
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!document.querySelector('.rr')&&document.activeElement?.dataset.nh==='ruoc')
 await p.reload();await entry()
 await btn('show').waitFor()
 assert.match(await p.locator('.rr header').innerText(),/1\/4/)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
