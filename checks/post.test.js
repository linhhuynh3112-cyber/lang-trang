import test from 'node:test';
import assert from 'node:assert/strict';
import {stage,makeLetter,relayLanes,candidates,interpret,restoreLetter,note,label} from '../dist/post-route.js';

test('Lời thiếu, mâu thuẫn, đúng và nhầm theo từng thuộc tính',()=>{
 assert.equal(candidates([]).length,4);
 for(const x of [0,1,2,3]){
  assert.equal(candidates([x]).length,2);
  assert.deepEqual(candidates([x,x^1]),[]);
 }
 for(let id=0;id<4;id++){
  const parts=[id>>1,2+(id&1)];
  assert.deepEqual(candidates(parts),[id]);
  const r=interpret({...makeLetter(0),parts:parts.reverse()});
  assert.deepEqual(r.options,[id]);
  assert.equal(r.hit,id===0);
 }
});

test('Bốn miền và tiếp sức có một đích theo cả câu khẳng định và phủ định',()=>{
 for(let n=0;n<20;n++){
  const positions=new Set(),targets=new Set();
  for(let round=0;round<24;round++){
   const t=makeLetter(n,round),s=note(t);
   const matches=t.slots.filter(id=>
    s.includes(label(n,id>>1))!==/tránh/i.test(s)&&
    s.includes(label(n,2+(id&1)))!==s.startsWith('Đừng'));
   assert.deepEqual(matches,[t.target]);
   targets.add(t.target);
   const slots=n<12?t.slots:relayLanes(t);
   positions.add(slots.indexOf(t.target));
   if(stage(n)===1)assert.equal(interpret(t,t.target).hit,true);
   if(stage(n)===2){
    assert.equal(interpret(t).hit,false);
    assert.equal([0,1].filter(j=>interpret({...t,parts:t.parts.map((x,i)=>i===j?x^1:x)}).hit).length,1);
   }
   if(!(round%2)){
    const moved=makeLetter(n,round+1);
    assert.equal(moved.target,t.target);
    assert.notEqual(moved.slots.indexOf(t.target),t.slots.indexOf(t.target));
   }
  }
  assert.equal(targets.size,4);
  assert.equal(positions.size,n<12?4:3);
 }
});

test('Bản nháp không thể tự nhận tem bằng cờ won khi sai',()=>{
 for(const raw of ['{',null,'{}','{"round":0,"parts":[0,0]}','{"round":0,"parts":[4]}'])
  assert.equal(restoreLetter(raw,0),undefined);
 const load=(n,parts,chosen)=>restoreLetter(JSON.stringify({parts,round:0,chosen,won:true,target:99}),n);
 assert.deepEqual(load(0,[2]).parts,[2]);
 assert.ok(!load(0,[2,1]).won);
 assert.ok(load(0,[2,0]).won);
 assert.ok(!load(1,[],0).won);
 assert.ok(load(1,[],3).won);
});
