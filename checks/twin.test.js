import test from 'node:test';
import assert from 'node:assert/strict';
import {journey,ports,topic} from '../dist/twin-grade4.js';
import {fresh,restore,times,report,finish} from '../dist/twin-game.js';
import {flight} from '../dist/lac-grade4.js';
import {flightRows,displayPath,restore as resume,result} from '../dist/lac-game.js';

test('Đổi phút và cộng số giây theo Toán 4, Bài 19',()=>{
 assert.deepEqual(topic,{grade:4,subject:'math',unit:19,pages:[66,67],skills:['m-unit','m-add']});
 assert.equal(ports.length,4);
});
ports.forEach((name,id)=>{
 for(const round of [0,1])test(name+' · đề '+(round+1)+' cần chia lại khi nước đổi',()=>{
  const q=journey(id,round),solutions=[[],[]];
  assert.equal(new Set(q.lights).size,6);
  for(let mask=0;mask<64;mask++){
   for(let phase=0;phase<2;phase++){
    const s={...fresh(round),mask,phase};
    const {totals,ok}=times(q,s);
    assert.equal(totals[0]+totals[1],2*q.goal);
    assert.equal(ok,totals[0]===q.goal);
    assert.deepEqual(restore(id,JSON.stringify(s)),s);
    if(!ok)assert.match(report(q,s),totals[0]>q.goal?/Rồng muộn/:/Sen muộn/);
    assert.equal(finish(q,s),ok);
    if(ok){
     solutions[phase].push(mask);
     assert.equal(s.phase,phase+1);
     assert.equal(s.earned,phase===1);
     assert.equal(finish(q,s),false);
     assert.deepEqual(restore(id,JSON.stringify(s)),s);
    }
   }
  }
  assert.ok(solutions.every(a=>a.length>=2&&!a.includes(fresh().mask)));
  assert.ok(!solutions[0].some(n=>solutions[1].includes(n)));
  assert.deepEqual(restore(id,'{'),fresh());
  assert.deepEqual(restore(id,JSON.stringify({...fresh(1,true),mask:64})),fresh());
  assert.deepEqual(restore(id,JSON.stringify({...fresh(1,true),phase:2})),fresh());
 });
 test('LT-060 · miền '+id+' đổi cả ba cặp hàng đúng',()=>{
  const before=flight(id,0),after=flight(id,1),rows=flightRows(id,1);
  assert.deepEqual(flightRows(id,0),[0,1,2]);
  assert.deepEqual([...rows].sort(),[0,1,2]);
  for(let i=0;i<3;i++){
   const old=before.legs[1].indexOf(before.drum-before.legs[0][i]);
   const next=after.legs[1].indexOf(after.drum-after.legs[0][i]);
   assert.ok(old>=0&&next>=0);
   assert.notEqual(displayPath([i,next,2],rows)[1],old);
   assert.notEqual(after.legs[0][i]+after.legs[1][rows.indexOf(old)],after.drum);
  }
 });
});
test('Phố đèn giữ nguyên chỉ số lưu của hai đàn sau Gió mới',()=>{
 const old={step:3,round:1,path:[2,1,0],first:[0,2,0],earned:true};
 assert.deepEqual(resume(3,JSON.stringify(old)),old);
 assert.equal(result(flight(3,1),old).stop,210);
});
