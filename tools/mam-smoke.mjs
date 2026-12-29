// Serve dist on port 8000. CHROMIUM=/path/to/chromium node tools/mam-smoke.mjs
// Optional PORT (baseline), BASELINE=1, SHOTS=/path.
import {writeFile} from 'node:fs/promises';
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
  window.sample=()=>{
   const out=document.createElement('canvas');out.width=390;out.height=844;
   const ctx=out.getContext('2d');
   for(const canvas of document.querySelectorAll('.world-3d,#scene'))ctx.drawImage(canvas,0,0,390,844);
   return out.toDataURL('image/jpeg',.91).split(',')[1];
  };
  window.pickCarrot=(x,y)=>{
   let hits=0;
   s.openCart=()=>hits++;
   s.pick(x,y);
   return hits;
  };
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
 console.log(await scene(0,1.06));await shot(baseline?'goc-106':'moi-106');
 await scene(0);await shot(baseline?'goc-270':'moi-270');
 if(!baseline){
  // Sample actual game time at 15 Hz, independent of host raster speed.
  if(process.env.FRAMES)for(let i=0;i<66;i++){
   const jpg=await page.evaluate(i=>{window.frame(i*1000/15);return window.sample();},i);
   await writeFile(process.env.FRAMES+'/'+i+'.jpg',Buffer.from(jpg,'base64'));
  }
  for(const [i,[t,stage]] of [[250,'carry'],[870,'drop'],[1480,'drop'],[2250,'point'],[2850,'look-up'],[3570,'wait']].entries()){
   assert.deepEqual(await scene(t),{stage,actors:1,stable:true});
   await shot('tu-the-'+i);
  }
  for(const zoom of [.52,1.06,1.44,2.7])for(let i=0;i<4;i++){
   assert.deepEqual(await scene(4500,zoom,i*Math.PI/2),{stage:'wait',actors:1,stable:true});
   // Visible orange root in the two reference views at CSS pixel scale.
   if(!i&&(zoom===1.06||zoom===2.7)){
    // Its place on screen follows the size of the villagers, so look around the middle.
    assert.ok(await page.evaluate(()=>{let n=0;for(let x=170;x<=240;x+=3)for(let y=370;y<=430;y+=3)n+=window.pickCarrot(x,y);return n;})>0);
   }
   await shot('goc-'+zoom+'-'+i);
  }
  const phases=new Set();
  for(let t=0;t<=4000;t+=200){
   const step=await scene(t,1.06);
   assert.ok(step.stable&&step.actors===1);
   phases.add(step.stage);
  }
  assert.deepEqual([...phases],['carry','drop','point','look-up','wait']);
  assert.equal((await scene(3570,2.7,0,true)).stage,'wait');
  await shot('giam-chuyen-dong');
  assert.deepEqual(errors,[]);
 }
 await context.close();
 console.log(baseline?'Baseline captured':'Six rendered poses, four angles, reduced motion; one Mầm, no save changes.');
}finally{await browser.close();}
