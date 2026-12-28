import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newDuel,question,debtDue,pull,over,belts,edge,longest,hardness,worth} from '../dist/station-duel.js';
import {frogLines} from '../dist/frog-lines.js';
import {readStation,change} from '../dist/station-store.js';
import {blank,judge,solution} from '../dist/station-rules.js';
import {bakery,stall,census} from '../dist/st-math.js';
import {train4} from '../dist/st-vi.js';
import {nature} from '../dist/st-khoa.js';
import {court,lessons,beltsOf} from '../dist/fest-courts.js';
import {joinStation} from '../dist/game-progress.js';
import {games} from '../dist/fest-list.js';
import {SKILLS} from '../dist/questions.js';
import {craft} from '../dist/st-cong.js';
import {journey} from '../dist/st-sudia.js';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};};

const toy={id:'thu',stages:[0,1,2].map(k=>({name:'Phần '+k,build:d=>Array.from({length:6},(_,i)=>k===2?{type:'order',prompt:'Xếp '+k+i+d.n(0,99),items:[1,2,3],answer:[0,1,2]}:{type:'choice',prompt:'Chọn '+k+i+d.n(0,99),options:['a','b'],answer:0})}))};
test('chọn chắc lấy phần đã có sao, chọn liều lấy phần mới và câu khó hơn',()=>{
 for(let turn=0;turn<40;turn++){
  const d=newDuel(0,turn),safe=question(toy,[0],d,false),bold=question(toy,[0],d,true);
  assert.equal(safe.stage,0);assert.notEqual(bold.stage,0);assert.ok(hardness(bold.s)>=hardness(safe.s));
  assert.deepEqual(question(toy,[0],d,true),bold,'cùng lượt thì cùng câu');
 }
 assert.ok(question(toy,[],newDuel(0,1),false));assert.ok(question(toy,[0,1,2],newDuel(0,1),true));
});
test('câu lỡ quay lại sau hai lượt, trả đúng được hai bước và hết nợ',()=>{
 const d=newDuel(0,3),q=question(toy,[0],d,false);
 assert.equal(pull(d,q,'safe',false),-1);assert.equal(d.pos,-1);assert.equal(debtDue(d),null);
 const p=question(toy,[0],d,false);assert.notEqual(p.id,q.id);pull(d,p,'safe',true);
 const due=debtDue(d);assert.equal(due.q.id,q.id);assert.equal(worth('debt'),2);
 assert.equal(pull(d,due.q,'debt',true),2);assert.equal(d.pos,2);assert.equal(d.debts.length,0);
});
test('ván nào cũng kết thúc, khăn cao thì xuất phát lùi và liều sai mất hai',()=>{
 assert.deepEqual(belts.map((_,l)=>-newDuel(l,0).pos),[0,0,1,1,2]);
 const hard=newDuel(3,0);assert.equal(pull(hard,question(toy,[],hard,true),'bold',false),-2);
 for(let mask=0;mask<200;mask++){
  const d=newDuel(mask%5,mask);let n=0;
  while(!over(d)){const due=debtDue(d),bet=due?'debt':(mask>>n)&1?'bold':'safe',q=due?.q||question(toy,[0],d,bet==='bold');assert.ok(q);pull(d,q,bet,((mask*7+n*3)%5)<3);assert.ok(Math.abs(d.pos)<=edge);assert.ok(++n<=longest);}
 }
});
test('khăn lưu cùng trò, tệp cũ hoặc hỏng vẫn đọc được',()=>{
 const s=store();s.setItem('lang-tram-thu-v1',JSON.stringify({won:[1]}));assert.deepEqual(readStation('thu',s).duel,{belt:0,turn:0});
 change('thu',x=>{x.duel.belt=2;x.duel.turn=7;},s);assert.deepEqual(readStation('thu',s).duel,{belt:2,turn:7});assert.deepEqual(readStation('thu',s).won,[1]);
 s.setItem('lang-tram-thu-v1',JSON.stringify({duel:{belt:99,turn:-1}}));assert.deepEqual(readStation('thu',s).duel,{belt:0,turn:0});
});
test('lời Trạng Cóc ngắn và không chê bé',()=>{for(const t of Object.values(frogLines)){assert.ok(t.length<75,t);assert.doesNotMatch(t,/dốt|ngu|kém/i);}});
test('bảy trạm đủ câu khác nhau cho trọn ván, câu nào cũng chấm được',()=>{
 for(const g of [bakery,stall,census,train4,nature,craft,journey])for(let turn=0;turn<12;turn++){
  const d=newDuel(turn%5,turn),ids=new Set();
  for(let k=0;k<longest;k++){const q=question(g,turn%2?[0,1]:[],d,k%2===0);assert.ok(q,g.id+' hết câu ở lượt '+k);assert.ok(!ids.has(q.id));ids.add(q.id);d.used.push(q.id);d.round++;
   assert.ok(judge(q.s,solution(q.s)).ok,g.id);assert.ok(!judge(q.s,blank(q.s)).ok||q.s.type==='cut',g.id);}
 }
});
test('cả bốn mươi trò đều có sân kéo co, đúng môn, đủ câu cho trọn ván',()=>{
 for(const g of games){
  const c=court(g.id);assert.ok(c.only&&c.title===g.name,g.id);
  for(const k of lessons[g.id]||[])assert.ok(SKILLS[g.subject].some(s=>s.id===k),g.id+' '+k);
  for(let turn=0;turn<5;turn++){const d=newDuel(turn,turn);
   for(let k=0;k<longest;k++){const bold=k%2===1,q=question(c,c.known||[],d,bold);assert.ok(q,g.id+' hết câu');assert.ok(judge(q.s,solution(q.s)).ok,g.id);
    if(c.known)assert.equal(bold,q.stage>1,g.id);d.used.push(q.id);d.round++;}}
 }
});
test('ghép tệp lưu từ máy khác giữ khăn cao hơn',()=>{
 const a=JSON.stringify({won:[0],duel:{belt:1,turn:9}}),b=JSON.stringify({won:[1],duel:{belt:3,turn:2}});
 assert.deepEqual(JSON.parse(joinStation(a,b)).duel,{belt:3,turn:9});assert.equal(JSON.parse(joinStation('{"won":[0]}','{"won":[1]}')).duel,undefined);
});
