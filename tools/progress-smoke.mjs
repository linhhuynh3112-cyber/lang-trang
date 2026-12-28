// node tools/progress-smoke.mjs [dist|site]. Leaves an exam half way, reloads,
// then carries a village file with stars to a second device that has its own.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {solution} from '../dist/station-rules.js';
import {paper} from '../dist/exam.js';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave,STORAGE_KEY} from '../dist/store.js';

const root=process.argv[2]||'dist',types={js:'text/javascript',css:'text/css',html:'text/html',webp:'image/webp',png:'image/png',woff2:'font/woff2',webmanifest:'application/json'};
const server=http.createServer((q,r)=>{const u=q.url.split('?')[0],path=root+(u==='/'?'/index.html':u);if(path.includes('..')||!existsSync(path)){r.writeHead(404).end();return;}r.writeHead(200,{'content-type':types[path.split('.').pop()]||'text/plain'}).end(readFileSync(path));}).listen(0,'127.0.0.1');
await new Promise(done=>server.on('listening',done));
const url='http://127.0.0.1:'+server.address().port+'/',browser=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const won=list=>JSON.stringify({won:list,turns:{},draft:null,best:{}});
function village(){const s=newGame('earth','valley','human','female',82);for(const k of ['math','vi','en'])s.counts[k]=9;s.road={solved:['hole','jugs'],passed:0,tries:0,home:false};s.dino={name:'Bông',care:0,day:'',done:[]};return s;}
async function device(size,rows={}){
 const ctx=await browser.newContext({viewport:size,hasTouch:true,serviceWorkers:'block',acceptDownloads:true});ctx.setDefaultTimeout(25000);
 const p=await ctx.newPage();p.said=[];p.errors=[];
 p.on('pageerror',e=>p.errors.push(e.stack));p.on('dialog',d=>{p.errors.push('hộp trình duyệt '+d.message());d.dismiss();});
 await p.addInitScript(([k,v,rows])=>{if(!localStorage.getItem('thu')){localStorage.setItem('thu','1');localStorage.setItem(k,v);localStorage.setItem('lang-sound-asked','1');for(const i in rows)localStorage.setItem(i,rows[i]);}},[STORAGE_KEY,encodeSave(village()),rows]);
 await p.goto(url);await ready(p);return p;
}
async function ready(p){await p.waitForSelector('#scene');await p.waitForTimeout(1200);const note=p.locator('dialog.game-update[open] button').last();if(await note.count())await note.click();}
async function enter(p){if(!await p.locator('dialog.panel[open]').count())await p.locator('#goal [data-act]').first().click();const go=p.locator('dialog[open] [data-act=road-go]');await go.waitFor();await go.click();}
const step=async p=>{await p.waitForSelector('dialog.st .st-dots');return p.locator('dialog.st .st-dots').getAttribute('aria-label');};
async function answer(p,s,{next=true}={}){
 const tap=k=>p.locator(`dialog.st [data-st="${k}"]`).first().click(),v=solution(s);
 if(s.type==='choice')await tap('pick-'+v);else if(s.type==='input')await p.fill('.st [data-st-input]',v);else if(s.type==='order')for(const i of v)await tap('add-'+i);
 else if(s.type==='multi')for(const i of v)await tap((s.scene?'spot-':'tick-')+i);
 else if(s.type==='sort')for(const [i,b] of Object.entries(v)){if(await p.locator(`dialog.st [data-st="hold-${i}"]`).first().getAttribute('aria-pressed')!=='true')await tap('hold-'+i);await tap((s.scene?'spot-':'bin-')+b);}
 else throw Error(s.type);
 await tap('check');if(next)await tap('next');
}
try{for(const size of [{width:390,height:844},{width:768,height:1024}]){
 const steps=paper(village(),0),total=steps.length;
 const a=await device(size,{'lang-tram-bakery-v1':won([0,1,2,3,4,5,6]),'lang-tram-train-v1':won([0,1,2]),'lang-lan-v1-lit0':'1'});
 await enter(a);assert.equal(await step(a),`Bước 1 trên ${total}`);
 for(const s of steps.slice(0,3))await answer(a,s);
 await answer(a,steps[3],{next:false});await a.click('dialog.st [data-st=home]');
 await enter(a);assert.equal(await step(a),`Bước 5 trên ${total}`,'Để sau giữ đúng câu');
 await a.reload();await ready(a);await enter(a);assert.equal(await step(a),`Bước 5 trên ${total}`,'tải lại giữ đúng câu');
 for(const s of steps.slice(4))await answer(a,s);
 await a.waitForSelector('dialog.rd');await a.reload();await ready(a);await enter(a);await a.waitForSelector('dialog.rd');assert.equal(await a.locator('dialog.st').count(),0,'bài đã xong vào thẳng câu đố cuối');
 await a.click('.rd [data-rd=exit]');await a.keyboard.press('Escape');
 // Open the fair once so its summary counts the stars, then export.
 const fair=async p=>{await p.click('.fest-invite');await p.waitForSelector('dialog.ft');const t=await p.locator('dialog.ft').innerText();await p.locator('dialog.ft header button').first().click();return /★ (\d+).*? · \d+\/(\d+) trò/.exec(t.replace(/\s+/g,' ')).slice(1).map(Number);};
 assert.deepEqual(await fair(a),[11,14]);
 await a.click('[data-act=settings]');await a.click('dialog [data-act=saves]');const wait=a.waitForEvent('download');await a.click('.save-panel [data-op=export]');
 const file=await (await wait).path(),data=decodeSave(readFileSync(file,'utf8'));assert.ok(Object.keys(data.games).length>=3);assert.equal(data.games['lang-bai-do-v1'],undefined);
 if(process.env.SHOTS)await a.screenshot({path:`${process.env.SHOTS}/${size.width}-so-luu.png`});
 const b=await device(size,{'lang-tram-bakery-v1':won([0]),'lang-tram-nature-v1':won([0,1])});
 const load=async (p,f)=>{await p.click('[data-act=settings]');await p.click('dialog [data-act=saves]');await p.locator('.save-list h3').first().waitFor();await p.waitForTimeout(300);await Promise.all([p.waitForEvent('load'),p.setInputFiles('.save-panel input[type=file]',f).then(async()=>{await p.waitForSelector('dialog.ask');p.said.push(await p.locator('dialog.ask').innerText());await p.click('dialog.ask [data-ask=yes]');})]);await ready(p);};
 await load(b,file);assert.match(b.said.at(-1),/Kèm 11 sao/);assert.deepEqual(await fair(b),[13,16]);
 assert.equal(await b.evaluate(k=>'games' in JSON.parse(localStorage.getItem(k)),STORAGE_KEY),false);
 const old={name:'cu.json',mimeType:'application/json',buffer:Buffer.from(encodeSave(village()))};
 await load(b,old);assert.match(b.said.at(-1),/chưa có sao/);assert.deepEqual(await fair(b),[13,16]);
 assert.deepEqual([...a.errors,...b.errors],[]);console.log(size.width,size.height,'OK',root);
 await a.context().close();await b.context().close();
}}finally{await browser.close();server.close();}
