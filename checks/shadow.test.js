import test from 'node:test';
import assert from 'node:assert/strict';
import {orders,plan} from '../dist/shadow-grade4.js';
import {start,fit,adjust,perimeter,bar,answer,frame,tryBar,restore} from '../dist/shadow-game.js';

test('Cả 16 đơn có nhiều khung và phải thay kích thước khi treo',()=>{
 for(const id of orders.keys()){
  const lengths=new Set();
  for(let round=0;round<4;round++){
   const q=plan(id,round),s=start(round);
   lengths.add(q.cord);
   let count=0;
   for(let a=6;a<=14;a++)for(let b=5;b<=11;b++){
    s.sides=[a,b];
    const d=q.cord-(a+a+b+b);
    if(d){assert.ok(fit(q,s).startsWith((d>0?'Dư ':'Thiếu ')+Math.abs(d)+' cm'));continue;}
    count++;assert.equal(fit(q,s),'');
    s.stage=1;
    assert.notEqual(bar(q,s),s.sides[q.lock]);
    assert.equal(frame(q,s)[1-q.lock],null);
    for(let v=1;v<=99;v++){
     s.digits=String(v);
     assert.equal(!tryBar(q,s),2*v+2*bar(q,s)===q.cord);
    }
    s.stage=2;s.digits=String(answer(q,s));
    assert.equal(perimeter(frame(q,s)),q.cord);
    assert.ok(frame(q,s).every(n=>n>0&&n<=14));
    assert.deepEqual(restore(JSON.stringify(s),r=>plan(id,r)),s);
   }
   assert.ok(count>=2);
  }
  assert.equal(lengths.size,4);
 }
});
test('Sửa riêng một chiều, phục hồi nháp và loại dữ liệu sai',()=>{
 const s=start(),q=plan(0,0);
 adjust(s,0,1);assert.deepEqual(s.sides,[10,7]);assert.equal(fit(q,s),'');
 s.stage=1;s.digits='23';assert.match(tryBar(q,s),/Chia đôi/);
 s.digits='17';assert.match(tryBar(q,s),/tổng/);
 const read=patch=>restore(JSON.stringify({...s,...patch}),()=>q);
 assert.deepEqual(read({}),s);
 for(const patch of [{digits:'00'},{stage:2},{sides:[9,7]},{sides:[17,0]},{round:9},{digits:'<i>'}])assert.deepEqual(read(patch),start());
 assert.deepEqual(restore('invalid',()=>q),start());
});
