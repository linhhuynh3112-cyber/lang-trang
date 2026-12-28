// Serve dist at localhost:8000. Set CHROMIUM and optionally SHOTS.
import {chromium} from 'playwright-core'
import {newGame} from '../dist/world.js'
import {STORAGE_KEY as K,encodeSave} from '../dist/store.js'
import assert from 'node:assert/strict'
import {openGame,village} from './open-game.mjs';
const url=process.argv[2]||'http://127.0.0.1:8000/'
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--disable-webgl']})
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
 await act('learn');await snap('learn')
 await openGame(p,'prints')
 const enter=async(page=p)=>page.locator('[data-bp=rail]').click()
 await enter()
 const button=(k,page=p)=>page.locator('[data-rt="'+k+'"]')
 let i=0
 const go=async(...keys)=>{
  for(const k of keys){
   const el=button(k);i++
   if(i%3===0)await el.press('Enter')
   else if(i%3===1)await el.tap()
   else await el.click()
  }
 }
 const check=async n=>{
  const layout=await p.locator('.rt').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(a=>[a.offsetHeight,a.offsetWidth]))])
  assert.ok(layout[0]<=0&&layout[1]<=1&&layout[2]>=44,[width,n,...layout].join(' '))
 }
 const part=async n=>go(...String(n),'send')
 const panel=()=>p.locator('.rt .bp-panel').innerText()
 await check('first');await snap('first')
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await act('learn',tab);await openGame(tab,'prints');await enter(tab)
  await go('r0');await button('r1',tab).click()
  assert.match(await tab.locator('.rt').innerText(),/Thẻ khác/)
  await tab.close();await go('r0')
 }
 await go('add');await check('wrong');assert.match(await panel(),/Thư lẻ chỉ/)
 await go('mul');await part(14);await check('part');assert.match(await panel(),/Thừa/)
 await go('erase','erase');await part(9);await part(11)
 assert.match(await panel(),/thiếu 3/)
 // First route, intermediate count, switches after the forced detour, second count, target.
 const solutions=[
  ['2',12,'2',12,14],['2',6,'12',8,24],['0',10,'0',6,14],['1',6,'2',10,30],
  ['01',6,'2',9,13],['02',7,'0',7,21],['01',15,'02',12,21],['0',12,'0',9,36]
 ]
 for(const [index,[start,x,end,y,total]] of solutions.entries()){
  const op=index%2?'add':'mul'
  const flip=keys=>go(...[...keys].map(j=>'r'+j))
  await flip(start);await go(op);await part(x);await check('sum'+index)
  if(index===1)await snap('grouped')
  await part(total)
  assert.match(await panel(),/lượt đầu/)
  if(width===768)assert.equal(await p.locator('.rt animateMotion').count(),0)
  await go('detour')
  if(!index){
   await p.keyboard.press('Escape');await p.reload();await act('learn');await openGame(p,'prints');await enter()
   assert.ok(await button('r1').isDisabled());await snap('lock')
  }
  await flip(end);await go(op);await check('count'+index);await part(y);await part(total)
  assert.match(await panel(),new RegExp((index+1)+'/8 vé'))
  await check('won'+index)
  if(!index){
   await go('again','r1','mul');await part(12);await part(14)
   await go('detour','r2','mul');await part(12);await part(14)
   assert.match(await panel(),/1\/8 vé/)
  }
  if(index<7)await go('next')
 }
 await go('map');await check('map');await snap('tickets')
 await go('exit');assert.equal(await p.evaluate(()=>document.activeElement.dataset.bp),'rail')
 await p.reload();await act('learn');await openGame(p,'prints');await enter();await go('map')
 assert.equal(await p.locator('.rt-ticket').count(),8)
 assert.deepEqual(village(await save()),village(orig));assert.deepEqual(errors,[])
 console.log('OK',width);await ctx.close()
}
}finally{await b.close()}
