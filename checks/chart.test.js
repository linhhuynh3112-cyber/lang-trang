import test from 'node:test';
import assert from 'node:assert/strict';
import {trip,deliveries} from '../dist/chart-grade4.js';
import {start,restore,sail,levels,obstacle} from '../dist/chart-game.js';

test('Hải đồ · mỗi chiều chỉ có một tuyến, đổi ít nhất một cửa khi về',()=>{
 for(const id of deliveries.keys())for(let round=0;round<12;round++){
  const q=trip(id,round),s=start(round);
  for(const pair of q.gates)for(const v of pair){
   const [d,h]=levels(v,q.change);
   assert.equal(d+h,v[0]+v[1]);
   assert.ok(d>0&&h>0&&d<100&&h<100);
  }
  const path=()=>q.gates.map((pair,i)=>{
   const valid=pair.map((_,side)=>{s.route[i]=side;return obstacle(q,s,i)===-1;});
   assert.equal(valid.filter(Boolean).length,1);
   return valid.indexOf(true);
  });
  const out=path();s.route=[...out];assert.ok(sail(q,s).arrived);
  s.route=path();assert.notDeepEqual(s.route,out);
  s.digits=levels(q.gates[1][s.route[1]],q.change).map(String);
  assert.ok(sail(q,s).arrived);assert.equal(s.leg,2);
  assert.deepEqual(restore(id,JSON.stringify(s)),s);
 }
});
test('Thóc giống · sửa riêng A rồi B, giữ số đúng, không nhận đích giả',()=>{
 const s=start(),q=trip(0,0);
 assert.equal(sail(q,s).problem,-2);
 s.route=[1,1];assert.deepEqual(sail(q,s),{row:0,problem:0});
 s.route[0]=0;assert.ok(sail(q,s).arrived);
 assert.deepEqual(sail(q,s),{row:1,problem:1});
 s.route[1]=0;s.digits=['7','14'];
 assert.deepEqual(sail(q,s),{gauge:1});
 assert.deepEqual(restore(0,JSON.stringify(s)),s);
 s.digits[1]='10';assert.ok(sail(q,s).arrived);
 assert.equal(sail(q,s).arrived,false);assert.equal(s.leg,2);
 for(const bad of [{digits:['7','14']},{route:[0,1]},{round:12},{digits:['<','']},{route:[]}])
  assert.deepEqual(restore(0,JSON.stringify({...s,...bad})),start());
 assert.deepEqual(restore(0,'?'),start());
});
