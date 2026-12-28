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
 const bp=(k,page=p)=>page.locator('[data-bp='+k+']')
 let i=0
 const go=async(...keys)=>{for(const k of keys){let l=bp(k);i++;if(i%3===0)await l.press('Enter');else if(i%3===1)await l.tap();else await l.click()}}
 const check=async n=>{
 const layout=await p.locator('.bp').evaluate(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight,Math.min(...[...el.querySelectorAll('button')].flatMap(a=>[a.offsetHeight,a.offsetWidth]))])
 assert.ok(layout[0]<=0&&layout[1]<=1&&layout[2]>=44,[width,n,...layout].join(' '))
 }
 await check(0);await snap('first')
 if(width===390){
  const tab=await ctx.newPage();await tab.goto(url);await act('learn',tab);await openGame(tab,'prints')
  await go('w0');await bp('w2',tab).click()
  assert.match(await tab.locator('.bp').innerText(),/Thẻ khác/)
  await tab.close()
 }
 let j=0
 // Independent solutions: time, place, subject, action, evidence, revision slot and new value.
 for(const [a,b,c,d,proof,slot,value] of [[0,2,0,0,0,1,1],[2,1,1,1,3,2,2],[1,1,2,0,2,0,0],[0,0,1,2,1,3,0],[2,0,2,1,3,1,2],[1,2,0,2,1,2,1],[1,0,1,0,0,3,1],[0,1,2,2,2,0,1]]){
  await go('w'+a,'s1','w'+b,'s2','w'+c,'s3')
  if(!j){await go('w1','check');await snap('err');assert.match(await p.locator('.bp-panel').innerText(),/tùng/)}
  await go('w'+d,'check','c'+((proof+1)%4));await check('proof'+j)
  assert.match(await p.locator('.bp-panel').innerText(),/trả lời/)
  if(!j)await snap('proof')
  await go('c'+proof)
  if(!j){
   await p.keyboard.press('Escape');await p.reload();await act('learn');await openGame(p,'prints')
   await go('w2','check')
   assert.match(await p.locator('.bp-panel').innerText(),/không đổi/)
   await go('w0');await snap('news')
  }
  await go('s'+slot,'w'+value);await check('edit'+j)
  if(!j)await snap('fixed')
  await go('check')
  assert.match(await p.locator('.bp-panel').innerText(),new RegExp((j+1)+'/8'))
  if(!j){
   if(width===768)assert.equal(await p.locator('.bp-seal').evaluate(el=>getComputedStyle(el).animationName),'none')
   await snap('stamp');await snap('mid');await p.waitForTimeout(600);await snap('win')
   await go('again','w0','s1','w2','s2','w0','s3','w0','check','c0','s1','w1','check')
   assert.match(await p.locator('.bp-panel').innerText(),/1\/8/)
  }
  if(j===1)await snap('pair')
  await check('done'+j)
  j++
  if(j<8)await go('next')
 }
 await go('album');await check('album');await snap('album');await go('exit')
 await p.reload();await act('learn');await openGame(p,'prints');await go('album')
 assert.equal(await p.locator('.bp-book svg').count(),8)
 await go('exit');await openGame(p,'cloud')
 for(const k of ['a0','a0','a1','check','d2','d3','check','b0','b2','check','print'])await p.locator('[data-cm='+k+']').click()
 assert.match(await p.locator('.bp').innerText(),/Bản Đào · Tin 1/)
 await go('exit')
 await p.waitForSelector('.cm [data-cm=print]')
 assert.match(await p.locator('.cm').innerText(),/1\/4 cờ/)
 assert.deepEqual(village(await save()),village(orig))
 assert.deepEqual(errors,[]);console.log('OK',width);await ctx.close()
}
}finally{await b.close()}
