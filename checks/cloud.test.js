import test from 'node:test';
import assert from 'node:assert/strict';
import {order,markets} from '../dist/cloud-grade4.js';
import {move,begin,restore,mass,packed,limits} from '../dist/cloud-scale.js';

for(let i=0;i<markets.length;i++)for(let r=0;r<2;r++){
 const q=order(i,r),lesson=n=>order(i,n);
 test('Chợ Mây · '+markets[i][0]+' · '+(r+1),()=>{
  const s=begin(r),act=k=>move(q,s,k);
  const reload=()=>assert.deepEqual(restore(JSON.stringify(s),lesson),s);
  assert.match(act('check'),/nặng hơn/);
  for(let j=0;j<3;j++){
   assert.ok(act('p'+j));
   for(let n=0;n<limits[j];n++)act('a'+j);
   assert.ok(act('a'+j));
   for(let n=0;n<limits[j];n++)act('p'+j);
   assert.deepEqual(s.w,[0,0,0]);
  }
  const kg=q.net+q.tare;
  [Math.floor(kg/10),Math.floor(kg%10/5),kg%5].forEach((n,j)=>{
   while(n--)act('a'+j);
  });
  assert.equal(mass(s.w),kg);reload();act('check');
  for(const d of String(kg))act('d'+d);
  assert.match(act('check'),/cả sọt/);reload();
  act('erase');act('erase');
  for(const d of String(q.net))act('d'+d);
  act('check');assert.equal(s.stage,2);reload();
  act('b0');act('b1');act('b0');assert.deepEqual(s.ids,[1]);act('b1');
  let wins=0;
  for(let mask=0;mask<64;mask++){
   const ids=q.bags.map((_,j)=>j).filter(j=>mask>>j&1);
   if(ids.length!==q.slots)continue;
   for(const j of ids)act('b'+j);
   reload();
   const sum=ids.reduce((a,j)=>a+q.bags[j],q.net);
   assert.equal(packed(q,s),sum);
   const copy=structuredClone(s),msg=move(q,copy,'check');
   assert.equal(copy.stage,sum===q.tens*10?3:2);
   if(copy.stage===3){
    wins++;assert.deepEqual(restore(JSON.stringify(copy),lesson),copy);
   }else{
    assert.ok(msg.includes(Math.abs(sum-q.tens*10)+' kg'));
    assert.deepEqual(copy,s);
   }
   for(const j of ids.reverse())act('b'+j);
  }
  assert.ok(wins);
 });
}
test('Từ chối dở dang sai kiểu, kiện trùng và cờ không đủ hàng',()=>{
 const q=r=>order(0,r);
 for(const s of [null,{...begin(),w:[-1,1,1]},{...begin(),digits:23},begin(9),
  {...begin(),stage:2,w:[2,1,0],digits:'23',ids:[1,1]},
  {...begin(),stage:3,w:[2,1,0],digits:'23',ids:[1,2]}])
  assert.deepEqual(restore(JSON.stringify(s),q),begin());
});
