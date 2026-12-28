import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {decodeSave,encodeSave,usable} from '../dist/store.js';
import * as R from '../dist/stall-rules.js';
import {stallPanel,stallAct,openStall} from '../dist/stall.js';
import {jobs,helpSteps,finishHelp,helpsToday,validHelps} from '../dist/helping.js';
import {judge,solution,blank,dice} from '../dist/station-rules.js';

const start=(seed=82)=>newGame('earth','valley','human','female',seed);
const button=(a,t,c='',v='')=>`<button data-act="${a}" data-value="${v}">${t}</button>`;
const money=m=>m.spend+m.save+m.share+m.given;
// Plays one session and answers its sum.
function session(s,buy,price={},cut={save:0,share:0}){
 const r=R.trade(s,buy,price);assert.equal(typeof r,'object',String(r));
 const o=s.stall.open,g=o.take-o.cost;
 assert.equal(R.settle(s,Math.sign(g),Math.abs(g)),undefined);
 if(s.stall.open.step==='split')assert.equal(R.finish(s,{save:Math.min(cut.save,s.stall.open.free),share:0}),undefined);
 return g;
}
test('bản lưu cũ mở được, số tiền không đụng tới vàng, năng lượng và ngoại giao',()=>{
 const s=start(),wallet={...s.wallet},supplies=JSON.stringify(s.supplies);
 assert.ok(usable(s));assert.equal(R.tickets(s),2);
 session(s,{greens:5,cakes:2});R.closeSession(s,'none');
 assert.deepEqual(s.wallet,wallet);assert.equal(JSON.stringify(s.supplies),supplies);
 assert.equal(encodeSave(decodeSave(encodeSave(s))),encodeSave(s));
});
test('mỗi đồng xu đều có nguồn: thu, vốn, lãi gửi, trả nợ khớp nhau ở mọi bước',()=>{
 for(let seed=1;seed<60;seed++){
  const s=start(seed);assert.equal(R.borrow(s,10),undefined);assert.match(R.borrow(s,10),/trả hết/);
  let had=money(s.stall);assert.equal(had,30);
  for(let i=0;i<8;i++){
   s.counts.math+=3;const m=s.stall,save=m.save,owe=m.owe;
   if(m.spend<2)break;
   const buy={greens:Math.min(4,Math.floor(m.spend/2))},g=session(s,buy,{},{save:3});
   const o=m.open;assert.equal(o.step,'done');assert.equal(o.earned,R.interestOn(save));
   assert.equal(money(m),had+g+o.earned-(owe-m.owe));assert.ok(usable(s));
   const poor=m.save<R.repair&&m.spend<R.repair,cost=o.trouble&&!poor?R.repair:0,jar=m.save>=R.repair?'save':'spend';
   had=money(m);assert.equal(R.closeSession(s,jar),undefined);assert.equal(money(m),had-cost);had=money(m);
   assert.match(R.closeSession(s,jar),/đã đóng/);
  }
 }
});
test('phiên chợ chỉ mở nhờ học hoặc giúp việc, tải lại không đổi được thời tiết',()=>{
 const s=start();s.stall=R.fresh(s);
 assert.deepEqual(R.weather(s),R.weather(decodeSave(encodeSave(s))));
 for(let i=0;i<2;i++){session(s,{greens:1});R.closeSession(s,'none');}
 assert.equal(R.tickets(s),0);assert.match(R.trade(s,{greens:1},{}),/học thêm/);
 s.counts.vi+=2;assert.equal(R.tickets(s),0);assert.equal(R.nextTicket(s),1);s.counts.en++;assert.equal(R.tickets(s),1);
});
test('nhập quá vốn, số âm, giá lạ hay chia quá tiền lãi đều bị từ chối và không đổi gì',()=>{
 const s=start();s.stall=R.fresh(s);const raw=JSON.stringify(s);
 for(const [b,p] of [[{hats:10},{}],[{greens:-1},{}],[{greens:1.5},{}],[{greens:11},{}],[{greens:1},{greens:'x'}],[{},{}]])assert.equal(typeof R.trade(s,b,p),'string');
 assert.equal(typeof R.finish(s,{save:1,share:0}),'string');assert.equal(typeof R.buyThing(s,'__proto__',true),'string');
 assert.equal(typeof R.move(s,'spend','save',21),'string');assert.equal(typeof R.buyGoal(s,'bike'),'string');
 assert.equal(JSON.stringify(s),raw);
 R.trade(s,{greens:4},{});const open=JSON.stringify(s);
 assert.equal(R.settle(s,1,999).correct,false);assert.equal(JSON.stringify(s),open);
});
test('giá rẻ kéo khách, giá cao ít khách; trời quyết định diều và áo tơi',()=>{
 let sun=0,rain=0;
 for(let seed=1;seed<300;seed++){
  const s=start(seed),w=R.weather(s);
  for(const k of R.kinds)assert.ok(R.demand(s,k,'low')>=R.demand(s,k,'fair')&&R.demand(s,k,'fair')>=R.demand(s,k,'high'));
  if(w.sky==='sun'){sun++;assert.ok(R.demand(s,'kites','fair')>6&&R.demand(s,'hats','fair')<2);}
  else{rain++;assert.ok(R.demand(s,'hats','fair')>6&&R.demand(s,'kites','fair')<2);}
 }
 assert.ok(sun>90&&rain>90);
});
test('bản lưu sửa bậy phần sạp hoặc phần giúp việc bị phát hiện',()=>{
 for(const edit of [m=>m.spend=-1,m=>m.owned=['x'],m=>m.stock={x:1},m=>m.open={step:'count'},m=>m.log=['a'],m=>m.learned=['save','save'],m=>delete m.owe,m=>m.open=undefined]){
  const s=start();s.stall=R.fresh(s);assert.ok(usable(s));edit(s.stall);assert.equal(usable(s),false);
 }
 for(const h of [null,{},{day:'2026-12-28',done:['earth:1,1','earth:1,1'],total:2},{day:'x',done:[],total:0},{day:'2026-12-28',done:['a'],total:1}])assert.ok(!validHelps(h));
});
test('màn sạp vẽ được ở mọi chặng và mỗi thao tác chỉ dùng số dư đã lưu',()=>{
 let s=start(7);openStall();
 const transact=(change,done)=>{const d=structuredClone(s),r=change(d);assert.notEqual(typeof r,'string',r);if(r?.correct!==false)s=d;done(r);};
 const go=(v,answer)=>{stallAct(v,{get state(){return s;},transact,redraw(){},sound(){},answer});const p=stallPanel(s,button);assert.doesNotMatch(p.body,/undefined|NaN|\[object/);return p.body;};
 for(const t of ['jars','shop','notes','market'])go('tab|'+t);
 go('buy|cakes|1');go('price|greens|high');assert.match(go('trade'),/lãi hay lỗ/);
 const o=s.stall.open,g=o.take-o.cost;
 go('sign|'+(g>0?-1:1));assert.match(go('settle','999'),/Chưa khớp/);
 go('sign|'+Math.sign(g));go('settle',String(Math.abs(g)));
 if(s.stall.open.step==='split'){go('cut|save|1');go('finish');assert.equal(s.stall.save,1);}
 go('close|none');assert.equal(s.stall.open,null);
});
test('mọi câu phụ việc giải được, có ba môn, phương án không trùng và lời giải khớp',()=>{
 for(const [prop,j] of Object.entries(jobs))for(const k of ['math','vi','en'])for(const make of j[k])for(let i=0;i<150;i++){
  const q=make(dice(i*37+5));
  assert.equal(judge(q,solution(q)).ok,true,prop+k);assert.equal(judge(q,blank(q)).ok,false);
  assert.doesNotMatch(JSON.stringify(q),/undefined|NaN/);
  if(q.type==='choice'){const t=q.options.map(o=>o.text);assert.equal(new Set(t).size,t.length,t.join());}
  if(q.type==='input'){assert.ok(Number.isInteger(+q.answers[0])&&+q.answers[0]>0,prop+q.prompt+q.answers);assert.ok(q.explain.includes(q.answers[0]));}
 }
});
test('phụ việc: ba việc mỗi ngày, mỗi chỗ một lần, chỉnh đồng hồ không nhận thêm',()=>{
 const s=start(),day='2026-12-28',before={...s.wallet};
 assert.equal(helpSteps(s,'seed','earth:1,1').length,3);
 assert.deepEqual(helpSteps(s,'seed','earth:1,1'),helpSteps(s,'seed','earth:1,1'));
 const r=finishHelp(s,'earth:1,1',[true,false,true],day);
 assert.ok(r.prize.math>=3&&r.prize.vi>=1&&r.prize.en>=3);for(const k of ['math','vi','en'])assert.equal(s.wallet[k],before[k]+r.prize[k]);
 assert.equal(s.stall.spend,26);assert.equal(R.tickets(s),3);
 assert.equal(typeof finishHelp(s,'earth:1,1',[true,true,true],day),'string');
 finishHelp(s,'earth:2,1',[true,true,true],day);finishHelp(s,'earth:3,1',[true,true,true],day);
 assert.match(finishHelp(s,'earth:4,1',[true,true,true],day),/đủ 3 việc/);
 assert.match(finishHelp(s,'earth:4,1',[true,true,true],'2026-12-20'),/đủ 3 việc/);
 assert.equal(helpsToday(s,'2026-12-29').length,0);assert.ok(usable(s));
});
