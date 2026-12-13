// Serve dist on port 8000. CHROMIUM=/path/to/chromium node tools/mam-smoke.mjs
// Optional PORT (baseline), BASELINE=1, SHOTS=/path.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,
 args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio']});
try {
 const baseline=process.env.BASELINE==='1',port=process.env.PORT||8000;
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const shot=async id=>{if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+id+'.jpg',quality:88});};
 await page.route('**/__mam',r=>r.fulfill({contentType:'text/html',
  body:'<meta charset="utf-8"><style>body{margin:0} canvas{position:absolute;width:100vw;height:100vh}</style><canvas id="scene"></canvas>'}));
 await page.goto('http://127.0.0.1:'+port+'/__mam');
 await page.evaluate(async()=>{
  const {Scene}=await import('./scene.js'),{newGame}=await import('./world.js');
  Date.now=()=>1797105600000;
  const s=new Scene(document.querySelector('#scene'),()=>{},'detail');
  s.paused=true;s.skyPreset='sun';s.renderScale=1;s.size();
  const v=newGame('earth','valley','human','female',82).worlds.earth;
  s.use(v,'human',true,0,0);
  const original=JSON.stringify(v);
  window.frame=(time,zoom=2.7,yaw=0,reduce=false)=>{
   Object.assign(s,{cx:-1.04,cy:-2.02,zoom,yaw,reduce});
   s.draw(time);
   const actors=s.peopleOnScreen.filter(({p})=>p.cartIcon||p.id===0);
   const lead=actors.find(({p})=>p.cartIcon)?.p;
   if(!s.world||s.world.gl?.getError())throw Error('WebGL failed');
   return {stage:lead?.mam?.phase,actors:actors.length,stable:JSON.stringify(v)===original};
  };
 });
 const scene=(...args)=>page.evaluate(args=>window.frame(...args),args);
 await scene(0,1.06);await shot(baseline?'goc-106':'moi-106');
 await scene(0);await shot(baseline?'goc-270':'moi-270');
 if(!baseline){
  for(const [i,[t,stage]] of [[250,'carry'],[870,'drop'],[1480,'drop'],[2250,'point'],[2850,'look-up'],[3570,'wait']].entries()){
   assert.deepEqual(await scene(t),{stage,actors:1,stable:true});
   await shot('tu-the-'+i);
  }
  for(let i=0;i<4;i++){
   assert.equal((await scene(3570,2.7,i*Math.PI/2)).stage,'wait');
   await shot('goc-'+i);
  }
  assert.equal((await scene(3570,2.7,0,true)).stage,'wait');
  await shot('giam-chuyen-dong');
  assert.deepEqual(errors,[]);
 }
 await context.close();
 console.log(baseline?'Baseline captured':'Six rendered poses, four angles, reduced motion; one Mầm, no save changes.');
}finally{await browser.close();}
