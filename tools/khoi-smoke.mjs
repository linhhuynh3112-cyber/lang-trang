// The toy-block village: same camera and taps, a fallback when graphics fail, old phones.
// CHROMIUM=… node tools/khoi-smoke.mjs   (npm run build first; serves site by itself)
import assert from 'node:assert/strict';import http from 'node:http';import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {newGame} from '../dist/world.js';import {encodeSave,STORAGE_KEY} from '../dist/store.js';
const kinds={js:'text/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',webp:'image/webp'};
const server=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u==='/')u='/index.html';if(!existsSync('site'+u))return r.writeHead(404).end();r.writeHead(200,{'content-type':kinds[u.split('.').pop()]||'application/octet-stream'}).end(readFileSync('site'+u));});await new Promise(k=>server.listen(0,k));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),save=encodeSave(newGame('earth','valley','human','female',82)),url='http://127.0.0.1:'+server.address().port+'/';
try{for(const [width,height,old] of [[390,844],[768,1024],[390,844,true]]){
 const c=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce',serviceWorkers:'block'}),p=await c.newPage(),errors=[];p.setDefaultTimeout(45000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(([k,v,old])=>{if(!localStorage.getItem(k))localStorage.setItem(k,v);if(old){const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl2'?null:get.call(this,t,...a);};}},[STORAGE_KEY,save,!!old]);
 await p.goto(url);await p.waitForSelector('#scene[data-renderer=webgl]');await p.waitForTimeout(3500);
 for(const t of ['Tiếp tục chơi','Để im']){const x=p.getByText(t,{exact:true}).first();if(await x.isVisible().catch(()=>false))await x.tap();await p.waitForTimeout(400);}
 assert.equal(await p.locator('.world-3d').evaluate(e=>e.classList.contains('khoi')),!old);
 if(!old){
  // The turn button sits inside the folded compass, so press it from the page.
  for(let i=0;i<4;i++){await p.evaluate(()=>document.querySelector('[data-act=turn-world]').click());await p.waitForTimeout(400);}
  // The school of the first village stands at 1,-1. Tapping it opens the school, as before.
  const box=await p.locator('#scene').boundingBox();let opened=false;
  for(const [fx,fy] of [[.72,.5],[.66,.5],[.7,.46],[.62,.52],[.75,.53]]){await p.touchscreen.tap(box.x+box.width*fx,box.y+box.height*fy);await p.waitForTimeout(900);if(await p.locator('#build-callout > *').count()){opened=true;break;}}
  assert.ok(opened,'chạm vào làng phải mở bảng');await p.keyboard.press('Escape');
  await p.locator('.world-3d').evaluate(e=>e.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await p.waitForSelector('#scene[data-renderer=canvas]');
 }
 assert.deepEqual(errors,[]);console.log(width,old?'máy không có WebGL 2: dùng bộ vẽ trước':'đạt');await c.close();}
}finally{await browser.close();server.close();}
