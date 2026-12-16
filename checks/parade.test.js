import test from 'node:test';
import assert from 'node:assert/strict';
import {request,lights,feedback,initial,restore} from '../dist/parade-grade4.js';

test('LT-035 · cả tám chuyến luôn có một cách chia và một lần chuyển đúng',()=>{
 for(let id=0;id<8;id++)for(let round=0;round<24;round++){
  const q=request(id,round);
  const found=[];
  for(const side of [0,1])for(let pairs=0;pairs<=10;pairs++){
   const s={...initial(round),side,pairs};
   const n=lights(q,s);
   assert.equal(!feedback(q,s),n[0]+n[1]===q.total&&n[q.first]-n[1-q.first]===q.gap);
   if(!feedback(q,s))found.push(s);
  }
  assert.equal(found.length,1);
  let count=0;
  for(const to of [0,1])for(let amount=1;amount<=6;amount++){
   const s={...found[0],step:1,to,amount};
   const n=lights(q,s);
   assert.equal(n[0]+n[1],q.total);
   assert.ok(n.every(x=>x>=0&&x<=20));
   assert.equal(!feedback(q,s),n[q.last]-n[1-q.last]===q.end);
   if(!feedback(q,s)){s.step=2;count++;}
   assert.deepEqual(restore(id,JSON.stringify(s)),s);
  }
  assert.equal(count,1);
 }
});

test('LT-035 · hai thuyền đổi bên dẫn mà chênh lệch tuyệt đối vẫn bằng một',()=>{
 const q=request(3,0);
 const s={...initial(0),side:1,pairs:7,step:1,to:0,amount:2};
 assert.deepEqual(lights(q,s),[9,10]);
 s.amount++;
 assert.deepEqual(lights(q,s),[10,9]);
 assert.match(feedback(q,s),/nhiều hơn/);
 assert.match(feedback(q,{...s,to:1}),/ngược/);
 assert.equal(feedback(q,{...s,amount:4}),'');
});

test('LT-035 · không nhận dữ liệu hỏng hay kết quả chưa giải',()=>{
 for(const raw of ['{}','{',JSON.stringify({...initial(2),step:2}),JSON.stringify({...initial(2),side:3}),JSON.stringify({...initial(2),amount:2})]){
  assert.deepEqual(restore(1,raw),initial(0));
 }
});
