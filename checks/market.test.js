import test from 'node:test';
import assert from 'node:assert/strict';
import {order,pack,check,recover,fresh} from '../dist/market-order.js';
import {request,lesson} from '../dist/market-grade4.js';

test('Chợ nổi · 24 cách xếp ở mỗi bến, đổi đúng một giỏ, cần cả màu và số đèn',()=>{
 for(let p=0;p<4;p++)for(const hard of [true,false]){
  const answers=new Set(),clues=new Set(),positions=new Set();
  for(let r=0;r<24;r++){
   const j=order(p,r,hard);
   answers.add(j.order.join());positions.add(j.target);clues.add(j.pattern);
   assert.equal(new Set(j.stock).size,4);
   assert.deepEqual(new Set([...j.order,j.spare]),new Set(j.stock));
   assert.equal(check(j,0,j.order).ok,true);
   assert.deepEqual(check(j,1,j.order).bad,[j.change]);
   assert.equal(check(j,1,pack(j.order,j.change,j.spare)).ok,true);
   const [colour,count]=j.boats[j.target];
   assert.equal(j.boats.filter(([c,n])=>c===colour&&n===count).length,1);
   assert.equal(j.boats.filter(([c])=>c===colour).length,2);
   assert.equal(j.boats.filter(([,n])=>n===count).length,2);
   for(const v of j.order)assert.ok(request(j,0,hard).includes(lesson.goods[v]));
   assert.ok(request(j,1,hard).includes(lesson.goods[j.spare]));
   const text=request(j,2,hard);
   assert.ok(text.includes(lesson.colours[colour]));
   assert.ok(text.includes((hard?3-count:count)===1?'one lamp':'two lamps'));
  }
  assert.equal(answers.size,24);assert.equal(positions.size,3);assert.equal(clues.size,4);
 }
});
test('Đổi chỗ, giữ phần đúng và không làm trùng hàng',()=>{
 const j=order(0,0,false);
 const a=[1,0,2];
 assert.deepEqual(check(j,0,a).bad,[0,1]);
 assert.deepEqual(pack(a,0,0),[0,1,2]);assert.deepEqual(a,[1,0,2]);
 assert.deepEqual(pack([null,2,null],0,2),[2,null,null]);
 assert.ok(check(j,0,[null,2,null]).missing);
});
test('Chỉ khôi phục chuyến hợp lệ, không tin kết quả từ giỏ sai',()=>{
 const valid={round:0,phase:2,slots:[0,3,2]};
 const read=edits=>recover(JSON.stringify({...valid,...edits}),0,false);
 assert.deepEqual(read({}),valid);
 for(const x of [{round:-1},{phase:4},{slots:[1,2,3]},{slots:[null,3,2]},{phase:0,slots:[1,1,1]},{slots:[0,4,2]}])assert.deepEqual(read(x),fresh());
 assert.deepEqual(recover('{',0,false),fresh());
});
