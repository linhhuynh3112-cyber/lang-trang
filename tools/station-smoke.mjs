// Run from the repository: node tools/station-smoke.mjs [dist|site] [game]
// Plays every stage of every station game with real taps. SHOTS=folder keeps pictures.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {hash} from '../dist/question-bank.js';
import {dice,solution,blank,judge} from '../dist/station-rules.js';
import {movers} from '../dist/st-movers.js';
import {flyers} from '../dist/st-flyers.js';
import {bakery,stall,census} from '../dist/st-math.js';
import {train4} from '../dist/st-vi.js';
import {nature} from '../dist/st-khoa.js';
import {craft} from '../dist/st-cong.js';
import {journey} from '../dist/st-sudia.js';
import {gameById} from '../dist/fest-list.js';

const root=process.argv[2]||'dist',only=process.argv[3],all=[movers,flyers,bakery,stall,census,train4,nature,craft,journey].filter(g=>!only||g.id===only);
const types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',woff2:'font/woff2',mp3:'audio/mpeg',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{
 const path=root+(q.url.split('?')[0]==='/'?'/index.html':q.url.split('?')[0]);
 if(path.includes('..')||!existsSync(path)){r.writeHead(404).end();return;}
 r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));
}).listen(0,'127.0.0.1');
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const sizes=[[390,844],[768,1024],[844,390],[1280,800]].filter(([w])=>!process.env.WIDTH||+process.env.WIDTH===w);
try{
 for(const [width,height] of sizes){
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:width<1000,reducedMotion:'reduce'});
  ctx.setDefaultTimeout(30000);
  const p=await ctx.newPage(),errors=[],odd=new Set();
  p.on('pageerror',e=>errors.push(e.stack));
  p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});if(process.env.LOUD)p.on('console',m=>console.log(m.text()));
  await p.goto(url);await p.waitForSelector('[data-act=fest]');await p.evaluate(()=>localStorage.setItem('lang-mo-het-tro-v1','1'));
  if(width===390){
   await p.waitForFunction(async()=>{const r=await navigator.serviceWorker.getRegistration();return !!r?.active;});
   await p.reload();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);await p.waitForSelector('[data-act=fest]');await p.waitForTimeout(800);await ctx.setOffline(true);
  }
  const b=k=>p.locator(`.st [data-st="${k}"]`).first(),tap=k=>b(k).click();
  const look=async name=>{
   const bad=await p.locator('.st').evaluate(el=>{
    const out=[],body=el.querySelector('.st-body');
    if(body.scrollWidth>body.clientWidth+1)out.push('tràn ngang');
    for(const x of el.querySelectorAll('button')){const r=x.getBoundingClientRect();if(r.width&&(r.width<43.5||r.height<43.5))out.push('nút nhỏ '+x.dataset.st+' '+Math.round(r.width)+'×'+Math.round(r.height));
     if(x.scrollWidth>x.clientWidth+2&&!x.matches('.st-spot'))out.push('chữ tràn '+x.dataset.st);}
    const f=el.querySelector('footer');if(f&&f.getBoundingClientRect().bottom>innerHeight+1)out.push('chân trang khuất');
    return out;
   });
   for(const x of bad)odd.add(name+': '+x);
  };
  const saved=id=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),'lang-tram-'+id+'-v1');
  async function solve(s){
   const v=solution(s);
   switch(s.type){
    case 'choice':await tap('pick-'+v);break;
    case 'input':case 'write':await p.locator('.st [data-st-input]').fill(v);break;
    case 'order':for(const i of v)await tap('add-'+i);break;
    case 'multi':for(const i of v)await tap((s.scene?'spot-':'tick-')+i);break;
    case 'sort':for(const [i,bin] of Object.entries(v)){if(await b('hold-'+i).getAttribute('aria-pressed')!=='true')await tap('hold-'+i);await tap((s.scene?'spot-':'bin-')+bin);}break;
    case 'colour':for(const [i,c] of Object.entries(v)){if(await b('paint-'+c).getAttribute('aria-pressed')!=='true')await tap('paint-'+c);await tap('spot-'+i);}break;
    case 'chart':for(const [i,n] of v.entries())for(let k=0;k<n;k++)await tap('up-'+i);break;
    case 'cut':for(const [i,[,den]] of s.bars.entries())for(let k=den;k<v[i];k+=den)await tap('more-'+i);break;
    case 'balance':{const [x,y]=s.start;for(let k=0;k<Math.abs(x);k++)await tap(x>0?'wind-3':'wind-1');for(let k=0;k<Math.abs(y);k++)await tap(y>0?'wind-0':'wind-2');break;}
    case 'speak':await tap('said');return;
   }
   await tap('check');
  }
  await p.locator('[data-act=fest]').click();await p.waitForSelector('.ft');
  for(const g of all){
   await p.locator('[data-ft=tab-'+gameById[g.id].subject+']').click();
   await p.locator('.ft-grid [data-ft=play-'+g.id+']').click();await p.waitForSelector('.st.from-fest');await look(g.id);
   if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${g.id}.jpg`,type:'jpeg',quality:80});
   for(const [i,stage] of g.stages.entries()){
    const steps=stage.build(dice(hash([g.id,String(i),0].join('|'))));
    await tap('stage-'+i);
    for(const [at,s] of steps.entries()){
     await look(g.id+' '+i+'.'+at+' '+s.type);
     if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${g.id}-${i}-${at}-${s.type}.jpg`,type:'jpeg',quality:70});
     if(at===0&&i===0){
      // An empty answer is refused, and leaving keeps the place.
      if(s.type!=='speak'){await tap('check');assert.match(await p.locator('.st [role=status]').getAttribute('class'),/bad/);}
      await tap('home');assert.equal(await p.locator('.st-label em').count(),1);await tap('stage-0');
     }
     await solve(s);
     assert.equal(await p.locator('.st [role=status].ok').count(),1,g.id+' '+i+'.'+at+' '+s.prompt);
     await look(g.id+' '+i+'.'+at+' xong');
     await tap('next');
    }
    await p.waitForSelector('.st-end');
    assert.ok((await saved(g.id)).won.includes(i),g.id+' '+i);
    if(!i&&process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${g.id}-xong.jpg`,type:'jpeg',quality:80});
    await tap('home');
   }
   for(const k of (g.exams||[]).keys()){
    await tap('exam-'+k);let n=0;
    while(!await p.locator('.st-end').count()){await tap('check');await tap('check').catch(()=>{});if(++n>40)throw Error('Thi thử không kết thúc');}
    assert.match(await p.locator('.st-end h2').innerText(),/^\d\/5 khiên/);await look(g.id+' thi '+k);await tap('home');
   }
   await tap('exit');await p.waitForSelector('.st',{state:'detached'});
   assert.equal(await p.locator('.ft-grid [data-ft=play-'+g.id+'] .full').count(),1,g.id);
   console.log(width,g.id,'đủ',g.stages.length);
  }
  assert.deepEqual(errors.filter(e=>!/ERR_INTERNET_DISCONNECTED|ERR_FAILED/.test(e)),[]);
  assert.deepEqual([...odd],[]);
  await ctx.close();
 }
}finally{await browser.close();server.close();}
