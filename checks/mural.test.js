import test from 'node:test';
import assert from 'node:assert/strict';
import {people,actions,script,streets} from '../dist/mural-grade4.js';
import {restore,begin,target,error,sentence} from '../dist/mural-game.js';

test('12 lời mở màn, thử mọi chỗ ngắt và mọi cặp người, việc',()=>{
 const pairs=people.flatMap((_,a)=>actions.map((_,b)=>[a,b]));
 for(const id of streets.keys()){
  const cuts=new Set();
  for(let round=0;round<3;round++){
   const q=script(id,round),s=begin(id,round);
   const boundary=people[s.pair[0]].split(' ').length;
   cuts.add(boundary);
   for(let i=0;i<=sentence(s.pair).split(' ').length;i++){
    s.cut=i;
    assert.equal(!error(q,s),i===boundary);
   }
   s.cut=boundary;
   for(const step of [1,2,3]){
    s.step=step;
    if(step<3){
     const prev=q.scenes[step-1],next=q.scenes[step];
     assert.equal(prev.filter((v,i)=>v===next[i]).length,1);
     assert.ok(target(q,step).includes(prev[0]===next[0]?'chủ ngữ':'vị ngữ'));
    }
    const valid=pairs.filter(pair=>!error(q,{...s,pair}));
    if(step<3)assert.deepEqual(valid,[q.scenes[step]]);
    else{
     assert.equal(valid.length,15);
     for(const pair of valid){
      const doc={draft:{...s,step:4,pair},print:pair};
      assert.deepEqual(restore(id,JSON.stringify(doc)),doc);
     }
    }
   }
  }
  assert.equal(cuts.size,3);
 }
});
test('Không nhận tranh từ bản dở hoặc dữ liệu hỏng',()=>{
 const doc={draft:begin(3),print:null};
 for(const bad of [null,'x','{}',JSON.stringify({...doc,draft:{...doc.draft,cut:-1}}),
  JSON.stringify({draft:{...doc.draft,step:4,cut:4},print:[1,8]})]){
  assert.deepEqual(restore(3,bad),doc);
 }
});
