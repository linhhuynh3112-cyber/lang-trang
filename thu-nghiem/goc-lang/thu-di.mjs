// Real loop, real touch: joystick, tap, talk, day, meter, and a sweep that walks everywhere.
import http from 'node:http';import {readFileSync,existsSync} from 'node:fs';import {createRequire} from 'node:module';import assert from 'node:assert';
const {chromium}=createRequire(import.meta.url)('../../node_modules/playwright-core');
const server=http.createServer((q,r)=>{const p='.'+(q.url==='/'?'/index.html':q.url);if(!existsSync(p))return r.writeHead(404).end();r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':'text/html'}).end(readFileSync(p));});await new Promise(k=>server.listen(0,k));
const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const errs=[];
for(const [w,h] of [[390,844],[768,1024]]){const p=await b.newPage({viewport:{width:w,height:h},hasTouch:true,isMobile:true});p.setDefaultTimeout(90000);p.on('pageerror',e=>errs.push(e.message));
 await p.route('https://cdn.jsdelivr.net/npm/three@0.180.0/**',r=>r.fulfill({contentType:'text/javascript',body:readFileSync('node_modules/three/'+r.request().url().split('three@0.180.0/')[1])}));await p.route('https://fonts.g*/**',r=>r.abort());
 await p.goto('http://127.0.0.1:'+server.address().port+'/#thu');await p.waitForFunction(()=>self.lang);await p.waitForTimeout(900);
 const out=await p.evaluate(()=>{const L=self.lang,pos=()=>[L.hero.position.x,L.hero.position.z],real=L.r.render;L.r.render=()=>{};const run=n=>{for(let i=0;i<n;i++)L.frame(performance.now(),.033);};const o={};
  const can=document.querySelector('#can'),q=can.getBoundingClientRect();can.setPointerCapture=()=>{};const ev=(t,x,y,el=can)=>el.dispatchEvent(new PointerEvent(t,{pointerId:5,clientX:x,clientY:y,bubbles:true}));
  L.set({at:[2.2,7.5],yaw:0,tilt:.3,zoom:6.6});let a=pos();ev('pointerdown',q.left+q.width/2,q.top+4);run(45);ev('pointerup',0,0);o.joy=Math.hypot(pos()[0]-a[0],pos()[1]-a[1]);a=pos();run(20);o.rest=Math.hypot(pos()[0]-a[0],pos()[1]-a[1]);
  const v=document.querySelector('#canh');v.setPointerCapture=()=>{};L.set({at:[2,4],yaw:0});run(2);a=pos();ev('pointerdown',innerWidth*.6,innerHeight*.45,v);ev('pointerup',innerWidth*.6,innerHeight*.45,v);run(60);o.tap=Math.hypot(pos()[0]-a[0],pos()[1]-a[1]);
  dispatchEvent(new KeyboardEvent('keydown',{key:'w'}));a=pos();run(20);dispatchEvent(new KeyboardEvent('keyup',{key:'w'}));o.key=Math.hypot(pos()[0]-a[0],pos()[1]-a[1]);
  // Cross the bridge, climb into the communal house, pass the gate.
  const walk=(from,yaw,n)=>{L.set({at:from,yaw});dispatchEvent(new KeyboardEvent('keydown',{key:'w'}));run(n);dispatchEvent(new KeyboardEvent('keyup',{key:'w'}));return [...pos(),L.hero.position.y].map(x=>+x.toFixed(1));};
  o.bridge=walk([-6,4],Math.PI/2,110);o.house=walk([3,-6],0,55);o.gate=walk([2.6,18],Math.PI,50);
  L.set({at:[-3.2,6.6]});run(3);o.talk=!document.querySelector('#gap').hidden;document.querySelector('#gap').click();o.said=document.querySelector('#noi p').textContent;L.r.render=real;L.frame(performance.now(),.03);return o;});
 console.log(w,JSON.stringify(out));await p.screenshot({path:`/tmp/r/3d-may-${w}.png`});
 const over=await p.evaluate(()=>[...document.querySelectorAll('button,#can')].filter(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed').filter(e=>!e.closest('dialog:not([open])')&&!e.hidden).map(e=>{const r=e.getBoundingClientRect();return [e.id||e.dataset.day,r.left,r.right,r.height];}).filter(([,l,r,h])=>l<0||r>innerWidth||h<44));assert.deepEqual(over,[]);
 await p.click('#noi');await p.click('#do');await p.screenshot({path:`/tmp/r/3d-do-${w}.png`});
 assert(out.joy>3&&out.rest<.6&&out.tap>.8&&out.key>.8&&out.talk);await p.close();}
assert.deepEqual(errs,[]);await b.close();server.close();console.log('đạt');
