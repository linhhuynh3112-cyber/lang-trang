import test from 'node:test';
import assert from 'node:assert/strict';
import {signals,topic} from '../dist/glow-grade4.js';
import {journey,ports} from '../dist/twin-grade4.js';
import {times} from '../dist/twin-game.js';
import {judge,begin,resume} from '../dist/glow-game.js';

for(const [id,name] of ports.entries())for(const round of [0,1]){
 test(name+' · mọi chuyến đúng đều dẫn được hai đàn, đề '+(round+1),()=>{
  const q=journey(id,round);
  let count=0;
  for(let mask=0;mask<64;mask++){
   const race={mask,phase:2,round,earned:true};
   const {ok,rowing}=times(q,race);
   if(!ok)continue;
   count++;
   const pair=signals(q,race);
   assert.equal(pair[0].from,Math.min(...rowing));
   assert.equal(pair[0].to,Math.max(...rowing));
   assert.equal(pair[1].to,q.goal);
   assert.ok(pair[1].from>pair[0].from);
   for(const ch of pair){
    const start=ch.from,span=ch.to-start;
    assert.ok(start>0&&span>=5&&start%5===0&&span%5===0);
    assert.ok(judge({start,span},ch).ok);
    assert.match(judge({start:start-5,span},ch).note,/sớm/);
    assert.match(judge({start:start+5,span},ch).note,/muộn/);
    if(span>5)assert.equal(judge({start,span:span-5},ch).stop,ch.to-5);
    assert.match(judge({start,span:span+5},ch).note,/giảm/);
   }
   const won={stage:2,start:pair[1].from,span:q.goal-pair[1].from};
   assert.deepEqual(resume(JSON.stringify(won),q.goal,pair[1]),won);
   assert.deepEqual(resume(JSON.stringify({...won,start:0}),q.goal,pair[1]),begin());
  }
  assert.ok(count>=2);
 });
}
test('Giữ học liệu lớp 4, phục hồi lượt dở, bỏ dữ liệu lỗi',()=>{
 assert.equal(topic.grade,4);assert.equal(topic.unit,19);
 const valid={stage:1,start:10,span:25};
 assert.deepEqual(resume(JSON.stringify(valid),95),valid);
 for(const raw of ['{',null,...[{span:0},{start:-5},{stage:3},{start:96},{span:7}].map(x=>JSON.stringify({...valid,...x}))])
  assert.deepEqual(resume(raw,95),begin());
});
