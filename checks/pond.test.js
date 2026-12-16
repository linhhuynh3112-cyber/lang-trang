import test from 'node:test';
import assert from 'node:assert/strict';
import {puzzle,begin,restore,board,sum,predict,move} from '../dist/pond-grade4.js';

test('LT-036 · một dự đoán đúng, tổng bảo toàn, hai hướng đón đàn ở cả bốn góc',()=>{
 for(let id=0;id<4;id++){
  const changes=new Set(),patterns=new Set();
  for(let round=0;round<12;round++){
   const q=puzzle(id,round),s=begin(round);
   changes.add(q.next-q.mean);patterns.add(q.start.join());
   assert.equal(sum(q.start),q.mean*3);
   assert.ok(q.start.every(x=>x>=0&&x<=10));
   for(const [size,target,answer] of [[3,q.mean,q.mean],[4,q.next,q.incoming]]){
    for(let n=1;n<=10;n++){
     const copy=structuredClone(s);
     assert.equal(!predict(q,copy,n),n===answer);
     if(n!==answer)assert.deepEqual(copy,s);
    }
    assert.ok(answer>0&&answer<=10);
    assert.equal(predict(q,s,answer),'');
    let count=0;
    while(s.step%2){
     const a=board(q,s);
     assert.equal(a.length,size);
     assert.equal(sum(a),target*size);
     assert.ok(move(q,s,a.findIndex(n=>n>target),a.findIndex(n=>n<target)));
     assert.deepEqual(restore(id,JSON.stringify(s)),s);
     assert.ok(++count<=3);
    }
    assert.deepEqual(board(q,s),Array(size).fill(target));
   }
   assert.equal(s.step,4);
   assert.equal(move(q,s,0,1),false);
  }
  assert.equal(patterns.size,12);
  assert.deepEqual(changes,new Set([-1,1]));
 }
});

test('LT-036 · sai một bước, tải lại và lùi vẫn giữ bước đúng',()=>{
 const q=puzzle(0,0),s=begin();
 assert.match(predict(q,s,4),/12 con.*9 con/);
 predict(q,s,3);
 move(q,s,0,2);move(q,s,2,1);
 const back=restore(0,JSON.stringify(s));
 back.moves.pop();
 assert.deepEqual(board(q,back),[4,3,2]);
 assert.equal(move(q,back,1,1),false);
 move(q,back,0,2);
 assert.match(predict(q,back,4),/thiếu 3/);
 assert.equal(back.step,2);
});

test('LT-036 · từ chối lịch sử sai, lá trống, số ảo và kết quả giả',()=>{
 for(const moves of [[],[[1,1]],[[0,7]],[[3,0]],[[2,1],[2,0]],[[null,1]]]){
  assert.deepEqual(restore(0,JSON.stringify({round:0,step:4,moves})),begin());
 }
 const s=begin();predict(puzzle(0,0),s,3);
 const q=puzzle(0,0);
 move(q,s,2,1);
 assert.equal(move(q,s,2,0),false);
 assert.deepEqual(board(q,s),[5,4,0]);
});
