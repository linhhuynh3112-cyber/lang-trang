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
 const {request}=await import('../dist/tre-grade4.js')
 const q=request(route,0,false),q2=request(route,0,true)
 const legacy=JSON.stringify({mask:25,phase:2,round:0,earned:true})
 await p.evaluate(v=>localStorage.setItem('lang-doi-thuyen-v1-0',v),legacy)
 const layout=async(name,selector='.tre')=>{
  await snap(name)
  const problems=await p.locator(selector).evaluate(el=>{
   const buttons=Array.from(el.querySelectorAll('button,input'),b=>b.getBoundingClientRect())
   return [el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
    buttons.filter((b,i)=>b.width<44||b.height<44||b.bottom>innerHeight+1||b.top<0||
     buttons.slice(i+1).some(c=>b.left<c.right&&b.right>c.left&&b.top<c.bottom&&b.bottom>c.top)).length]
  })
  assert.ok(problems.every(n=>n===0),[width,name,...problems].join(' '))
 }
 const btn=(k,page=p)=>page.locator('[data-tre="'+k+'"]')
 const press=k=>btn(k).press('Enter')
 const entry=async(page=p)=>{
  await enter(page)
  if(page===p)await layout('entry','.nh')
  await page.locator('[data-nh=tre]').tap()
  await btn('r'+route,page).tap()
 }
 const cut=k=>p.getByRole('slider',{name:'Vết '+k})
 const set=async q=>{
  await cut('B').fill(String(q.marks[2]-q.marks[0]))
  await cut('A').fill(String(q.marks[1]-q.marks[0]))
 }
 const status=()=>p.locator('.tre [role=status]').innerText()
 await entry()
 await layout('start')
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await entry(tab)
  await btn('b+').tap();await btn('a+',tab).click()
  assert.match(await tab.locator('.tre p').innerText(),/Thẻ khác/)
  await tab.close();await btn('b-').tap()
 }
 await press('go')
 assert.match(await status(),/thiếu|thừa/)
 await layout('error')
 await set(q)
 await press('go')
 await layout('walk')
 await btn('next').click()
 await layout('pins')
 const n=q2.ask
 await press('p'+n)
 const bad=(n+2)%4
 await press('p'+bad);await press('measure')
 assert.match(await status(),/chưa kẹp/)
 await btn('p'+bad).tap()
 await p.reload();await entry()
 assert.equal(await btn('p'+n).getAttribute('aria-pressed'),'true')
 await press('p'+(n+1));await press('measure')
 await press('go')
 assert.match(await status(),/thiếu|thừa/)
 await layout('moved')
 await set(q2);await press('go')
 await p.waitForTimeout(1800);await layout('win')
 assert.match(await p.locator('.tre h2').innerText(),/nhận/)
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!document.querySelector('.tre')&&document.activeElement?.dataset.nh==='tre')
 assert.match(await p.locator('[data-nh=tre]').innerText(),/1\/4/)
 await p.reload();await entry()
 await press('again');await press('list')
 assert.match(await p.locator('.tre header').innerText(),/1\/4/)
 assert.equal(await p.evaluate(()=>localStorage.getItem('lang-doi-thuyen-v1-0')),legacy)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
