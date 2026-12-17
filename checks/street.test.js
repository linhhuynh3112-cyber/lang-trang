import test from 'node:test';
import assert from 'node:assert/strict';
import {order,places} from '../dist/street-grade4.js';
import {start,packed,sent,count,move,options,restore} from '../dist/street-stock.js';

test('Mỗi phố có tám chuyến, phải đổi hàng và giao đủ theo cả hai thứ tự',()=>{
 assert.equal(places.length,4);
 for(const id of places.keys()){
  const seen=new Set();
  for(let r=0;r<8;r++){
   const q=order(id,r),n=q.a+q.b;
   seen.add(q.index);
   assert.equal(packed(start(q)),false);
   assert.ok(q.need%10>n%10);
   for(const reverse of [true,false]){
    let p=start(q);
    const take=k=>{
     const next=move(p,k);
     assert.ok(Array.isArray(next),String(next));
     p=next;
     assert.equal(count(p)+sent(p),n);
    };
    if(reverse&&p[1]>=10)take('box');
    take('tie');
    if(p[1]>=10)take('box');
    assert.ok(packed(p));assert.equal(count(p),n);
    if(p[0])take('open');
    take('split');
    const actions=[...Array(Math.floor(q.need/10)).fill('tens'),...Array(q.need%10).fill('units')];
    if(reverse)actions.reverse();
    actions.forEach(take);
    const target=p;
    take('units');assert.equal(sent(p),q.need+1);
    take('backU');assert.deepEqual(p,target);
    assert.equal(count(p),n-q.need);
    const result={step:3,p,last:null,round:r};
    assert.deepEqual(restore(q,JSON.stringify(result)),result);
   }
  }
  assert.equal(seen.size,8);
 }
});
test('Không đổi khi thiếu, không rút quá kho hay bốc quá khay',()=>{
 const p=[0,0,9,0,0];
 for(const k of ['open','tie','box','split','backT','backU','tens'])assert.equal(typeof move(p,k),'string');
 assert.match(move([0,1,10,0,0],'split'),/19/);
 assert.match(move([0,1,4,0,9],'units'),/9/);
 assert.deepEqual(p,[0,0,9,0,0]);
});
test('Lùi sau mở lại và từ chối kho hỏng, sai số hàng hoặc giao thiếu',()=>{
 const q=order(0,0),last=start(q),initial=restore(q,null);
 const draft={step:0,p:move(last,'tie'),last,round:0};
 assert.deepEqual(restore(q,JSON.stringify(draft)),draft);
 for(const patch of [{p:[0,0,0,0,0]},{p:[0,14,15,0,1]},{step:3,last:null},{last:[-1,24,16,0,0]},{step:5}]){
  assert.deepEqual(restore(q,JSON.stringify({...draft,...patch})),initial);
 }
 assert.deepEqual(restore(q,'{'),initial);
});

test('Không thể dựa vào một vị trí hay luôn chọn giá trị giữa để qua các chuyến',()=>{
 for(const id of places.keys())for(const step of [0,2]){
  const ranks=new Set(),slots=new Set();
  for(let round=0;round<8;round++){
   const q=order(id,round),n=q.a+q.b-(step?q.need:0);
   const choices=options(q,step,round);
   assert.deepEqual(choices,options(q,step,round));
   assert.equal(new Set(choices).size,3);
   assert.equal(choices.length,3);
   assert.ok(choices.includes(n));
   assert.ok(choices.every(v=>v>0&&[0,10,20].includes(Math.abs(v-n))));
   ranks.add(choices.filter(v=>v<n).length);
   slots.add(choices.indexOf(n));
  }
  assert.equal(ranks.size,3);
  assert.equal(slots.size,3);
 }
});

test('Khi đủ chín đèn lẻ, so từng hàng trước khi khuyên chỉnh xe',()=>{
 const p=Object.freeze([0,8,7,6,9]);
 assert.match(move(p,'units',67),/thừa 2 đèn.*Giữ dây, trả bớt đèn lẻ/);
 assert.match(move([0,9,7,5,9],'units',67),/thiếu 8 đèn.*Thiếu dây, thừa đèn lẻ/);
 assert.match(move([0,8,0,6,9],'units',67),/Giữ dây/);
 assert.match(move([0,0,9,6,7],'tens',67),/đã đủ/);
 assert.match(move([0,1,19,6,9],'units',67),/Bó 10/);
 const fixed=move(move(p,'backU',67),'backU',67);
 assert.deepEqual(fixed,[0,8,9,6,7]);
 assert.equal(sent(fixed)+count(fixed),156);
});
