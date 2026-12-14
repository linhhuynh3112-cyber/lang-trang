// Serve either dist at :8000. Set SHOTS to an empty output directory and
// CHROMIUM to the executable. Uses isolated fixtures, no production saves.
// Hide only the annotation layer for an unaided comparison of the meshes.
import {chromium} from 'playwright-core';
if(!process.env.SHOTS)throw Error("Set SHOTS to the output directory");
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
 p.on('pageerror',console.error);
 await p.route('**/__art',r=>r.fulfill({contentType:'text/html',body:'<style>body{margin:0} canvas{position:absolute;width:100vw;height:100vh}#scene{visibility:hidden}</style><canvas id="scene"></canvas>'}));
 await p.goto('http://127.0.0.1:8000/__art');
 await p.evaluate(async()=>{
  const {Scene}=await import('./scene.js'),{makeVillage,newGame}=await import('./world.js');
  Date.now=()=>1797105600000;
  const s=window.s=new Scene(document.querySelector('#scene'),()=>{},'detail');
  s.paused=true;s.skyPreset='sun';s.renderScale=1;s.size();
  window.setup=(planet,age)=>{
   const v=planet==='earth'?newGame('earth','valley','human','female',82).worlds.earth:makeVillage(planet,'plateau',44);
   if(age===3)for(let i=-4;i<=1;i++)v.buildings[i+',2']={type:'house',level:2,x:i,y:2};
   s.use(v,'human',true,0,age);s.nextEvent=Infinity;s.draw(0);
  };setup('earth',0);
 });
 await p.waitForTimeout(400);
 async function snap(name,zoom,cx=-1.04,cy=-2.02,t=4000,turn=0,skyPreset='sun',reduce=false){
 const info=await p.evaluate(({zoom,cx,cy,t,turn,skyPreset,reduce})=>{
   Object.assign(s,{zoom,cx,cy,yaw:turn*Math.PI/2,skyPreset,reduce,renderSky:null});
   s.draw(t);if(!s.world)throw Error('WebGL');
   return s.residentPoses.filter(a=>a.mam||a.working).map(a=>[a.id,a.x,a.y,a.mam?.phase,a.role])
 },{zoom,cx,cy,t,turn,skyPreset,reduce});
 console.log(name,JSON.stringify(info));
 await p.screenshot({path:process.env.SHOTS+'/'+name+'.jpg',quality:89});
 }
 for(let z of [52,106,144,270])await snap('z'+z,z/100);
 for(let t of [400,1150,2280,3700])await snap('m'+t,2.7,-1.42,-2.55,t);
 for(let i=0;i<4;i++)await snap('r'+i,1.44,-1,-1,4000,i,'night',true);
 await snap('bank',2,4.6,1);
 for(const [planet,age] of [['earth',3],['moon',6],['mars',7]]){
  await p.evaluate(a=>setup(...a),[planet,age]);await snap(planet,1.44,-1,0)
 }
}finally{await b.close()}
