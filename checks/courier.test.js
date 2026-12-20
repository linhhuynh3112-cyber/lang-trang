import test from 'node:test';
import assert from 'node:assert/strict';
import {trip,unit} from '../dist/courier-grade4.js';
import {start,restore,deliver,verify,won,explain} from '../dist/courier-game.js';
import {town} from '../dist/courier-art.js';

test('Toán 4 Bài 3 · hai dãy cách hai, đảo chiều, chỉ giao cho cửa mờ',()=>{
 assert.equal(unit.grade,4);
 assert.equal(unit.lesson,3);
 for(let id=0;id<8;id++){
  const first=new Set();
  for(let round=0;round<8;round++){
   const {out,home,cargo,missing,stops}=trip(id,round);
   first.add(out[0]);
   assert.equal(new Set([...out,...home]).size,16);
   assert.equal(out[1]-out[0],home[0]-home[1]);
   for(const row of [out,home]){
    assert.notEqual(row[0]%2,row[4]%2);
    for(let i=0;i<8;i++)assert.equal(row[i],row[i<4?0:4]+Math.sign(row[1]-row[0])*2*(i%4));
   }
   assert.equal(new Set(stops).size,3);
   assert.ok([...stops,...missing].every(i=>[1,2,5,6].includes(i)));
   assert.equal(new Set(missing.map(i=>home[i]%2)).size,2);
   assert.equal(cargo.filter(c=>c==='Sen').length,id>=4?2:1);
  }
  assert.equal(first.size,8);
 }
});
test('Đổi thứ tự, giữ từng phần đúng sau tải, chỉ xong khi cả hai biển đúng',()=>{
 for(let id=0;id<8;id++)for(let round=0;round<8;round++){
  const q=trip(id,round),s=start(round);
  const saved=()=>assert.deepEqual(restore(id,JSON.stringify(s)),s);
  for(const i of [2,0,1]){
   s.box=i;
   assert.equal(deliver(q,s,0),false);
   assert.equal(deliver(q,s,q.stops[i]),true);
   saved();
  }
  assert.equal(deliver(q,s,q.stops[0]),false);
  s.back=true;
  const first=round%2;
  s.digits[first]=String(q.home[q.missing[first]]);
  s.digits[1-first]='0';
  verify(q,s);saved();
  assert.equal(s.active,1-first);assert.ok(s.fixed[first]);assert.ok(!won(s));
  s.digits[s.active]=String(q.home[q.missing[s.active]]);
  verify(q,s);saved();assert.ok(won(s));
  assert.match(town(q,s),/xe-glow/);
 }
});
test('Phân biệt sai tính chẵn lẻ với đếm sai bước và bỏ bản hỏng',()=>{
 const q=trip(0,0);
 assert.match(explain(q.out,5,22),/số chẵn.*dãy lẻ/);
 assert.match(explain(q.home,5,30),/giảm 2.*1 bước/);
 for(const patch of [{round:8},{sent:[1,1]},{sent:[0]},{back:true},{fixed:[true,true]},{digits:['<b>','']}])
  assert.deepEqual(restore(0,JSON.stringify({...start(3),...patch})),start());
 assert.deepEqual(restore(0,'bad'),start());
});
