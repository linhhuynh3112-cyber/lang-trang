import test from 'node:test';
import assert from 'node:assert/strict';
import {begin,ready,won,scene,help,finish,restore} from '../dist/courtyard-game.js';
import {lesson,jobs,shows} from '../dist/courtyard-grade4.js';

test('Hai thứ tự giúp, sửa riêng từng bước và kể theo cả hai trật tự',()=>{
 assert.deepEqual(lesson.skills,['vi-reason','vi-purpose']);
 for(const id of shows.keys())for(const round of [0,1])for(const first of [0,1]){
  const s=begin(round),{pair,words,order}=scene(id,s);
  assert.equal(new Set(pair).size,2);
  assert.equal(new Set(words).size,4);
  for(const k of [first,1-first]){
   s.at=k;
   const i=pair[k],j=pair[1-k];
   for(const [step,answer] of [2*i,i,2*i+1].entries()){
    const initial=JSON.stringify(s);
    const options=step===1?[...jobs.keys()]:[2*i,2*i+1,2*j,2*j+1];
    for(const n of options)if(n!==answer){
     assert.ok(help(pair,s,n));
     assert.equal(JSON.stringify(s),initial);
    }
    assert.equal(help(pair,s,answer),'');
    assert.deepEqual(restore(JSON.stringify(s)),s);
   }
   assert.equal(s.first,first);
   assert.equal(s.at,null);
  }
  assert.ok(ready(s));
  const [a,b]=order;
  s.parts[a]=a;s.parts[b]=b+2;
  assert.equal(finish(s),b);
  assert.equal(s.star,false);
  s.parts[b]=b;
  assert.equal(finish(s),null);
  assert.ok(won(restore(JSON.stringify(s))));
  const next=begin(1-round,s.star);
  assert.notDeepEqual(scene(id,next).pair,pair);
  assert.notDeepEqual(scene(id,next).words,words);
  assert.ok(next.star&&!won(next));
 }
});

test('Khôi phục giữa lượt, giữ dấu khi đổi vai hoặc gặp dữ liệu hỏng',()=>{
 assert.deepEqual(restore('bad'),begin());
 const s=begin(0,true);
 s.stage=[3,3];s.first=1;s.parts=[0,1];
 assert.ok(!won(restore(JSON.stringify(s))));
 for(const change of [{stage:[9,3]},{at:0},{parts:[0,8]},{first:null},{round:-1}]){
  assert.deepEqual(restore(JSON.stringify({...s,...change})),begin(0,true));
 }
});
