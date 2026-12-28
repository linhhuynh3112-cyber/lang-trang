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
 const old=JSON.stringify({step:3,round:1,path:[2,1,0],first:[0,2,0],earned:true})
 await p.evaluate(v=>localStorage.setItem('lang-canh-lac-v1-3',v),old)
 const open=async(page=p)=>{
  await enter(page)
  await page.locator('[data-nh=twin]').click()
 }
 const button=(k,page=p)=>page.locator('[data-tw="'+k+'"]')
 const press=async(...keys)=>{
  for(const k of keys)await button(k).press('Enter')
 }
 const race=async()=>{
  await press('go')
  if(width!==768)await press('end')
 }
 const layout=async n=>{
  await snap(n)
  const problems=await p.locator('.tw').evaluate(el=>{
   const result=[]
   if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)result.push([el.scrollHeight,el.clientHeight])
   const buttons=[...el.querySelectorAll('button,input')].map(b=>b.getBoundingClientRect())
   buttons.forEach((b,i)=>{
    if(b.width<44||b.height<44||buttons.slice(i+1).some(c=>b.left<c.right&&b.right>c.left&&b.top<c.bottom&&b.bottom>c.top))result.push(b.toJSON())
   })
   return result
  })
  assert.deepEqual(problems,[],width+' '+n+' '+JSON.stringify(problems))
 }
 await open()
 const note=()=>p.locator('.tw [role=status]').innerText()
 const index=[390,768,844,1280].indexOf(width)
 const select='p'+index
 await press(select)
 await layout('start')
 await race()
 assert.match(await note(),/muộn/)
 await layout('late')
 const mask=async()=>{
  const lamps=await p.locator('.tw-lamps button').evaluateAll(els=>els.map(e=>e.dataset.boat))
  assert.equal(lamps.length,6)
  return lamps.reduce((m,b,i)=>m+(b==='0'?1<<i:0),0)
 }
 const change=async target=>{
  const diff=(await mask())^target
  for(let i=0;i<6;i++)if(diff&(1<<i))await press('l'+i)
  assert.equal(await mask(),target)
 }
 if(width===390){
  const page=await ctx.newPage()
  await page.goto(url);await open(page);await button(select,page).tap()
  await button('l0').tap()
  await button('l1',page).press('Enter')
  assert.match(await page.locator('.tw [role=status]').innerText(),/Thẻ khác/)
  assert.equal(await mask(),20)
  await page.close()
 }
 await change([13,13,13,10][index])
 await race()
 assert.match(await note(),/Nước đổi/)
 await layout('tide')
 await p.reload();await open();await press(select)
 assert.match(await note(),/Nước đổi/)
 await change([25,35,3,28][index])
 await race()
 await layout('win')
 const slider=p.locator('.tw input')
 await slider.press('Home')
 assert.match(await note(),/chưa rời bến/)
 await slider.press('End');await slider.press('ArrowLeft')
 assert.match(await note(),/đang thắp đèn/)
 await slider.press('End')
 assert.match(await note(),/Nhận đèn/)
 const raceKey='lang-doi-thuyen-v1-'+index
 const raceSave=()=>p.evaluate(k=>localStorage.getItem(k),raceKey)
 const before=await raceSave()
 const {signals}=await import('../dist/glow-grade4.js')
 const {journey}=await import('../dist/twin-grade4.js')
 const [a,c]=signals(journey(index,0),JSON.parse(before))
 const gl=(k,page=p)=>page.locator('[data-gl="'+k+'"]')
 const dial=k=>p.locator('[data-key="'+k+'"]')
 const set=async(start,span)=>{
  await dial('start').fill(String(start))
  await dial('span').fill(String(span))
 }
 const check=async n=>{
  await snap(n)
  const dims=await p.locator('.gl').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button,input')].flatMap(n=>[n.offsetWidth,n.offsetHeight]))])
  assert.ok(dims[0]<=1&&dims[1]<=1&&dims[2]>=44,[width,n,...dims].join(' '))
 }
 const fly=async()=>{
  await gl('go').press('Enter')
  await p.waitForFunction(()=>!document.querySelector('.gl [disabled]'))
 }
 await press('glow')
 await check('forest')
 for(const name of ['Lúc bật','Sáng trong'])assert.equal(await p.getByRole('slider',{name,exact:true}).count(),1)
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await open(tab);await button(select,tab).tap();await button('glow',tab).tap()
  await gl('start+').tap();await gl('span+',tab).tap()
  assert.match(await tab.locator('.gl p').innerText(),/Thẻ khác/)
  await tab.close()
 }
 await set(a.from+5,a.to-a.from);await fly()
 assert.match(await p.locator('.gl p').innerText(),/muộn/)
 await gl('start-').click();await fly()
 await gl('next').tap()
 await set(c.from,c.to-c.from-5)
 await fly()
 assert.match(await p.locator('.gl p').innerText(),/tắt sớm/)
 await check('short')
 await p.reload();await open();await press(select,'glow')
 assert.equal(await dial('start').inputValue(),String(c.from))
 await dial('span').press('ArrowRight');await fly()
 await gl('reset').waitFor()
 await check('nest')
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>document.activeElement.dataset.tw==='glow')
 assert.match(await button('glow').innerText(),/★/)
 await press('glow')
 await gl('reset').click();await gl('back').click()
 await p.waitForFunction(()=>document.activeElement.dataset.tw==='glow')
 assert.match(await button('glow').innerText(),/★/)
 assert.equal(await raceSave(),before)
 await press('ports')
 assert.equal(await p.locator('.tw .tw-lit').count(),1)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log(width,height,'OK',JSON.parse(orig).wallet)
 await ctx.close()
}
}finally{await b.close()}
