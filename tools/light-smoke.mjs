// Serve dist at localhost:8000. Set CHROMIUM and optionally SHOTS.
import {chromium} from 'playwright-core'
import {newGame} from '../dist/world.js'
import {STORAGE_KEY as K,encodeSave} from '../dist/store.js'
import assert from 'node:assert/strict'
import {openGame} from './open-game.mjs';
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
 const enter=async(page=p)=>{
  await openGame(page,'market')
  await page.locator('[data-fm=pilot]').click()
  await page.locator('[data-pilot=light]').click()
 }
 await enter()
 const button=(k,page=p)=>page.locator('[data-lt="'+k+'"]')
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
  const layout=await p.locator('.lt').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,
   Math.min(...[...el.querySelectorAll('button')].flatMap(a=>[a.offsetHeight,a.offsetWidth]))])
  assert.ok(layout[0]<=0&&layout[1]<=1&&layout[2]>=44,[width,n,...layout].join(' '))
 }
 const status=()=>p.locator('.lt [role=status]').innerText()
 await check('open')
 if(width===390){
  const tab=await ctx.newPage()
  await tab.goto(url);await enter(tab)
  await go('left');await button('right',tab).click()
  assert.match(await tab.locator('.lt').innerText(),/Thẻ khác/)
  await tab.close()
 }
 const rows=[
  ['east','right',70,60],['west','left',130,80],['east','right',90,40],['east','left',40,110],
  ['west','right',110,120],['east','left',60,150],['east','right',140,100],['west','left',50,100]
 ]
 const send=n=>go(...String(n),'test')
 for(const [index,[dir,zero,angle,beam]] of rows.entries()){
  await go('fit');assert.match(await status(),/Tâm lệch/)
  await go(dir,zero==='left'?'right':'left','fit')
  assert.match(await status(),/Tâm đã đúng/);await check('fit')
  await go(zero,'fit');await check('read')
  if(index===0){
   await send(110);assert.match(await status(),/ngược phía/)
   await snap('wrong');await go('erase','erase','erase')
  }
  await send(angle);await check('aim')
  await go('shine');assert.match(await status(),/Góc/)
  if(index===0){
   await p.keyboard.press('ArrowRight')
   await p.keyboard.press('Escape');await p.reload();await enter()
   await go('cw','cw')
  }else{
   const [x,y]=await p.locator('.lt svg').evaluate((el,[angle,center])=>{
    const a=angle*Math.PI/180
    const pt=new DOMPoint(280+38*center+160*Math.cos(a),282-160*Math.sin(a)).matrixTransform(el.getScreenCTM())
    return [pt.x,pt.y]
   },[beam,[1,-1,0][index%3]])
   await p.touchscreen.tap(x,y)
  }
  if(index===1)await snap('beam')
  await go('shine');await check('home')
  assert.match(await status(),new RegExp((index+1)+'/8 sao'))
  if(width===768)assert.equal(await p.locator('.lt animateTransform').count(),0)
  if(index===2)await snap('home')
  if(index!==7)await go('next')
 }
 await go('list');await check('list');await snap('map')
 await go('v0','again','west','left','fit')
 await send(40);await go('ccw','ccw','shine')
 assert.match(await status(),/8\/8 sao/)
 await go('exit');assert.equal(await p.evaluate(()=>document.activeElement.dataset.pilot),'light')
 await p.reload();await enter();await go('list')
 assert.equal(await p.locator('.lt-chart button').filter({hasText:'★'}).count(),8)
 assert.equal(await save(),orig);assert.deepEqual(errors,[])
 console.log('OK',width);await ctx.close()
}
}finally{await b.close()}
