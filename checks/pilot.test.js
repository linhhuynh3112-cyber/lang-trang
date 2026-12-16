import test from 'node:test';
import assert from 'node:assert/strict';
import {challenge,judge,journeys} from '../dist/pilot-grade4.js';
import {restore} from '../dist/pilot.js';

test('LT-034 · cả hai chiều, góc từ tia mốc thật có đúng một lời giải và đổi vị trí',()=>{
 for(const id of journeys.keys())for(const leg of [0,1]){
  const slots=new Set(),points=new Set();
  for(let r=0;r<48;r++){
   const t=challenge(id,r,leg);
   assert.equal(t.inverse,id>=4);
   assert.equal(new Set(t.choices).size,4);
   assert.equal(new Set(t.buoys.map(b=>b.hour)).size,3);
   let n=0;
   for(const [i,b] of t.buoys.entries()){
    const d=Math.abs(t.start-b.hour),a=Math.min(d,12-d);
    assert.equal(a,b.steps);
    const type=a===6?3:a>3?2:a===3?1:0;
    for(const reason of t.choices){
     const ok=!judge(t,i,reason);
     assert.equal(ok,type===t.type&&reason===type);
     if(ok){n++;slots.add(t.choices.indexOf(reason));points.add(i);}
    }
    assert.ok(judge(t,i,null));
   }
   assert.equal(n,1);
  }
  assert.equal(slots.size,4);assert.equal(points.size,3);
 }
});

test('LT-034 · tiếp tục khi chọn sai, loại trạng thái tới đích thiếu căn cứ',()=>{
 const s={round:0,stage:0,point:1,reason:0,hint:true};
 const read=()=>restore(0,JSON.stringify(s));
 assert.deepEqual(read(),s);
 s.stage=1;assert.equal(read().stage,0);
 s.point=0;assert.deepEqual(read(),s);
 s.round=-1;assert.equal(read().stage,0);
 assert.equal(restore(0,'{').stage,0);
});
