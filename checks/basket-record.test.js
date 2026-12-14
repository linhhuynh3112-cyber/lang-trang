import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {trip,cartMove,weights} from '../dist/cart-journey.js';
import {current,prediction,balanceReport} from '../dist/basket-record.js';
import {newSet,lesson} from '../dist/basket-lesson.js';
import {encodeSave,decodeSave,usable} from '../dist/store.js';
import {snapshot} from '../dist/save-history.js';

const make=(seed=82)=>newGame('earth','valley','human','female',seed);
const move=(s,op,arg='')=>assert.equal(cartMove(s,'earth',trip(s).rev,op,arg),'');
const lineup=(s,side=1)=>{
 const kg=weights(s,trip(s));
 kg.forEach((n,i)=>move(s,'place',i+','+(n===Math.max(...kg)?side:-side)));
};
const finish=s=>{move(s,'depart');assert.equal(trip(s).stage,'road');move(s,'push','along');};
function replay(s){
 move(s,'start');lineup(s);finish(s);move(s,'replay');
}

for(const seed of [82,15,102,1337])test('two solutions, changing positions and one shipment · '+seed,()=>{
 const s=make(seed),wallet=structuredClone(s.wallet),history=structuredClone(s.history);
 replay(s);
 const answers=new Set();
 let big=2;
 for(let round=1;round<=18;round++){
  const r=current(trip(s)),[a,b,c]=[...r.kg].sort((x,y)=>x-y);
  assert.equal(a+b,c);assert.notEqual(r.kg.indexOf(c),big);big=r.kg.indexOf(c);
  assert.deepEqual(newSet(seed,round).kg,r.kg);
  if(seed===82&&round===1)assert.deepEqual([a,b,c],[4,6,10]);
  const {answer}=prediction(r);answers.add(answer);
  move(s,'guess',String(answer));lineup(s,round%2?1:-1);finish(s);
  assert.equal(r.tries,1);assert(r.done);assert(usable(s));
  assert.equal(s.worlds.earth.shipments[1].food,1);
  assert.deepEqual(s.wallet,wallet);assert.deepEqual(s.history,history);
  move(s,'replay');
 }
 assert.equal(answers.size,3);
 assert.equal(trip(s).balance.length,lesson.limit);
});
test('a prediction survives snapshots, stale actions and closing midway',()=>{
 const s=make();replay(s);
 const rev=trip(s).rev;
 for(const [op,arg] of [['place','0,1'],['depart',''],['guess',''],['guess','2'],['hint','']])
  assert(cartMove(s,'earth',rev,op,arg));
 move(s,'guess','0');
 assert(cartMove(s,'earth',rev,'guess','1'));
 assert(cartMove(s,'earth',rev+1,'guess','1'));
 move(s,'depart');move(s,'place','0,1');
 const old=snapshot(s,'manual');
 move(s,'hint');lineup(s);finish(s);
 const back=decodeSave(old.raw);
 assert.deepEqual(trip(back).slots,[1,0,0]);
 assert.equal(current(trip(back)).guess,0);assert.equal(current(trip(back)).tries,0);
 assert.match(balanceReport(back),/Đang xếp/);assert.doesNotMatch(balanceReport(back),/Đúng sau gợi ý/);
 assert.match(balanceReport(s),/Đúng sau gợi ý/);
});
test('old load has no invented evidence and preserves both order and partial placement',()=>{
 const s=make();replay(s);const t=trip(s);delete t.balance;t.slots=[1,0,0];
 const back=decodeSave(encodeSave(s));
 assert.deepEqual(weights(back,trip(back)),[4,6,10]);assert.deepEqual(trip(back).slots,[1,0,0]);
 move(back,'hint');lineup(back);finish(back);assert.match(balanceReport(back),/Chưa có dữ liệu/);
 move(back,'replay');assert.equal(trip(back).balance.length,1);
});
test('wrong full trials, retries, guidance and solved examples are distinct',()=>{
 const s=make();replay(s);move(s,'guess','-1');
 for(const v of ['0,-1','1,-1','2,1'])move(s,'place',v);
 move(s,'depart');assert.match(trip(s).feedback,/12 kg/);lineup(s);finish(s);
 assert.match(balanceReport(s),/Tự sửa đúng/);
 move(s,'replay');move(s,'guess','1');
 for(const re of [/trục xe/,/hai giỏ nhỏ/,/ = /]){move(s,'hint');assert.match(trip(s).feedback,re);}
 lineup(s,-1);finish(s);
 const html=balanceReport(s);
 for(const re of [/Đúng sau khi xem cách xếp/,/Đúng ngay khi thử xe/,/2 lần thử/])assert.match(html,re);
 assert.equal(current(trip(s)).tries,1);
});
test('reject malformed records before display or recovery',()=>{
 const s=make();replay(s);
 for(const change of [{kg:[10,2,3]},{tries:-1},{guess:'-1'},{help:4},{split:[1,1,1]},{round:7},{done:true}]){
  const bad=structuredClone(s);Object.assign(current(trip(bad)),change);assert.equal(usable(bad),false);
 }
});
