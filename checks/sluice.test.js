import test from 'node:test';
import assert from 'node:assert/strict';
import {plan} from '../dist/sluice-grade4.js';
import {begin,recover,pump,predict,testFlow} from '../dist/sluice-game.js';

test('Cống nước · bơm được cả hai chặng ở 32 trường hợp, đúng tổng trước biến động',()=>{
 for(let id=0;id<8;id++)for(let r=0;r<4;r++){
  const q=plan(id,r),s=begin(id,r);
  const balance=target=>{
   for(let moves=0;!target.every((d,i)=>s.depth[i]===d);moves++){
    assert.ok(moves<24);
    const action=[[0,1],[1,2],[2,1],[1,0]].find(([i,j])=>s.depth[i]>0&&s.depth[j]<12&&
     (i===1?s.depth[j]<target[j]:s.depth[i]>target[i]));
    assert.ok(pump(s,...action));
    assert.equal(s.depth.reduce((a,b)=>a+b),21);
    assert.deepEqual(recover(id,JSON.stringify(s)),s);
   }
  };
  balance(q.first);assert.ok(testFlow(q,s));
  assert.ok(!pump(s,0,1));assert.ok(!testFlow(q,s));
  const before=q.final.map((d,i)=>d-q.change[i]);
  s.answers=[String(before[0]),'0'];assert.equal(predict(q,s),1);
  s.answers[1]=String(before[2]);assert.equal(predict(q,s),-1);
  balance(before);assert.ok(testFlow(q,s));assert.deepEqual(s.depth,q.final);
  assert.ok(q.final.every(n=>n>0&&n<=12));
  assert.ok(!testFlow(q,s));assert.ok(!pump(s,0,1));
  assert.deepEqual(recover(id,JSON.stringify(s)),s);
 }
});
test('Cống nước · chặn tràn, cạn, đi tắt và trạng thái sai',()=>{
 const s=begin(0);s.size=3;
 assert.ok(!pump(s,0,2));assert.ok(pump(s,0,1));assert.ok(!pump(s,0,1));
 assert.ok(pump(s,1,2));assert.ok(pump(s,0,1));assert.ok(!pump(s,0,1));
 for(const v of [{step:2},{depth:[1,1,1]},{depth:[13,4,4]},{answers:['','<']},{ready:true},{round:-1},{size:4}])
  assert.deepEqual(recover(0,JSON.stringify({...s,...v})),begin(0));
 assert.deepEqual(recover(0,'?'),begin(0));
});
